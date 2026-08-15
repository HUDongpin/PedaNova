"use client";

import Image from "next/image";
import { ArrowDown, BarChart3, MessageSquareText, Network, Route, Shapes, Trophy } from "lucide-react";
import { CTAButton } from "@/components/CTAButton";
import { FeatureCard } from "@/components/FeatureCard";
import { GlassCard } from "@/components/GlassCard";
import { SectionHeading } from "@/components/SectionHeading";
import { useLanguage } from "@/components/ClientProviders";
import { translations } from "@/lib/translations";
import { cn } from "@/lib/utils";

const gaisProductLogos = {
  MAIS: {
    src: "/assets/mais-logo.svg",
    alt: "MAIS Mathematics Adaptive Interactive System logo"
  },
  SAIS: {
    src: "/assets/sais-logo.svg",
    alt: "SAIS Science Adaptive Interactive System logo"
  },
  CAIS: {
    src: "/assets/cais-logo.svg",
    alt: "CAIS Chinese Adaptive Interactive System logo"
  },
  EAIS: {
    src: "/assets/eais-logo.svg",
    alt: "EAIS English Adaptive Interactive System logo"
  }
} as const;

const layerVisuals = [
  {
    Icon: Network,
    accent: "bg-cyan-100 text-cyan-700 ring-cyan-200 dark:bg-cyan-400/15 dark:text-cyan-200 dark:ring-cyan-300/20",
    band: "border-cyan-200/80 bg-cyan-50/80 dark:border-cyan-300/15 dark:bg-cyan-400/10",
    bar: "bg-cyan-500"
  },
  {
    Icon: Route,
    accent: "bg-emerald-100 text-emerald-700 ring-emerald-200 dark:bg-emerald-400/15 dark:text-emerald-200 dark:ring-emerald-300/20",
    band: "border-emerald-200/80 bg-emerald-50/80 dark:border-emerald-300/15 dark:bg-emerald-400/10",
    bar: "bg-emerald-500"
  },
  {
    Icon: Shapes,
    accent: "bg-amber-100 text-amber-700 ring-amber-200 dark:bg-amber-400/15 dark:text-amber-200 dark:ring-amber-300/20",
    band: "border-amber-200/80 bg-amber-50/80 dark:border-amber-300/15 dark:bg-amber-400/10",
    bar: "bg-amber-500"
  },
  {
    Icon: MessageSquareText,
    accent: "bg-rose-100 text-rose-700 ring-rose-200 dark:bg-rose-400/15 dark:text-rose-200 dark:ring-rose-300/20",
    band: "border-rose-200/80 bg-rose-50/80 dark:border-rose-300/15 dark:bg-rose-400/10",
    bar: "bg-rose-500"
  },
  {
    Icon: BarChart3,
    accent: "bg-indigo-100 text-indigo-700 ring-indigo-200 dark:bg-indigo-400/15 dark:text-indigo-200 dark:ring-indigo-300/20",
    band: "border-indigo-200/80 bg-indigo-50/80 dark:border-indigo-300/15 dark:bg-indigo-400/10",
    bar: "bg-indigo-500"
  },
  {
    Icon: Trophy,
    accent: "bg-lime-100 text-lime-700 ring-lime-200 dark:bg-lime-400/15 dark:text-lime-200 dark:ring-lime-300/20",
    band: "border-lime-200/80 bg-lime-50/80 dark:border-lime-300/15 dark:bg-lime-400/10",
    bar: "bg-lime-500"
  }
] as const;

