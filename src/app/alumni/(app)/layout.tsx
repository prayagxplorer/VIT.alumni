import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { db } from "@/server/db";
import { getUserWithProfile, ensureProfileComplete } from "@/features/auth";
import { AlumniShell } from "@/components/layouts/AlumniShell";

export default async function AlumniAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const user = await getUserWithProfile(supabase, db);

  if (!user) {
    redirect("/login");
  }

  const complete = await ensureProfileComplete(user, db);
  if (!complete) {
    redirect("/alumni/setup");
  }

  const profile = await db.alumniProfile.findUnique({ where: { userId: user.id } });
  const detail = profile ? `${profile.jobTitle} · ${profile.company}` : undefined;

  return (
    <AlumniShell displayName={profile?.displayName ?? "Alumni"} detail={detail}>
      {children}
    </AlumniShell>
  );
}
