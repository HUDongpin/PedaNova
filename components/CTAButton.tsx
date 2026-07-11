import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function CTAButton({
  href,
  children,
  variant = "primary",
  external = false,
  size = "default"
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "mais";
  external?: boolean;
  size?: "default" | "sm";
}) {
  const className = cn(
    "focus-ring inline-flex items-center justify-center rounded-full font-bold transition hover:-translate-y-0.5",
    size === "sm" ? "gap-1.5 px-3.5 py-2.5 text-xs" : "gap-2 px-5 py-3 text-sm",
    variant === "primary" && "bg-slate-950 text-white shadow-glass hover:shadow-glow dark:bg-white dark:text-navy",
    variant === "mais" && "bg-[#1fcdeb] text-slate-950 shadow-[0_18px_42px_rgba(31,205,235,0.28)] hover:bg-[#18bdd9] hover:shadow-[0_20px_48px_rgba(31,205,235,0.34)] dark:bg-[#1fcdeb] dark:text-navy dark:hover:bg-[#18bdd9]",
    variant === "secondary" && "border border-slate-200/70 bg-white/70 text-slate-950 shadow-sm backdrop-blur-xl hover:shadow-glow dark:border-slate-700/70 dark:bg-slate-900/70 dark:text-white",
    variant === "ghost" && "text-slate-700 hover:bg-white/70 dark:text-slate-200 dark:hover:bg-slate-900/70"
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
        <ArrowUpRight aria-hidden className={size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4"} />
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
