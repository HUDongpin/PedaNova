"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { Language } from "@/lib/translations";

type Theme = "light" | "dark";

const languageHtmlLang: Record<Language, string> = {
  en: "en",
  zhHant: "zh-Hant",
  zh: "zh-Hans"
};

function isLanguage(value: string | null): value is Language {
  return value === "en" || value === "zhHant" || value === "zh";
}

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
};

type ThemeContextValue = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
};

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);
const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ClientProviders({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");
  const [theme, setThemeState] = useState<Theme>("light");

  useEffect(() => {
    const storedLanguage = window.localStorage.getItem("pedanova-language");
    if (isLanguage(storedLanguage)) {
      setLanguageState(storedLanguage);
    }

    const storedTheme = window.localStorage.getItem("pedanova-theme") as Theme | null;
    if (storedTheme === "light" || storedTheme === "dark") {
      setThemeState(storedTheme);
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setThemeState("dark");
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = languageHtmlLang[language];
    window.localStorage.setItem("pedanova-language", language);
  }, [language]);

  const isInitialThemeApply = useRef(true);

  useEffect(() => {
    if (isInitialThemeApply.current) {
      // The pre-hydration inline script in the root layout already set the correct
      // `dark` class on <html> before first paint. On this first mount the theme
      // state is still the default "light" (the stored value loads in the effect
      // above), so applying it here would strip that class and risk a second flash.
      // Skip once; every later theme change flows through normally.
      isInitialThemeApply.current = false;
      return;
    }

    document.documentElement.classList.toggle("dark", theme === "dark");
    window.localStorage.setItem("pedanova-theme", theme);
  }, [theme]);

  const languageValue = useMemo(
    () => ({
      language,
      setLanguage: setLanguageState
    }),
    [language]
  );

  const themeValue = useMemo(
    () => ({
      theme,
      setTheme: setThemeState,
      toggleTheme: () => setThemeState((current) => (current === "dark" ? "light" : "dark"))
    }),
    [theme]
  );

  return (
    <ThemeContext.Provider value={themeValue}>
      <LanguageContext.Provider value={languageValue}>{children}</LanguageContext.Provider>
    </ThemeContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within ClientProviders");
  }
  return context;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ClientProviders");
  }
  return context;
}
