# PedaNova Ed-Tech — Bug Report

**Date:** 2026-07-18
**Reviewer:** Claude (automated exhaustive bug-detection & fix pass)
**Branch:** `main` (worktree clean at start; commit `9441fd1`)
**Stack:** Next.js 15.5.18 (App Router) · React 19 · TypeScript 5.9 (strict) · Tailwind 3.4 · Vercel Analytics · Resend (contact email)

---

## 1. Methodology

An exhaustive pass was performed combining **static analysis** and **runtime verification**:

1. **Full source read** — every file under `app/`, `components/`, `lib/`, plus config (`next.config.ts`, `tsconfig.json`, `tailwind.config.ts`, `package.json`) and the `scripts/` audit tooling.
2. **Compile/build gates** — `npm run type-check` (tsc `--noEmit`) and `next build` (production, isolated dist dir) run before and after fixes.
3. **Asset integrity** — every `/assets/*` path referenced in source cross-checked against `public/assets/` (no broken references found).
4. **Runtime testing in a real browser** — dev server driven through every route (`/`, `/gais`, `/team`, `/news`, `/contact`, `/applications`, `/about`) in all three languages (EN / 繁 / 简) and both themes; console watched for errors/hydration warnings; contact form submitted; news filter, language toggle, theme toggle, and `/about` redirect exercised.
5. **Targeted reproduction** — the founder-bio split and the contact-API redirect were each reproduced in isolation (Node script / `curl`) to confirm root cause before fixing.

**Result:** 7 bugs found and **fixed** (Bug 7 fixed after the owner supplied the correct LinkedIn URL); 4 additional findings **reported** for owner decision (they involve product/content choices or minor polish). Zero console errors or hydration warnings were observed on any page.

---

## 2. Summary

| # | Severity | Area | Issue | Status |
|---|----------|------|-------|--------|
| 1 | **Medium** | i18n / `app/team/page.tsx` | Founder bio splits at the wrong point in **Traditional Chinese** | ✅ Fixed |
| 2 | **Medium** | UX / `app/layout.tsx` + `ClientProviders` | Flash of wrong theme/language (FOUC) on every load | ✅ Fixed |
| 3 | **Medium** | Data flow / `app/contact/page.tsx` | Contact form POST triggers a 308 redirect on every submit | ✅ Fixed |
| 4 | **Medium** | Content / `app/team/page.tsx` | "Personal Website" link points to the company site, not the founder's | ✅ Fixed |
| 5 | **Low** | Copy / `components/Footer.tsx` | Typo + acronym-expansion inconsistency in footer | ✅ Fixed |
| 6 | **Low** | Robustness / `app/gais/page.tsx` | Unguarded product-logo lookup can crash if data changes | ✅ Fixed (defensive) |
| 7 | **Medium** | Content / `app/team/page.tsx` | "LinkedIn" link points to generic `/feed/`, not a profile | ✅ Fixed |
| 8 | **Low** | Architecture / `app/applications/` | `/applications` route is orphaned (no nav/footer link) | 📋 Reported |
| 9 | **Low** | Copy / `lib/translations.ts` | "System" vs "Systems" naming inconsistency | 📋 Reported |
| 10 | **Low** | UX / `components/ScrollToTopButton.tsx` | Back-to-top button always visible, even at page top | 📋 Reported |
| 11 | **Info** | Cleanup / `app/contact/page.tsx` | Unused `_subject` honeypot-era hidden field | 📋 Reported |

---

## 3. Fixed bugs (detailed)

### Bug 1 — Founder bio splits at the wrong point in Traditional Chinese *(Medium)*

**File:** `app/team/page.tsx` — `splitFounderBio()` (line 77)

**Symptom.** The founder biography is meant to break into two paragraphs (a short intro on the left, the "…publishes research papers…/Web of Science" sentence onward on the right). This works in English and **Simplified** Chinese, but in **Traditional** Chinese the split lands at an arbitrary midpoint instead — the left column swells to three sentences and the right column starts on the wrong sentence.

**Root cause.** The split anchor was a hardcoded **Simplified** string:

