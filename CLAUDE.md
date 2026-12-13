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

The palette is terracota + off-white + neutros quentes:

| token | hex | role |
| --- | --- | --- |
| `--bg` | `#FAF8F5` | papel: fundo global |
| `--surface` | `#FFFCF8` | cards, diálogos, fundo de formulário |
| `--brand` | `#A94F36` | terracota: CTAs, links, elementos ativos, identidade |
| `--brand-light` | `#C96B4D` | hover / destaques secundários derivados do terracota |
| `--brand-dark` | `#713A2C` | hover mais profundo, estados de maior contraste |
| `--accent` | `#EBDAD3` | lavado de terracota: tags, navegação, hover sutil |
| `--text` / `--border` | `#3F3734` | grafite quente: 100% dos textos, ícones e divisores |

Plus derivatives: `--text-muted` (`rgb(112 101 96)`, a tinta lavada com o papel, para hierarquia de leitura), `--brand-fg` (o papel, para blocos invertidos como `bg-brand`) e `--accent-fg` (`--brand-dark`, para texto sobre `bg-accent`).

Rules that follow from this:

- **Never hardcode a hex/rgb color or use a stock Tailwind palette color** (`text-indigo-500`, `bg-slate-900`, …). Use the semantic utilities: `bg-bg`, `bg-surface`, `text-text`, `text-text-muted`, `border-border`, `bg-accent`, `bg-brand`/`text-brand`, `bg-brand-light`, `bg-brand-dark`.
- **No pure black and no cold greys.** `#3F3734` is the darkest ink in the system. **No blue and no roxo** — every accent is a variation of terracota or a warm neutral.
- Divisores are the ink at low alpha: `border-border/20` and `divide-border/20`. Triplets are stored **without** `rgb()` precisely so this works.
- The terracota wash (`--accent`) is **always a background, never text**: `bg-accent` carries `text-accent-fg` (brand-dark). Text over `bg-brand` uses `text-brand-fg`, never `text-white`.
- **Bordas arredondadas, soft e consistentes.** The Tailwind `borderRadius` scale is overridden with two steps: `rounded` (12px) for botões, campos, tags e badges; `rounded-lg` (20px) for superfícies maiores (cards, imagens, blocos de código). `md`/`xl`/`2xl`/`3xl` all collapse onto those steps, so there is no way to get an inconsistent corner by accident. `rounded-full` is reserved for badges/tags em pílula e marcas genuinamente circulares (bolinhas de lista, ponto do logo, barras de progresso).
- **Sombras suaves, usadas com moderação.** The `boxShadow` scale has soft, diffused shadows tinted with `--text` (never pure black) — reserved for floating/elevated surfaces (tooltips, o lightbox). Inline content (cards, imagens de post) stays flat; depth there comes from color, space and typography, not `shadow-*`.
- Flat direction otherwise: no gradients, no glow, no gradient-filled text, and **all text renders at full opacity** (use underline / border for hover feedback, not `opacity-*`).

## Typography

DM Serif Display (`font-display`) and Manrope (`font-sans`), both from `@nuxt/fonts`.

- **Títulos** are always DM Serif Display regular, `leading-[1.15]`, `tracking-tight`. Scale, not weight, carries the hierarchy — the font only ships weight 400, so avoid leaning on `bold`/medium for display text. [components/Base/Title.vue](components/Base/Title.vue) is the primitive: `size` xs→xl, `italic` for the DM Serif Display italic used in subtítulos and citações.
- **Corpo** is Manrope regular 16-18px with `line-height: 1.6`, set once on `body` in main.css. Don't sprinkle `leading-relaxed` on top of it.
- **Microcopy** (navegação, tags, labels, datas, botões, eyebrows) uses the `.microcopy` component class from main.css: Manrope medium, 12px, caixa alta, `tracking-[0.1em]`. Use it instead of re-typing `text-xs font-medium uppercase tracking-…`.
- **Botões** are outline: `border border-brand` + `.microcopy` + `hover:bg-accent`. There are no filled CTAs.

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
- The `prose` typography classes live on the wrapper in [pages/insights/[...slug].vue](pages/insights/[...slug].vue), with prose CSS variables mapped to the design tokens in tailwind.config.js.
- Syntax highlighting is Shiki with a **single theme** (`github-light`) configured in nuxt.config. Shiki writes the background inline on the `<pre>`, so the `.shiki` rule at the bottom of main.css forces the `--surface` token with `!important`. New languages must be added to `content.build.markdown.highlight.langs`. No Content v3 o Shiki deixa o `style` do `<pre>` vazio, mas a regra continua valendo.
- Some posts embed raw HTML with stock Tailwind classes in code samples — those are documentation of the snippet, not app styling, and are exempt from the color rules above.

