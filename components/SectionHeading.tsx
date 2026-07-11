import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  compact = false
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  compact?: boolean;
}) {
  return (
    <div className={cn(compact ? "mb-8 max-w-4xl" : "mb-10 max-w-3xl", align === "center" && "mx-auto text-center")}>
      {eyebrow ? (
        <p className={cn("font-bold uppercase tracking-[0.32em] text-sky-600 dark:text-skybrand", compact ? "mb-2 text-xs sm:text-sm" : "mb-3 text-sm")}>{eyebrow}</p>
      ) : null}
      <h2 className={cn("font-black tracking-tight text-slate-950 dark:text-white", compact ? "mx-auto max-w-3xl text-2xl sm:text-3xl md:text-4xl" : "text-3xl sm:text-4xl md:text-5xl")}>{title}</h2>
      {subtitle ? <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">{subtitle}</p> : null}
    </div>
  );
}
