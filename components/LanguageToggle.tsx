"use client";

import { useLanguage } from "@/components/ClientProviders";
import type { Language } from "@/lib/translations";
import { cn } from "@/lib/utils";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();
  const options: Array<{ value: Language; label: string }> = [
    { value: "en", label: "ENG" },
    { value: "zhHant", label: "繁" },
    { value: "zh", label: "简" }
  ];

  return (
    <div className="flex h-12 items-center rounded-full border border-slate-200/80 bg-white/95 p-1 shadow-[0_14px_30px_rgba(15,23,42,0.14)] ring-1 ring-white/80 backdrop-blur-xl dark:border-slate-700/80 dark:bg-slate-900/90 dark:ring-slate-800">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => setLanguage(option.value)}
          className={cn(
            "focus-ring flex h-10 min-w-[3.35rem] items-center justify-center rounded-full px-3 text-base font-black tracking-normal transition sm:min-w-[3.8rem] sm:px-4",
            language === option.value
              ? "bg-cyan-300 text-slate-950 shadow-[0_10px_18px_rgba(34,211,238,0.32)]"
              : "text-slate-500 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          )}
          aria-pressed={language === option.value}
          aria-label={`Switch language to ${option.label}`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
