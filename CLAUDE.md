# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Personal site + blog of Pedro Ruviaro — https://pedroruviaro.com.br/. Nuxt 4 SSR, `@nuxt/content` v3 for the blog, Tailwind for styling.

**All UI copy and code comments are in Brazilian Portuguese** (`htmlAttrs.lang: "pt-BR"`). Match that when adding either.

## Commands

Package manager is **pnpm** (`packageManager` is pinned in package.json). Node **22** (`.nvmrc`; o `@nuxtjs/sitemap` 9 exige Node ^22.22.3, e o Content usa o `node:sqlite` nativo, então não suba para menos que isso).

A estrutura é a do Nuxt 3 (pages/, components/ ... na raiz): `srcDir: "."` no nuxt.config mantém isso no Nuxt 4, que por padrão esperaria tudo em `app/`.

O Node precisa acompanhar o pnpm: o corepack que vem embutido no Node 20 é anterior à 0.31.0 e quebra ao carregar o pnpm 10+ (`ERR_VM_DYNAMIC_IMPORT_CALLBACK_MISSING`), derrubando o install na Netlify. Ao subir a versão do `packageManager`, confira se o Node do `.nvmrc` traz um corepack compatível.

```bash
pnpm install
pnpm dev        # dev server on :3000
pnpm build      # nitro server build -> .output/
pnpm generate   # static prerender
pnpm preview
```

There is **no test suite and no linter/formatter configured** — no test script, no vitest/eslint/prettier dependency. Don't reference or invent one. `nuxt typecheck` is also not usable: `vue-tsc` isn't installed and the command fails on module resolution, not on project errors.

To verify a change, run `pnpm build` (it type-checks templates and fails on real errors) and/or `pnpm dev`.

## Design system — read before touching any style

The site is **light only**. There is no dark theme, no `.dark` class, no `darkMode` in the Tailwind config, no theme composable or toggle, and no `prefers-color-scheme` media query. Don't reintroduce any of them, and don't write `dark:` variants.

Every color flows through **RGB-triplet CSS custom properties** defined once in [assets/css/main.css](assets/css/main.css) under `:root`, then exposed to Tailwind in [tailwind.config.js](tailwind.config.js) as `rgb(var(--token) / <alpha-value>)`.

The palette is neutral (branco, grafite, cinza) plus **one accent**:

| token | hex | role |
| --- | --- | --- |
| `--bg` | `#FFFFFF` | fundo global, branco chapado (sem textura) |
| `--surface` | `#F4F4F4` | faixas de seção, placeholders de imagem, botão secundário |
| `--text` | `#1C1C1C` | texto, botão primário e o fundo invertido do footer |
| `--text-muted` | `#5E5E5E` | texto secundário **sobre o branco** |
| `--border` | `#AEAEAE` | filetes e bordas; texto secundário **só sobre o fundo escuro** |
| `--accent` | `#5F935D` | logo, links, foco, hover do botão primário, marcadores |
| `--accent-dark` | `#4C764A` | hover de links accent |
| `--accent-fg` | `#FFFFFF` | texto sobre accent |

Rules that follow from this:

