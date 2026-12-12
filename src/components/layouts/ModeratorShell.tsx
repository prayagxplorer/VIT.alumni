"use client";

import { ShieldCheck } from "lucide-react";
import { AppShell } from "./AppShell";

export function ModeratorShell({
  children,
  email,
}: {
  children: React.ReactNode;
  email: string;
}) {
  return (
    <AppShell
      homeHref="/moderator/queue"
      roleLabel="Moderation"
      userName="Moderator"
      userDetail={email}
      nav={[{ href: "/moderator/queue", label: "Review queue", icon: ShieldCheck }]}
    >
      {children}
    </AppShell>
  );
}
