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
        thumb: "var(--thumb)",
        hero: "var(--hero)",
        soft: "var(--soft)",
        line: "var(--line)",
        control: "var(--control)",
        pass: "var(--pass)",
        "pass-wash": "var(--pass-wash)",
        fail: "var(--fail)",
        "fail-wash": "var(--fail-wash)",
        series: "var(--series)",
      },
      fontFamily: {
        sans: ["var(--font-archivo)", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