```ts
sentence.includes("Web of Science 教育与教育研究领域排名前 10")
```

Traditional content is produced at runtime by `toTraditionalContent()` (`lib/translations.ts`), which converts characters (`与→與`, `领→領`, …). So the anchor becomes `教育與教育研究領域…` in the actual text and the Simplified literal never matches → `findIndex` returns `-1` → the code falls back to `Math.ceil(sentences.length / 2)`.

**Evidence (isolated reproduction against the real conversion map + bios):**

| Language | `researchSentenceIndex` | `splitIndex` | Result |
|----------|------------------------|-------------|--------|
| English | 2 | 2 | intro = 2 sentences ✓ |
| Simplified (`zh`) | 1 | 1 | intro = 1 sentence ✓ |
| Traditional (`zhHant`) | **−1** | **3** (midpoint fallback) | intro = 3 sentences ✗ |

**Fix.** Anchor on the brand token `"Web of Science"`, which is Latin text and therefore identical across all three locales (it survives Simplified→Traditional conversion) and appears in exactly the target sentence in each:

```ts
const researchSentenceIndex = sentences.findIndex((sentence) => sentence.includes("Web of Science"));
```

**Verified.** After the fix, Traditional renders `researchSentenceIndex = 1`, intro = the single sentence `胡冬品博士負責產品設計與開發。`, and the right column starts at `胡冬品博士在 Web of Science …` — identical structure to Simplified. English is unchanged (still index 2). Confirmed live in the browser at `zh-Hant`.

---

### Bug 2 — Flash of wrong theme / language on load (FOUC) *(Medium)*

**Files:** `app/layout.tsx` (line 31), `components/ClientProviders.tsx` (line 55)

**Symptom.** A returning **dark-mode** visitor (or a visitor whose OS prefers dark) sees a white flash on every full page load before the page turns dark; a non-English visitor briefly gets `<html lang="en">`. The server always emits `<html lang="en">` with no `dark` class, and `ClientProviders` only applies the stored theme/language in a `useEffect` **after** hydration and first paint.

**Evidence.** The server-rendered HTML contained `<html lang="en">` with **no** `dark` class and **no** pre-paint bootstrap script.

**Fix (two parts):**

1. **Pre-paint bootstrap script** added as the first child of `<body>` in `app/layout.tsx`. It reads the same `localStorage` keys / `prefers-color-scheme` that `ClientProviders` uses and sets the `dark` class and `lang` on `<html>` **before first paint**. `<html>` already carries `suppressHydrationWarning`, so mutating it pre-hydration is safe. Wrapped in `try/catch` for private-mode/storage-blocked browsers.

2. **Guard against a second flash** in `ClientProviders`. On first mount the theme state is still the default `"light"` (the stored value is loaded in a separate effect), so the theme-application `useEffect` would *strip* the class the script just set. Because that is a passive effect, the browser can paint the intermediate (light) state → a second flash. A one-shot `useRef` (`isInitialThemeApply`) skips exactly that first application, trusting the pre-hydration script; every subsequent theme change (stored-value load, user toggle) flows through normally.

**Why not lazy-initialise the state instead?** Language state drives the rendered **text**, and theme state drives the **ThemeToggle** icon — initialising either from `localStorage`/DOM at render time would cause a server/client **hydration mismatch**. The script-plus-skip approach fixes the paint without altering any server-rendered markup, so hydration stays clean.

**Verified.** With stored `theme=dark, language=zhHant`, a reload yields `<html class="dark" lang="zh-Hant">` immediately, **no console/hydration errors**, and the theme toggle still switches dark→light→dark with correct `localStorage` persistence.

---

### Bug 3 — Contact form POST triggers a 308 redirect on every submission *(Medium)*

**File:** `app/contact/page.tsx` (line 43)

**Symptom.** The client posted to `"/api/contact"` (no trailing slash). With `trailingSlash: true` in `next.config.ts`, Next.js answers with a **308 redirect** to `/api/contact/`, so every submission is two requests and relies on the browser re-issuing the POST **body** across the redirect.

**Evidence (`curl`):**