export default function GaisPage() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <div>
      <section id="gais" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <GlassCard className="overflow-hidden rounded-[1.75rem] p-6 md:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.32em] text-sky-600 dark:text-skybrand">{t.home.gaisEyebrow}</p>
              <h1 className="text-4xl font-black tracking-tight text-slate-950 dark:text-white sm:text-5xl">
                {t.home.gaisTitle}
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">{t.home.gaisText}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#gais-capabilities" className="focus-ring inline-flex items-center gap-2 rounded-full text-sm font-bold text-slate-500 transition hover:text-sky-700 dark:text-slate-400 dark:hover:text-skybrand">
                  {t.common.learnMore}
                  <ArrowDown aria-hidden className="h-4 w-4" />
                </a>
                <CTAButton href="https://www.mais.ac" external variant="mais">
                  {t.common.exploreMais}
                </CTAButton>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {t.applications.products.map((product) => {
                const logo = gaisProductLogos[product.name as keyof typeof gaisProductLogos];
                const productHref = "href" in product ? product.href : undefined;
                const productCardClassName =
                  "block rounded-[1.35rem] border border-slate-200/70 bg-white/60 p-4 dark:border-slate-700/70 dark:bg-slate-950/40" +
                  (productHref ? " focus-ring transition duration-300 hover:-translate-y-0.5 hover:shadow-glow" : "");
                const productCardContent = (
                  <>
                    <div className="flex min-w-0 items-center gap-3">
                      {logo ? (
                        <Image src={logo.src} alt={logo.alt} width={96} height={96} className="h-14 w-14 shrink-0 rounded-[1rem] object-contain shadow-sm" />
                      ) : null}
                      <div className="min-w-0">
                        <p className="text-2xl font-black leading-none text-slate-950 dark:text-white">{product.name}</p>
                        <p className="mt-2 whitespace-pre-line text-sm font-bold leading-6 text-slate-600 dark:text-slate-300">{product.full}</p>
                      </div>
                    </div>
                    <p className="mt-3 text-sm font-semibold text-slate-500 dark:text-slate-400">{product.status}</p>
                  </>
                );

                return productHref ? (
                  <a key={product.name} href={productHref} target="_blank" rel="noopener noreferrer" aria-label={`Open ${product.name} website`} className={productCardClassName}>
                    {productCardContent}
                  </a>
                ) : (
                  <div key={product.name} className={productCardClassName}>
                    {productCardContent}
                  </div>
                );
              })}
            </div>
          </div>
        </GlassCard>
      </section>

      <section aria-label="PedaNova promotion video" className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <p className="mb-4 text-center text-xs font-bold uppercase tracking-[0.32em] text-sky-600 dark:text-skybrand sm:text-sm">{t.home.promotionVideoEyebrow}</p>
        <div className="overflow-hidden rounded-[1.75rem] border border-slate-200/70 bg-white/65 shadow-glass dark:border-slate-700/70 dark:bg-slate-950/50">
          <div className="relative aspect-video">
            <iframe
              className="absolute inset-0 h-full w-full"
              src="https://www.youtube.com/embed/eFy-TE2ZGTk"
              title="PedaNova promotion video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <section id="gais-capabilities" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto mb-8 max-w-4xl text-center">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.32em] text-sky-600 dark:text-skybrand sm:text-sm">{t.home.featuresEyebrow}</p>
          <h2 className="mx-auto max-w-3xl text-2xl font-black tracking-tight text-slate-950 dark:text-white sm:text-3xl md:text-4xl">{t.home.featuresTitle}</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4 xl:gap-5">
          {t.home.features.map((feature) => (
            <FeatureCard key={feature.title} title={feature.title} text={feature.text} compact />
          ))}
        </div>
      </section>

      <section id="gais-engine" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <SectionHeading eyebrow={t.applications.engineEyebrow} title={t.applications.engineTitle} align="center" compact />
        <div className="overflow-hidden rounded-[2rem] border border-slate-200/70 bg-slate-950 p-5 shadow-glass dark:border-slate-700/70 dark:bg-white sm:p-6 lg:p-7">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6" aria-hidden="true">
            {t.applications.layers.map((layer, index) => {
              const visual = layerVisuals[index % layerVisuals.length];

              return (
                <div key={layer.title} className="rounded-[1.1rem] bg-white/[0.07] p-3 ring-1 ring-white/10 dark:bg-slate-950/[0.04] dark:ring-slate-950/10">
                  <span className={cn("block h-1.5 rounded-full", visual.bar)} />
                  <div className="mt-3 flex items-start gap-2.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-xs font-black text-slate-950 shadow-sm dark:bg-slate-950 dark:text-white">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-xs font-bold leading-4 text-slate-200 dark:text-slate-700">{layer.title}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <ol className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3 xl:gap-5">
          {t.applications.layers.map((layer, index) => {
            const visual = layerVisuals[index % layerVisuals.length];
            const Icon = visual.Icon;

            return (
              <li key={layer.title}>
                <div className={cn("group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-glow sm:p-6", visual.band)}>
                  <span className={cn("absolute inset-x-0 top-0 h-1.5", visual.bar)} aria-hidden />
                  <div className="flex items-start gap-4">
                    <div className={cn("flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ring-1 transition duration-300 group-hover:scale-105", visual.accent)}>
                      <Icon aria-hidden className="h-6 w-6" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-black uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
                        Layer {String(index + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-2 text-xl font-black leading-tight text-slate-950 dark:text-white sm:text-2xl">{layer.title}</h3>
                    </div>
                  </div>
                  <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{layer.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <GlassCard className="p-8 md:p-12">
          <SectionHeading eyebrow={t.applications.businessEyebrow} title={t.applications.businessTitle} />
          <div className="grid gap-4 md:grid-cols-2">
            {t.applications.revenueStreams.map((stream, index) => (
              <div key={stream} className="h-full rounded-[1.5rem] border border-slate-200/70 bg-white/60 p-6 transition duration-300 hover:-translate-y-1 hover:shadow-glow dark:border-slate-700/70 dark:bg-slate-950/40">
                <p className="text-sm font-black uppercase tracking-[0.25em] text-sky-600 dark:text-skybrand">0{index + 1}</p>
                <p className="mt-3 text-lg font-bold text-slate-950 dark:text-white">{stream}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2.5rem] border border-cyan-200/90 bg-gradient-to-br from-white via-cyan-50/80 to-sky-50/80 p-6 shadow-glass dark:border-cyan-300/20 dark:from-slate-950/80 dark:via-cyan-950/25 dark:to-slate-900/90 sm:p-8 md:p-10 lg:p-12">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_9rem] lg:items-start">
            <div>
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.32em] text-sky-600 dark:text-skybrand">{t.applications.marketPlanEyebrow}</p>
              <h2 className="max-w-3xl text-3xl font-black leading-tight tracking-tight text-slate-950 dark:text-white sm:text-4xl md:text-5xl">
                {t.applications.marketPlanTitle}
              </h2>
              <p className="mt-5 max-w-3xl text-base font-semibold leading-7 text-slate-600 dark:text-slate-300 sm:text-lg sm:leading-8">
                {t.applications.marketPlanText}
              </p>
            </div>
            <div className="w-32 rounded-[1.5rem] border border-white/80 bg-white/80 p-5 text-center shadow-sm dark:border-slate-700/70 dark:bg-slate-950/50 lg:justify-self-end">
              <p className="text-5xl font-black leading-none text-cyan-700 dark:text-cyan-200">{t.applications.marketPlanBadgeNumber}</p>
              <p className="mt-2 text-xs font-black uppercase tracking-[0.28em] text-slate-500 dark:text-slate-300">{t.applications.marketPlanBadgeLabel}</p>
            </div>
          </div>

          <p className="mt-10 text-sm font-black uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">
            {t.applications.marketPlanMarketsLabel}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            {t.applications.marketPlanMarkets.map((market) => (
              <span key={market.name} className="inline-flex items-center gap-2 rounded-full border border-cyan-200/90 bg-white/80 px-4 py-2 text-sm font-bold text-slate-700 shadow-sm dark:border-cyan-300/20 dark:bg-slate-950/50 dark:text-white sm:text-base">
                <span aria-hidden className="text-lg leading-none">
                  {market.flag}
                </span>
                <span>{market.name}</span>
              </span>
            ))}
          </div>

          <ol className="mt-10 grid gap-4 lg:grid-cols-2">
            {t.applications.marketPlanNotes.map((note, index) => (
              <li key={note.title} className="h-full rounded-[1.5rem] bg-white/75 p-6 shadow-sm ring-1 ring-slate-200/70 dark:bg-slate-950/50 dark:ring-slate-700/70 sm:p-7">
                <p className={cn("text-sm font-black uppercase tracking-[0.25em]", index === 0 ? "text-cyan-700 dark:text-cyan-200" : "text-indigo-600 dark:text-indigo-300")}>
                  {note.number}
                </p>
                <h3 className="mt-4 text-lg font-bold leading-7 text-slate-950 dark:text-white sm:text-xl">{note.title}</h3>
                <p className="mt-4 text-base font-semibold leading-7 text-slate-600 dark:text-slate-300">{note.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-[2.5rem] bg-slate-950 p-8 text-white shadow-glass dark:bg-white dark:text-navy md:p-14">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 className="text-3xl font-black tracking-tight sm:text-5xl">{t.applications.ctaTitle}</h2>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300 dark:text-slate-600">{t.applications.ctaText}</p>
            </div>
            <CTAButton href="https://www.mais.ac" external variant="mais">
              {t.common.exploreMais}
            </CTAButton>
          </div>
        </div>
      </section>
    </div>
  );
}
