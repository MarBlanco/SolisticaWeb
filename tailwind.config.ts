import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./features/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--color-background)",
        foreground: "var(--color-foreground)",
        muted: "var(--color-muted)",
        border: "var(--color-border)",
        violet: "var(--color-violet)",
        rose: "var(--color-rose)",
        gold: "var(--color-gold)"
      },
      borderRadius: {
        token: "var(--radius-token)",
        panel: "var(--radius-panel)",
        soft: "var(--radius-soft)"
      },
      boxShadow: {
        soft: "var(--shadow-soft)",
        panel: "var(--shadow-panel)",
        focus: "var(--shadow-focus)"
      },
      spacing: {
        section: "var(--space-section)",
        gutter: "var(--space-gutter)"
      }
    }
  },
  plugins: []
};

export default config;