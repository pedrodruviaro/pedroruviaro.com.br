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
        accent: "rgb(var(--accent) / <alpha-value>)",
        "accent-dark": "rgb(var(--accent-dark) / <alpha-value>)",
        "accent-fg": "rgb(var(--accent-fg) / <alpha-value>)",
        danger: "rgb(var(--danger) / <alpha-value>)",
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
      },
      typography: () => ({
        DEFAULT: {
          css: {
            "--tw-prose-body": "rgb(var(--text-muted))",
            "--tw-prose-headings": "rgb(var(--text))",
            "--tw-prose-bold": "rgb(var(--text))",
            "--tw-prose-links": "rgb(var(--accent))",
            "--tw-prose-quotes": "rgb(var(--text))",
            "--tw-prose-quote-borders": "rgb(var(--accent))",
            "--tw-prose-bullets": "rgb(var(--accent))",
            "--tw-prose-counters": "rgb(var(--text-muted))",
            "--tw-prose-hr": "rgb(var(--border) / 0.5)",
            "--tw-prose-captions": "rgb(var(--text-muted))",
            "--tw-prose-code": "rgb(var(--text))",
            "--tw-prose-pre-bg": "rgb(var(--surface))",
            maxWidth: "none",
            lineHeight: "1.6",
            "h1, h2, h3, h4": {
              lineHeight: "1.1",
              fontWeight: "500",
              letterSpacing: "-0.02em",
            },
            // O plugin envolve o código inline em crases; o design não usa.
            "code::before": { content: '""' },
            "code::after": { content: '""' },
            blockquote: {
              fontStyle: "normal",
              fontWeight: "400",
            },
            a: {
              fontWeight: "500",
              textDecoration: "none",
              textUnderlineOffset: "4px",
              "&:hover": { textDecoration: "underline" },
            },
            pre: {
              borderRadius: "6px",
              border: "1px solid rgb(var(--border) / 0.5)",
            },
            img: {
              border: "1px solid rgb(var(--border) / 0.5)",
            },
          },
        },
        // O `prose-lg` do plugin é mais aberto e anula a entrelinha do DEFAULT
        lg: {
          css: {
            lineHeight: "1.6",
            "p, ul, ol": { marginTop: "0.9em", marginBottom: "0.9em" },
            li: { marginTop: "0.35em", marginBottom: "0.35em" },
            h2: { marginTop: "1.35em", marginBottom: "0.55em" },
            h3: { marginTop: "1.35em", marginBottom: "0.5em" },
            "pre, blockquote": { marginTop: "1.5em", marginBottom: "1.5em" },
          },
        },
      }),
    },
    borderRadius: {
      none: "0",
      sm: "2px",
      DEFAULT: "4px",
      md: "4px",
      lg: "6px",
      xl: "6px",
      "2xl": "6px",
      "3xl": "6px",
      full: "9999px",
    },
    // Só para superfícies flutuantes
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
