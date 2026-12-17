---
title: "Site Estúdio Sete"
category: "Site institucional"
group: "sites"
origin: "freelance"
order: 5
featured: false
summary: "Site de um estúdio de branding e tráfego pago, com mural animado de cases, blog em Markdown, formulários com e-mail via Resend e SEO técnico, tudo pré-renderizado."
cover:
  src: "/images/portfolio/estudio-sete-site/01-home-mural.webp"
  alt: "Home com o mural de cases montado: 11 imagens ao redor do logo e o botão Explorar cases"
stack:
  - "Nuxt 4"
  - "Vue 3"
  - "TypeScript"
  - "GSAP"
  - "Nuxt Content"
  - "Nuxt Image"
  - "Resend"
images:
  - src: "/images/portfolio/estudio-sete-site/01-home-mural.webp"
    alt: "Home com o mural de cases montado: 11 imagens ao redor do logo e o botão Explorar cases"
    caption: "Home"
  - src: "/images/portfolio/estudio-sete-site/02-home-servicos.webp"
    alt: "Seção de serviços: cards empilhados, com índice das etapas à esquerda e o card Estratégia de marca em destaque"
    caption: "Serviços"
  - src: "/images/portfolio/estudio-sete-site/03-home-mobile.webp"
    full: "/images/portfolio/estudio-sete-site/03-home-mobile-full.webp"
    alt: "Home no celular: mural em duas colunas, menu compacto e botão de WhatsApp"
    caption: "No celular"
  - src: "/images/portfolio/estudio-sete-site/04-cases-lista.webp"
    alt: "Página de cases: lista tipográfica com preview da capa seguindo o cursor"
    caption: "Lista de cases"
  - src: "/images/portfolio/estudio-sete-site/05-case-studio-celula.webp"
    alt: "Página de um case aberta em acesso direto: imagem de capa, resumo e texto"
    caption: "Case"
  - src: "/images/portfolio/estudio-sete-site/06-blog-artigo.webp"
    alt: "Artigo do blog com categoria, autoria, tempo de leitura e índice Neste artigo na lateral"
    caption: "Blog"
---

<!-- Texto gerado a partir do projeto.md: revisar e preencher o papel (o que eu fiz, escopo e resultados). -->

## Contexto e propósito

O Estúdio Sete é um estúdio de comunicação que vende estratégia de marca, identidade visual e gestão de tráfego pago para pequenos negócios. O site precisa fazer três coisas:

1. **Mostrar o portfólio** de forma que o visual do estúdio seja a própria demonstração.
2. **Gerar contato**: formulário na home, página `/contato`, botão flutuante de WhatsApp e links para agendar um diagnóstico.
3. **Ser encontrado no Google**: o blog em Markdown e os dados estruturados sustentam a frente de tráfego pago e de marca do estúdio.

O público são donos de pequenos negócios que avaliam a contratação de branding e anúncios.

## O que foi construído

- **Home com abertura animada.** Uma cortina cobre a tela enquanto o logo se monta; depois o logo voa até o hero. A rolagem abre um mural (bento grid) com 11 imagens de cases. Com "menos movimento" ativado, não há cortina e o hero entra sozinho.
- **Cases como overlay sobre a home.** Clicar num tile faz a imagem "voar" do mural até a página do case, e a home continua montada por baixo, com a rolagem preservada. A mesma rota funciona em acesso direto: o HTML já chega com o case aberto.
- **Lista de cases (`/cases`)** com preview da capa seguindo o cursor.
- **7 cases** em `/cases/<slug>`, todos alimentados por um único arquivo de dados (`app/data/projects.ts`). Adicionar um case ali já o coloca no mural, na lista, nas rotas e no sitemap.
- **Seção de serviços** como pilha de cards (`position: sticky`, funciona sem JS) com ilustrações desenhadas com GSAP/ScrollTrigger conforme a rolagem.
- **Blog** (`/blog`) com filtro por categoria, índice "Neste artigo", tempo de leitura, bloco de chamada (`::cta-box`) dentro do Markdown e "Leia também". 4 artigos publicados.
- **Formulário de contato** (home e `/contato`) e **formulário de briefing** (`/briefing`, enviado ao cliente após o primeiro contato, sem link no site). Validação própria no cliente, envio por e-mail e fallback para WhatsApp em caso de erro.
- **Páginas `/sobre` e `/privacidade`** (política em linha com a LGPD).
- **Interações:** cursor customizado, botões magnéticos, adesivos arrastáveis (Draggable), transição entre páginas com a View Transitions API nativa.
- **Prévia dos e-mails em desenvolvimento** (`/_emails/contato`, `/_emails/briefing`), que respondem 404 em produção.

## Stack e decisões técnicas

