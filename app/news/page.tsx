"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowDown, BrainCircuit, Building2, CalendarDays, Globe2, GraduationCap, Handshake, MapPin, School, Sparkles } from "lucide-react";
import { CTAButton } from "@/components/CTAButton";
import { GlassCard } from "@/components/GlassCard";
import { SectionHeading } from "@/components/SectionHeading";
import { useLanguage } from "@/components/ClientProviders";
import { translations } from "@/lib/translations";
import { cn } from "@/lib/utils";

const updateVisuals = [
  {
    Icon: BrainCircuit,
    icon: "bg-cyan-100 text-cyan-700 ring-cyan-200 dark:bg-cyan-400/15 dark:text-cyan-200 dark:ring-cyan-300/20",
    band: "border-cyan-200/80 bg-cyan-50/80 dark:border-cyan-300/15 dark:bg-cyan-400/10"
  },
  {
    Icon: Building2,
    icon: "bg-slate-100 text-slate-700 ring-slate-200 dark:bg-white/10 dark:text-slate-100 dark:ring-white/15",
    band: "border-slate-200/80 bg-white/70 dark:border-slate-700/70 dark:bg-slate-950/40"
  },
  {
    Icon: GraduationCap,
    icon: "bg-emerald-100 text-emerald-700 ring-emerald-200 dark:bg-emerald-400/15 dark:text-emerald-200 dark:ring-emerald-300/20",
    band: "border-emerald-200/80 bg-emerald-50/80 dark:border-emerald-300/15 dark:bg-emerald-400/10"
  },
  {
    Icon: School,
    icon: "bg-amber-100 text-amber-700 ring-amber-200 dark:bg-amber-400/15 dark:text-amber-200 dark:ring-amber-300/20",
    band: "border-amber-200/80 bg-amber-50/80 dark:border-amber-300/15 dark:bg-amber-400/10"
  },
  {
    Icon: School,
    icon: "bg-rose-100 text-rose-700 ring-rose-200 dark:bg-rose-400/15 dark:text-rose-200 dark:ring-rose-300/20",
    band: "border-rose-200/80 bg-rose-50/80 dark:border-rose-300/15 dark:bg-rose-400/10"
  },
  {
    Icon: Handshake,
    icon: "bg-indigo-100 text-indigo-700 ring-indigo-200 dark:bg-indigo-400/15 dark:text-indigo-200 dark:ring-indigo-300/20",
    band: "border-indigo-200/80 bg-indigo-50/80 dark:border-indigo-300/15 dark:bg-indigo-400/10"
  }
] as const;

const FEATURED_UPDATE_LIMIT = 6;
const ARCHIVE_ALL_FILTER = "__all";

type NewsSummaryLink = {
  label: string;
  href: string;
};

type NewsSummaryNode = string | React.ReactElement;

function getNewsSummaryLinks(item: { summary: string }) {
  return "summaryLinks" in item ? (item.summaryLinks as readonly NewsSummaryLink[]) : undefined;
}

function renderNewsSummary(summary: string, links?: readonly NewsSummaryLink[]) {
  if (!links?.length) {
    return summary;
  }

  return links.reduce<NewsSummaryNode[]>((nodes, link, linkIndex) => {
    return nodes.flatMap((node, nodeIndex) => {
      if (typeof node !== "string") {
        return [node];
      }

      const parts = node.split(link.label);

      if (parts.length === 1) {
        return [node];
      }

      return parts.flatMap((part, partIndex) => {
        const isLastPart = partIndex === parts.length - 1;

        if (isLastPart) {
          return [part];
        }

        return [
          part,
          <a
            key={`${link.href}-${linkIndex}-${nodeIndex}-${partIndex}`}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-sky-700 underline underline-offset-4 transition hover:text-sky-900 dark:text-skybrand dark:hover:text-white"
          >
            {link.label}
          </a>
        ];
      });
    });
  }, [summary]);
}

