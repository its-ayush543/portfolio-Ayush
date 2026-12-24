import { defineTheme } from "@astryxdesign/core/theme";

/** Near-black and deep green, set in Archivo. Values are [light, dark]. */
export const ayushTheme = defineTheme({
  name: "ayush",
  typography: {
    scale: { base: 17, ratio: 1.2 },
    body: { family: "var(--font-archivo)", fallbacks: "Arial, sans-serif" },
    heading: { weight: "bold" },
    code: {
      family: "ui-monospace",
      fallbacks: '"Cascadia Code", "SF Mono", Consolas, monospace',
    },
  },
  motion: { character: "crisp" },
  tokens: {
    "--color-background-body": ["#f1f3f3", "#111416"],
    "--color-background-surface": ["#ffffff", "#1b1f22"],
    "--color-background-card": ["#ffffff", "#1b1f22"],
    "--color-background-popover": ["#ffffff", "#24292c"],
    "--color-background-muted": ["#e4e8e8", "#262c30"],
    "--color-background-inverted": ["#15181b", "#f0f3f3"],
    "--color-text-primary": ["#15181b", "#f0f3f3"],
    "--color-text-secondary": ["#50585f", "#a7b0b5"],
    "--color-icon-primary": ["#15181b", "#f0f3f3"],
    "--color-icon-secondary": ["#50585f", "#a7b0b5"],
    "--color-border": ["#d5dadb", "#333a3f"],
    "--color-border-emphasized": ["#7e888e", "#717c83"],
    "--color-border-control": ["#7e888e", "#717c83"],
    "--color-accent": ["#08724a", "#4fdc9b"],
    "--color-on-accent": ["#ffffff", "#0d1a14"],
    "--color-accent-muted": ["#dcf2e7", "#14352a"],
    "--color-text-accent": ["#08724a", "#4fdc9b"],
    "--color-icon-accent": ["#08724a", "#4fdc9b"],
    "--color-success": ["#08724a", "#4fdc9b"],
    "--color-on-success": ["#ffffff", "#0d1a14"],
    "--color-success-muted": ["#dcf2e7", "#14352a"],
    "--color-text-success": ["#08724a", "#4fdc9b"],
    "--color-text-green": ["#08724a", "#4fdc9b"],
    "--color-error": ["#b8301c", "#ff8b78"],
    "--color-on-error": ["#ffffff", "#2a0f0a"],
    "--color-error-muted": ["#fbe5e0", "#43211c"],
    "--color-text-error": ["#b8301c", "#ff8b78"],
    "--color-text-red": ["#b8301c", "#ff8b78"],
    "--color-track": ["#7e888e", "#717c83"],
    // Code stays black and green too: only strings and keywords carry colour.
    "--color-syntax-background": "transparent",
    "--color-syntax-function": "var(--color-text-primary)",
    "--color-syntax-type": "var(--color-text-primary)",
    "--color-syntax-property": "var(--color-text-primary)",
    "--color-syntax-attribute": "var(--color-text-primary)",
    "--color-syntax-operator": "var(--color-text-secondary)",
    "--color-syntax-number": ["#8a4b00", "#f0b45c"],
    "--color-syntax-constant": ["#8a4b00", "#f0b45c"],
    "--color-syntax-string": "var(--color-text-success)",
    "--focus-outline-color": "var(--color-accent)",
    "--focus-outline-width": "3px",
    "--size-element-sm": "36px",
    "--size-element-md": "44px",
    "--size-element-lg": "48px",
  },
  localTokens: {
    /** The panel beside the introduction. */
    "--hero": ["#15181b", "#14352a"],
    /** The chosen option in a row of options. */
    "--chosen": ["#ffffff", "#3a4449"],
    /** The chart's two lines. */
    "--series": ["#2a6fc9", "#5b9df0"],
    "--series-2": ["#b86a00", "#c98500"],
  },
  components: {
    button: {
      base: { fontWeight: "600", ":active": { transform: "scale(0.98)" } },
      "variant:primary": {
        backgroundColor: "var(--color-background-inverted)",
        color: "var(--color-background-body)",
      },
      "variant:secondary": {
        backgroundColor: "transparent",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "var(--color-border-control)",
      },
      "size:lg": { paddingInline: "var(--spacing-5)" },
    },
    link: { base: { fontWeight: "550", textUnderlineOffset: "4px" } },
    "field-label": {
      base: {
        color: "var(--color-text-primary)",
        fontSize: "0.875rem",
        fontWeight: "500",
      },
    },
    "switch-label": {
      base: { color: "var(--color-text-primary)", fontWeight: "600" },
    },
    "segmented-control": {
      base: {
        backgroundColor: "light-dark(#e4e8e8, #111416)",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "var(--color-border)",
      },
    },
    "segmented-control-item": {
      selected: {
        backgroundColor: "var(--chosen)",
        color: "var(--color-text-primary)",
      },
    },
    "toggle-button": {
      base: {
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "var(--color-border-control)",
      },
      "isPressed:true": {
        backgroundColor: "var(--color-background-inverted)",
        borderColor: "var(--color-background-inverted)",
        color: "var(--color-background-body)",
      },
    },
  },
});
