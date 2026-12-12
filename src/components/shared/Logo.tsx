import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({
  href = "/",
  className,
  inverted = false,
}: {
  href?: string;
  className?: string;
  inverted?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        className,
      )}
      aria-label="VIT.alumni home"
    >
      <span
        className={cn(
          "flex h-9 w-9 items-center justify-center rounded-lg",
          inverted ? "bg-white/15 text-white" : "bg-primary text-primary-foreground",
        )}
      >
        <GraduationCap className="h-5 w-5" aria-hidden />
      </span>
      <span
        className={cn(
          "font-display text-lg font-bold tracking-tight",
          inverted ? "text-white" : "text-foreground",
        )}
      >
        VIT<span className={inverted ? "text-white/70" : "text-primary"}>.alumni</span>
      </span>
    </Link>
  );
}
