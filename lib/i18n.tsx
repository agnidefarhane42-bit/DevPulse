"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import fr from "./dictionaries/fr.json";
import en from "./dictionaries/en.json";

type Locale = "fr" | "en";
const dictionaries = { fr, en };

interface I18nContextType {
  locale: Locale;
  t: typeof fr;
  setLocale: (locale: Locale) => void;
}

const I18nContext = createContext<I18nContextType>({
  locale: "fr",
  t: fr,
  setLocale: () => {},
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("fr");

  useEffect(() => {
    const saved = localStorage.getItem("devpulse-lang") as Locale | null;
    if (saved && (saved === "fr" || saved === "en")) {
      setLocaleState(saved);
    }
  }, []);

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    localStorage.setItem("devpulse-lang", newLocale);
  };

  const t = dictionaries[locale];

  return (
    <I18nContext.Provider value={{ locale, t, setLocale }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useTranslation() {
  return useContext(I18nContext);
}