```
POST /api/contact   → HTTP 308  (Location: /api/contact/)
POST /api/contact/  → HTTP 503  (email_not_configured, as expected without env vars)
POST /api/contact -L → final 503, num_redirects 1
```

Modern browsers do preserve the body on a 308, so the form *works today* — but it is a wasted round-trip and is fragile behind proxies/clients that mishandle 308+body.

**Fix.** POST directly to the canonical URL:

```ts
const response = await fetch("/api/contact/", { … });
```

**Verified.** The end-to-end path still returns the correct states; the "This form is not connected yet…" (503) message renders when email env vars are absent, and the redirect hop is eliminated.

---

### Bug 4 — "Personal Website" links to the company site, not the founder's *(Medium)*

**File:** `app/team/page.tsx` (line 121)

**Symptom.** On the Team page, the founder's **"Personal Website"** card linked to `https://www.pedanova.tech` — the company's own site (the very site being viewed).

**Root cause.** Everywhere else on the site the founder's personal website is `https://www.hudongpin.com`:
- Contact page "Founder's Website" card → `hudongpin.com`
- Footer "Contact" column → `hudongpin.com`
- Team page "Learn more about the founder's research…" link → `hudongpin.com`

The "Personal Website" card was the lone outlier — a copy-paste error pointing at the company domain.

**Fix.** `href="https://www.hudongpin.com"`.

> **Note for owner:** applied because the correct value is unambiguous from three other places in the codebase. If the self-link to the company site was intentional, revert this one line.

---

### Bug 5 — Footer acronym typo & inconsistency *(Low)*

**File:** `components/Footer.tsx` (line 109)

**Symptom.** The footer read:
`GAIS (General Adaptive Interactive Systems) · MAIS (Mathematic Adaptive Interactive Systems)`

Two problems: **"Mathematic"** is a typo (should be "Mathematics"), and both acronyms were pluralised as "Systems" while every canonical expansion elsewhere (`home.gaisTitle`, `applications.products[*].full`, etc.) is singular — **General Adaptive Interactive System** / **Mathematics Adaptive Interactive System** (the "S" in the acronym *is* "System").

**Fix.**
`GAIS (General Adaptive Interactive System) · MAIS (Mathematics Adaptive Interactive System)`

**Verified** in the live footer DOM.

---

### Bug 6 — Unguarded product-logo lookup (defensive) *(Low / latent)*

**File:** `app/gais/page.tsx` (line 106)

**Symptom / risk.** The GAIS page maps `t.applications.products` and does:

```tsx
const logo = gaisProductLogos[product.name as keyof typeof gaisProductLogos];
…
<Image src={logo.src} alt={logo.alt} … />
```

`gaisProductLogos` only defines `MAIS`, `SAIS`, `CAIS`, `EAIS`. Today all four products have a matching entry, so there is **no active crash**. But adding any product without a logo (e.g. a future `UAIS`, which already appears in the footer) would make `logo` `undefined` and `logo.src` throw at render — crashing the whole page.

**Fix.** Render the image only when a logo exists:

```tsx
{logo ? (
  <Image src={logo.src} alt={logo.alt} … />
) : null}
```

No visual change today; the page now degrades gracefully instead of crashing if product data outgrows the logo map.

---

### Bug 7 — "LinkedIn" founder link pointed to `/feed/`, not a profile *(Medium)*

**File:** `app/team/page.tsx` (line 123)

**Symptom.** The founder's "LinkedIn" card linked to `https://www.linkedin.com/feed/` — the **viewer's own** LinkedIn home feed (and a login wall when logged out). It never led to the founder's profile; it was a placeholder.

**Fix.** The owner supplied the correct profile URL, now wired in:

```tsx
href="https://www.linkedin.com/in/dr-peter-dongpin-hu-30827588/"
```

**Verified.** The live Team page now exposes exactly one LinkedIn link — the founder's profile — with no `/feed/` reference remaining and no console errors.

> *Reported in the initial pass; fixed after the owner provided the profile URL (a value I intentionally would not invent).*

---

## 4. Reported findings (not auto-fixed)

These are left for owner decision — they involve product/content choices or optional polish.

