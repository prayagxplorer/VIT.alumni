import { Logo } from "@/components/shared";
import { cn } from "@/lib/utils";

export function OnboardingLayout({
  step,
  totalSteps,
  title,
  description,
  children,
}: {
  step: number;
  totalSteps: number;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b bg-card">
        <div className="mx-auto flex h-16 w-full max-w-2xl items-center justify-between px-4">
          <Logo href="/" />
          <span className="text-sm font-medium text-muted-foreground">
            Step {step} of {totalSteps}
          </span>
        </div>
      </header>

      <main className="flex-1 px-4 py-10 sm:py-14">
        <div className="mx-auto w-full max-w-xl">
          {totalSteps > 1 && (
            <div className="mb-8 flex gap-2" aria-hidden>
              {Array.from({ length: totalSteps }, (_, i) => (
                <span
                  key={i}
                  className={cn(
                    "h-1.5 flex-1 rounded-full",
                    i < step ? "bg-primary" : "bg-border",
                  )}
                />
              ))}
            </div>
          )}
          <h1 className="text-2xl font-bold text-foreground sm:text-3xl">{title}</h1>
          <p className="mt-2 text-muted-foreground">{description}</p>
          <div className="mt-8 rounded-xl border bg-card p-5 shadow-card sm:p-7">{children}</div>
        </div>
      </main>
    </div>
  );
}
