import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { en } from "@/content/en";
import { bg } from "@/content/bg";
import type { Dict } from "@/content/types";

export type Lang = "en" | "bg";

const dicts: Record<Lang, Dict> = { en, bg };

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: Dict };

const LanguageContext = createContext<Ctx>({ lang: "en", setLang: () => {}, t: en });

const STORAGE_KEY = "pn-lang";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      return stored === "bg" ? "bg" : "en";
    } catch {
      return "en";
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      window.localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* ignore */
    }
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: dicts[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  return useContext(LanguageContext);
}
