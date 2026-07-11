import type { LucideIcon } from "lucide-react";
import { GlassCard } from "@/components/GlassCard";

export function ContactCard({ icon: Icon, title, text, href }: { icon: LucideIcon; title: string; text: string; href?: string }) {
  const inner = (
    <GlassCard className="h-full transition duration-300 hover:-translate-y-1 hover:shadow-glow">
      <Icon aria-hidden className="h-6 w-6 text-sky-700 dark:text-skybrand" />
      <p className="mt-5 text-sm font-bold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">{title}</p>
      <p className="mt-3 text-lg font-bold text-slate-950 dark:text-white">{text}</p>
    </GlassCard>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="block h-full">
        {inner}
      </a>
    );
  }

  return inner;
}
