"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { LanguageCode, TRANSLATIONS } from "@/lib/i18n";

const STORAGE_KEY = "sv_language";

interface LanguageContextValue {
  lang: LanguageCode;
  toggleLanguage: () => void;
  setLanguage: (code: LanguageCode) => void;
  t: (typeof TRANSLATIONS)["en"] | (typeof TRANSLATIONS)["hi"];
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  toggleLanguage: () => {},
  setLanguage: () => {},
  t: TRANSLATIONS.en,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<LanguageCode>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "hi" || saved === "en") {
      setLang(saved);
      document.documentElement.lang = saved;
    }
  }, []);

  function setLanguage(code: LanguageCode) {
    setLang(code);
    document.documentElement.lang = code;
    window.localStorage.setItem(STORAGE_KEY, code);
  }

  function toggleLanguage() {
    setLanguage(lang === "en" ? "hi" : "en");
  }

  return (
    <LanguageContext.Provider
      value={{
        lang,
        toggleLanguage,
        setLanguage,
        t: TRANSLATIONS[lang],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

