"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle, PenLine, Send } from "lucide-react";
import { api } from "@/lib/trpc/client";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const MIN = 10;
const MAX = 2000;

export function AnswerForm({
  questionId,
  defaultOpen = false,
  label = "Write an answer",
}: {
  questionId: string;
  defaultOpen?: boolean;
  label?: string;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(defaultOpen);
  const [content, setContent] = useState("");
  const utils = api.useUtils();

  const post = api.questions.postAnswer.useMutation({
    onSuccess: () => {
      toast.success("Answer posted");
      setContent("");
      setOpen(false);
      void utils.questions.getApprovedQuestions.invalidate();
      void utils.questions.searchApproved.invalidate();
      router.refresh();
    },
    onError: (err) => toast.error(err.message),
  });

  const len = content.trim().length;
  const valid = len >= MIN && len <= MAX;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!valid) return;
    post.mutate({ questionId, content: content.trim() });
  }

  if (!open) {
    return (
      <div className="mt-5 border-t pt-5">
        <Button type="button" variant="secondary" onClick={() => setOpen(true)}>
          <PenLine aria-hidden /> {label}
        </Button>
      </div>
    );
  }

  const fieldId = `answer-${questionId}`;

  return (
    <form onSubmit={handleSubmit} className="mt-5 space-y-3 border-t pt-5">
      <Label htmlFor={fieldId}>Your answer</Label>
      <Textarea
        id={fieldId}
        rows={5}
        autoFocus
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Share what you've learned — be specific about what worked for you and why."
        maxLength={MAX}
        aria-describedby={`${fieldId}-count`}
      />
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p
          id={`${fieldId}-count`}
          className={cn("text-xs", len > 0 && len < MIN ? "text-warning" : "text-muted-foreground")}
        >
          {len < MIN ? `${MIN - len} more characters needed` : `${len} / ${MAX} characters`}
        </p>
        <div className="flex gap-2">
          <Button type="button" variant="ghost" onClick={() => setOpen(false)} disabled={post.isPending}>
            Cancel
          </Button>
          <Button type="submit" disabled={!valid || post.isPending}>
            {post.isPending ? <LoaderCircle className="animate-spin" aria-hidden /> : <Send aria-hidden />}
            {post.isPending ? "Posting…" : "Post answer"}
          </Button>
        </div>
      </div>
    </form>
  );
}
