import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: { DEFAULT: "#1A1210", light: "#231A16", card: "#2A1F1A" },
        amber: { DEFAULT: "#D4893F", light: "#E8A85C", dark: "#B06B2A" },
        copper: "#C27840",
        rust: "#8B4513",
        cream: { DEFAULT: "#F5E6D3", muted: "#C9B8A8" },
        smoke: "#3A302A",
        charcoal: "#2C2420",
        warm: "#FFF8F0",
      },
      fontFamily: {
        display: ["'Bebas Neue'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        accent: ["'Playfair Display'", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
