export default defineNuxtConfig({
  compatibilityDate: "2026-12-13",
  // Mantém pages/, components/... na raiz (o Nuxt 4 esperaria tudo em `app/`)
  srcDir: ".",
  serverDir: "server",
  devtools: { enabled: true },
  modules: [
    "@nuxtjs/tailwindcss",
    "@nuxtjs/robots",
    // O sitemap precisa vir antes do content para enxergar as coleções.
    "@nuxtjs/sitemap",
    "@nuxt/content",
    "@vueuse/nuxt",
    "@nuxt/fonts",
  ],
  site: {
    url: "https://pedroruviaro.com.br/",
    name: "pedroruviaro - Desenvolvedor Front-End",
  },
  // Só no servidor. Valores em NUXT_SHEETS_WEBHOOK_URL e NUXT_SHEETS_SECRET.
  runtimeConfig: {
    sheets: {
      webhookUrl: "",
      secret: "",
    },
  },
  // URLs antigas já indexadas: não remover
  routeRules: {
    "/notes": { redirect: { to: "/insights", statusCode: 301 } },
    "/notes/**": { redirect: { to: "/insights/**", statusCode: 301 } },
    "/about": { redirect: { to: "/sobre", statusCode: 301 } },
  },
  tailwindcss: {
    cssPath: "~/assets/css/main.css",
  },
  app: {
    head: {
      link: [
        { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
        { rel: "alternate icon", href: "/favicon.ico" },
      ],
    },
  },
  // Inclui o CSS de entrada, que como <link> bloqueava a renderização
  features: {
    inlineStyles: true,
  },
  fonts: {
    families: [
      {
        name: "Inter",
        provider: "google",
        weights: [300, 400, 500, 600],
        // Sem isso saem @font-face de cirílico, grego e vietnamita em toda página
        subsets: ["latin", "latin-ext"],
        // Fonte variável: um arquivo serve todos os pesos
        preload: { subsets: ["latin"], styles: ["normal"], weights: [400] },
      },
    ],
  },
  content: {
    // SQLite nativo do Node (>= 22.5): evita compilar o better-sqlite3 no deploy.
    experimental: { sqliteConnector: "native" },
    build: {
      markdown: {
        highlight: {
          theme: "github-light",
          langs: [
            "vue",
            "html",
            "css",
            "javascript",
            "js",
            "jsx",
            "typescript",
            "ts",
            "php",
            "go",
          ],
        },
      },
    },
  },
})
