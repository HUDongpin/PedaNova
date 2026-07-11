"use client";

import { Layers3, LineChart, Workflow } from "lucide-react";
import { CTAButton } from "@/components/CTAButton";
import { FeatureCard } from "@/components/FeatureCard";
import { GlassCard } from "@/components/GlassCard";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeading } from "@/components/SectionHeading";
import { useLanguage } from "@/components/ClientProviders";
import { translations } from "@/lib/translations";

export default function ApplicationsPage() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <div>
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <GlassCard className="overflow-hidden p-8 md:p-14">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <p className="mb-5 text-sm font-bold uppercase tracking-[0.32em] text-sky-600 dark:text-skybrand">{t.applications.eyebrow}</p>
              <h1 className="hero-gradient-text animate-shimmer text-5xl font-black tracking-tight sm:text-6xl">{t.applications.title}</h1>
              <p className="mt-6 max-w-3xl text-xl font-semibold leading-9 text-slate-700 dark:text-slate-200">{t.applications.subtitle}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <CTAButton href="https://www.mais.ac" external>
                  {t.common.visitMais}
                </CTAButton>
                <CTAButton href="/contact" variant="secondary">
                  {t.common.discussPartnership}
                </CTAButton>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              <GlassCard className="p-5">
                <Workflow aria-hidden className="h-7 w-7 text-sky-700 dark:text-skybrand" />
                <p className="mt-4 text-2xl font-black">Adaptive</p>
              </GlassCard>
              <GlassCard className="p-5">
                <LineChart aria-hidden className="h-7 w-7 text-sky-700 dark:text-skybrand" />
                <p className="mt-4 text-2xl font-black">Analytics</p>
              </GlassCard>
              <GlassCard className="p-5">
                <Layers3 aria-hidden className="h-7 w-7 text-sky-700 dark:text-skybrand" />
                <p className="mt-4 text-2xl font-black">Scalable</p>
              </GlassCard>
            </div>
          </div>
        </GlassCard>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t.applications.familyEyebrow} title={t.applications.familyTitle} align="center" />
        <div className="grid gap-6 lg:grid-cols-2">
          {t.applications.products.map((product) => (
            <ProductCard key={product.name} {...product} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t.applications.engineEyebrow} title={t.applications.engineTitle} align="center" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {t.applications.layers.map((layer) => (
            <FeatureCard key={layer.title} title={layer.title} text={layer.text} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <GlassCard className="p-8 md:p-12">
          <SectionHeading eyebrow={t.applications.businessEyebrow} title={t.applications.businessTitle} />
          <div className="grid gap-4 md:grid-cols-2">
            {t.applications.revenueStreams.map((stream, index) => (
              <div key={stream} className="rounded-[1.5rem] border border-slate-200/70 bg-white/60 p-6 dark:border-slate-700/70 dark:bg-slate-950/40">
                <p className="text-sm font-black uppercase tracking-[0.25em] text-sky-600 dark:text-skybrand">0{index + 1}</p>
                <p className="mt-3 text-lg font-bold text-slate-950 dark:text-white">{stream}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-[2.5rem] bg-slate-950 p-8 text-white shadow-glass dark:bg-white dark:text-navy md:p-14">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 className="text-3xl font-black tracking-tight sm:text-5xl">{t.applications.ctaTitle}</h2>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300 dark:text-slate-600">{t.applications.ctaText}</p>
            </div>
            <CTAButton href="https://www.mais.ac" external variant="secondary">
              {t.common.visitMais}
            </CTAButton>
          </div>
        </div>
      </section>
    </div>
  );
}
