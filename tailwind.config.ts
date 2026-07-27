import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#0B1F35",
        "navy-deep": "#071524",
        "navy-mid": "#122B47",
        charcoal: "#233444",
        gold: "#C79A3B",
        "gold-soft": "#E3C57F",
        paper: "#F4F6F9",
        "ink-soft": "#4A5A6B",
      },
      fontFamily: {
        display: ["var(--font-archivo)", "sans-serif"],
        body: ["var(--font-figtree)", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      borderRadius: { card: "14px" },
    },
  },
  plugins: [],
};
export default config;
