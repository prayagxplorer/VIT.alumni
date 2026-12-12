import Link from "next/link";
import { QuestionStatus } from "@prisma/client";
import { CircleCheck, Hourglass, Inbox, MessageSquare, PenLine } from "lucide-react";
import { createCaller } from "@/server/api/caller";
import { createTRPCContext } from "@/server/api/trpc";
import { Button } from "@/components/ui/button";
import { EmptyState, PageHeader, StatCard, StatusBadge, formatDate } from "@/components/shared";
import { QuestionCard } from "@/features/questions";

export default async function StudentDashboardPage() {
  const ctx = await createTRPCContext();
  const caller = createCaller(ctx);
  const [myQuestions, feedQuestions] = await Promise.all([
    caller.questions.getMyQuestions(),
    caller.questions.getApprovedQuestions(),
  ]);

  const live = myQuestions.filter((q) => q.status === QuestionStatus.APPROVED).length;
  const inReview = myQuestions.filter((q) => q.status === QuestionStatus.PENDING).length;
  const answersReceived = myQuestions.reduce((sum, q) => sum + q.answers.length, 0);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Dashboard"
        description="Track your questions and read what alumni are saying."
        actions={
          <Button asChild className="hidden sm:inline-flex">
            <Link href="/student/ask">
              <PenLine aria-hidden /> Ask a question
            </Link>
          </Button>
        }
      />

      <section aria-label="Your activity" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Questions asked" value={myQuestions.length} icon={MessageSquare} />
        <StatCard label="Live on board" value={live} icon={CircleCheck} tone="success" />
        <StatCard label="In review" value={inReview} icon={Hourglass} tone="warning" />
        <StatCard label="Answers received" value={answersReceived} icon={Inbox} />
      </section>

      <div className="grid gap-8 xl:grid-cols-[1fr_340px]">
        <section aria-labelledby="board-heading" className="min-w-0 space-y-4">
          <div className="flex items-baseline justify-between">
            <h2 id="board-heading" className="text-xl font-semibold text-foreground">
              Question board
            </h2>
            <span className="text-sm text-muted-foreground">
              {feedQuestions.length} {feedQuestions.length === 1 ? "question" : "questions"}
            </span>
          </div>
          {feedQuestions.length === 0 ? (
            <EmptyState
              icon={MessageSquare}
              title="The board is empty"
              description="Approved questions and alumni answers will appear here. Be the first to ask."
              action={
                <Button asChild>
                  <Link href="/student/ask">Ask a question</Link>
                </Button>
              }
            />
          ) : (
            feedQuestions.map((q) => <QuestionCard key={q.id} question={q} previewAnswers={1} />)
          )}
        </section>

        <aside aria-labelledby="mine-heading" className="xl:sticky xl:top-10 xl:self-start">
          <div className="rounded-xl border bg-card shadow-card">
            <div className="flex items-center justify-between border-b px-5 py-4">
              <h2 id="mine-heading" className="text-base font-semibold text-foreground">
                My questions
              </h2>
              <span className="text-sm text-muted-foreground">{myQuestions.length}</span>
            </div>
            {myQuestions.length === 0 ? (
              <div className="px-5 py-8 text-center">
                <p className="text-sm text-muted-foreground">You haven&apos;t asked anything yet.</p>
                <Button asChild variant="link" className="mt-1 h-auto p-0">
                  <Link href="/student/ask">Ask your first question</Link>
                </Button>
              </div>
            ) : (
              <ul className="divide-y">
                {myQuestions.map((q) => (
                  <li key={q.id} className="px-5 py-4">
                    <div className="flex items-center justify-between gap-2">
                      <StatusBadge status={q.status} />
                      <span className="text-xs text-muted-foreground">{formatDate(q.createdAt)}</span>
                    </div>
                    <p className="mt-2 line-clamp-2 text-sm font-medium text-foreground">{q.content}</p>
                    {q.status === QuestionStatus.APPROVED && (
                      <p className="mt-1.5 text-xs text-muted-foreground">
                        {q.answers.length === 0
                          ? "Waiting for alumni answers"
                          : `${q.answers.length} ${q.answers.length === 1 ? "answer" : "answers"}`}
                      </p>
                    )}
                    {q.status === QuestionStatus.REJECTED && q.rejectionReason && (
                      <p className="mt-1.5 text-xs text-destructive">{q.rejectionReason}</p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
