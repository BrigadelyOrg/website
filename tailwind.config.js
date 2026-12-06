import typography from "@tailwindcss/typography";
import tailwindcssAnimate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
const config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "15px",
    },
    screens: {
      sm: "640px",
      md: "768px",
      lg: "960px",
      xl: "1200px",
    },
    extend: {
      colors: {
        // Brand green (the logo's colour) and its darker shade. Same values as
        // lib/brand.ts. primary-dark is for hover states and for small green text
        // on bone or mint, where primary is below WCAG AA contrast.
        primary: "#0a8754",
        "primary-dark": "#076b43",
        "brand-mint": "#e0f3ec",
        "brand-cream": "#FFFCF5",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        // Primary system (Bujeti design standard)
        sans: ["var(--font-inter)", "sans-serif"],
        serif: ["var(--font-libre-baskerville)", "serif"],
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
      // Brand colour theme for article content: `prose prose-brigadely`.
      typography: {
        brigadely: {
          css: {
            "--tw-prose-body": "#374151",
            "--tw-prose-headings": "#111111",
            "--tw-prose-lead": "#4b5563",
            "--tw-prose-links": "#0a8754",
            "--tw-prose-bold": "#111111",
            "--tw-prose-counters": "#0a8754",
            "--tw-prose-bullets": "#0a8754",
            "--tw-prose-hr": "#e5e7eb",
            "--tw-prose-quotes": "#111111",
            "--tw-prose-quote-borders": "#0a8754",
            "--tw-prose-captions": "#6b7280",
            "--tw-prose-code": "#111111",
            "--tw-prose-th-borders": "#d1d5db",
            "--tw-prose-td-borders": "#e5e7eb",
          },
        },
      },
    },
  },
  plugins: [tailwindcssAnimate, typography],
};

export default config;
