import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ground: "var(--ground)",
        panel: "var(--panel)",
        field: "var(--field)",
        ink: "var(--ink)",
        soft: "var(--soft)",
        accent: "var(--accent)",
        thumb: "var(--thumb)",
        line: "var(--line)",
        control: "var(--control)",
        pass: "var(--pass)",
        fail: "var(--fail)",
        series: "var(--series)",
      },
      fontFamily: {
        sans: ["var(--font-hanken)", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
