"use client";

import Image from "next/image";
import { ExternalLink, GraduationCap, Linkedin } from "lucide-react";
import { GlassCard } from "@/components/GlassCard";
import { SectionHeading } from "@/components/SectionHeading";
import { TeamCard } from "@/components/TeamCard";
import { useLanguage } from "@/components/ClientProviders";
import { translations, type Language } from "@/lib/translations";

function PeterHuLogo() {
  return (
    <span
      aria-hidden="true"
      className="relative flex size-11 shrink-0 items-center justify-center rounded-full bg-slate-950 p-1 shadow-sm ring-1 ring-white/20 sm:size-12"
    >
      <span className="relative flex size-full items-center justify-center rounded-full bg-white text-slate-950 ring-1 ring-slate-200">
        <span className="absolute inset-1.5 rounded-full border-2 border-cyan-300/90" />
        <svg className="absolute inset-0 size-full" viewBox="0 0 44 44" fill="none">
          <path d="M10.5 30C16.4 18.5 23.7 27.5 32.2 14.2" stroke="#0891b2" strokeLinecap="round" strokeWidth="3" />
          <circle cx="32.2" cy="14.2" r="4.2" fill="#f59e0b" />
        </svg>
        <span className="relative text-xl font-black tracking-tight">PH</span>
      </span>
    </span>
  );
}

function FounderLinkCard({
  href,
  label,
  variant
}: {
  href: string;
  label: string;
  variant: "personal" | "scholar" | "linkedin";
}) {
  const cardClass = {
    personal:
      "bg-slate-950 text-white ring-slate-800 shadow-[inset_0_0_0_2px_rgba(255,255,255,0.08),0_14px_30px_rgba(15,23,42,0.22)] hover:bg-slate-900",
    scholar:
      "bg-[#f47b4d] text-white ring-[#e6653f] shadow-[inset_0_0_0_2px_rgba(255,255,255,0.18),0_14px_30px_rgba(244,123,77,0.24)] hover:bg-[#ef7043]",
    linkedin:
      "bg-[#58afd2] text-white ring-[#3f9fc3] shadow-[inset_0_0_0_2px_rgba(255,255,255,0.16),0_14px_30px_rgba(88,175,210,0.24)] hover:bg-[#4da6ca]"
  }[variant];

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`focus-ring group flex h-24 min-w-0 flex-1 flex-col items-center justify-center gap-1.5 rounded-2xl px-3 text-center font-black transition hover:-translate-y-0.5 ${cardClass}`}
    >
      {variant === "personal" ? (
        <PeterHuLogo />
      ) : (
        <span className="flex size-10 items-center justify-center rounded-2xl bg-white/20 text-white backdrop-blur-sm">
          {variant === "scholar" ? <GraduationCap aria-hidden className="size-6" /> : <Linkedin aria-hidden className="size-5" />}
        </span>
      )}
      <span className="text-xs leading-tight tracking-normal sm:text-[0.8rem]">{label}</span>
    </a>
  );
}

function splitFounderBio(bio: string, language: Language) {
  const delimiter = language === "en" ? "." : "。";
  const protectedBio = language === "en" ? bio.replaceAll("Dr.", "Dr__DOT__") : bio;
  const sentences = protectedBio
    .split(delimiter)
    .map((sentence) => sentence.trim())
    .filter(Boolean)
    .map((sentence) => `${sentence.replaceAll("__DOT__", ".")}${delimiter}`);
  // Anchor on "Web of Science" — a brand token that is identical across English,
  // Simplified, and Traditional copy (the Simplified→Traditional converter would
  // otherwise mangle a hardcoded Chinese anchor, e.g. 教育与教育研究 → 教育與教育研究).
  const researchSentenceIndex = sentences.findIndex((sentence) => sentence.includes("Web of Science"));
  const splitIndex = researchSentenceIndex > 0 ? researchSentenceIndex : Math.max(1, Math.ceil(sentences.length / 2));

  return [sentences.slice(0, splitIndex).join(" "), sentences.slice(splitIndex).join(" ")].filter(Boolean);
}

