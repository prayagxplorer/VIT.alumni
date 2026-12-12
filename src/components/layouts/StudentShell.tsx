"use client";

import { LayoutDashboard, PenLine } from "lucide-react";
import { AppShell } from "./AppShell";

export function StudentShell({
  children,
  anonymousName,
}: {
  children: React.ReactNode;
  anonymousName: string;
}) {
  return (
    <AppShell
      homeHref="/student/dashboard"
      roleLabel="Student"
      userName={anonymousName}
      userDetail="Anonymous student"
      nav={[
        { href: "/student/dashboard", label: "Dashboard", shortLabel: "Home", icon: LayoutDashboard },
      ]}
      primaryAction={{ href: "/student/ask", label: "Ask a question", shortLabel: "Ask", icon: PenLine }}
    >
      {children}
    </AppShell>
  );
}