- **Never hardcode a hex/rgb color or use a stock Tailwind palette color** (`text-indigo-500`, `bg-slate-900`, …). Use the semantic utilities: `bg-bg`, `bg-surface`, `text-text`, `text-text-muted`, `border-border`, `bg-accent`/`text-accent`, `text-accent-fg`.
- **`#AEAEAE` is not a text color on white** (contraste ~2.3:1, reprova o WCAG AA). On white use `text-text-muted`; `text-border` is for the dark footer (`bg-text`), where it reads at ~8:1.
- `--surface` and `--text-muted` are derived tones, not part of the base palette the owner gave (`#FFFFFF`, `#1C1C1C`, `#AEAEAE`, `#5F935D`). Don't add more greys.
- The accent is the **only** brand color: use it sparingly (identity, links, markers, hover). No second hue, no gradients, no glow.
- The one exception is `--danger` (`#B42318`, `text-danger` / `border-danger`), a red reserved for **form validation errors** (field border, message, send-failure notice in [components/Contact/Form.vue](components/Contact/Form.vue)). Not for decoration or anything else.
- Divisores: `border-border/40` (ou `/50` em volta de imagens). Triplets are stored **without** `rgb()` precisely so this works.
- **Cantos secos.** `borderRadius` is overridden: `rounded-sm` (2px) for tags, `rounded` (4px) for botões e campos, `rounded-lg` (6px) is the max; `md`/`xl`/`2xl`/`3xl` collapse onto 4/6px. Images and cards are square. `rounded-full` is only for the logo and dot markers.
- **Sombras** only on floating surfaces (none in use today besides the scale itself). Inline content is flat.
- All text renders at full opacity; hover feedback is underline, color or the arrow nudging, not `opacity-*`.

## Typography

**Inter** only (`font-sans`, weights 300–600, from `@nuxt/fonts`, self-hosted at build time).

- **Carregamento** (PageSpeed mobile): `features.inlineStyles: true` no nuxt.config inlina também o CSS de entrada (o padrão só inlina o dos componentes `.vue`), então não há `<link rel="stylesheet">` bloqueando a renderização. A Inter é variável (um woff2 por subset serve todos os pesos), limitada aos subsets `latin`/`latin-ext` e com `preload` só do latin normal, para a fonte não depender do CSS para ser descoberta. Se mudar o CSS global, confira que o HTML da home não voltou a ter `<link rel="stylesheet" href="/_nuxt/entry...">` no `<head>`.
- **Títulos**: [components/Base/Title.vue](components/Base/Title.vue), `size` xs→2xl, Inter medium with tracking that tightens as size grows. `caps` puts it in caixa alta — used for page titles and section titles ("PROJETOS EM DESTAQUE"), as in the reference. `2xl` is the giant page title (up to `8.5rem`).
- **Page headers** go through [components/Base/PageHeader.vue](components/Base/PageHeader.vue): `BaseTitle size="2xl" caps` (no label above it and no divider below), optional paragraph (default slot) and a `#title` slot for titles with `<br />`.
- **Corpo** is Inter 16px with `line-height: 1.6`, set once on `body`.
- **Microcopy** (labels, tags, botões) uses the `.microcopy` class from main.css: Inter medium, 12px, caixa alta, `tracking-[0.08em]`.
- **Botões** are [components/Base/Button.vue](components/Base/Button.vue): rectangular, `primary` (`bg-text`, hover accent), `secondary` (`bg-surface`), `inverse` (for dark backgrounds); `arrow` adds ↗, `block` makes it full width with the arrow on the right. It renders `NuxtLink` when given `to`. Don't hand-roll button classes.

## Logo

