"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Moon, Palette, Sun } from "lucide-react";
import { BRAND_THEMES, DEFAULT_THEME_ID } from "@/lib/themes";

const STORAGE_KEY = "sv_brand_theme";

export function ThemeSwitcher({ compact = false }: { compact?: boolean }) {
  const [themeId, setThemeId] = useState<string>(DEFAULT_THEME_ID);
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && BRAND_THEMES.some((t) => t.id === saved)) {
      setThemeId(saved);
      document.documentElement.setAttribute("data-theme", saved);
    } else {
      document.documentElement.setAttribute("data-theme", DEFAULT_THEME_ID);
    }
  }, []);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [open]);

  function selectTheme(id: string) {
    setThemeId(id);
    document.documentElement.setAttribute("data-theme", id);
    window.localStorage.setItem(STORAGE_KEY, id);
    setOpen(false);
  }

  const active = BRAND_THEMES.find((t) => t.id === themeId) || BRAND_THEMES[0];
  const lightThemes = BRAND_THEMES.filter((t) => t.mode === "light");
  const darkThemes = BRAND_THEMES.filter((t) => t.mode === "dark");

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Change website color theme"
        className={`whitespace-nowrap inline-flex items-center gap-1.5 rounded-xl border border-brand-border bg-white text-brand-ink hover:bg-brand-surface transition-colors ${
          compact ? "px-2.5 py-1.5 text-xs font-bold" : "px-3 py-2 text-xs font-bold"
        }`}
      >
        {active.mode === "dark" ? (
          <Moon className="w-3.5 h-3.5 text-brand-teal" />
        ) : (
          <Palette className="w-3.5 h-3.5 text-brand-green" />
        )}
        <span className="flex items-center gap-0.5">
          {active.swatches.slice(0, 2).map((hex) => (
            <span
              key={hex}
              className="w-2.5 h-2.5 rounded-full border border-black/20"
              style={{ backgroundColor: hex }}
            />
          ))}
        </span>
        <span className="hidden sm:inline">Theme</span>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 max-h-[75vh] overflow-y-auto rounded-2xl bg-white border border-brand-border shadow-xl p-3 z-50 space-y-3">
          <div className="px-1 pb-1.5 border-b border-brand-border/70">
            <p className="text-xs font-extrabold text-brand-ink">Light & Dark Color Themes</p>
            <p className="text-[11px] text-brand-muted">
              Switch palette or dark mode live
            </p>
          </div>

          <div className="space-y-1">
            <p className="px-1 text-[10px] font-bold uppercase tracking-wider text-brand-muted inline-flex items-center gap-1">
              <Sun className="w-3 h-3" /> Light Themes
            </p>
            {lightThemes.map((theme) => {
              const selected = theme.id === themeId;
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => selectTheme(theme.id)}
                  className={`w-full flex items-center justify-between gap-3 p-2 rounded-xl border text-left transition-colors ${
                    selected
                      ? "border-brand-green bg-brand-green-light/70"
                      : "border-transparent hover:bg-brand-surface"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="flex -space-x-1 shrink-0">
                      {theme.swatches.map((hex) => (
                        <span
                          key={hex}
                          className="w-4 h-4 rounded-full border border-black/15 shadow-sm"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-brand-ink truncate">{theme.name}</p>
                      <p className="text-[10px] text-brand-muted truncate">{theme.subtitle}</p>
                    </div>
                  </div>
                  {selected && <Check className="w-4 h-4 text-brand-green shrink-0" />}
                </button>
              );
            })}
          </div>

          <div className="space-y-1 pt-1 border-t border-brand-border/70">
            <p className="px-1 text-[10px] font-bold uppercase tracking-wider text-brand-muted inline-flex items-center gap-1">
              <Moon className="w-3 h-3" /> Dark Themes
            </p>
            {darkThemes.map((theme) => {
              const selected = theme.id === themeId;
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => selectTheme(theme.id)}
                  className={`w-full flex items-center justify-between gap-3 p-2 rounded-xl border text-left transition-colors ${
                    selected
                      ? "border-brand-green bg-brand-green-light/70"
                      : "border-transparent hover:bg-brand-surface"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="flex -space-x-1 shrink-0">
                      {theme.swatches.map((hex) => (
                        <span
                          key={hex}
                          className="w-4 h-4 rounded-full border border-white/25 shadow-sm"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-brand-ink truncate">{theme.name}</p>
                      <p className="text-[10px] text-brand-muted truncate">{theme.subtitle}</p>
                    </div>
                  </div>
                  {selected && <Check className="w-4 h-4 text-brand-teal shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
