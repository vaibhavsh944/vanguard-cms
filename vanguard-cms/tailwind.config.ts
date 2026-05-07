import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Backgrounds
        base: "#0a0a0a",
        surface: "#141414",
        elevated: "#1e1e1e",
        subtle: "#252525",
        "bg-border": "#1f1f1f",

        // Brand Accent — Electric Lime
        accent: {
          DEFAULT: "#c4ff00",
          dim: "#8fb300",
          glow: "rgba(196,255,0,0.15)",
        },

        // LightBeam Palette
        "brand-violet": "#8b5cf6",
        "brand-cyan": "#06b6d4",
        "brand-emerald": "#10b981",
        "brand-rose": "#f43f5e",
        "brand-amber": "#f59e0b",

        // Gold / Premium
        gold: {
          DEFAULT: "#a78b71",
          light: "#c9b8a0",
        },

        // Text
        "text-primary": "#f0f0f0",
        "text-secondary": "#888888",
        "text-muted": "#555555",
        "text-inverse": "#0a0a0a",
        "text-disabled": "#404040",

        // Semantic
        success: "#4ade80",
        warning: "#fbbf24",
        error: "#f87171",
        info: "#60a5fa",

        // Glass
        "glass-bg": "rgba(255,255,255,0.03)",
        "glass-border": "rgba(255,255,255,0.08)",

        // Border
        border: {
          DEFAULT: "rgba(255,255,255,0.07)",
          active: "rgba(196,255,0,0.3)",
        },
      },
      fontFamily: {
        display: ["'Clash Display'", "Inter", "sans-serif"],
        body: ["Satoshi", "Inter", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      fontSize: {
        xs: "0.6875rem",
        sm: "0.8125rem",
        base: "0.9375rem",
        lg: "1.125rem",
        xl: "1.375rem",
        "2xl": "1.75rem",
        "3xl": "2.25rem",
        "4xl": "3rem",
        hero: "clamp(4rem, 10vw, 8.75rem)",
      },
      spacing: {
        xs: "4px",
        sm: "8px",
        md: "16px",
        lg: "24px",
        xl: "32px",
        "2xl": "48px",
        "3xl": "64px",
      },
      borderRadius: {
        sm: "8px",
        md: "12px",
        lg: "20px",
        xl: "28px",
        pill: "9999px",
      },
      animation: {
        "border-spin": "border-spin 2s linear infinite",
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        "slide-in": "slide-in 0.3s ease-out",
        "fade-in": "fade-in 0.5s ease-out",
        "float": "float 3s ease-in-out infinite",
        shimmer: "shimmer 1.5s ease-in-out infinite",
        scanline: "scanline 8s linear infinite",
      },
      keyframes: {
        "border-spin": {
          "0%": { "--gradient-angle": "0deg" },
          "100%": { "--gradient-angle": "360deg" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.7" },
        },
        "slide-in": {
          "0%": { transform: "translateY(-20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
      },
      transitionTimingFunction: {
        spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        smooth: "cubic-bezier(0.4, 0, 0.2, 1)",
        brutal: "cubic-bezier(0.77, 0, 0.175, 1)",
      },
      width: {
        sidebar: "240px",
      },
      height: {
        header: "64px",
      },
      maxWidth: {
        content: "1280px",
      },
    },
  },
  plugins: [],
};

export default config;
