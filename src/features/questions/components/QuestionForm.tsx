"use client";

import { useState } from "react";
import { LoaderCircle, Send } from "lucide-react";
import { api } from "@/lib/trpc/client";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const MIN = 20;
const MAX = 1000;

export function QuestionForm({ onSuccess }: { onSuccess?: () => void }) {
  const [content, setContent] = useState("");

  const submit = api.questions.submitQuestion.useMutation({
    onSuccess: () => {
      toast.success("Question submitted for moderation");
      setContent("");
      onSuccess?.();
    },
    onError: (err) => toast.error(err.message),
  });

  const len = content.trim().length;
  const valid = len >= MIN && len <= MAX;
  const progress = Math.min(100, (len / MIN) * 100);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!valid) {
      toast.error(`Question must be between ${MIN} and ${MAX} characters`);
      return;
    }
    submit.mutate({ content: content.trim() });
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border bg-card p-5 shadow-card sm:p-6">
      <Label htmlFor="question" className="text-base font-semibold">
        Your question
      </Label>
      <p className="mt-1 text-sm text-muted-foreground">
        Posted under your anonymous name after a moderator approves it.
      </p>
      <Textarea
        id="question"
        rows={8}
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="e.g. I'm in 3rd year CSE and torn between GATE prep and placements. How did you decide, and what would you do differently?"
        maxLength={MAX}
        className="mt-4"
        aria-describedby="question-count"
      />
      <div className="mt-3 flex items-center gap-3">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted" aria-hidden>
          <div
            className={cn(
              "h-full rounded-full transition-all duration-300",
              valid ? "bg-success" : "bg-primary/60",
            )}
            style={{ width: `${progress}%` }}
          />
        </div>
        <p id="question-count" className="shrink-0 text-xs text-muted-foreground">
          {len < MIN ? `${MIN - len} more characters` : `${len} / ${MAX}`}
        </p>
      </div>
      <div className="mt-6 flex justify-end border-t pt-5">
        <Button type="submit" disabled={!valid || submit.isPending} className="w-full sm:w-auto">
          {submit.isPending ? <LoaderCircle className="animate-spin" aria-hidden /> : <Send aria-hidden />}
          {submit.isPending ? "Submitting…" : "Submit for review"}
        </Button>
      </div>
    </form>
  );
}
