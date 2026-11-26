export interface BrandTheme {
  id: string;
  name: string;
  subtitle: string;
  mode: "light" | "dark";
  swatches: [string, string, string];
}

export const BRAND_THEMES: BrandTheme[] = [
  {
    id: "emerald-teal",
    name: "Healthcare Green & Teal",
    subtitle: "Default light palette",
    mode: "light",
    swatches: ["#0F6B4E", "#0D9488", "#F7FAF9"],
  },
  {
    id: "vaidya-classic",
    name: "Vaidya 24 Blue & Green",
    subtitle: "Matched to वैद्य 24 emblem",
    mode: "light",
    swatches: ["#1D5E96", "#2E8B57", "#F6F9FC"],
  },
  {
    id: "teal-amber",
    name: "Clinical Teal & Amber",
    subtitle: "Modern clinical + warm highlight",
    mode: "light",
    swatches: ["#0E7490", "#D97706", "#F7FAFC"],
  },
  {
    id: "sage-herb",
    name: "Ayurveda Sage & Saffron",
    subtitle: "Botanical wellness aesthetic",
    mode: "light",
    swatches: ["#2F6B48", "#B45309", "#F9FAF7"],
  },
  {
    id: "clinical-blue",
    name: "Medical Sky & Slate",
    subtitle: "Hospital-grade blue clarity",
    mode: "light",
    swatches: ["#0369A1", "#0D9488", "#F5F9FC"],
  },
  {
    id: "dark-emerald",
    name: "Dark Emerald Night",
    subtitle: "Deep forest dark mode",
    mode: "dark",
    swatches: ["#059669", "#2DD4BF", "#0A1412"],
  },
  {
    id: "dark-vaidya",
    name: "Dark Vaidya Midnight",
    subtitle: "Deep navy + Vaidya green",
    mode: "dark",
    swatches: ["#2563EB", "#22C55E", "#0B1220"],
  },
  {
    id: "dark-slate",
    name: "Dark Clinical Slate",
    subtitle: "Charcoal slate + cyan & amber",
    mode: "dark",
    swatches: ["#0891B2", "#F59E0B", "#0F172A"],
  },
];

export const DEFAULT_THEME_ID = "emerald-teal";
