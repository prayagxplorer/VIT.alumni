import { CircleCheck } from "lucide-react";
import { Logo } from "@/components/shared";

const points = [
  "Ask career questions under an anonymous name",
  "Every question is reviewed by a moderator",
  "Answers come from verified VIT alumni",
];

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <aside className="relative hidden overflow-hidden bg-primary p-12 text-primary-foreground lg:flex lg:flex-col lg:justify-between">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:40px_40px]"
          aria-hidden
        />
        <Logo inverted className="relative" />
        <div className="relative max-w-md">
          <h2 className="text-4xl font-bold leading-tight">
            Honest advice from people who&apos;ve been where you are.
          </h2>
          <ul className="mt-8 space-y-4">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-base opacity-95">
                <CircleCheck className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
                {point}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-sm opacity-75">
          © {new Date().getFullYear()} VIT.alumni
        </p>
      </aside>

      <main className="flex flex-col px-4 py-8 sm:px-8">
        <div className="lg:hidden">
          <Logo />
        </div>
        <div className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-sm">{children}</div>
        </div>
      </main>
    </div>
  );
}
