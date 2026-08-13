export default defineNuxtConfig({
  compatibilityDate: "2024-04-03",
  devtools: { enabled: true },
  modules: [
    "@nuxtjs/tailwindcss",
    "@nuxtjs/robots",
    "@nuxtjs/sitemap",
    "@nuxt/content",
    "@vueuse/nuxt",
    "@nuxt/fonts",
  ],
  site: {
    url: "https://pedroruviaro.com.br/",
    name: "pedroruviaro - Desenvolvedor Front-End",
  },
  // Chaves do EmailJS usadas pelo formulário de contato (server/api/contato.post.ts).
  // Só existem no servidor: nada aqui vai para o bundle do navegador.
  // Sobrescreva com NUXT_EMAILJS_SERVICE_ID, NUXT_EMAILJS_TEMPLATE_ID,
  // NUXT_EMAILJS_PUBLIC_KEY, NUXT_EMAILJS_PRIVATE_KEY e NUXT_EMAILJS_TO_EMAIL.
  runtimeConfig: {
    emailjs: {
      serviceId: "",
      templateId: "",
      publicKey: "",
      privateKey: "",
      toEmail: "pedrodruviaro@gmail.com",
    },
  },
  sitemap: {
    strictNuxtContentPaths: true,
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
      script: [
        {
          // No-flash: aplica o tema antes do paint (localStorage > preferência do SO, padrão dark)
          innerHTML: `(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}document.documentElement.classList.toggle('dark',t!=='light');}catch(e){document.documentElement.classList.add('dark');}})();`,
          tagPosition: "head",
        },
      ],
    },
  },
  fonts: {
    families: [
      {
        name: "Inter",
        provider: "google",
        weights: [400, 500, 600, 700],
      },
      {
        name: "Lora",
        provider: "google",
        weights: [400, 500, 600, 700],
        styles: ["normal", "italic"],
      },
    ],
  },
  content: {
    highlight: {
      theme: {
        default: "github-light",
        dark: "dracula-soft",
      },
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
})
