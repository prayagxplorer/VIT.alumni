"use client";

import { useState } from "react";
import { keepPreviousData } from "@tanstack/react-query";
import { CircleCheck, LoaderCircle, MessagesSquare, SearchX } from "lucide-react";
import { api } from "@/lib/trpc/client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/shared";
import { AnswerForm } from "./AnswerForm";
import { QuestionCard } from "./QuestionCard";
import { QuestionSearch } from "./QuestionSearch";

export function QuestionBoard({ currentAlumniId }: { currentAlumniId?: string }) {
  const [query, setQuery] = useState("");

  const search = api.questions.searchApproved.useInfiniteQuery(
    { q: query || undefined, limit: 20 },
    {
      getNextPageParam: (lastPage) => lastPage.nextCursor,
      placeholderData: keepPreviousData,
    },
  );

  const questions = search.data?.pages.flatMap((page) => page.items) ?? [];

  return (
    <div className="space-y-4">
      <QuestionSearch onSearch={setQuery} />
      {search.isPending ? (
        <div className="space-y-4" aria-busy="true" aria-label="Loading questions">
          {Array.from({ length: 3 }, (_, i) => (
            <div key={i} className="h-48 animate-pulse rounded-xl border bg-card" />
          ))}
        </div>
      ) : search.isError && !search.data ? (
        <p className="rounded-xl border border-destructive/20 bg-destructive/5 p-4 text-sm text-destructive">
          Could not load questions. Please refresh the page.
        </p>
      ) : questions.length === 0 ? (
        query ? (
          <EmptyState
            icon={SearchX}
            title="No questions match your search"
            description="Try a different keyword or clear the search."
          />
        ) : (
          <EmptyState
            icon={MessagesSquare}
            title="No live questions yet"
            description="Questions appear here once a moderator approves them."
          />
        )
      ) : (
        <>
          {questions.map((q) => {
            const answeredByMe =
              !!currentAlumniId && q.answers.some((a) => a.alumniId === currentAlumniId);
            return (
              <QuestionCard
                key={q.id}
                question={q}
                previewAnswers={1}
                headerExtra={
                  answeredByMe ? (
                    <Badge variant="success">
                      <CircleCheck className="h-3 w-3" aria-hidden />
                      You answered
                    </Badge>
                  ) : q.answers.length === 0 ? (
                    <Badge variant="warning">Needs an answer</Badge>
                  ) : null
                }
              >
                <AnswerForm
                  questionId={q.id}
                  label={answeredByMe ? "Add another answer" : "Write an answer"}
                />
              </QuestionCard>
            );
          })}
          {search.hasNextPage && (
            <div className="flex justify-center pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => void search.fetchNextPage()}
                disabled={search.isFetchingNextPage}
              >
                {search.isFetchingNextPage && <LoaderCircle className="animate-spin" aria-hidden />}
                {search.isFetchingNextPage ? "Loading…" : "Load more questions"}
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
