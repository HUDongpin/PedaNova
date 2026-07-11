"use client";

import Image from "next/image";
import type { ComponentType, SVGProps } from "react";
import { ArrowDown } from "lucide-react";
import { CTAButton } from "@/components/CTAButton";
import { GlassCard } from "@/components/GlassCard";
import { SectionHeading } from "@/components/SectionHeading";
import { StatCard } from "@/components/StatCard";
import { useLanguage } from "@/components/ClientProviders";
import { translations } from "@/lib/translations";

type BrandIconProps = SVGProps<SVGSVGElement>;

function PedaBookIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" {...props}>
      <path d="M5.7 9.4c3.7-2 7.5-1.2 10.3 2.2v13.1c-3.2-3-6.7-3.6-10.3-1.3v-14Z" className="stroke-white dark:stroke-[#72cff6]" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M26.3 9.4c-3.7-2-7.5-1.2-10.3 2.2v13.1c3.2-3 6.7-3.6 10.3-1.3v-14Z" className="stroke-white dark:stroke-[#72cff6]" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 11.8v15" className="stroke-white dark:stroke-[#a78bfa]" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}

function NovaStarIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" {...props}>
      <path d="M16 4.5 19 12l7.5 3-7.5 3-3 7.5-3-7.5-7.5-3 7.5-3 3-7.5Z" className="stroke-white dark:stroke-[#ffcc18]" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 12.3c.7 1.3 1.4 2 2.7 2.7-1.3.7-2 1.4-2.7 2.7-.7-1.3-1.4-2-2.7-2.7 1.3-.7 2-1.4 2.7-2.7Z" className="fill-white dark:fill-[#72cff6]" />
    </svg>
  );
}

function PedaNovaIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" {...props}>
      <path d="M4.9 10.4c3.7-2 7.5-1 10.5 2.5v12c-3.2-3-6.9-3.6-10.5-1.3V10.4Z" className="stroke-white dark:stroke-[#72cff6]" strokeWidth="2.9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M27.1 10.4c-3.7-2-7.5-1-10.5 2.5v12c3.2-3 6.9-3.6 10.5-1.3V10.4Z" className="stroke-white dark:stroke-[#72cff6]" strokeWidth="2.9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 13.2v13.6" className="stroke-white dark:stroke-[#a78bfa]" strokeWidth="3" strokeLinecap="round" />
      <path d="M23.2 3.9 25 8.4l4.6 1.8-4.6 1.8-1.8 4.6-1.8-4.6-4.6-1.8 4.6-1.8 1.8-4.5Z" className="stroke-white dark:stroke-[#ffcc18]" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const brandIcons = [PedaBookIcon, NovaStarIcon, PedaNovaIcon];

