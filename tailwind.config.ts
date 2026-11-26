import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          green: "rgb(var(--brand-green) / <alpha-value>)",
          "green-dark": "rgb(var(--brand-green-dark) / <alpha-value>)",
          "green-light": "rgb(var(--brand-green-light) / <alpha-value>)",
          teal: "rgb(var(--brand-teal) / <alpha-value>)",
          "teal-light": "rgb(var(--brand-teal-light) / <alpha-value>)",
          surface: "rgb(var(--brand-surface) / <alpha-value>)",
          ink: "rgb(var(--brand-ink) / <alpha-value>)",
          muted: "rgb(var(--brand-muted) / <alpha-value>)",
          border: "rgb(var(--brand-border) / <alpha-value>)",
        },
        vaidya: {
          green: "#2E8B57",
          blue: "#1D5E96",
          amber: "#E07A16",
          crimson: "#B91C1C",
        },
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
