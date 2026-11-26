"use client";

import React from "react";
import { Languages } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

export function LanguageToggle({ compact = false }: { compact?: boolean }) {
  const { lang, toggleLanguage } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label="Switch language between English and Hindi"
      title={lang === "en" ? "हिंदी में बदलें" : "Switch to English"}
      className={`whitespace-nowrap inline-flex items-center gap-1.5 rounded-xl border border-brand-border bg-white text-brand-ink hover:bg-brand-surface transition-colors ${
        compact ? "px-2 py-1.5 text-[11px] font-bold" : "px-2.5 py-2 text-xs font-bold"
      }`}
    >
      <Languages className="w-3.5 h-3.5 text-brand-teal shrink-0" />
      <span className={lang === "en" ? "text-brand-green font-extrabold" : "text-brand-muted"}>
        EN
      </span>
      <span className="text-brand-border">/</span>
      <span className={lang === "hi" ? "text-brand-green font-extrabold" : "text-brand-muted"}>
        हिं
      </span>
    </button>
  );
}