## Content v3 (coleções)

As coleções são declaradas em [content.config.ts](content.config.ts): `insights` (`content/insights/**/*.md`, schema zod com `date` e `tag`). Consultas usam `queryCollection("insights")` (`.where("tag", "=", x)`, `.order("date", "DESC")`, `.select(...)`, `.all()`/`.first()`/`.count()`); os campos são `id` e `path` (sem underscore). Nas listagens use `.select("id", "path", "title", "tag", "date")`: sem isso o corpo inteiro de cada post vai no payload da página. Um campo novo no frontmatter precisa entrar no schema.

O sitemap só enxerga a coleção por causa do `defineSitemapSchema({ name: "insights" })` no schema, e o módulo `@nuxtjs/sitemap` precisa vir **antes** do `@nuxt/content` em `modules`. `content.experimental.sqliteConnector: "native"` evita o `better-sqlite3` (compilação nativa) no deploy.

`pnpm-workspace.yaml` tem `overrides` para vulnerabilidades transitivas do `pnpm audit` (hoje zerado). Ao adicionar um override, prenda na mesma série major quando a major nova mudar o formato do pacote (`cross-spawn` 8 é só ESM e quebra o `postinstall`) e rode `pnpm build` depois. O `zod` do Content está forçado para a v4 (a mesma do projeto, exigida pelo sitemap/robots); o `@nuxt/devtools` fica como devDependency explícita na v4 porque a 3.x, puxada como peer, trazia o `simple-git` vulnerável.

## Pagination

[pages/insights/index.vue](pages/insights/index.vue) (`LIMIT` 14) and [pages/insights/tag/[slug].vue](pages/insights/tag/[slug].vue) (`LIMIT` 10) implement the **same pattern twice**, near-identically: `useAsyncData` + `queryCollection().count()` for the total, and a `useAsyncData` with `watch: [currentPage]` for the page itself, driven by the `?page=` query (SSR na primeira carga, cliente nas trocas de página). If you fix a bug in one, fix the other.

## Legacy URL redirects

`routeRules` in nuxt.config keeps already-published URLs alive: `/notes/**` → `/insights/**` and `/about` → `/sobre`, both 301. These are indexed externally — don't remove them or rename those sections without adding new rules.

## Cross-component state

Shared state uses `useState` in composables rather than props:

- [components/Layout/Header.vue](components/Layout/Header.vue) is self-contained: a sticky bar (`h-16`, `bg-bg`, filete `border-border/20` embaixo) with `<Logo />` (Manrope bold) on the left and the links on the right from `md` up. Below `md` the links collapse into a hamburger toggle (local `isOpen`, closes on navigation, Esc and when the viewport reaches `md`). The active link is deliberately **not** styled differently; `NuxtLink` still sets `aria-current`. `scroll-padding-top` on `html` in main.css keeps hash targets clear of the bar, so update it if the header height changes.
- [composables/useLightbox.ts](composables/useLightbox.ts) holds the open state of the lightbox overlay. It's rendered once per page (`<BaseLightbox />`) and opened by calling `open()` from anywhere.

## Contact form

[pages/contato.vue](pages/contato.vue) (`/contato`, linked from the header nav) is the single contact surface of the site: the "Vamos conversar?" intro, the email as an alternative channel, and the form inline in a flat `bg-surface` card. There is no contact modal and no contact block in the footer, on `/sobre` or in the hero. The footer keeps only the Github / Linkedin / email icons and the copyright line.

- [components/Contact/Form.vue](components/Contact/Form.vue) has the three fields (`nome`, `email`, `assunto`) and the submit state machine as local state (`idle` / `sending` / `success` / `error`). On success it moves focus to the confirmation heading, and "Enviar outra mensagem" calls `reset()`. No autofocus on mount, on purpose: on a full page it would pop the mobile keyboard and skip the intro for screen readers.
- Social links are data in [constants/social.ts](constants/social.ts) (`socialLinks`, `contactEmail`), typed as `SocialLink` in types.ts, rendered by `<LayoutSocialLinks />`.

