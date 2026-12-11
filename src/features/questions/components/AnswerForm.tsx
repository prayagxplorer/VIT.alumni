"use client";

import { useState } from "react";
import { api } from "@/lib/trpc/client";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const MIN = 10;
const MAX = 2000;

export function AnswerForm({ questionId }: { questionId: string }) {
  const [content, setContent] = useState("");
  const utils = api.useUtils();

  const post = api.questions.postAnswer.useMutation({
    onSuccess: () => {
      toast.success("Answer posted");
      setContent("");
      void utils.questions.getApprovedQuestions.invalidate();
      void utils.questions.searchApproved.invalidate();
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

  return (
    <form onSubmit={handleSubmit} className="space-y-3 mt-4 border-t pt-4">
      <div className="space-y-2">
        <Label htmlFor={`answer-${questionId}`}>Your answer</Label>
        <Textarea
          id={`answer-${questionId}`}
          rows={4}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Share your experience or advice…"
          maxLength={MAX}
        />
        <p className="text-xs text-muted-foreground">
          {len} / {MAX} (min {MIN})
        </p>
      </div>
      <Button type="submit" size="sm" disabled={!valid || post.isPending}>
        {post.isPending ? "Posting…" : "Post answer"}
      </Button>
    </form>
  );
}
