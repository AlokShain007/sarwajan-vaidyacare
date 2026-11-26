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
          green: "#0F6B4E",
          "green-dark": "#0A4D38",
          "green-light": "#E8F5F0",
          teal: "#0D9488",
          "teal-light": "#CCFBF1",
          surface: "#F7FAF9",
          ink: "#132A23",
          muted: "#526861",
          border: "#D8E7E1",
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

