/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./components/**/*.{vue,js,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./composables/**/*.{js,ts}",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
  ],

  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        border: "rgb(var(--border) / <alpha-value>)",
        text: "rgb(var(--text) / <alpha-value>)",
        "text-muted": "rgb(var(--text-muted) / <alpha-value>)",
        brand: "rgb(var(--brand) / <alpha-value>)",
        "brand-light": "rgb(var(--brand-light) / <alpha-value>)",
        "brand-dark": "rgb(var(--brand-dark) / <alpha-value>)",
        "brand-fg": "rgb(var(--brand-fg) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        "accent-fg": "rgb(var(--accent-fg) / <alpha-value>)",
      },
      fontFamily: {
        sans: [
          "Manrope",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        display: ["DM Serif Display", "ui-serif", "Georgia", "serif"],
      },
      typography: () => ({
        DEFAULT: {
          css: {
            "--tw-prose-body": "rgb(var(--text-muted))",
            "--tw-prose-headings": "rgb(var(--text))",
            "--tw-prose-bold": "rgb(var(--text))",
            "--tw-prose-links": "rgb(var(--brand))",
            "--tw-prose-quotes": "rgb(var(--text))",
            "--tw-prose-quote-borders": "rgb(var(--brand))",
            "--tw-prose-bullets": "rgb(var(--text))",
            "--tw-prose-counters": "rgb(var(--text-muted))",
            "--tw-prose-hr": "rgb(var(--border) / 0.2)",
            "--tw-prose-captions": "rgb(var(--text-muted))",
            "--tw-prose-code": "rgb(var(--text))",
            "--tw-prose-pre-bg": "rgb(var(--surface))",
            maxWidth: "none",
            lineHeight: "1.6",
            "h1, h2, h3, h4": {
              lineHeight: "1.15",
            },
            blockquote: {
              fontStyle: "italic",
              fontFamily: "DM Serif Display, ui-serif, Georgia, serif",
            },
          },
        },
      }),
    },
    // Arredondamento soft e contemporâneo: a escala do Tailwind é substituída
    // por dois degraus, para o canto ficar consistente em toda a interface.
    //   DEFAULT (12px) -> botões, campos, tags, badges
    //   lg (20px)      -> superfícies maiores: cards, imagens, diálogo, código
    // `full` fica reservado a marcadores circulares e badges em pílula.
    borderRadius: {
      none: "0",
      sm: "8px",
      DEFAULT: "12px",
      md: "12px",
      lg: "20px",
      xl: "20px",
      "2xl": "20px",
      "3xl": "20px",
      full: "9999px",
    },
    // Sombras suaves e difusas, na tinta quente (nunca preto puro), usadas
    // com moderação em superfícies flutuantes/elevadas.
    boxShadow: {
      none: "none",
      sm: "0 1px 2px rgb(var(--text) / 0.05)",
      DEFAULT:
        "0 1px 2px rgb(var(--text) / 0.05), 0 6px 16px rgb(var(--text) / 0.07)",
      md: "0 2px 4px rgb(var(--text) / 0.05), 0 12px 28px rgb(var(--text) / 0.09)",
      lg: "0 2px 4px rgb(var(--text) / 0.05), 0 12px 28px rgb(var(--text) / 0.09)",
      xl: "0 2px 4px rgb(var(--text) / 0.05), 0 12px 28px rgb(var(--text) / 0.09)",
    },
  },

  plugins: [require("@tailwindcss/typography")],
}
