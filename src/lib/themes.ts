export interface BrandTheme {
  id: string;
  name: string;
  subtitle: string;
  swatches: [string, string, string];
}

export const BRAND_THEMES: BrandTheme[] = [
  {
    id: "emerald-teal",
    name: "Healthcare Green & Teal",
    subtitle: "Default Sarwajan VaidyaCare palette",
    swatches: ["#0F6B4E", "#0D9488", "#F7FAF9"],
  },
  {
    id: "vaidya-classic",
    name: "Vaidya 24 Blue & Green",
    subtitle: "Matched to वैद्य 24 heart emblem",
    swatches: ["#1D5E96", "#2E8B57", "#F6F9FC"],
  },
  {
    id: "teal-amber",
    name: "Clinical Teal & Amber",
    subtitle: "Modern clinical + warm highlight",
    swatches: ["#0E7490", "#D97706", "#F7FAFC"],
  },
  {
    id: "sage-herb",
    name: "Ayurveda Sage & Saffron",
    subtitle: "Botanical wellness aesthetic",
    swatches: ["#2F6B48", "#B45309", "#F9FAF7"],
  },
  {
    id: "clinical-blue",
    name: "Medical Sky & Slate",
    subtitle: "Hospital-grade blue clarity",
    swatches: ["#0369A1", "#0D9488", "#F5F9FC"],
  },
];

export const DEFAULT_THEME_ID = "emerald-teal";

