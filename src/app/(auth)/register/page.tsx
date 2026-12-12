"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Briefcase, GraduationCap, LoaderCircle } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { isUniversityEmail, UNIVERSITY_EMAIL_DOMAIN } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/shared/PasswordInput";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

type RegisterRole = "STUDENT" | "ALUMNI";

const roles: { value: RegisterRole; label: string; hint: string; icon: typeof GraduationCap }[] = [
  { value: "STUDENT", label: "Student", hint: "Ask questions", icon: GraduationCap },
  { value: "ALUMNI", label: "Alumni", hint: "Share advice", icon: Briefcase },
];

export default function RegisterPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<RegisterRole>("STUDENT");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!isUniversityEmail(email)) {
      toast.error(`Use your @${UNIVERSITY_EMAIL_DOMAIN} email`);
      return;
    }

    if (password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }

    setLoading(true);

    // Step 1: Create user on server (uses Admin API — no email sent)
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, role }),
    });

    if (!res.ok) {
      const body = (await res.json()) as { error?: string };
      toast.error(body.error ?? "Could not create account");
      setLoading(false);
      return;
    }

    // Step 2: Sign in with the credentials (user is already confirmed)
    const supabase = createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (signInError) {
      toast.error(signInError.message);
      setLoading(false);
      return;
    }

    const portal = await fetch("/api/auth/portal");
    const { path } = (await portal.json()) as { path: string };
    router.push(path);
    router.refresh();
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-foreground">Create your account</h1>
      <p className="mt-2 text-muted-foreground">
        Join with your @{UNIVERSITY_EMAIL_DOMAIN} email.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <fieldset className="space-y-2">
          <legend className="mb-2 text-sm font-medium text-foreground">I am a</legend>
          <div role="radiogroup" aria-label="Account type" className="grid grid-cols-2 gap-3">
            {roles.map((r) => {
              const selected = role === r.value;
              return (
                <button
                  key={r.value}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setRole(r.value)}
                  className={cn(
                    "flex cursor-pointer flex-col items-start gap-2 rounded-xl border bg-card p-4 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    selected
                      ? "border-primary bg-secondary ring-1 ring-primary"
                      : "hover:border-muted-foreground/40",
                  )}
                >
                  <r.icon
                    className={cn("h-5 w-5", selected ? "text-primary" : "text-muted-foreground")}
                    aria-hidden
                  />
                  <span>
                    <span className="block text-sm font-semibold text-foreground">{r.label}</span>
                    <span className="block text-xs text-muted-foreground">{r.hint}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="space-y-2">
          <Label htmlFor="email">University email</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder={`you@${UNIVERSITY_EMAIL_DOMAIN}`}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <PasswordInput
            id="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={8}
            aria-describedby="password-hint"
          />
          <p id="password-hint" className="text-xs text-muted-foreground">
            At least 8 characters.
          </p>
        </div>
        <Button type="submit" className="w-full" disabled={loading}>
          {loading && <LoaderCircle className="animate-spin" aria-hidden />}
          {loading ? "Creating account…" : "Create account"}
        </Button>
      </form>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-primary hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