### Finding 8 — `/applications` is an orphaned route *(Low)*

`app/applications/page.tsx` renders a full page but is **not linked from the navbar or footer**, and nothing in the codebase links to `/applications`. It largely duplicates content now shown on `/gais`. It is reachable only by typing the URL.

**Recommendation:** decide intent — either (a) delete the route if `/gais` superseded it, or (b) add a nav/footer link if it should be reachable. Left as-is pending that product decision.

### Finding 9 — "System" vs "Systems" naming inconsistency *(Low, editorial)*

`home.subtitle` (EN) says "…General Adaptive Interactive **Systems** (GAIS)", while the acronym expands to the singular "System" everywhere else. Purely editorial; the Chinese copy is unaffected (系统 is number-neutral). Flagged for a consistency pass by an editor rather than auto-edited, since it is marketing copy.

### Finding 10 — Back-to-top button always visible *(Low, UX)*

`components/ScrollToTopButton.tsx` renders the floating button at all scroll positions (including the very top), and on an unscrollable page its progress ring shows as 100% full (`scrollableDistance <= 0 → progress = 1`). Conventionally such a button appears only after the user scrolls down.

**Recommendation (optional):** hide the button until, say, `scrollY > window.innerHeight`, and treat an unscrollable page as 0% (or hidden).

### Finding 11 — Unused `_subject` hidden field *(Info, cleanup)*

`app/contact/page.tsx` still includes `<input type="hidden" name="_subject" …>`, a leftover from a Formspree-style setup. The current `/api/contact` route ignores it (it sets its own subject). Harmless; can be removed for tidiness. (The adjacent `_honey` honeypot **is** used by the API and should stay.)

---

## 5. Areas checked and found healthy

- **Type safety & build:** `tsc --noEmit` clean; `next build` succeeds (10/10 static pages) both before and after all fixes.
- **Console:** no errors or React hydration warnings on any route, in any language or theme.
- **Assets:** all 17 referenced `/assets/*` files exist; no broken `<img>`/`next/image` (verified `naturalWidth > 0` in-browser); YouTube and Google-Maps iframes load.
- **API route (`/api/contact`):** input validation, 2 000-char field caps, email-format check, HTML-escaping of all interpolated fields (no injection), honeypot short-circuit, and correct status codes (400 / 503 / 502 / 200) — all sound. The 503 "not configured" path was exercised live.
- **Language system:** EN / 繁 / 简 toggling and `localStorage` persistence across navigation work; the Simplified→Traditional converter runs correctly.
- **News archive filter:** category de-duplication, the `> 2` visibility gate, `aria-pressed`, and the stale-selection fallback (`archiveCategories.includes(...)`) all behave correctly; the `renderNewsSummary` inline-link builder renders the Boulder Learning link properly.
- **Routing:** `/about` correctly redirects to `/team/`; active-nav highlighting handles the trailing slash.
- **Accessibility basics:** icon buttons have `aria-label`s, decorative icons are `aria-hidden`, form inputs are labelled, iframes have titles, and reduced-motion is respected in CSS.

---

## 6. Files changed

| File | Change |
|------|--------|
| `app/team/page.tsx` | Bug 1 — anchor bio split on `"Web of Science"`; Bug 4 — Personal Website → `hudongpin.com`; Bug 7 — LinkedIn → founder profile |
| `app/layout.tsx` | Bug 2 — pre-paint theme/lang bootstrap script |
| `components/ClientProviders.tsx` | Bug 2 — skip first theme-apply so the pre-paint class isn't stripped |
| `app/contact/page.tsx` | Bug 3 — POST to `/api/contact/` (avoid 308) |
| `components/Footer.tsx` | Bug 5 — "Mathematics … System" copy fix |
| `app/gais/page.tsx` | Bug 6 — guard the product-logo lookup |

All changes verified with `type-check`, `build`, and live browser testing. No changes were made to translated content strings or business data. External-facing URLs were changed only where the correct value was known: Bug 4 (evidence-backed from three other in-code references) and Bug 7 (the founder's LinkedIn profile, supplied by the owner).
