"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/ClientProviders";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200/70 bg-white/70 text-slate-700 shadow-sm backdrop-blur-xl transition hover:-translate-y-0.5 hover:shadow-glow dark:border-slate-700/70 dark:bg-slate-900/70 dark:text-slate-100"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDark ? <Sun aria-hidden className="h-5 w-5 text-goldbrand" /> : <Moon aria-hidden className="h-5 w-5" />}
    </button>
  );
}