Sending goes through [server/api/contato.post.ts](server/api/contato.post.ts), which validates the payload and posts to a **Google Apps Script Web App** bound to a Google Sheet (no SDK dependency, plain REST). The webhook URL and shared secret live in `runtimeConfig.sheets` in nuxt.config, so they stay server-side; see [.env.example](.env.example) for the `NUXT_SHEETS_*` variables. The secret is required in the payload because the Web App itself is public once deployed, so it's the only thing stopping someone who finds the URL from writing arbitrary rows.

Setup is documented in [docs/google-sheets.md](docs/google-sheets.md) (how to publish the Web App, rotate the secret, redeploy after an edit), and the Apps Script source lives in the repo as [docs/apps-script.gs](docs/apps-script.gs) so it can be edited and re-pasted into the Apps Script editor. Neither file is part of the build. There is no email notification on submit: each row lands in the sheet only, so checking for new contacts means opening it (or wiring a Sheets notification rule, noted in the doc).

Two consequences worth knowing: the route needs the Nitro server, so a pure `pnpm generate` deploy would ship a form that 404s on submit; and validation is duplicated on purpose (client for the inline field errors, server because the endpoint is public), the length caps in `MAX_LENGTH` mirror the `maxlength` attributes on the fields.

## Conventions

- Components are auto-imported with the directory as prefix: `components/Home/Hero.vue` → `<HomeHero />`, `components/Base/Title.vue` → `<BaseTitle />`.
- `BaseTitle` and `BaseContainer` are the layout/typography primitives — prefer them over ad-hoc headings and width wrappers. See **Typography** above for how `BaseTitle` behaves.
- Fonts come from `@nuxt/fonts` (Google provider), declared in nuxt.config: **Manrope** as `font-sans`, **DM Serif Display** as `font-display`.
- Per-page SEO is `useSeoMeta()` in each page; the title suffix is the `titleTemplate` in [app.vue](app.vue). O sitemap deriva as rotas de conteúdo da coleção `insights` (ver **Content v3**).
- Page transitions are defined once in app.vue (`:transition` on `<NuxtPage>`) with the `.page-enter/leave` CSS in main.css, including scroll/hash restore in `onBeforeEnter`.

## Dash-prefixed files (parked work)

`pages/-projects.vue` and `components/-Portfolio/` are a parked portfolio section. The behaviour differs by directory and is easy to get wrong:

- **Pages**: Nuxt's page scanner ignores a leading `-`, so `-projects.vue` produces **no route**.
- **Components**: the prefix is only stripped from the name — `components/-Portfolio/Card.vue` **is** auto-imported, as `<PortfolioCard />`. It's simply never rendered.

So the page is genuinely disabled, the component is live-but-unused. `types.ts` exports the `Project` type and `constants/projects.ts` the data for that section. Keep these in sync with site-wide refactors (styling passes, token renames) so the section isn't broken when it's turned back on.

## Unused assets

`public/images/codepen-logo.svg` lost its last reference when the social links moved to the footer (which lists only Github, Linkedin and email). Add the entry back to `constants/social.ts` to use it again, or delete the file.

`public/images/logo.svg` and `public/images/projects-shape.svg` are not referenced anywhere (the rendered wordmark is text in [components/Logo.vue](components/Logo.vue)). Both still carry colors from older palettes (a green `#62E884` in one, `fill="black"` in the other) — ignore them when auditing colors, or delete them. The icons that *are* used (`github-logo.svg`, `linkedin-logo.svg`, `email-logo.svg`, `codepen-logo.svg`, `live-demo-arrow.svg`) were recolored to `#3F3734` (the current `--text`/`--border` ink) and are rendered as-is, without a CSS filter.

`public/images/avatar-80.webp`, `avatar-160.webp` and `avatar-240.webp` are **0-byte files** — empty, not referenced anywhere, and they would render as broken images if used. The real portrait is `profile.png`, at **200x203**, which caps how large the hero can draw it (currently 192px). Regenerate the webp set from a higher-resolution original before trying to enlarge the hero portrait.

`public/images/wire.svg` is a **third-party brand mark** (the wire agency, linked from [components/Layout/Banner.vue](components/Layout/Banner.vue)) and keeps its own purple/blue. Don't recolor it to match the palette.