[components/Logo/Mark.vue](components/Logo/Mark.vue) (`<LogoMark />`) is the brand: an accent circle with `/>` drawn as strokes (not text, so it doesn't depend on the font). [components/Logo/Badge.vue](components/Logo/Badge.vue) (`<LogoBadge />`) is the hero seal: the same mark with a rotating ring of text (`<textPath>`, stops under `prefers-reduced-motion`). [public/favicon.svg](public/favicon.svg) is the same mark in SVG and `favicon.ico` (16/32/48) is generated from it; `public/og.png` (1200×630) is the social banner, referenced in app.vue.

## Motion (GSAP)

Animation is GSAP (`gsap`, with the free `ScrollTrigger` and `SplitText` plugins). Rules that keep it safe:

- **Server never imports GSAP.** [utils/motion.ts](utils/motion.ts) exposes `loadMotion()` (dynamic import, one chunk, registers the plugins once) and `prefersReducedMotion()`. Anything that animates goes through them, inside `onMounted`/directive hooks.
- **Content must exist and be readable without JS.** The SSR HTML is complete. Directives mark elements `data-reveal="pending"` / `data-reveal-group="pending"` on the server (`getSSRProps`); [main.css](assets/css/main.css) hides them **only** when `html.js` is set (inline script in app.vue's `useHead`) and `prefers-reduced-motion: no-preference`, with a 3s CSS `failsafe` animation that shows everything if the JS never takes over. The directive sets the initial inline state and removes the attribute in the same task. Every animation path must `try/catch` and release the attribute on failure.
- **Reduced motion = no motion**: every directive/component returns early and releases the element.
- Directives live in [utils/motionDirectives.ts](utils/motionDirectives.ts), registered by the universal [plugins/motion.ts](plugins/motion.ts) (universal on purpose: they need to exist on the server for `getSSRProps`): `v-reveal` (fade/rise on enter; `{ group: true }` animates direct children with `ScrollTrigger.batch`, so long lists animate as they scroll in; it waits for `fontsReady()` first so it starts together with the hero, and `delay` only applies to elements already on screen at mount, which is what sequences the load: on short mobile screens the first sections are visible at load and must enter after the hero title), `v-clip` (clip-path wipe open on enter, used on the home photo), `v-parallax` (image drifts inside an `overflow-hidden` parent), `v-magnetic` (buttons, pointer devices only; `BaseButton` already uses it, off for `block`). The plugin refreshes ScrollTrigger on `page:finish`.
- O header anima na entrada com `v-reveal="{ group: true, y: -20 }"` no container (logo, navegação e hambúrguer descem em sequência); o `<header>` em si não, porque já usa `transform` para esconder ao rolar.
- Components with their own timelines: [Home/Hero.vue](components/Home/Hero.vue) (SplitText name + badge intro) and [Home/Marquee.vue](components/Home/Marquee.vue) (infinite strip whose speed follows scroll velocity). Create tweens inside `gsap.context()` and `revert()` it in `onBeforeUnmount`.
- A landing (`layouts/landing.vue`) tem a própria entrada da primeira dobra: uma timeline só em [utils/landingIntro.ts](utils/landingIntro.ts), disparada pelo layout, sobre peças marcadas com `data-intro` (`drop` header, `field` campo do H1, `wipe` foto, `rise` textos). O estado inicial vem do CSS do layout (mesmo esquema `html.js` + failsafe 3s). O `field` abre por clip-path e as linhas do H1 sobem de máscaras (SplitText, revertido no fim): decisão do dono, ciente de que o H1 é o LCP e passa a esperar o GSAP (medido a 1,6 Mbps, o "4G lento" do Lighthouse: o LCP foi de ~0,95s para ~4s, porque o entry JS de ~235KB gzip + o GSAP só ficam prontos em ~4s e quem mostra a dobra é o failsafe). As linhas do H1 continuam divididas depois da entrada: desfazer o SplitText no fim gera texto novo e o navegador remede o LCP; só desfaz quando a largura muda. O `wipe` espera a foto decodificar, para não revelar a caixa vazia.
- Animate only `opacity` and `transform` (no layout shift), and use `clearProps` when done so Tailwind hover transforms keep working.
- The header hides on scroll down and returns on scroll up (CSS transform, `focus-within` brings it back for keyboard users).
- To check animations in a browser, a plain headless screenshot is misleading (virtual time stalls the GSAP ticker): drive Chrome over CDP and wait in real time.

## Content pipeline

Posts are markdown in `content/insights/`, served at `/insights/<filename>`.

Frontmatter is minimal — only `date` (string `"YYYY-MM-DD"`) and `tag` (a **single** string, not an array):

```markdown
---
date: "2025-04-24"
tag: "css"
---

# Title lives in the h1, not in frontmatter
```

The post title is the `# h1` inside the body; listing components read `title` from the parsed doc. Tags are free-form strings that drive `/insights/tag/<tag>` — adding a post with a new tag creates that page implicitly, no registry to update.

Markdown rendering:
- A página do post (`pages/insights/[...slug].vue`) busca com `queryCollection("insights").path(route.path).first()` e responde 404 (`setResponseStatus`) quando não acha.
- Prose components are overridden in `components/content/` (`ProseA` forces `target="_blank"`, `ProseCodeInline` restyles inline code). Add files there to restyle other elements.
- Prose styling (colors, links, headings, `pre`, `img`) lives in the `typography` block of tailwind.config.js, mapped to the tokens, so pages only need `prose prose-lg`.
- Syntax highlighting is Shiki with a **single theme** (`github-light`) configured in nuxt.config. The `.shiki` rule at the bottom of main.css forces the `--surface` token with `!important`. New languages must be added to `content.build.markdown.highlight.langs`.
- Some posts embed raw HTML with stock Tailwind classes in code samples — those are documentation of the snippet, not app styling, and are exempt from the color rules above.

## Portfólio

Projects are markdown in `content/portfolio/<slug>.md`, served at `/portfolio/<slug>` by [pages/portfolio/[slug].vue](pages/portfolio/[slug].vue). Unlike posts, the **title is in the frontmatter** (the body may be empty while the text isn't written). Frontmatter: `title`, `category` (tipo em texto livre), `group` (`sistemas` | `sites` | `ferramentas`: o bloco da página `/portfolio`), `origin` (`migrate` | `bowe` | `freelance` | `pessoal`: o rótulo do card), `summary?` (uma frase: abre a página e vira a meta description), `order` (listing order, global), `featured` (the home shows the first 4 by `order`), `cover {src, alt}`, `stack[]`, `liveUrl?`, `repoUrl?`, `images[] {src, alt, caption?, full?}`. The body is the project text.

`images` feeds [components/Portfolio/Bento.vue](components/Portfolio/Bento.vue): 6-column grid, a size pattern that repeats every 5 images, with a tail that closes the last row for 1–4 leftovers. Each image opens `<BaseLightbox />` (mounted on the project page) with `full || src` — `full` is for full-page screenshots (the landing pages), where `src` is just the top. Listing cards are [components/Portfolio/Card.vue](components/Portfolio/Card.vue). There is no carousel and no Swiper dependency anymore. A listagem agrupa por `group` na ordem e com os textos de [constants/portfolio.ts](constants/portfolio.ts) (que também traduz `origin`); para agrupar por origem em vez de tipo, troque o campo usado em [pages/portfolio/index.vue](pages/portfolio/index.vue). As imagens ficam em `public/images/portfolio/<slug>/` (webp, 1440 de largura; capturas altas ou de celular têm um `NN-nome.webp` para o bento e um `NN-nome-full.webp` para o lightbox).

## Content v3 (coleções)

As coleções são declaradas em [content.config.ts](content.config.ts): `insights` (`content/insights/**/*.md`, schema zod com `date` e `tag`) e `portfolio` (ver **Portfólio**). Consultas usam `queryCollection(...)` (`.where(...)`, `.order(...)`, `.select(...)`, `.all()`/`.first()`/`.count()`); os campos são `id` e `path` (sem underscore). Nas listagens use `.select(...)` só com os campos necessários: sem isso o corpo inteiro de cada documento vai no payload da página. Um campo novo no frontmatter precisa entrar no schema.

O sitemap só enxerga as coleções por causa do `defineSitemapSchema({ name })` em cada schema, e o módulo `@nuxtjs/sitemap` precisa vir **antes** do `@nuxt/content` em `modules`. `content.experimental.sqliteConnector: "native"` evita o `better-sqlite3` (compilação nativa) no deploy.

`pnpm-workspace.yaml` tem `overrides` para vulnerabilidades transitivas do `pnpm audit` (hoje zerado). Ao adicionar um override, prenda na mesma série major quando a major nova mudar o formato do pacote (`cross-spawn` 8 é só ESM e quebra o `postinstall`) e rode `pnpm build` depois. O `zod` do Content está forçado para a v4 (a mesma do projeto, exigida pelo sitemap/robots); o `@nuxt/devtools` fica como devDependency explícita na v4 porque a 3.x, puxada como peer, trazia o `simple-git` vulnerável.

## Pagination

[pages/insights/index.vue](pages/insights/index.vue) (`LIMIT` 14) and [pages/insights/tag/[slug].vue](pages/insights/tag/[slug].vue) (`LIMIT` 10) implement the **same pattern twice**, near-identically: `useAsyncData` + `queryCollection().count()` for the total, and a `useAsyncData` with `watch: [currentPage]` for the page itself, driven by the `?page=` query (SSR na primeira carga, cliente nas trocas de página). The buttons are shared in [components/Posts/Pagination.vue](components/Posts/Pagination.vue). If you fix a bug in one page, fix the other.

## Legacy URL redirects

`routeRules` in nuxt.config keeps already-published URLs alive: `/notes/**` → `/insights/**` and `/about` → `/sobre`, both 301. These are indexed externally — don't remove them or rename those sections without adding new rules.

## Layout and shared state

- [components/Layout/Header.vue](components/Layout/Header.vue): sticky bar (`h-16`) with `<LogoMark />` + name on the left, links from [constants/navigation.ts](constants/navigation.ts) and the "Vamos conversar" button from `md` up; below `md` a hamburger (two bars that morph into an X) that opens a full-screen dark menu (`bg-text`) with large links, the CTA and email/social at the bottom; it opens with a CSS `clip-path` wipe and staggered items (`--i`), lives **outside** the `<header>` (its `transform` would trap `position: fixed`), locks page scroll while open, and closes on navigation, Esc and when the viewport reaches `md`. The active link is wrapped in brackets (`[ Sobre ]`), matched by path prefix so `/insights/...` and `/portfolio/...` count. `scroll-padding-top` on `html` in main.css keeps hash targets clear of the bar; update it if the header height changes.
- [components/Layout/Footer.vue](components/Layout/Footer.vue) (`id="rodape"`): dark band (`bg-text`), logo, email field, social icons, a single untitled navigation column (`navLinks`), and the link to `/politica-de-privacidade`. The home's last section ([components/Home/LatestPosts.vue](components/Home/LatestPosts.vue)) uses a negative bottom margin to sit flush against it.
- [components/Layout/SocialLinks.vue](components/Layout/SocialLinks.vue) draws the icons as inline SVG with `currentColor`, keyed by the `icon` filename in [constants/social.ts](constants/social.ts).
- [composables/useLightbox.ts](composables/useLightbox.ts) holds the open state of the lightbox overlay, rendered once per page (`<BaseLightbox />`) and opened by calling `open()` from anywhere.

## Contact form

[pages/contato.vue](pages/contato.vue) (`/contato`) is the single contact surface. The email field in the hero and in the footer ([components/Contact/EmailCta.vue](components/Contact/EmailCta.vue)) **doesn't send anything**: it navigates to `/contato?email=...`, and the service buttons on the home go to `/contato?assunto=...`. [components/Contact/Form.vue](components/Contact/Form.vue) reads both query params as initial values (capped at the field `maxlength`).

- The form has three fields (`nome`, `email`, `assunto` — labelled "Mensagem") and the submit state machine as local state (`idle` / `sending` / `success` / `error`). On success it moves focus to the confirmation heading, and "Enviar outra mensagem" calls `reset()`. On mount the `nome` input is focused, but only when `(pointer: fine)` matches (with `preventScroll`): on touch devices autofocus would pop the keyboard over the page.
- Social links are data in [constants/social.ts](constants/social.ts) (`socialLinks`, `contactEmail`), typed as `SocialLink` in types.ts.

Sending goes through [server/api/contato.post.ts](server/api/contato.post.ts), which validates the payload and posts to a **Google Apps Script Web App** bound to a Google Sheet (no SDK dependency, plain REST). The webhook URL and shared secret live in `runtimeConfig.sheets` in nuxt.config, so they stay server-side; see [.env.example](.env.example) for the `NUXT_SHEETS_*` variables. The secret is required in the payload because the Web App itself is public once deployed.

Two consequences worth knowing: the route needs the Nitro server, so a pure `pnpm generate` deploy would ship a form that 404s on submit; and validation is duplicated on purpose (client for the inline field errors, server because the endpoint is public), the length caps in `MAX_LENGTH` mirror the `maxlength` attributes on the fields.

[pages/politica-de-privacidade.vue](pages/politica-de-privacidade.vue) describes exactly this flow (form → Google Sheets, no analytics, no tracking cookies, fonts self-hosted). If the data flow changes (newsletter, analytics, a new form), update that page and its `UPDATED_AT`.

## Commits

- **Mensagem em uma linha só** (`git commit -m "tipo: resumo"`), no estilo do histórico (`feat:`, `perf:`, `fix:`...), sem corpo e sem lista de itens.
- **Sem co-autoria**: não adicione `Co-Authored-By` nem outra linha de atribuição ao Claude nos commits (nem nas descrições de PR). Esta regra vale mesmo que o ambiente sugira o contrário.

## Conventions

- Components are auto-imported with the directory as prefix: `components/Home/Hero.vue` → `<HomeHero />`, `components/Base/Title.vue` → `<BaseTitle />`. Two directories that yield the same name collide (that's why the parked folder is `-Projects/`, not `-Portfolio/`).
- `BaseTitle`, `BasePageHeader`, `BaseButton` and `BaseContainer` (`max-w-6xl`) are the layout/typography primitives — prefer them over ad-hoc markup.
- Per-page SEO is `useSeoMeta()` in each page; the title suffix is the `titleTemplate` in [app.vue](app.vue). O sitemap deriva as rotas de conteúdo das coleções (ver **Content v3**).
- Page transitions are defined once in app.vue (`:transition` on `<NuxtPage>`) with the `.page-enter/leave` CSS in main.css, including scroll/hash restore in `onBeforeEnter`.
- `/gestao` exists but is not linked from the header.

## Dash-prefixed files (parked work)

`pages/-projects.vue` and `components/-Projects/` are an old, parked projects section (superseded by `/portfolio`). The behaviour differs by directory and is easy to get wrong:

- **Pages**: Nuxt's page scanner ignores a leading `-`, so `-projects.vue` produces **no route**.
- **Components**: the prefix is only stripped from the name — `components/-Projects/Card.vue` **is** auto-imported, as `<ProjectsCard />`. It's simply never rendered.

`types.ts` exports the `Project` type and `constants/projects.ts` the data for that section. Keep these in sync with site-wide refactors so the section isn't broken when it's turned back on — or delete them.

## Unused assets

- `public/images/github-logo.svg`, `linkedin-logo.svg`, `email-logo.svg` are no longer used by the footer (icons are inline SVG now); `codepen-logo.svg` and `live-demo-arrow.svg` are only referenced by the parked section. They still carry the old ink `#3F3734`.
- `public/images/logo.svg` and `public/images/projects-shape.svg` are not referenced anywhere and carry colors from older palettes.
- `public/images/profile.png` / `profile-crop.png` lost their use when the hero dropped the photo. `avatar-80/160/240.webp` are **0-byte files**. Regenerate a proper set before bringing a portrait back.
- [components/Layout/Banner.vue](components/Layout/Banner.vue) is not rendered anywhere. `public/images/wire.svg`, which it uses, is a **third-party brand mark** and keeps its own colors.