export default function TeamPage() {
  const { language } = useLanguage();
  const t = translations[language];
  const [founderIntro, founderFocus] = splitFounderBio(t.about.founderBio, language);

  return (
    <div>
      <section className="border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
        <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-8">
          <p className="text-xl font-semibold text-slate-950 dark:text-white">{t.about.leadershipTitle}</p>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-[#eeedef] dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:px-8">
          <div className="flex flex-col justify-center py-12 sm:py-16 lg:min-h-[430px] lg:py-20">
            <h1 className="text-5xl font-semibold leading-[1.05] tracking-normal text-slate-900 dark:text-white sm:text-6xl">{t.about.founderName}</h1>
            <p className="mt-4 text-3xl font-normal leading-tight text-slate-700 dark:text-slate-300 sm:text-4xl">{t.about.founderRole}</p>
          </div>
          <div className="relative min-h-[330px] sm:min-h-[420px] lg:min-h-[430px]">
            <Image
              src="/assets/dr-peter-hu-profile.png"
              alt="Dr. Peter HU Dongpin portrait"
              fill
              className="object-contain object-bottom"
              sizes="(min-width: 1024px) 50vw, 100vw"
              priority
            />
          </div>
        </div>
      </section>

      <section className="bg-white dark:bg-slate-950">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
            <div className="grid gap-6">
              <p className="text-xl leading-9 text-slate-700 dark:text-slate-300">{founderIntro}</p>
              <div className="grid gap-3 sm:grid-cols-3">
                <FounderLinkCard href="https://www.hudongpin.com" label={t.about.personalWebsite} variant="personal" />
                <FounderLinkCard href="https://scholar.google.com/citations?user=hfzI-YMAAAAJ&hl=en" label={t.about.scholar} variant="scholar" />
                <FounderLinkCard href="https://www.linkedin.com/in/dr-peter-dongpin-hu-30827588/" label={t.about.linkedin} variant="linkedin" />
              </div>
            </div>
            <div className="grid gap-6">
              {founderFocus ? <p className="text-xl leading-9 text-slate-700 dark:text-slate-300">{founderFocus}</p> : null}
              <p className="text-xl leading-9 text-slate-700 dark:text-slate-300">{t.about.founderEducation}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.32em] text-sky-600 dark:text-skybrand">{t.about.eyebrow}</p>
          <h2 className="text-3xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl md:text-5xl">{t.about.title}</h2>
          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">{t.about.description}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t.about.teamEyebrow} title={t.about.teamTitle} align="center" />
        <div className="grid gap-5 lg:grid-cols-3">
          {t.about.team.map((member) => (
            <TeamCard key={member.name} {...member} variant="team" />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t.about.advisorsEyebrow} title={t.about.advisorsTitle} align="center" />
        <div className="grid gap-5 lg:grid-cols-3">
          {t.about.advisors.map((advisor) => (
            <TeamCard key={advisor.name} {...advisor} variant="advisor" />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <GlassCard className="p-6 md:p-9">
          <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.26em] text-sky-600 dark:text-skybrand">{t.about.philosophyEyebrow}</p>
              <h2 className="mt-3 text-2xl font-black text-slate-950 dark:text-white sm:text-4xl">{t.about.philosophyTitle}</h2>
            </div>
            <p className="text-lg font-semibold leading-8 text-slate-700 dark:text-slate-200">{t.about.philosophyText}</p>
          </div>
        </GlassCard>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
        <a
          href="https://www.hudongpin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring inline-flex items-center gap-2 rounded-full text-sm font-bold text-sky-700 hover:text-sky-900 dark:text-skybrand dark:hover:text-white"
        >
          {t.about.founderMoreLink}
          <ExternalLink aria-hidden className="h-4 w-4" />
        </a>
      </section>
    </div>
  );
}
