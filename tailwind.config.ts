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
        gold: {
          50:  "#FDF9EE",
          100: "#FAF0D0",
          200: "#F3DFA0",
          300: "#E8C96B",
          400: "#D4AE45",
          500: "#C9A84C",
          600: "#B08D38",
          700: "#8C6E28",
          800: "#6B521C",
          900: "#4A3810",
        },
        ivory: {
          50:  "#FAFAF7",
          100: "#F5F0E8",
          200: "#EDE4D4",
          300: "#DDD0BA",
          400: "#C8B898",
        },
        obsidian: {
          900: "#0A0A0A",
          800: "#111111",
          700: "#1A1A1A",
          600: "#242424",
          500: "#2E2E2E",
        },
      },
      fontFamily: {
        display:  ["var(--font-playfair)", "Georgia", "serif"],
        body:     ["var(--font-cormorant)", "Georgia", "serif"],
        utility:  ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "2xs": ["0.65rem", { lineHeight: "1rem" }],
        "display-sm":  ["2.5rem",  { lineHeight: "1.1", letterSpacing: "-0.01em" }],
        "display-md":  ["3.5rem",  { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "display-lg":  ["5rem",    { lineHeight: "1",    letterSpacing: "-0.03em" }],
        "display-xl":  ["7rem",    { lineHeight: "0.95", letterSpacing: "-0.04em" }],
        "display-2xl": ["9rem",    { lineHeight: "0.9",  letterSpacing: "-0.05em" }],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #C9A84C 0%, #E8C96B 50%, #B08D38 100%)",
        "dark-gradient": "linear-gradient(180deg, #0A0A0A 0%, #1A1A1A 100%)",
        "hero-overlay":  "linear-gradient(to bottom, rgba(10,10,10,0.3) 0%, rgba(10,10,10,0.6) 60%, rgba(10,10,10,0.95) 100%)",
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "30": "7.5rem",
        "section": "7rem",
      },
      animation: {
        "fade-up":   "fadeUp 0.8s ease forwards",
        "fade-in":   "fadeIn 1s ease forwards",
        "shimmer":   "shimmer 2s linear infinite",
        "float":     "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-12px)" },
        },
      },
      transitionTimingFunction: {
        "luxury": "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      },
    },
  },
  plugins: [],
};
export default config;
