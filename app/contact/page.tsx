"use client";

import { useState } from "react";
import { Globe, MapPin, Phone } from "lucide-react";
import { ContactCard } from "@/components/ContactCard";
import { GlassCard } from "@/components/GlassCard";
import { MapCard } from "@/components/MapCard";
import { SectionHeading } from "@/components/SectionHeading";
import { useLanguage } from "@/components/ClientProviders";
import { translations } from "@/lib/translations";

type ContactFormState = "idle" | "submitting" | "success" | "error" | "missingEndpoint";

export default function ContactPage() {
  const { language } = useLanguage();
  const t = translations[language];
  const [submitState, setSubmitState] = useState<ContactFormState>("idle");

  return (
    <div>
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t.contact.eyebrow} title={t.contact.title} subtitle={t.contact.subtitle} align="center" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <ContactCard icon={Globe} title={t.contact.website} text="www.hudongpin.com" href="https://www.hudongpin.com" />
          <ContactCard icon={Phone} title={t.contact.phone} text="+852 5938 1920" href="tel:+85259381920" />
          <ContactCard icon={MapPin} title={t.contact.address} text={t.contact.addressText} />
        </div>
      </section>

      <section id="start-conversation" className="mx-auto max-w-4xl scroll-mt-28 px-4 pb-20 sm:px-6 lg:px-8">
        <GlassCard className="p-8 md:p-12">
          <h2 className="text-3xl font-black text-slate-950 dark:text-white">{t.contact.formTitle}</h2>
          <form
            className="mt-8 grid gap-5"
            onSubmit={async (event) => {
              event.preventDefault();

              const form = event.currentTarget;
              const formData = new FormData(form);
              setSubmitState("submitting");

              try {
                const response = await fetch("/api/contact/", {
                  method: "POST",
                  headers: { Accept: "application/json" },
                  body: formData
                });

                if (response.status === 503) {
                  setSubmitState("missingEndpoint");
                  return;
                }

                if (!response.ok) {
                  throw new Error("Contact form submission failed");
                }

                form.reset();
                setSubmitState("success");
              } catch {
                setSubmitState("error");
              }
            }}
          >
            <input type="hidden" name="_subject" value="New PedaNova conversation request" />
            <input className="hidden" type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <div className="grid gap-5 md:grid-cols-2">
              <label className="grid gap-2 text-sm font-bold text-slate-700 dark:text-slate-200">
                {t.contact.name}
                <input name="name" className="focus-ring rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-3 text-slate-950 outline-none transition dark:border-slate-700/80 dark:bg-slate-950/60 dark:text-white" type="text" required />
              </label>
              <label className="grid gap-2 text-sm font-bold text-slate-700 dark:text-slate-200">
                {t.contact.email}
                <input name="email" className="focus-ring rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-3 text-slate-950 outline-none transition dark:border-slate-700/80 dark:bg-slate-950/60 dark:text-white" type="email" required />
              </label>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <label className="grid gap-2 text-sm font-bold text-slate-700 dark:text-slate-200">
                {t.contact.organization}
                <input name="organization" className="focus-ring rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-3 text-slate-950 outline-none transition dark:border-slate-700/80 dark:bg-slate-950/60 dark:text-white" type="text" />
              </label>
              <label className="grid gap-2 text-sm font-bold text-slate-700 dark:text-slate-200">
                {t.contact.interest}
                <select name="interest" className="focus-ring rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-3 text-slate-950 outline-none transition dark:border-slate-700/80 dark:bg-slate-950/60 dark:text-white">
                  {t.contact.interests.map((interest) => (
                    <option key={interest}>{interest}</option>
                  ))}
                </select>
              </label>
            </div>
            <label className="grid gap-2 text-sm font-bold text-slate-700 dark:text-slate-200">
              {t.contact.message}
              <textarea name="message" className="focus-ring min-h-36 rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-3 text-slate-950 outline-none transition dark:border-slate-700/80 dark:bg-slate-950/60 dark:text-white" required />
            </label>
            <button type="submit" disabled={submitState === "submitting"} className="focus-ring rounded-full bg-slate-950 px-6 py-4 text-sm font-black text-white transition hover:-translate-y-0.5 hover:shadow-glow disabled:cursor-not-allowed disabled:opacity-70 dark:bg-white dark:text-navy">
              {submitState === "submitting" ? t.contact.sending : t.contact.submit}
            </button>
            {submitState === "success" ? <p className="rounded-2xl bg-emerald-500/10 p-4 text-sm font-bold text-emerald-700 dark:text-emerald-300">{t.contact.success}</p> : null}
            {submitState === "error" ? <p className="rounded-2xl bg-rose-500/10 p-4 text-sm font-bold text-rose-700 dark:text-rose-300">{t.contact.error}</p> : null}
            {submitState === "missingEndpoint" ? <p className="rounded-2xl bg-amber-500/10 p-4 text-sm font-bold text-amber-700 dark:text-amber-300">{t.contact.missingEndpoint}</p> : null}
          </form>
        </GlassCard>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <MapCard title={t.contact.mapTitle} address={t.contact.addressText} />
      </section>
    </div>
  );
}
