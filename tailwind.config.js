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
        "brand-fg": "rgb(var(--brand-fg) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        "accent-fg": "rgb(var(--accent-fg) / <alpha-value>)",
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        display: ["Lora", "ui-serif", "Georgia", "serif"],
      },
      typography: () => ({
        DEFAULT: {
          css: {
            "--tw-prose-body": "rgb(var(--text-muted))",
            "--tw-prose-headings": "rgb(var(--text))",
            "--tw-prose-bold": "rgb(var(--text))",
            "--tw-prose-links": "rgb(var(--brand))",
            "--tw-prose-quotes": "rgb(var(--text))",
            "--tw-prose-quote-borders": "rgb(var(--accent))",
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
              fontFamily: "Lora, ui-serif, Georgia, serif",
            },
          },
        },
      }),
    },
    // Arredondamento discreto: a escala do Tailwind é substituída por três
    // degraus curtos, para o canto suavizar sem virar "pílula".
    //   DEFAULT (4px) -> botões, campos, tags, pills
    //   lg (8px)      -> superfícies maiores: imagens, diálogo, código
    // `full` fica reservado a marcadores circulares.
    borderRadius: {
      none: "0",
      sm: "2px",
      DEFAULT: "4px",
      md: "6px",
      lg: "8px",
      xl: "8px",
      "2xl": "8px",
      "3xl": "8px",
      full: "9999px",
    },
    // Estética flat: nenhuma sombra no sistema.
    boxShadow: {
      none: "none",
    },
  },

  plugins: [require("@tailwindcss/typography")],
}
