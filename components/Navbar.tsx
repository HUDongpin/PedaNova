"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/components/ClientProviders";
import { LanguageToggle } from "@/components/LanguageToggle";
import { ThemeToggle } from "@/components/ThemeToggle";
import { CTAButton } from "@/components/CTAButton";
import { translations } from "@/lib/translations";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const activePathname = pathname.replace(/\/$/, "") || "/";
  const { language } = useLanguage();
  const t = translations[language].common;

  const navItems = [
    { href: "/", label: t.home },
    { href: "/gais", label: t.gais },
    { href: "/team", label: t.about },
    { href: "/news", label: t.news },
    { href: "/contact", label: t.contact }
  ];
  const activeNavClass =
    "border-transparent bg-slate-950 text-white shadow-sm dark:bg-slate-950 dark:text-white";

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/60 backdrop-blur-2xl dark:border-slate-800/80 dark:bg-navy/70">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8" aria-label="Primary">
        <Link
          href="/"
          className="focus-ring flex min-w-0 items-center gap-3 rounded-xl"
        >
          <span className="relative h-11 w-11 shrink-0 transition-transform duration-200 ease-out hover:scale-105 active:scale-[1.02] sm:h-12 sm:w-12">
            <Image src="/assets/pedanova-mark-transparent.png" alt={`${t.headerBrand} logo`} fill className="object-contain" sizes="48px" priority />
          </span>
          <span className="flex min-w-0 flex-col leading-none">
            <span className="text-lg font-black tracking-tight text-slate-950 dark:text-white sm:text-xl">{t.headerBrand}</span>
            <span className="mt-0.5 whitespace-nowrap text-[0.68rem] font-medium leading-snug tracking-normal text-slate-500 dark:text-slate-400 sm:text-xs">
              {t.headerTagline}
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 xl:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "focus-ring rounded-full border-2 px-3 py-2 text-sm font-bold transition duration-200 2xl:px-4",
                activePathname === item.href
                  ? activeNavClass
                  : "border-transparent text-slate-700 hover:bg-white/80 hover:text-slate-950 dark:text-slate-200 dark:hover:bg-slate-900/80 dark:hover:text-white"
              )}
            >
              {item.label}
            </Link>
          ))}
          <div className="ml-4">
            <CTAButton href="https://www.mais.ac" external variant="mais">
              {t.exploreMais}
            </CTAButton>
          </div>
        </div>

        <div className="hidden items-center gap-3 xl:flex">
          <LanguageToggle />
          <ThemeToggle />
        </div>

        <button
          type="button"
          className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/80 text-slate-900 shadow-sm dark:bg-slate-900/80 dark:text-white xl:hidden"
          onClick={() => setOpen((current) => !current)}
          aria-expanded={open}
          aria-label="Toggle navigation menu"
        >
          {open ? <X aria-hidden className="h-5 w-5" /> : <Menu aria-hidden className="h-5 w-5" />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-slate-200/60 bg-white/80 px-4 py-4 backdrop-blur-2xl dark:border-slate-800/80 dark:bg-navy/90 xl:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "focus-ring rounded-2xl border-2 px-4 py-3 text-sm font-bold transition duration-200",
                  activePathname === item.href
                    ? activeNavClass
                    : "border-transparent text-slate-700 hover:bg-white dark:text-slate-200 dark:hover:bg-slate-900"
                )}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <LanguageToggle />
              <ThemeToggle />
              <CTAButton href="https://www.mais.ac" external variant="mais">
                {t.exploreMais}
              </CTAButton>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
