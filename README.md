# VIT.alumni

**A moderated, anonymous Q&A platform where VIT students get career advice from alumni.**

Students often hold back questions about placements, salaries, switching fields, or higher studies because they don't want to be judged. VIT.alumni lets them ask anonymously. Every question is reviewed by a moderator before it goes public, and verified alumni answer under their real name, company, and role, so students know who the advice comes from.

Built with Next.js 14, TypeScript, tRPC, Prisma, and Supabase.

---

## How It Works

```mermaid
flowchart LR
    S["Student<br/>(anonymous name)"] -->|submits question| Q[(Moderation queue)]
    Q -->|approve| B[Public Q&A board]
    Q -->|reject with reason| S
    B -->|answers under real name| A["Alumni<br/>(name, company, role)"]
    B -->|reads answers| S
```

There are three roles, each with its own portal:

| Role | What they do |
|------|--------------|
| **Student** | Signs up with a `@vitstudent.ac.in` email, picks an anonymous name (e.g. `BraveFalcon42`), asks questions, and tracks whether each one is in review, approved, or rejected. |
| **Alumni** | Sets up a profile with company, job title, graduation year, and expertise tags, then answers approved questions. Their dashboard shows which questions still need an answer. |
| **Moderator** | Reviews pending questions in a queue and approves them or rejects them with a reason the student can see. |

Approved questions and their answers appear on a shared board inside the student and alumni portals, with keyword search and "load more" pagination.

## Features

- **University-only sign-up:** registration is restricted to the VIT email domain, checked on both the client and the server.
- **Anonymity by design:** a student's real identity is stored but never sent to the browser on public pages; queries select only the anonymous name.
- **Human moderation:** nothing a student writes is public until a moderator approves it. Each decision records the moderator, the time, and the reason for any rejection.
- **Role-based portals:** separate dashboards for students, alumni, and moderators, with step-by-step onboarding for new users.
- **Searchable board:** case-insensitive keyword search with cursor-based pagination.
- **Polished, accessible UI:** a consistent design system with automatic dark mode, keyboard focus rings, 44px touch targets, and reduced-motion support.
- **Installable PWA:** works as an app on phones and desktops.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router, React Server Components) |
| Language | TypeScript (strict) |
| API | tRPC v11 + TanStack Query |
| Database | PostgreSQL on Supabase, accessed through Prisma ORM |
| Auth | Supabase Auth (email + password, cookie sessions via `@supabase/ssr`) |
| Validation | Zod for API inputs and environment variables |
| UI | Tailwind CSS, shadcn/ui, Radix primitives, lucide icons |
| PWA | `@ducanh2912/next-pwa` |

## Engineering Highlights

- **End-to-end type safety.** Types flow from the Prisma schema through tRPC routers to React components, so a schema change shows up as a compile error in the UI rather than a runtime bug.
- **Authorization at two layers.** Server-side layouts redirect users away from portals that aren't theirs, and every API call goes through role-specific tRPC procedures (`studentProcedure`, `alumniProcedure`, `moderatorProcedure`) that reject unauthorized requests even if the UI is bypassed.
- **Feature-based architecture.** Each feature (`questions`, `moderation`, `profiles`, `anonymous-names`, `auth`) owns its router, service, and components. Routers only validate input; business logic and database access live in services; components only render.
- **Efficient pagination.** The board fetches one extra row to tell whether another page exists, avoiding a separate count query, and pages with a stable `(createdAt, id)` cursor.
- **Indexed data model.** Questions are indexed by status and author, and answers by question and author, to match the app's main queries.
- **Design system.** Colors, typography, and spacing are defined as tokens and documented in [`design-system/vit-alumni/MASTER.md`](design-system/vit-alumni/MASTER.md). Components use token classes rather than hardcoded colors.

## Data Model

```mermaid
erDiagram
    User ||--o| StudentProfile : has
    User ||--o| AlumniProfile : has
    StudentProfile ||--o{ Question : asks
    Question ||--o{ Answer : receives
    AlumniProfile ||--o{ Answer : writes
    AlumniProfile }o--o{ Tag : "tagged with"
```

`User.role` is `STUDENT`, `ALUMNI`, or `MODERATOR`. `Question.status` moves from `PENDING` to `APPROVED` or `REJECTED`.

## Project Structure

```
src/
├── app/                  # Routes: (auth), student, alumni, moderator, api
├── features/             # One folder per feature
│   ├── questions/        #   router · service · schema · components
│   ├── moderation/
│   ├── profiles/
│   ├── anonymous-names/
│   └── auth/
├── server/api/           # tRPC init, context, role middleware, root router
├── components/
│   ├── ui/               # shadcn primitives
│   ├── layouts/          # Shared AppShell and per-role shells
│   └── shared/           # Logo, password input, common UI pieces
└── lib/                  # Supabase clients, tRPC client, utilities
prisma/                   # Schema and migrations
scripts/seed.ts           # Demo account seeding
design-system/            # Design tokens and UI rules
```

## Running Locally

**Prerequisites:** Node.js 20.12+, pnpm, and a Supabase project.

1. Clone the repository and install dependencies:

   ```bash
   git clone https://github.com/prayagxplorer/VIT.alumni.git
   cd VIT.alumni
   pnpm install
   ```

2. Create `.env.local` in the project root with your Supabase credentials:

   ```env
   DATABASE_URL=                    # Supabase pooled connection string
   DIRECT_URL=                      # Supabase direct connection string (for migrations)
   NEXT_PUBLIC_SUPABASE_URL=
   NEXT_PUBLIC_SUPABASE_ANON_KEY=
   SUPABASE_SERVICE_ROLE_KEY=
   ```

3. Apply the database schema:

   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```

4. (Optional) Seed a demo student, alumnus, and moderator. The script prints the shared demo password:

   ```bash
   npx tsx scripts/seed.ts
   ```

5. Start the dev server and open http://localhost:3000:

   ```bash
   pnpm dev
   ```

Moderator accounts can't be created through sign-up. Use the seeded demo moderator, or set a user's `role` to `MODERATOR` in the database.

## Routes

| Route | Who | Purpose |
|-------|-----|---------|
| `/` | Everyone | Landing page |
| `/login`, `/register` | Everyone | Sign in and sign up |
| `/student/setup`, `/student/choose-name` | Student | Onboarding: profile, then anonymous name |
| `/student/dashboard`, `/student/ask` | Student | Question stats and status; ask a question |
| `/alumni/setup` | Alumni | Profile and expertise tags |
| `/alumni/dashboard`, `/alumni/questions` | Alumni | Questions needing answers; full board |
| `/moderator/queue` | Moderator | Approve or reject pending questions |

## Roadmap

This is the MVP, focused on the forum. Planned next:

- Direct mentorship chat between students and alumni
- Job and internship board posted by alumni
- Notifications when a question is approved or answered
- Events and webinars

## Contributors

- [Prayag Pathak](https://github.com/prayagxplorer)
- [Ashutosh Pandey](https://github.com/Ashutosh-2109)