export default function NewsPage() {
  const { language } = useLanguage();
  const t = translations[language];
  const [activeArchiveCategory, setActiveArchiveCategory] = useState(ARCHIVE_ALL_FILTER);

  const featuredUpdates = t.news.updates.slice(0, FEATURED_UPDATE_LIMIT);
  const archiveUpdates = t.news.updates;
  const archiveUpdateEntries = archiveUpdates.map((item, index) => ({
    item,
    visual: updateVisuals[index % updateVisuals.length]
  }));
  const archiveCategories = [ARCHIVE_ALL_FILTER, ...Array.from(new Set(archiveUpdates.map((item) => item.category)))];
  const selectedArchiveCategory = archiveCategories.includes(activeArchiveCategory) ? activeArchiveCategory : ARCHIVE_ALL_FILTER;
  const filteredArchiveEntries =
    selectedArchiveCategory === ARCHIVE_ALL_FILTER ? archiveUpdateEntries : archiveUpdateEntries.filter(({ item }) => item.category === selectedArchiveCategory);

  return (
    <div>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.32em] text-sky-600 dark:text-skybrand">{t.news.eyebrow}</p>
            <h1 className="max-w-4xl text-4xl font-black tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-6xl">{t.news.title}</h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">{t.news.subtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CTAButton href="/contact" variant="primary">
                {t.common.discussPartnership}
              </CTAButton>
              <a href="#news-updates" className="focus-ring inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-slate-600 transition hover:bg-white/70 hover:text-sky-700 dark:text-slate-300 dark:hover:bg-slate-900/70 dark:hover:text-skybrand">
                {t.common.learnMore}
                <ArrowDown aria-hidden className="h-4 w-4" />
              </a>
            </div>
          </div>

          <GlassCard className="overflow-hidden p-6 md:p-8">
            <div className="flex items-center gap-4">
              <span className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-[1.35rem] bg-white shadow-sm ring-1 ring-slate-200 dark:bg-slate-950 dark:ring-slate-700">
                <Image src="/assets/pedanova-mark-transparent.png" alt={t.common.brandMarkAlt} fill className="object-contain p-2" sizes="64px" priority />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold uppercase tracking-[0.28em] text-sky-600 dark:text-skybrand">{t.common.company}</p>
                <p className="mt-2 text-xl font-black text-slate-950 dark:text-white">{t.news.spotlightTitle}</p>
              </div>
            </div>
            <p className="mt-8 text-xl font-semibold leading-9 text-slate-700 dark:text-slate-200">{t.news.heroCallout}</p>
            <div className="mt-8 grid gap-3">
              {t.news.metrics.map((metric) => (
                <div key={metric.value} className="flex items-center justify-between gap-4 border-t border-slate-200/70 pt-3 dark:border-slate-700/70">
                  <span className="text-2xl font-black text-slate-950 dark:text-white">{metric.value}</span>
                  <span className="max-w-52 text-right text-sm font-semibold leading-5 text-slate-500 dark:text-slate-400">{metric.label}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="rounded-[2.5rem] bg-slate-950 p-7 text-white shadow-glass dark:bg-white dark:text-navy md:p-10">
          <div className="grid gap-7 lg:grid-cols-[auto_1fr] lg:items-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-[1.5rem] bg-cyan-300 text-slate-950 shadow-[0_18px_36px_rgba(34,211,238,0.26)]">
              <Sparkles aria-hidden className="h-9 w-9" />
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-[0.28em] text-cyan-200 dark:text-sky-700">{t.news.spotlightEyebrow}</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">{t.news.spotlightTitle}</h2>
              <p className="mt-4 max-w-5xl text-lg leading-8 text-slate-300 dark:text-slate-600">{t.news.spotlightText}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="news-updates" className="mx-auto max-w-7xl scroll-mt-0 px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t.news.updatesEyebrow} title={t.news.updatesTitle} align="center" />
        <ol className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {featuredUpdates.map((item, index) => {
            const visual = updateVisuals[index % updateVisuals.length];
            const Icon = visual.Icon;
            const summaryLinks = getNewsSummaryLinks(item);

            return (
              <li key={item.title}>
                <div className={cn("group flex h-full flex-col rounded-[1.5rem] border p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-glow sm:p-6", visual.band)}>
                  <div className="flex items-start justify-between gap-4">
                    <div className={cn("flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ring-1 transition duration-300 group-hover:scale-105", visual.icon)}>
                      <Icon aria-hidden className="h-6 w-6" />
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/70 bg-white/65 px-3 py-1 text-xs font-extrabold text-slate-500 shadow-sm backdrop-blur dark:border-slate-700/70 dark:bg-slate-950/45 dark:text-slate-300">
                        <CalendarDays aria-hidden className="h-3.5 w-3.5 shrink-0" />
                        {item.date}
                      </span>
                    </div>
                  </div>
                  <p className="mt-5 text-xs font-black uppercase tracking-[0.22em] text-sky-700 dark:text-skybrand">{item.category}</p>
                  <h3 className="mt-3 text-2xl font-black leading-tight text-slate-950 dark:text-white">{item.title}</h3>
                  <p className="mt-4 flex items-center gap-2 text-sm font-bold text-slate-500 dark:text-slate-400">
                    <MapPin aria-hidden className="h-4 w-4 shrink-0" />
                    {item.location}
                  </p>
                  <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{renderNewsSummary(item.summary, summaryLinks)}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <section id="news-archive" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="border-t border-slate-200/80 pt-12 dark:border-slate-800">
          <div className="grid gap-8 lg:grid-cols-[0.74fr_1.26fr] lg:items-start">
            <div className="lg:sticky lg:top-28">
              <SectionHeading eyebrow={t.news.archiveEyebrow} title={t.news.archiveTitle} subtitle={t.news.archiveSubtitle} compact />
              {archiveCategories.length > 2 ? (
                <div className="-mt-3 flex flex-wrap gap-2">
                  {archiveCategories.map((category) => {
                    const isActive = selectedArchiveCategory === category;

                    return (
                      <button
                        key={category}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setActiveArchiveCategory(category)}
                        className={cn(
                          "focus-ring rounded-full border px-4 py-2 text-sm font-bold transition",
                          isActive
                            ? "border-slate-950 bg-slate-950 text-white shadow-sm dark:border-white dark:bg-white dark:text-navy"
                            : "border-slate-200/80 bg-white/70 text-slate-600 hover:border-sky-300 hover:text-sky-700 dark:border-slate-700/80 dark:bg-slate-950/50 dark:text-slate-300 dark:hover:border-skybrand dark:hover:text-skybrand"
                        )}
                      >
                        {category === ARCHIVE_ALL_FILTER ? t.news.archiveAllLabel : category}
                      </button>
                    );
                  })}
                </div>
              ) : null}
            </div>

            {filteredArchiveEntries.length > 0 ? (
              <ol className="grid gap-3 lg:max-h-[44rem] lg:overflow-y-auto lg:pr-2">
                {filteredArchiveEntries.map(({ item, visual }) => {
                  const Icon = visual.Icon;
                  const summaryLinks = getNewsSummaryLinks(item);

                  return (
                    <li key={`${item.date}-${item.title}`}>
                      <article className="grid gap-4 rounded-2xl border border-slate-200/80 bg-white/75 p-4 shadow-sm backdrop-blur transition hover:border-sky-200 hover:shadow-glow md:grid-cols-[11.25rem_1fr] dark:border-slate-700/80 dark:bg-slate-950/50 dark:hover:border-skybrand/50">
                        <div className="flex flex-wrap items-center gap-2 md:flex-col md:items-start">
                          <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ring-1", visual.icon)}>
                            <Icon aria-hidden className="h-5 w-5" />
                          </span>
                          <span className="rounded-full bg-skybrand/15 px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-sky-700 dark:text-skybrand">
                            {item.category}
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/80 px-3 py-1 text-xs font-extrabold text-slate-500 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-300">
                            <CalendarDays aria-hidden className="h-3.5 w-3.5 shrink-0" />
                            {item.date}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-lg font-black leading-snug text-slate-950 dark:text-white">{item.title}</h3>
                          <p className="mt-2 flex items-center gap-2 text-sm font-bold text-slate-500 dark:text-slate-400">
                            <MapPin aria-hidden className="h-4 w-4 shrink-0" />
                            {item.location}
                          </p>
                          <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{renderNewsSummary(item.summary, summaryLinks)}</p>
                        </div>
                      </article>
                    </li>
                  );
                })}
              </ol>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white/60 p-6 text-sm font-semibold text-slate-500 dark:border-slate-700 dark:bg-slate-950/40 dark:text-slate-400">
                {t.news.archiveEmptyText}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="rounded-[2.5rem] border border-slate-200/70 bg-white/70 p-8 shadow-glass backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-950/50 md:p-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-skybrand/20 text-sky-700 ring-1 ring-skybrand/30 dark:text-skybrand">
                <Globe2 aria-hidden className="h-6 w-6" />
              </div>
              <h2 className="text-3xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl">{t.news.ctaTitle}</h2>
              <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">{t.news.ctaText}</p>
            </div>
            <CTAButton href="/contact" variant="secondary">
              {t.common.contact}
            </CTAButton>
          </div>
        </div>
      </section>
    </div>
  );
}
