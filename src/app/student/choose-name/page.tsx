"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Check, LoaderCircle, RefreshCw } from "lucide-react";
import { api } from "@/lib/trpc/client";
import { Button } from "@/components/ui/button";
import { OnboardingLayout } from "@/components/layouts/OnboardingLayout";
import { InitialsAvatar } from "@/components/shared";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function ChooseNamePage() {
  const router = useRouter();
  const { data: options, isLoading, refetch, isFetching } =
    api.anonymousNames.generateOptions.useQuery();
  const [selected, setSelected] = useState<string | null>(null);

  const confirm = api.anonymousNames.confirmName.useMutation({
    onSuccess: () => {
      toast.success("Anonymous name confirmed");
      router.push("/student/dashboard");
      router.refresh();
    },
    onError: (err) => toast.error(err.message),
  });

  function handleConfirm() {
    if (!selected) {
      toast.error("Pick a name first");
      return;
    }
    confirm.mutate({ name: selected });
  }

  return (
    <OnboardingLayout
      step={2}
      totalSteps={2}
      title="Choose your anonymous name"
      description="This is the only name shown with your questions. Your real name is never displayed on the board."
    >
      <div role="radiogroup" aria-label="Anonymous name options" className="grid gap-3 sm:grid-cols-2">
        {isLoading
          ? Array.from({ length: 4 }, (_, i) => (
              <div key={i} className="h-[68px] animate-pulse rounded-xl bg-muted" />
            ))
          : options?.map((name) => {
              const isSelected = selected === name;
              return (
                <button
                  key={name}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setSelected(name)}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-xl border bg-card p-3.5 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isSelected
                      ? "border-primary bg-secondary ring-1 ring-primary"
                      : "hover:border-muted-foreground/40",
                  )}
                >
                  <InitialsAvatar name={name} />
                  <span className="min-w-0 flex-1 truncate text-sm font-semibold text-foreground">
                    {name}
                  </span>
                  <span
                    className={cn(
                      "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border",
                      isSelected ? "border-primary bg-primary text-primary-foreground" : "border-input",
                    )}
                    aria-hidden
                  >
                    {isSelected && <Check className="h-3 w-3" />}
                  </span>
                </button>
              );
            })}
      </div>

      <div className="mt-6 flex flex-col-reverse gap-3 border-t pt-5 sm:flex-row sm:justify-between">
        <Button
          type="button"
          variant="ghost"
          onClick={() => {
            setSelected(null);
            void refetch();
          }}
          disabled={isFetching}
        >
          <RefreshCw className={cn(isFetching && "animate-spin")} aria-hidden />
          {isFetching ? "Generating…" : "Show different names"}
        </Button>
        <Button
          type="button"
          onClick={handleConfirm}
          disabled={!selected || confirm.isPending}
        >
          {confirm.isPending && <LoaderCircle className="animate-spin" aria-hidden />}
          {confirm.isPending ? "Confirming…" : "Use this name"}
        </Button>
      </div>
    </OnboardingLayout>
  );
}
