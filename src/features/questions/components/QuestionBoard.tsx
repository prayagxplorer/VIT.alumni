"use client";

import { useState } from "react";
import { keepPreviousData } from "@tanstack/react-query";
import { api } from "@/lib/trpc/client";
import { Button } from "@/components/ui/button";
import { AnswerForm } from "./AnswerForm";
import { QuestionCard } from "./QuestionCard";
import { QuestionSearch } from "./QuestionSearch";

export function QuestionBoard() {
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
        <p className="text-muted-foreground">Loading questions…</p>
      ) : search.isError && !search.data ? (
        <p className="text-destructive">Could not load questions.</p>
      ) : questions.length === 0 ? (
        <p className="text-muted-foreground">
          {query ? "No questions match your search" : "No approved questions yet."}
        </p>
      ) : (
        <>
          {questions.map((q) => (
            <div key={q.id}>
              <QuestionCard question={q} />
              <AnswerForm questionId={q.id} />
            </div>
          ))}
          {search.hasNextPage && (
            <Button
              type="button"
              variant="outline"
              onClick={() => void search.fetchNextPage()}
              disabled={search.isFetchingNextPage}
            >
              {search.isFetchingNextPage ? "Loading…" : "Load more"}
            </Button>
          )}
        </>
      )}
    </div>
  );
}
