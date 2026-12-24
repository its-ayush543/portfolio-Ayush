import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // Every colour comes from the Astryx theme in src/themes/ayush.
      colors: {
        ground: "var(--color-background-body)",
        panel: "var(--color-background-card)",
        ink: "var(--color-text-primary)",
        soft: "var(--color-text-secondary)",
        line: "var(--color-border)",
        control: "var(--color-border-control)",
        pass: "var(--color-text-success)",
        "pass-wash": "var(--color-success-muted)",
        fail: "var(--color-text-error)",
        "fail-wash": "var(--color-error-muted)",
        hero: "var(--hero)",
      },
      fontFamily: {
        sans: ["var(--font-archivo)", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
