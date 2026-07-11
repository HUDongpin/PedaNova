import { ArrowUpRight, Boxes } from "lucide-react";
import { GlassCard } from "@/components/GlassCard";

export function ProductCard({
  name,
  full,
  status,
  features,
  href
}: {
  name: string;
  full: string;
  status: string;
  features: readonly string[];
  href?: string;
}) {
  const content = (
    <GlassCard className="group h-full transition duration-300 hover:-translate-y-1 hover:shadow-glow">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-sky-600 dark:text-skybrand">{status}</p>
          <h3 className="mt-3 text-3xl font-black text-slate-950 dark:text-white">{name}</h3>
        </div>
        <div className="rounded-2xl bg-slate-950 p-3 text-white dark:bg-white dark:text-navy">
          {href ? <ArrowUpRight aria-hidden className="h-5 w-5" /> : <Boxes aria-hidden className="h-5 w-5" />}
        </div>
      </div>
      <p className="mt-4 whitespace-pre-line text-lg font-semibold leading-8 text-slate-700 dark:text-slate-200">{full}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {features.map((feature) => (
          <span
            key={feature}
            className="rounded-full border border-slate-200/70 bg-white/60 px-3 py-1 text-xs font-semibold text-slate-600 dark:border-slate-700/70 dark:bg-slate-950/40 dark:text-slate-300"
          >
            {feature}
          </span>
        ))}
      </div>
    </GlassCard>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="block h-full">
        {content}
      </a>
    );
  }

  return content;
}
