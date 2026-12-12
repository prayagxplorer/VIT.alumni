"use client";

import { LayoutDashboard, MessagesSquare } from "lucide-react";
import { AppShell } from "./AppShell";

export function AlumniShell({
  children,
  displayName,
  detail,
}: {
  children: React.ReactNode;
  displayName: string;
  detail?: string;
}) {
  return (
    <AppShell
      homeHref="/alumni/dashboard"
      roleLabel="Alumni"
      userName={displayName}
      userDetail={detail}
      nav={[
        { href: "/alumni/dashboard", label: "Dashboard", shortLabel: "Home", icon: LayoutDashboard },
        { href: "/alumni/questions", label: "Answer questions", shortLabel: "Answer", icon: MessagesSquare },
      ]}
    >
      {children}
    </AppShell>
  );
}
