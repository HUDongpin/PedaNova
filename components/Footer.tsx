"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "@/components/ClientProviders";
import { translations } from "@/lib/translations";

const footerProductLinks = [
  { label: "MAIS", href: "https://www.mais.ac" },
  { label: "CAIS", href: "https://www.cais.hk" },
  { label: "UAIS" }
] as const;

export function Footer() {
  const { language } = useLanguage();
  const t = translations[language];
  const showEnglishWordmark = language === "en";

  return (
    <footer className="border-t border-slate-200/60 bg-white/40 backdrop-blur-xl dark:border-slate-800/80 dark:bg-navy/60">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.2fr_0.7fr_0.7fr_1fr] lg:px-8">
        <div className="sm:col-span-2 lg:col-span-1">
          {showEnglishWordmark ? (
            <div className="relative h-14 w-56">
              <Image
                src="/assets/pedanova-logo-transparent-light-text.png"
                alt={`${t.common.company} logo`}
                fill
                className="hidden object-contain object-left dark:block"
                sizes="224px"
              />
              <Image
                src="/assets/pedanova-logo-transparent-dark-text.png"
                alt={`${t.common.company} logo`}
                fill
                className="object-contain object-left dark:hidden"
                sizes="224px"
              />
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <span className="relative h-12 w-12 shrink-0">
                <Image
                  src="/assets/pedanova-mark-transparent.png"
                  alt={t.common.brandMarkAlt}
                  fill
                  className="object-contain"
                  sizes="48px"
                />
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-xl font-black text-slate-950 dark:text-white">{t.common.headerBrand}</span>
                <span className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">{t.common.headerTagline}</span>
              </span>
            </div>
          )}
          <p className="mt-5 max-w-md text-sm leading-7 text-slate-600 dark:text-slate-300">{t.home.description}</p>
        </div>

        <div>
          <h3 className="text-sm font-black tracking-normal text-slate-500 dark:text-slate-400">{t.common.company}</h3>
          <div className="mt-5 grid gap-3 text-sm font-semibold text-slate-700 dark:text-slate-300">
            <Link href="/gais" className="hover:text-sky-700 dark:hover:text-skybrand">
              {t.common.gais}
            </Link>
            <Link href="/team" className="hover:text-sky-700 dark:hover:text-skybrand">
              {t.common.about}
            </Link>
            <Link href="/news" className="hover:text-sky-700 dark:hover:text-skybrand">
              {t.common.news}
            </Link>
            <Link href="/contact" className="hover:text-sky-700 dark:hover:text-skybrand">
              {t.common.contact}
            </Link>
          </div>
        </div>

        <nav aria-label="GAIS product family" className="sm:pt-9 lg:pt-8">
          <div className="grid gap-5 text-sm font-semibold text-slate-700 dark:text-slate-300">
            {footerProductLinks.map((product) =>
              "href" in product ? (
                <a key={product.label} href={product.href} target="_blank" rel="noopener noreferrer" className="hover:text-sky-700 dark:hover:text-skybrand">
                  {product.label}
                </a>
              ) : (
                <span key={product.label}>{product.label}</span>
              )
            )}
          </div>
        </nav>

        <div className="sm:col-span-2 lg:col-span-1">
          <h3 className="text-sm font-black uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">{t.common.contact}</h3>
          <div className="mt-5 grid gap-3 text-sm text-slate-700 dark:text-slate-300">
            <a href="https://www.hudongpin.com" target="_blank" rel="noopener noreferrer" className="flex gap-2 hover:text-sky-700 dark:hover:text-skybrand">
              <Mail aria-hidden className="h-4 w-4" /> <span className="-mt-0.5">www.hudongpin.com</span>
            </a>
            <a href="tel:+85259381920" className="flex gap-2 hover:text-sky-700 dark:hover:text-skybrand">
              <Phone aria-hidden className="h-4 w-4" /> +852 5938 1920
            </a>
            <span className="flex gap-2">
              <MapPin aria-hidden className="h-4 w-4 shrink-0" /> {t.contact.addressText}
            </span>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-200/60 py-5 text-center text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
        © {new Date().getFullYear()} {t.common.company}. GAIS (General Adaptive Interactive Systems) · MAIS (Mathematic Adaptive Interactive Systems)
      </div>
    </footer>
  );
}
