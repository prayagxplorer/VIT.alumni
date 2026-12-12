"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";

export function ModeratorShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="bg-background text-on-background font-body-md text-body-md antialiased overflow-hidden flex h-screen">
      <aside className="bg-surface-container border-r border-white/5 shadow-xl hidden lg:flex flex-col h-full py-6 flex-shrink-0 w-64 z-20">
        <div className="px-lg mb-8 flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border border-primary/20 bg-surface-variant flex items-center justify-center">
              <span className="material-symbols-outlined text-muted-foreground">admin_panel_settings</span>
            </div>
            <div>
              <h1 className="text-headline-md font-headline-md font-bold text-primary">Admin Panel</h1>
              <p className="text-label-sm font-label-sm text-on-surface-variant">University Oversight</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 flex flex-col gap-2 px-2">
          <Link href="/moderator/queue" className={cn("flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-label-md font-label-md group", pathname === "/moderator/queue" ? "bg-primary/10 text-primary border-l-4 border-primary rounded-r-lg rounded-l-none" : "text-on-surface-variant hover:bg-white/5")}>
            <span className="material-symbols-outlined">gavel</span>
            Moderation Queue
          </Link>
          <button onClick={handleSignOut} className="flex items-center gap-3 text-on-surface-variant hover:bg-white/5 px-4 py-3 rounded-lg transition-all text-label-md font-label-md group text-left w-full">
            <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">logout</span>
            Sign out
          </button>
        </nav>
      </aside>

      <main className="flex-1 overflow-y-auto w-full relative z-10 bg-background">
        <header className="lg:hidden flex items-center justify-between px-gutter py-md border-b border-white/5 bg-surface-container/80 backdrop-blur-xl sticky top-0 z-30">
          <h1 className="text-headline-md font-headline-md font-bold text-primary">Moderation Queue</h1>
          <button type="button" aria-label="Sign out" className="text-on-surface" onClick={handleSignOut}><span aria-hidden="true" className="material-symbols-outlined">logout</span></button>
        </header>
        <div className="max-w-container-max mx-auto px-gutter py-xl md:py-[60px]">
          {children}
        </div>
      </main>
    </div>
  );
}
