import type { Config } from "tailwindcss";

/**
 * KIPTECH "Build the road" theme.
 *
 * A light, airy canvas (cream + peach sky) that turns to a deep purple night
 * further down the page. The older token names (midnight, surface, magic…)
 * are kept and remapped so the sub-pages pick up the new look automatically.
 */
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
          DEFAULT: "#F6675E",
          light: "#FF8A82",
          dark: "#E04E45",
          ink: "#C9443B",
        },
        ink: {
          DEFAULT: "#17131F",
          soft: "#3A3445",
        },
        cream: {
          DEFAULT: "#F6F1EA",
          deep: "#EEE6DB",
        },
        sky: {
          dawn: "#F9D2B8",
          peach: "#F4B396",
          blush: "#EFC2CF",
          lilac: "#DCCBEA",
        },
        night: {
          DEFAULT: "#1B1238",
          deep: "#0F0A22",
          glow: "#3B2775",
        },
        // Legacy names, remapped to the light theme.
        midnight: "#F6F1EA",
        void: "#EEE6DB",
        surface: "#FFFFFF",
        elevated: "#FFFFFF",
        foreground: "#17131F",
        muted: "#6B6475",
        magic: {
          DEFAULT: "#7A5AF0",
          light: "#6A48DE",
          dark: "#5634C4",
          glow: "#8B6CF5",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-inter)", "system-ui", "sans-serif"],
        brand: ["var(--font-brand)", "var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        "2xl": "16px",
        "3xl": "24px",
        "4xl": "32px",
      },
      boxShadow: {
        soft: "0 4px 24px rgba(40, 24, 60, 0.08)",
        card: "0 20px 60px -20px rgba(60, 30, 70, 0.25)",
        polaroid: "0 30px 60px -25px rgba(70, 30, 40, 0.45), 0 8px 20px -10px rgba(70, 30, 40, 0.25)",
        glow: "0 0 40px rgba(246, 103, 94, 0.25)",
        "glow-lg": "0 0 80px rgba(246, 103, 94, 0.35)",
        magic: "0 0 30px rgba(122, 90, 240, 0.35)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
        twinkle: "twinkle 4s ease-in-out infinite",
        "scroll-hint": "scroll-hint 2.2s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        twinkle: {
          "0%, 100%": { opacity: "0.25" },
          "50%": { opacity: "1" },
        },
        "scroll-hint": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(200%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
