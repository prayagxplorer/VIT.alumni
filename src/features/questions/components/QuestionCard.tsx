import { QuestionStatus } from "@prisma/client";
import { ChevronDown, CircleCheck, MessageSquare } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { InitialsAvatar, StatusBadge, formatDate } from "@/components/shared";
import { cn } from "@/lib/utils";

export type QuestionCardAnswer = {
  id: string;
  content: string;
  createdAt: Date | string;
  alumni: {
    displayName: string;
    jobTitle?: string;
    company?: string;
    tags: { id: string; name: string }[];
  };
};

export type QuestionCardData = {
  id: string;
  content: string;
  createdAt: Date | string;
  status?: QuestionStatus;
  rejectionReason?: string | null;
  student: { anonymousName: string };
  answers: QuestionCardAnswer[];
};

function AnswerItem({ answer }: { answer: QuestionCardAnswer }) {
  const role = [answer.alumni.jobTitle, answer.alumni.company].filter(Boolean).join(" · ");
  return (
    <div className="rounded-lg border bg-muted/40 p-4">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <CircleCheck className="h-4 w-4 text-success" aria-hidden />
        <span className="text-sm font-semibold text-foreground">{answer.alumni.displayName}</span>
        {role && <span className="text-sm text-muted-foreground">{role}</span>}
        <span className="text-xs text-muted-foreground">· {formatDate(answer.createdAt)}</span>
      </div>
      {answer.alumni.tags.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {answer.alumni.tags.map((tag) => (
            <Badge key={tag.id} variant="outline">
              {tag.name}
            </Badge>
          ))}
        </div>
      )}
      <p className="mt-3 whitespace-pre-wrap text-[15px] leading-relaxed text-foreground/90">
        {answer.content}
      </p>
    </div>
  );
}

export function QuestionCard({
  question,
  showStatus = false,
  previewAnswers,
  headerExtra,
  children,
  className,
}: {
  question: QuestionCardData;
  showStatus?: boolean;
  /** Show only this many answers and fold the rest behind a toggle. */
  previewAnswers?: number;
  headerExtra?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  const count = question.answers.length;
  const visible = previewAnswers ? question.answers.slice(0, previewAnswers) : question.answers;
  const hidden = previewAnswers ? question.answers.slice(previewAnswers) : [];

  return (
    <article
      id={`q-${question.id}`}
      className={cn("scroll-mt-24 rounded-xl border bg-card p-5 shadow-card sm:p-6", className)}
    >
      <header className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <InitialsAvatar name={question.student.anonymousName} />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-foreground">
              {question.student.anonymousName}
            </p>
            <p className="text-xs text-muted-foreground">
              Asked {formatDate(question.createdAt)}
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {headerExtra}
          {showStatus && question.status && <StatusBadge status={question.status} />}
        </div>
      </header>

      <h2 className="mt-4 whitespace-pre-wrap font-display text-lg font-semibold leading-snug text-foreground">
        {question.content}
      </h2>

      {question.status === QuestionStatus.REJECTED && question.rejectionReason && (
        <p className="mt-3 rounded-lg border border-destructive/20 bg-destructive/5 p-3 text-sm text-destructive">
          <span className="font-semibold">Moderator note:</span> {question.rejectionReason}
        </p>
      )}

      <p className="mt-4 flex items-center gap-1.5 text-sm text-muted-foreground">
        <MessageSquare className="h-4 w-4" aria-hidden />
        {count === 0 ? "No answers yet" : `${count} ${count === 1 ? "answer" : "answers"}`}
      </p>

      {visible.length > 0 && (
        <div className="mt-3 space-y-3">
          {visible.map((answer) => (
            <AnswerItem key={answer.id} answer={answer} />
          ))}
        </div>
      )}

      {hidden.length > 0 && (
        <details className="group mt-3">
          <summary className="inline-flex cursor-pointer list-none items-center gap-1 rounded-md text-sm font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">
              Show {hidden.length} more {hidden.length === 1 ? "answer" : "answers"}
            </span>
            <span className="hidden group-open:inline">Show fewer</span>
            <ChevronDown className="h-4 w-4 transition-transform duration-200 group-open:rotate-180" aria-hidden />
          </summary>
          <div className="mt-3 space-y-3">
            {hidden.map((answer) => (
              <AnswerItem key={answer.id} answer={answer} />
            ))}
          </div>
        </details>
      )}

      {children}
    </article>
  );
}
