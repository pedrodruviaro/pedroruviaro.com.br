export default defineNuxtConfig({
  compatibilityDate: "2026-12-13",
  // Nuxt 4 espera o código da aplicação em `app/`; mantemos a estrutura
  // anterior (pages/, components/ ... na raiz) apontando srcDir para ela.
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
  // Webhook do Apps Script usado pelo formulário de contato (server/api/contato.post.ts).
  // Só existe no servidor: nada aqui vai para o bundle do navegador.
  // Sobrescreva com NUXT_SHEETS_WEBHOOK_URL e NUXT_SHEETS_SECRET.
  runtimeConfig: {
    sheets: {
      webhookUrl: "",
      secret: "",
    },
  },
  // Redirects 301 permanentes: a seção foi renomeada de /notes para /insights,
  // então as URLs antigas (já publicadas no Google, LinkedIn, etc.) continuam
  // funcionando. O `**` preserva o restante do caminho:
  //   /notes/meu-post      -> /insights/meu-post
  //   /notes/tag/vue       -> /insights/tag/vue
  routeRules: {
    "/notes": { redirect: { to: "/insights", statusCode: 301 } },
    "/notes/**": { redirect: { to: "/insights/**", statusCode: 301 } },
    // Redirect 301: a rota /about foi renomeada para /sobre
    "/about": { redirect: { to: "/sobre", statusCode: 301 } },
  },
  tailwindcss: {
    cssPath: "~/assets/css/main.css",
  },
  app: {
    // A page transition (nome "page" + reset de scroll) é definida em app.vue,
    // via prop :transition do <NuxtPage>.
    head: {
      link: [
        { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
        { rel: "alternate icon", href: "/favicon.ico" },
      ],
    },
  },
  fonts: {
    families: [
      {
        name: "Manrope",
        provider: "google",
        weights: [400, 500, 600, 700],
      },
      {
        name: "DM Serif Display",
        provider: "google",
        weights: [400],
        styles: ["normal", "italic"],
      },
    ],
  },
  content: {
    // SQLite nativo do Node (>= 22.5): evita compilar o better-sqlite3 no deploy.
    experimental: { sqliteConnector: "native" },
    build: {
      markdown: {
        highlight: {
          // Tema único: o site não tem modo escuro.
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