| Camada | Tecnologia |
|---|---|
| Framework | Nuxt 4.7, Vue 3.5, TypeScript, Vite |
| Animação | GSAP (ScrollTrigger; Draggable e Inertia carregados sob demanda) |
| Conteúdo | `@nuxt/content` v3, coleção `blog` com schema Zod validado no build |
| Imagens | `@nuxt/image` (AVIF/WebP, `srcset` por célula do grid) |
| Fontes | `@nuxt/fonts`, Chillax local (400/500/600) com preload |
| Servidor | Rotas Nitro em `server/api/*` (contato e briefing) |
| E-mail | API HTTP do Resend, sem SDK |
| Deploy | Netlify (`nuxt build`; páginas no CDN, só `/api/*` roda como função) |

Decisões de arquitetura:

- **Tudo pré-renderizado.** Home, cases, blog, sobre, contato e briefing saem como HTML estático no build (`nitro.prerender` com `crawlLinks` e lista explícita de rotas). O deploy usa `nuxt build` e não `nuxt generate`, porque o `generate` não cria as rotas de API dos formulários.
- **Dados centralizados.** Cases em `app/data/projects.ts` e textos fixos/serviços em `app/data/site.ts`. As mesmas fontes alimentam o mural, as rotas, o sitemap e os dados estruturados.
- **Conteúdo em Markdown.** Um arquivo por artigo; o frontmatter inválido (categoria fora da lista, data errada) quebra o build com o motivo. Rascunhos (`draft: true`) ficam fora da listagem, do sitemap e do build.
- **SQLite nativo do Node 22** para o `@nuxt/content`: nada para compilar no deploy.
- **Formulários com envio em duas vias.** `fetch` (JSON) quando há JS e `application/x-www-form-urlencoded` com redirect 303 quando não há. A validação do cliente só liga depois da montagem, então sem JS vale a validação nativa do navegador.
- **Anti-spam sem serviço externo:** campo-isca (`botcheck`), whitelist dos campos aceitos, limite de 2.000 caracteres por campo e recusa de `Origin` diferente do host. As chaves do Resend ficam só no servidor (`runtimeConfig`).
- **Acessibilidade de movimento:** `prefers-reduced-motion` é respeitado no script de abertura (decidido inline no `<head>`, antes da primeira pintura), no hero, no GSAP (`dur()` zera as durações) e no CSS. O cursor customizado só liga em dispositivos com `hover: hover` e ponteiro fino.

## SEO e performance

**SEO técnico**

- `@nuxtjs/sitemap` com fonte extra para o blog (`server/api/__sitemap__/blog.ts`): sem rascunhos e com `lastmod` vindo de `updatedAt` ou da data de publicação. O build gera 17 URLs no sitemap (páginas, 7 cases e 4 artigos).
- `@nuxtjs/robots`: `robots.txt` com link para o sitemap; `/briefing` fora do sitemap e com `noindex, nofollow`.
- `nuxt-seo-utils`: título, descrição, URL, `site_name` e locale preenchidos por página a partir da configuração do site. `lang="pt-BR"`.
- Open Graph e Twitter Card (`summary_large_image`) com banner único (`public/og.jpg`, 1200×630), gerado por script (`scripts/og-image.mjs`).
- **Dados estruturados (`nuxt-schema-org`):** `Organization` (identidade do site), um `Service` por etapa do trabalho, `ContactPage`, `AboutPage`, `CollectionPage`, `ItemPage` + `CreativeWork` por case e `BlogPosting` + `BreadcrumbList` por artigo, com autora e editora ligadas ao mesmo `@id`.
- Links antigos no formato `#/work/<slug>` (da versão estática anterior) são redirecionados para `/cases/<slug>`.
- Todas as imagens dos cases têm `width`/`height` reais e `alt` descritivo, para o layout montar antes do carregamento.

**Performance**

- CSS inline no HTML (`features.inlineStyles`): nenhuma folha de estilo bloqueia a primeira pintura.
- Fontes servidas pelo próprio domínio, com `<link rel="preload">` dos três pesos usados na primeira tela.
- Google Tag Manager carregado com `trigger: 'onNuxtReady'` (depois da hidratação), para não competir com o LCP. As tags e eventos são configurados no painel do GTM, fora do repositório.
- Imagens em AVIF/WebP com `sizes` por célula do mural; `fetchpriority="high"` na imagem principal do case e do artigo, `low` nos tiles do mural e `loading="lazy"` nas demais.
- Draggable e InertiaPlugin (~16 KB gzip) fora do bundle de entrada, importados só onde há adesivos arrastáveis.
- Pilha de serviços em CSS puro (`position: sticky`); o JS só acrescenta as animações.
