"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { usePathname } from "next/navigation";

const progressRadius = 24;
const progressCircumference = 2 * Math.PI * progressRadius;

export function ScrollToTopButton() {
  const pathname = usePathname();
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => requestUpdate()) : null;

    function updateScrollProgress() {
      const scrollElement = document.documentElement;
      const scrollableDistance = scrollElement.scrollHeight - window.innerHeight;
      const nextProgress =
        scrollableDistance > 0 ? window.scrollY / scrollableDistance : 1;

      setScrollProgress(Math.min(Math.max(nextProgress, 0), 1));
      frame = 0;
    }

    function requestUpdate() {
      if (frame) {
        return;
      }

      frame = window.requestAnimationFrame(updateScrollProgress);
    }

    requestUpdate();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    window.addEventListener("load", requestUpdate);
    resizeObserver?.observe(document.body);

    return () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
      }

      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      window.removeEventListener("load", requestUpdate);
      resizeObserver?.disconnect();
    };
  }, [pathname]);

  function handleScrollToTop() {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth"
    });
  }

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={handleScrollToTop}
      className="focus-ring group fixed bottom-4 right-4 z-[60] flex h-12 w-12 items-center justify-center rounded-full transition duration-300 hover:-translate-y-0.5 hover:scale-105 hover:shadow-glow active:translate-y-0 active:scale-95 sm:bottom-6 sm:right-6 sm:h-14 sm:w-14"
    >
      <span className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-100/95 via-sky-100/85 to-white/60 shadow-[0_14px_28px_rgba(8,145,178,0.18),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl dark:from-cyan-200/95 dark:via-sky-200/85 dark:to-white/65" />
      <svg
        aria-hidden
        className="absolute inset-0 h-full w-full -rotate-90 drop-shadow-[0_0_12px_rgba(114,207,246,0.35)]"
        viewBox="0 0 56 56"
      >
        <circle
          cx="28"
          cy="28"
          fill="none"
          r={progressRadius}
          stroke="rgba(255,255,255,0.74)"
          strokeWidth="4"
        />
        <circle
          cx="28"
          cy="28"
          fill="none"
          r={progressRadius}
          stroke="currentColor"
          strokeDasharray={progressCircumference}
          strokeDashoffset={progressCircumference * (1 - scrollProgress)}
          strokeLinecap="butt"
          strokeWidth="4"
          className="text-skybrand transition-[stroke-dashoffset] duration-150 ease-out motion-reduce:transition-none"
        />
      </svg>
      <span className="absolute inset-[5px] rounded-full border border-white/75 bg-white/10 shadow-[inset_0_0_20px_rgba(255,255,255,0.38)]" />
      <ArrowUp aria-hidden strokeWidth={3.3} className="relative h-6 w-6 text-navy transition group-hover:-translate-y-0.5 sm:h-7 sm:w-7" />
    </button>
  );
}
