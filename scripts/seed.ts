/**
 * Seed script — creates demo accounts in Supabase Auth + Prisma DB.
 *
 * Usage:  npx tsx scripts/seed.ts   (run from the repository root)
 *
 * Loads .env.local from the current directory (SUPABASE_SERVICE_ROLE_KEY, DATABASE_URL, etc.).
 * Needs Node 20.12+ for process.loadEnvFile.
 */

import { createClient } from "@supabase/supabase-js";
import { PrismaClient, Role } from "@prisma/client";

// ─── Load env ────────────────────────────────────────────────────────────────

// Throws ENOENT if .env.local is missing, so the script stops here.
process.loadEnvFile(".env.local");

function requireEnv(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required env var: ${key}`);
  }
  return value;
}

const SUPABASE_URL = requireEnv("NEXT_PUBLIC_SUPABASE_URL");
const SERVICE_ROLE_KEY = requireEnv("SUPABASE_SERVICE_ROLE_KEY");
const DATABASE_URL = requireEnv("DATABASE_URL");

// Admin client — bypasses RLS, can create users directly
const supabase = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const prisma = new PrismaClient({
  datasources: { db: { url: DATABASE_URL } },
});

// ─── Demo accounts ───────────────────────────────────────────────────────────

const DEMO_PASSWORD = "Demo1234!";

interface DemoUser {
  email: string;
  role: Role;
  displayName: string;
}

const demoUsers: DemoUser[] = [
  {
    email: "demo.student@vitstudent.ac.in",
    role: Role.STUDENT,
    displayName: "Demo Student",
  },
  {
    email: "demo.alumni@vitstudent.ac.in",
    role: Role.ALUMNI,
    displayName: "Demo Alumni",
  },
  {
    email: "demo.moderator@vitstudent.ac.in",
    role: Role.MODERATOR,
    displayName: "Demo Moderator",
  },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

async function createSupabaseUser(
  email: string,
): Promise<string> {
  // Check if user already exists
  const { data: existingUsers } = await supabase.auth.admin.listUsers();
  const existing = existingUsers?.users?.find((u) => u.email === email);

  if (existing) {
    console.log(`  ↳ Supabase user already exists: ${email} (${existing.id})`);
    return existing.id;
  }

  const { data, error } = await supabase.auth.admin.createUser({
    email,
    password: DEMO_PASSWORD,
    email_confirm: true, // skip email verification
  });

  if (error) {
    throw new Error(`Failed to create Supabase user ${email}: ${error.message}`);
  }

  console.log(`  ↳ Created Supabase user: ${email} (${data.user.id})`);
  return data.user.id;
}

async function createPrismaUser(
  supabaseId: string,
  email: string,
  role: Role,
): Promise<string> {
  const existing = await prisma.user.findUnique({ where: { email } });

  if (existing) {
    console.log(`  ↳ Prisma User already exists: ${email} (${existing.id})`);
    return existing.id;
  }

  const user = await prisma.user.create({
    data: { id: supabaseId, email, role },
  });

  console.log(`  ↳ Created Prisma User: ${email} (${user.id}), role=${role}`);
  return user.id;
}

async function createStudentProfile(userId: string, displayName: string): Promise<void> {
  const existing = await prisma.studentProfile.findUnique({ where: { userId } });
  if (existing) {
    console.log(`  ↳ Student profile already exists`);
    return;
  }

  await prisma.studentProfile.create({
    data: {
      userId,
      anonymousName: "BraveFalcon42",
      displayName,
      degree: "B.Tech Computer Science",
      yearOfStudy: 2,
    },
  });
  console.log(`  ↳ Created student profile with anonymous name: BraveFalcon42`);
}

async function createAlumniProfile(userId: string, displayName: string): Promise<void> {
  const existing = await prisma.alumniProfile.findUnique({ where: { userId } });
  if (existing) {
    console.log(`  ↳ Alumni profile already exists`);
    return;
  }

  // Upsert profession tags
  const tagNames = ["software engineering", "web development", "machine learning"];
  const tags = [];
  for (const name of tagNames) {
    const tag = await prisma.tag.upsert({
      where: { name },
      create: { name },
      update: {},
    });
    tags.push(tag);
  }

  await prisma.alumniProfile.create({
    data: {
      userId,
      displayName,
      company: "Google",
      jobTitle: "Senior Software Engineer",
      graduationYear: 2022,
      bio: "VIT alum, passionate about helping students navigate the tech industry.",
      tags: { connect: tags.map((t) => ({ id: t.id })) },
    },
  });
  console.log(`  ↳ Created alumni profile with tags: ${tagNames.join(", ")}`);
}

// ─── Main ────────────────────────────────────────────────────────────────────

async function main(): Promise<void> {
  console.log("\n🌱 Seeding VIT.alumni demo accounts...\n");
  console.log(`Password for all demo accounts: ${DEMO_PASSWORD}\n`);

  for (const demo of demoUsers) {
    console.log(`\n📧 ${demo.email} (${demo.role})`);

    const supabaseId = await createSupabaseUser(demo.email);
    await createPrismaUser(supabaseId, demo.email, demo.role);

    if (demo.role === Role.STUDENT) {
      await createStudentProfile(supabaseId, demo.displayName);
    }

    if (demo.role === Role.ALUMNI) {
      await createAlumniProfile(supabaseId, demo.displayName);
    }

    // Moderator needs no profile
  }

  console.log("\n✅ Seeding complete!\n");
  console.log("Demo accounts:");
  console.log("┌─────────────────────────────────────────────────────┐");
  console.log("│ Email                              │ Role       │ Pwd       │");
  console.log("├─────────────────────────────────────────────────────┤");
  for (const u of demoUsers) {
    console.log(
      `│ ${u.email.padEnd(35)}│ ${u.role.padEnd(11)}│ ${DEMO_PASSWORD.padEnd(10)}│`,
    );
  }
  console.log("└─────────────────────────────────────────────────────┘");
}

main()
  .catch((err) => {
    console.error("❌ Seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
