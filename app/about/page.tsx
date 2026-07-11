"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function AboutRedirectPage() {
  useEffect(() => {
    window.location.replace("/team/");
  }, []);

  return (
    <main className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 lg:px-8">
      <p className="text-sm font-bold uppercase tracking-[0.28em] text-sky-600 dark:text-skybrand">Page Moved</p>
      <h1 className="mt-4 text-3xl font-black text-slate-950 dark:text-white">This page is now the Team page.</h1>
      <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-300">You are being redirected to the updated Team page.</p>
      <Link href="/team" className="focus-ring mt-8 inline-flex rounded-full bg-slate-950 px-6 py-3 text-sm font-bold text-white dark:bg-white dark:text-navy">
        Go to Team
      </Link>
    </main>
  );
}
