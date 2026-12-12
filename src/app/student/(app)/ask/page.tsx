"use client";

import { useState } from "react";
import Link from "next/link";
import { CircleCheck, EyeOff, Lightbulb, ShieldCheck } from "lucide-react";
import { QuestionForm } from "@/features/questions";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared";

const tips = [
  "Give context: your year, branch and what you've already tried.",
  "Ask one clear question rather than several at once.",
  "Leave out details that could identify you.",
];

const flow = [
  { icon: ShieldCheck, title: "Moderator review", body: "A moderator checks it before it goes live." },
  { icon: EyeOff, title: "Goes live anonymously", body: "Only your chosen name is shown." },
  { icon: CircleCheck, title: "Alumni answer", body: "Replies appear on your dashboard." },
];

export default function AskPage() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="mx-auto max-w-lg py-10 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success-soft text-success">
          <CircleCheck className="h-7 w-7" aria-hidden />
        </span>
        <h1 className="mt-6 text-2xl font-bold text-foreground">Question submitted</h1>
        <p className="mt-2 text-muted-foreground">
          A moderator will review it shortly. You can track its status on your dashboard.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild variant="outline">
            <Link href="/student/dashboard">Back to dashboard</Link>
          </Button>
          <Button onClick={() => setSubmitted(false)}>Ask another question</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title="Ask a question"
        description="Get honest advice from VIT alumni. Your real identity is never shown."
      />
      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        <QuestionForm onSuccess={() => setSubmitted(true)} />

        <aside className="space-y-4">
          <div className="rounded-xl border bg-card p-5 shadow-card">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Lightbulb className="h-4 w-4 text-highlight" aria-hidden />
              Tips for a great question
            </h2>
            <ul className="mt-3 space-y-2.5">
              {tips.map((tip) => (
                <li key={tip} className="flex gap-2 text-sm text-muted-foreground">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" aria-hidden />
                  {tip}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border bg-card p-5 shadow-card">
            <h2 className="text-sm font-semibold text-foreground">What happens next</h2>
            <ol className="mt-4 space-y-4">
              {flow.map((item) => (
                <li key={item.title} className="flex gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                    <item.icon className="h-4 w-4" aria-hidden />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-foreground">{item.title}</p>
                    <p className="text-xs text-muted-foreground">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </div>
    </div>
  );
}
