import typography from "@tailwindcss/typography";
import tailwindcssAnimate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
const config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    // Category colours (content/categories.ts) are written as class names.
    "./content/**/*.{js,ts,jsx,tsx}",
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
      // Brigadely Brand Identity 2026.
      colors: {
        // Brand green (the logo's colour) and its darker shade. Same values as
        // lib/brand.ts. primary-dark is for hover states and for small green text
        // on gray or tinted backgrounds, where primary is below WCAG AA contrast.
        primary: "#0a8754",
        "primary-dark": "#076b43",
        brand: { 50: "#E3F2EC", 100: "#CEE7DD", 200: "#9DCFBB", 500: "#6CB798", 600: "#3B9F76", 900: "#053D27" },
        "brand-mint": "#E3F2EC",
        ink: "#0A0A0A",
        // Neutrals from the guide (Black, B-600, B-400, G-200, G-100), body text
        // #555555, and steps between them.
        gray: {
          50: "#FAFAFA",
          100: "#F5F5F5",
          200: "#E5E5E5",
          300: "#D4D4D4",
          400: "#A3A3A3",
          500: "#737373",
          600: "#555555",
          700: "#404040",
          800: "#262626",
          900: "#0A0A0A",
        },
        // Accents: fills, markers and glows, never small text (only kim is dark enough).
        // kim: contracts and compliance. josh: payroll and payouts. bud: contractors and vendors.
        kim: { DEFAULT: "#6F5C92", light: "#A999C6" },
        josh: { DEFAULT: "#EDB86E", light: "#EECFA3" },
        bud: { DEFAULT: "#C3A47E", light: "#DBC8B1" },
        // Interface states: a coloured dot or tint beside dark text, never colour alone.
        success: "#22BB33",
        danger: "#E94560",
        warning: "#FFAB00",
        info: "#00B8D9",
      },
      borderRadius: {
        lg: "0.5rem",
        md: "0.375rem",
        sm: "0.25rem",
      },
      fontFamily: {
        // The brand typeface, everywhere (Brand Identity 2026).
        sans: ["var(--font-plex)", "system-ui", "sans-serif"],
      },
      // Brand colour theme for article content: `prose prose-brigadely`.
      typography: {
        brigadely: {
          css: {
            "--tw-prose-body": "#404040",
            "--tw-prose-headings": "#0A0A0A",
            "--tw-prose-lead": "#555555",
            "--tw-prose-links": "#0a8754",
            "--tw-prose-bold": "#0A0A0A",
            "--tw-prose-counters": "#0a8754",
            "--tw-prose-bullets": "#0a8754",
            "--tw-prose-hr": "#E5E5E5",
            "--tw-prose-quotes": "#0A0A0A",
            "--tw-prose-quote-borders": "#0a8754",
            "--tw-prose-captions": "#737373",
            "--tw-prose-code": "#0A0A0A",
            "--tw-prose-th-borders": "#D4D4D4",
            "--tw-prose-td-borders": "#E5E5E5",
          },
        },
      },
    },
  },
  plugins: [tailwindcssAnimate, typography],
};

export default config;
