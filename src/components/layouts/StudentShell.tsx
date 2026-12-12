"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";

export function StudentShell({ children, anonymousName }: { children: React.ReactNode; anonymousName: string }) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <nav className="md:hidden fixed top-0 w-full z-50 flex justify-between items-center px-gutter h-16 max-w-container-max mx-auto bg-surface-container/80 backdrop-blur-xl border-b border-white/5 shadow-sm">
        <div className="text-headline-md font-headline-md font-bold text-primary">VIT.alumni</div>
        <div className="flex items-center gap-4 text-primary">
          <button type="button" aria-label="Sign out" className="material-symbols-outlined cursor-pointer" onClick={handleSignOut}><span aria-hidden="true">logout</span></button>
        </div>
      </nav>

      <aside className="hidden lg:flex flex-col h-screen py-6 bg-surface-container border-r border-white/5 shadow-xl w-64 fixed left-0 top-0 z-40">
        <div className="px-6 mb-8 flex flex-col gap-4">
          <div className="text-headline-md font-headline-md font-bold text-primary">VIT.alumni</div>
          <div className="flex items-center gap-3 mt-4 glass-panel p-3 rounded-xl border border-white/10">
            <div className="w-10 h-10 rounded-full bg-surface-container-high overflow-hidden flex-shrink-0 flex items-center justify-center">
              <span className="material-symbols-outlined text-muted-foreground">person</span>
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="font-label-md text-label-md text-on-surface truncate">{anonymousName}</span>
              <span className="font-label-sm text-label-sm text-on-surface-variant truncate">Student</span>
            </div>
          </div>
        </div>
        <nav className="flex-1 flex flex-col gap-2 px-2">
          <Link href="/student/dashboard" className={cn("flex items-center gap-3 px-4 py-3 rounded-r-lg group transition-all duration-200 border-l-4", pathname === "/student/dashboard" ? "bg-primary/10 text-primary border-primary" : "text-on-surface-variant hover:bg-white/5 border-transparent hover:border-white/10")}>
            <span className="material-symbols-outlined">forum</span>
            <span className="font-label-md text-label-md">Knowledge Exchange</span>
          </Link>
          <button onClick={handleSignOut} className="flex items-center gap-3 text-on-surface-variant hover:bg-white/5 px-4 py-3 rounded-r-lg group transition-all duration-200 border-l-4 border-transparent hover:border-white/10 w-full text-left">
            <span className="material-symbols-outlined">logout</span>
            <span className="font-label-md text-label-md">Sign out</span>
          </button>
        </nav>
        <div className="px-6 mt-auto">
          <Link href="/student/ask" className="w-full bg-[#A855F7] text-white font-label-md text-label-md py-3 px-4 rounded-lg flex items-center justify-center gap-2 hover:bg-opacity-90 transition-all glow-shadow hover:scale-[1.02]">
            <span className="material-symbols-outlined">add_circle</span> Ask a Question
          </Link>
        </div>
      </aside>

      <main className="flex-1 lg:ml-64 pt-20 md:pt-8 pb-24 md:pb-8 px-4 md:px-gutter max-w-[1400px] mx-auto w-full flex flex-col xl:flex-row gap-8">
        {children}
      </main>
      
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-2 pb-safe bg-surface-container-high/80 backdrop-blur-xl border-t border-white/5 shadow-sm rounded-t-xl">
        <Link href="/student/dashboard" className="flex flex-col items-center justify-center text-primary bg-primary/10 rounded-xl px-3 py-1">
          <span className="material-symbols-outlined">forum</span>
          <span className="font-label-sm text-label-sm mt-1">Feed</span>
        </Link>
        <Link href="/student/ask" className="flex flex-col items-center justify-center text-on-surface-variant hover:bg-white/5 rounded-xl px-3 py-1">
          <span className="material-symbols-outlined text-primary">add_circle</span>
          <span className="font-label-sm text-label-sm mt-1">Ask</span>
        </Link>
      </nav>
    </div>
  );
}
