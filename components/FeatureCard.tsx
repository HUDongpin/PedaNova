import { Sparkles } from "lucide-react";
import { GlassCard } from "@/components/GlassCard";
import { cn } from "@/lib/utils";

export function FeatureCard({ title, text, compact = false }: { title: string; text: string; compact?: boolean }) {
  return (
    <GlassCard className={cn("group h-full transition duration-300 hover:-translate-y-1 hover:shadow-glow", compact && "rounded-[1.35rem] p-4 sm:p-5")}>
      <div
        className={cn(
          "inline-flex items-center justify-center bg-skybrand/20 text-sky-700 ring-1 ring-skybrand/30 dark:text-skybrand",
          compact ? "mb-4 h-10 w-10 rounded-xl" : "mb-5 h-12 w-12 rounded-2xl"
        )}
      >
        <Sparkles aria-hidden className={cn("transition group-hover:rotate-12", compact ? "h-4 w-4" : "h-5 w-5")} />
      </div>
      <h3 className={cn("font-black text-slate-950 dark:text-white", compact ? "text-lg leading-snug" : "text-xl")}>{title}</h3>
      <p className={cn("text-slate-600 dark:text-slate-300", compact ? "mt-2 text-sm leading-6" : "mt-3 leading-7")}>{text}</p>
    </GlassCard>
  );
}
