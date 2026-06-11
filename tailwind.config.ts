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
          DEFAULT: "#F6675E",
          light: "#FF8A82",
          dark: "#E04E45",
        },
        midnight: "#0a0612",
        void: "#0d0818",
        surface: "#15102a",
        elevated: "#1f1640",
        foreground: "#f0ebf8",
        muted: "#9d8fb8",
        magic: {
          DEFAULT: "#a855f7",
          light: "#c084fc",
          dark: "#7c3aed",
          glow: "#8b5cf6",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        brand: ["var(--font-brand)", "var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        "2xl": "16px",
        "3xl": "20px",
      },
      boxShadow: {
        soft: "0 4px 24px rgba(0, 0, 0, 0.4)",
        card: "0 8px 40px rgba(0, 0, 0, 0.5)",
        glow: "0 0 40px rgba(168, 85, 247, 0.25)",
        "glow-lg": "0 0 80px rgba(168, 85, 247, 0.35)",
        magic: "0 0 30px rgba(192, 132, 252, 0.4), 0 0 60px rgba(139, 92, 246, 0.2)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-delayed": "float 6s ease-in-out 2s infinite",
        "float-slow": "float 9s ease-in-out infinite",
        "pulse-soft": "pulse-soft 4s ease-in-out infinite",
        shimmer: "shimmer 3s ease-in-out infinite",
        twinkle: "twinkle 4s ease-in-out infinite",
        drift: "drift 14s ease-in-out infinite",
        "drift-slow": "drift 20s ease-in-out infinite",
        "rotate-slow": "rotate-slow 24s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" },
        },
        shimmer: {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
        twinkle: {
          "0%, 100%": { opacity: "0.2", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.2)" },
        },
        drift: {
          "0%, 100%": { transform: "translate(0, 0) rotate(0deg)" },
          "33%": { transform: "translate(14px, -18px) rotate(4deg)" },
          "66%": { transform: "translate(-10px, 12px) rotate(-3deg)" },
        },
        "rotate-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
