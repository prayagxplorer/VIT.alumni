import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CircleCheck,
  EyeOff,
  Lock,
  MessagesSquare,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/shared";
import { UNIVERSITY_EMAIL_DOMAIN } from "@/lib/constants";

const steps = [
  {
    icon: BadgeCheck,
    title: "Sign up with your VIT email",
    body: `Only @${UNIVERSITY_EMAIL_DOMAIN} addresses can join, so everyone on the board is part of the VIT community.`,
  },
  {
    icon: EyeOff,
    title: "Ask under an anonymous name",
    body: "Pick a pseudonym and ask what you'd never ask in public — salaries, rejections, switching fields.",
  },
  {
    icon: MessagesSquare,
    title: "Get answers from alumni",
    body: "Graduates working across industries reply with first-hand experience, tagged by their expertise.",
  },
];

const trustPoints = [
  {
    icon: ShieldCheck,
    title: "Every question is moderated",
    body: "A moderator reviews each question before it goes live, keeping the board useful and respectful.",
  },
  {
    icon: Lock,
    title: "Your identity stays private",
    body: "Your real name is never shown on the board. Alumni only see the anonymous name you choose.",
  },
  {
    icon: BadgeCheck,
    title: "Alumni answer on the record",
    body: "Answers show the alumnus's name, role and company, so you know whose advice you're reading.",
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md">
        <div className="container flex h-16 items-center justify-between">
          <Logo />
          <nav className="flex items-center gap-2" aria-label="Account">
            <Button asChild variant="ghost" className="hidden sm:inline-flex">
              <Link href="/login">Sign in</Link>
            </Button>
            <Button asChild size="sm" className="h-10">
              <Link href="/register">Get started</Link>
            </Button>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div
            className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]"
            aria-hidden
          />
          <div className="container relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.1fr_1fr] lg:py-28">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1 text-sm font-medium text-muted-foreground shadow-card">
                <span className="h-2 w-2 rounded-full bg-success" aria-hidden />
                For VIT students &amp; alumni
              </p>
              <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] text-foreground sm:text-5xl lg:text-[3.5rem]">
                Ask alumni anything.{" "}
                <span className="text-primary">Stay anonymous.</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
                VIT.alumni is a moderated Q&amp;A board where students get honest
                career advice from verified graduates — without putting their name
                on the question.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg">
                  <Link href="/register">
                    Create your account <ArrowRight aria-hidden />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/login">I already have an account</Link>
                </Button>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                Free for students and alumni. Requires a @{UNIVERSITY_EMAIL_DOMAIN} email.
              </p>
            </div>

            {/* Product preview */}
            <div className="relative mx-auto w-full max-w-md lg:max-w-none" aria-hidden>
              <div className="absolute -inset-4 -z-10 rounded-3xl bg-primary/5 blur-2xl" />
              <div className="rounded-2xl border bg-card p-5 shadow-lift sm:p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-secondary-foreground">
                      QO
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-foreground">Quiet Otter</p>
                      <p className="text-xs text-muted-foreground">3rd year · asked anonymously</p>
                    </div>
                  </div>
                  <span className="rounded-full border border-success/20 bg-success-soft px-2.5 py-0.5 text-xs font-medium text-success">
                    Live
                  </span>
                </div>
                <p className="mt-4 font-display text-lg font-semibold leading-snug text-foreground">
                  Is it worth taking a service-company offer while preparing for
                  product companies?
                </p>
                <div className="mt-5 rounded-xl border bg-muted/60 p-4">
                  <div className="flex items-center gap-2">
                    <CircleCheck className="h-4 w-4 text-success" />
                    <p className="text-sm font-semibold text-foreground">Alumni answer</p>
                    <span className="text-xs text-muted-foreground">· Software Engineer</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Take it. Having a salary removes pressure, and most interviewers
                    value real project experience. Block two evenings a week for prep…
                  </p>
                </div>
                <p className="mt-4 text-center text-xs text-muted-foreground">
                  Example of how questions appear on the board
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="border-t bg-card py-16 sm:py-20">
          <div className="container">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-primary">How it works</p>
              <h2 className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">
                From question to answer in three steps
              </h2>
            </div>
            <ol className="mt-10 grid gap-6 md:grid-cols-3">
              {steps.map((step, i) => (
                <li key={step.title} className="relative rounded-xl border bg-background p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                      <step.icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="font-display text-sm font-semibold text-muted-foreground">
                      Step {i + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Trust */}
        <section className="py-16 sm:py-20">
          <div className="container grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <p className="text-sm font-semibold text-primary">Built for trust</p>
              <h2 className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">
                Safe to ask. Worth answering.
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                Anonymity makes students honest. Moderation and verified alumni
                keep the advice reliable.
              </p>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {trustPoints.map((point) => (
                <li key={point.title} className="flex gap-4 rounded-xl border bg-card p-5 shadow-card">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                    <point.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-semibold text-foreground">{point.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{point.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CTA */}
        <section className="pb-16 sm:pb-24">
          <div className="container">
            <div className="flex flex-col items-start gap-6 rounded-2xl bg-primary px-6 py-10 text-primary-foreground sm:px-10 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-bold sm:text-3xl">Graduated from VIT?</h2>
                <p className="mt-2 max-w-xl opacity-90">
                  Join as an alumnus and help students make better decisions with
                  ten minutes of your experience.
                </p>
              </div>
              <Button
                asChild
                size="lg"
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
              >
                <Link href="/register">
                  Join as alumni <ArrowRight aria-hidden />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="container flex flex-col items-center justify-between gap-4 py-8 text-sm text-muted-foreground sm:flex-row">
          <Logo className="scale-90" />
          <p>© {new Date().getFullYear()} VIT.alumni · For the VIT community</p>
        </div>
      </footer>
    </div>
  );
}
