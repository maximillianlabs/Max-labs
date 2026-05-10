import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#0a0a0a",
        ivory: "#f0f0f0",
        gold: "#c9a227",
        "gold-light": "#e8c24a",
        "gold-dark": "#9e7d1a",
        "ink-soft": "#2a2a2a",
        "ink-muted": "#6a6a6a",
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-instrument-serif)", "Georgia", "serif"],
      },
      letterSpacing: {
        widest2: "0.18em",
      },
    },
  },
  plugins: [],
};
export default config;