export default function HomePage() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <div>
      <section className="mx-auto grid min-h-[calc(100vh-78px)] max-w-7xl items-center gap-10 px-4 py-20 text-center sm:px-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-12 lg:px-8 lg:text-left xl:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="mx-auto max-w-4xl animate-fadeUp lg:mx-0 lg:pl-8 xl:pl-10">
          <p className="mb-5 inline-flex rounded-full border border-skybrand/30 bg-skybrand/10 px-4 py-2 text-sm font-bold uppercase tracking-[0.25em] text-sky-700 dark:text-skybrand">
            {t.home.eyebrow}
          </p>
          <h1 className="hero-gradient-text animate-shimmer whitespace-nowrap text-[2rem] font-black tracking-normal sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl 2xl:text-7xl">
            {t.home.title}
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-xl font-semibold leading-9 text-slate-700 dark:text-slate-200 lg:mx-0">{t.home.subtitle}</p>
          <p className="mx-auto mt-5 max-w-4xl text-lg leading-8 text-slate-600 dark:text-slate-300 lg:mx-0">{t.home.description}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
            <CTAButton href="https://www.mais.ac" external variant="mais">
              {t.common.exploreMais}
            </CTAButton>
            <CTAButton href="/contact" variant="ghost">
              {t.common.contactInvestment}
            </CTAButton>
          </div>
          <a href="#brand" className="focus-ring mt-12 inline-flex items-center gap-2 rounded-full text-sm font-bold text-slate-500 transition hover:text-sky-700 dark:text-slate-400 dark:hover:text-skybrand">
            {t.common.learnMore}
            <ArrowDown aria-hidden className="h-4 w-4" />
          </a>
        </div>

        <aside
          aria-label={t.home.sidePanelEyebrow}
          className="relative mx-auto w-full max-w-[21rem] animate-fadeUp lg:mx-0 lg:max-w-none lg:justify-self-end lg:pl-8 xl:pl-10"
          style={{ animationDelay: "120ms" }}
        >
          <GlassCard className="relative overflow-hidden rounded-[1.75rem] p-4 sm:p-5">
            <div className="absolute right-8 top-8 h-20 w-20 rounded-full bg-skybrand/20 blur-2xl" />
            <div className="absolute bottom-14 left-10 h-24 w-24 rounded-full bg-lavender/20 blur-2xl" />
            <div className="relative flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left lg:flex-col lg:items-stretch">
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-[1.45rem] bg-white/70 p-3 shadow-glass dark:bg-slate-950/50 sm:h-28 sm:w-28 sm:rounded-[1.65rem] lg:mx-auto lg:h-24 lg:w-24">
                <Image
                  src="/assets/pedanova-mark-transparent.png"
                  alt={t.common.brandMarkAlt}
                  width={200}
                  height={200}
                  className="h-16 w-16 animate-float object-contain sm:h-20 sm:w-20 lg:h-[4.5rem] lg:w-[4.5rem]"
                  priority
                />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-sky-600 dark:text-skybrand">{t.home.sidePanelEyebrow}</p>
                <p className="mt-2 text-sm font-semibold leading-6 text-slate-600 dark:text-slate-300">{t.home.sidePanelTitle}</p>
              </div>
            </div>
            <div className="relative mt-4">
              {t.home.heroStats.map((stat) => (
                <StatCard key={stat.value} value={stat.value} label={stat.label} />
              ))}
            </div>
          </GlassCard>
        </aside>
      </section>

      <section id="brand" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t.home.brandEyebrow} title={t.home.brandTitle} subtitle={t.home.brandSubtitle} align="center" />
        <div className="grid gap-6 md:grid-cols-3">
          {t.home.brandCards.map((card, index) => (
            <BrandCard key={card.title} title={card.title} text={card.text} Icon={brandIcons[index] ?? PedaNovaIcon} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <GlassCard className="grid gap-10 p-8 md:grid-cols-[0.8fr_1.2fr] md:p-12">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.32em] text-sky-600 dark:text-skybrand">{t.home.audienceEyebrow}</p>
            <h2 className="text-3xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl">{t.home.audienceTitle}</h2>
          </div>
          <p className="text-xl font-semibold leading-9 text-slate-700 dark:text-slate-200">{t.home.audienceText}</p>
        </GlassCard>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-[2.5rem] bg-slate-950 p-8 text-white shadow-glass dark:bg-white dark:text-navy md:p-14">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 className="text-3xl font-black tracking-tight sm:text-5xl">{t.home.ctaTitle}</h2>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300 dark:text-slate-600">{t.home.ctaText}</p>
            </div>
            <CTAButton href="/contact" variant="secondary">
              {t.common.discussPartnership}
            </CTAButton>
          </div>
        </div>
      </section>
    </div>
  );
}

function BrandCard({ title, text, Icon }: { title: string; text: string; Icon: ComponentType<BrandIconProps> }) {
  return (
    <GlassCard className="transition duration-300 hover:-translate-y-1 hover:shadow-glow">
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 p-2 text-white shadow-sm dark:bg-white dark:text-navy">
        <Icon aria-hidden className="h-8 w-8" />
      </div>
      <h3 className="text-2xl font-black text-slate-950 dark:text-white">{title}</h3>
      <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">{text}</p>
    </GlassCard>
  );
}
