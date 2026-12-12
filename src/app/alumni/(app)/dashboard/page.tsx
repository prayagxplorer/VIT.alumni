import Link from "next/link";
import { ArrowRight, CalendarDays, CircleCheck, Inbox, MessagesSquare, PenLine } from "lucide-react";
import { createCaller } from "@/server/api/caller";
import { createTRPCContext } from "@/server/api/trpc";
import { db } from "@/server/db";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState, InitialsAvatar, PageHeader, StatCard, formatDate } from "@/components/shared";

export default async function AlumniDashboardPage() {
  const ctx = await createTRPCContext();
  const caller = createCaller(ctx);
  const [profile, questions] = await Promise.all([
    caller.profiles.getAlumniProfile(),
    caller.questions.getApprovedQuestions(),
  ]);

  const answerCount = profile
    ? await db.answer.count({ where: { alumniId: profile.id } })
    : 0;

  const unanswered = questions.filter((q) => q.answers.length === 0);
  const notYetByMe = questions.filter(
    (q) => !q.answers.some((a) => a.alumniId === profile?.id),
  );
  const firstName = profile?.displayName.split(" ")[0];

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Alumni dashboard"
        title={firstName ? `Welcome back, ${firstName}` : "Welcome back"}
        description="Students are waiting on advice only someone with your experience can give."
        actions={
          <Button asChild>
            <Link href="/alumni/questions">
              <PenLine aria-hidden /> Answer questions
            </Link>
          </Button>
        }
      />

      <section aria-label="Overview" className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        <StatCard label="Answers you've given" value={answerCount} icon={CircleCheck} tone="success" />
        <StatCard label="Waiting for a first answer" value={unanswered.length} icon={Inbox} tone="warning" />
        <StatCard label="Live questions" value={questions.length} icon={MessagesSquare} />
      </section>

      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <section aria-labelledby="needs-heading" className="min-w-0 space-y-4">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="needs-heading" className="text-xl font-semibold text-foreground">
              Needs your answer
            </h2>
            {notYetByMe.length > 5 && (
              <Link href="/alumni/questions" className="text-sm font-semibold text-primary hover:underline">
                View all {notYetByMe.length}
              </Link>
            )}
          </div>

          {notYetByMe.length === 0 ? (
            <EmptyState
              icon={CircleCheck}
              title="You're all caught up"
              description="You've answered every live question. New ones will show up here once a moderator approves them."
            />
          ) : (
            <ul className="space-y-3">
              {notYetByMe.slice(0, 5).map((q) => (
                <li key={q.id}>
                  <Link
                    href={`/alumni/questions#q-${q.id}`}
                    className="group flex items-start gap-4 rounded-xl border bg-card p-5 shadow-card transition-colors duration-200 hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <InitialsAvatar name={q.student.anonymousName} />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
                        <span className="font-semibold text-foreground">{q.student.anonymousName}</span>
                        <span>· {formatDate(q.createdAt)}</span>
                        {q.answers.length === 0 ? (
                          <Badge variant="warning">No answers yet</Badge>
                        ) : (
                          <Badge variant="outline">
                            {q.answers.length} {q.answers.length === 1 ? "answer" : "answers"}
                          </Badge>
                        )}
                      </div>
                      <p className="mt-2 line-clamp-2 font-medium leading-snug text-foreground">{q.content}</p>
                    </div>
                    <ArrowRight
                      className="mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-colors duration-200 group-hover:text-primary"
                      aria-hidden
                    />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <aside aria-label="Your profile" className="lg:sticky lg:top-10 lg:self-start">
          <div className="rounded-xl border bg-card p-6 shadow-card">
            <div className="flex items-center gap-4">
              <InitialsAvatar name={profile?.displayName ?? "Alumni"} className="h-14 w-14 text-lg" />
              <div className="min-w-0">
                <p className="truncate font-display text-lg font-semibold text-foreground">
                  {profile?.displayName ?? "Alumni"}
                </p>
                {profile && (
                  <p className="text-sm text-muted-foreground">
                    {profile.jobTitle} · {profile.company}
                  </p>
                )}
              </div>
            </div>
            {profile && (
              <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                <CalendarDays className="h-4 w-4" aria-hidden />
                Class of {profile.graduationYear}
              </p>
            )}
            {profile?.bio && (
              <p className="mt-4 text-sm leading-relaxed text-foreground/90">{profile.bio}</p>
            )}
            {profile && profile.tags.length > 0 && (
              <div className="mt-5 border-t pt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Expertise
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {profile.tags.map((tag) => (
                    <Badge key={tag.id} variant="secondary">
                      {tag.name}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
