"use client";

import { useState } from "react";
import { Check, CircleCheck, LoaderCircle, X } from "lucide-react";
import { api } from "@/lib/trpc/client";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { EmptyState, InitialsAvatar, StatusBadge } from "@/components/shared";
import { toast } from "sonner";

const MIN_REASON = 10;

export function ModerationQueue() {
  const utils = api.useUtils();
  const { data: pending, isLoading } = api.moderation.getPendingQuestions.useQuery();
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [reason, setReason] = useState("");

  const approve = api.moderation.approveQuestion.useMutation({
    onSuccess: () => {
      toast.success("Question approved");
      void utils.moderation.getPendingQuestions.invalidate();
    },
    onError: (err) => toast.error(err.message),
  });

  const reject = api.moderation.rejectQuestion.useMutation({
    onSuccess: () => {
      toast.success("Question rejected");
      setRejectingId(null);
      setReason("");
      void utils.moderation.getPendingQuestions.invalidate();
    },
    onError: (err) => toast.error(err.message),
  });

  if (isLoading) {
    return (
      <div className="space-y-4" aria-busy="true" aria-label="Loading queue">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="h-44 animate-pulse rounded-xl border bg-card" />
        ))}
      </div>
    );
  }

  if (!pending?.length) {
    return (
      <EmptyState
        icon={CircleCheck}
        title="All caught up"
        description="There are no questions waiting for review right now."
      />
    );
  }

  const busy = approve.isPending || reject.isPending;

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground" aria-live="polite">
        {pending.length} {pending.length === 1 ? "question" : "questions"} waiting for review
      </p>
      {pending.map((q) => {
        const isRejecting = rejectingId === q.id;
        const reasonLen = reason.trim().length;
        return (
          <article key={q.id} className="rounded-xl border bg-card p-5 shadow-card sm:p-6">
            <header className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <InitialsAvatar name={q.student.anonymousName} />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">
                    {q.student.anonymousName}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Submitted{" "}
                    {new Date(q.createdAt).toLocaleString("en-IN", {
                      day: "numeric",
                      month: "short",
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
              <StatusBadge status={q.status} />
            </header>

            <p className="mt-4 whitespace-pre-wrap text-[15px] leading-relaxed text-foreground">
              {q.content}
            </p>

            {isRejecting ? (
              <div className="mt-5 space-y-3 border-t pt-5">
                <Label htmlFor={`reason-${q.id}`}>Note to the student</Label>
                <Textarea
                  id={`reason-${q.id}`}
                  rows={3}
                  autoFocus
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Explain what should change so they can resubmit…"
                  aria-describedby={`reason-${q.id}-hint`}
                />
                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p id={`reason-${q.id}-hint`} className="text-xs text-muted-foreground">
                    {reasonLen < MIN_REASON
                      ? `${MIN_REASON - reasonLen} more characters needed`
                      : "The student will see this note."}
                  </p>
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      onClick={() => {
                        setRejectingId(null);
                        setReason("");
                      }}
                    >
                      Cancel
                    </Button>
                    <Button
                      variant="destructive"
                      disabled={reasonLen < MIN_REASON || reject.isPending}
                      onClick={() => reject.mutate({ questionId: q.id, reason: reason.trim() })}
                    >
                      {reject.isPending && <LoaderCircle className="animate-spin" aria-hidden />}
                      {reject.isPending ? "Rejecting…" : "Reject question"}
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-5 flex flex-col-reverse gap-2 border-t pt-5 sm:flex-row sm:justify-end">
                <Button
                  variant="outline"
                  className="hover:border-destructive/40 hover:bg-destructive/5 hover:text-destructive"
                  onClick={() => {
                    setRejectingId(q.id);
                    setReason("");
                  }}
                  disabled={busy}
                >
                  <X aria-hidden /> Reject
                </Button>
                <Button
                  variant="success"
                  onClick={() => approve.mutate({ questionId: q.id })}
                  disabled={busy}
                >
                  {approve.isPending && approve.variables?.questionId === q.id ? (
                    <LoaderCircle className="animate-spin" aria-hidden />
                  ) : (
                    <Check aria-hidden />
                  )}
                  {approve.isPending && approve.variables?.questionId === q.id ? "Approving…" : "Approve"}
                </Button>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
