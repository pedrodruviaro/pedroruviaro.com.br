# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Personal site + blog of Pedro Ruviaro — https://pedroruviaro.com.br/. Nuxt 3 SSR, `@nuxt/content` v2 for the blog, Tailwind for styling.

**All UI copy and code comments are in Brazilian Portuguese** (`htmlAttrs.lang: "pt-BR"`). Match that when adding either.

## Commands

Package manager is **pnpm** (`packageManager` is pinned in package.json). Node **22** (`.nvmrc`).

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

## Color system — read before touching any style

Every color in the app flows through **RGB-triplet CSS custom properties** defined once in [assets/css/main.css](assets/css/main.css) under `:root` (light) and `.dark`, then exposed to Tailwind in [tailwind.config.js](tailwind.config.js) as `rgb(var(--token) / <alpha-value>)`.

Tokens: `--bg`, `--surface`, `--surface-2`, `--border`, `--text`, `--text-muted`, `--brand`, `--brand-2`, `--brand-fg`, `--accent`, `--accent-2`, `--accent-3`, `--accent-fg`.

Rules that follow from this:

- **Never hardcode a hex/rgb color or use a stock Tailwind palette color** (`text-indigo-500`, `bg-slate-900`, …) in a component. Use the semantic utilities: `bg-bg`, `bg-surface`, `text-text`, `text-text-muted`, `border-border`, `text-brand`.
- Triplets are stored **without** `rgb()` precisely so alpha works: `border-border/60`, `bg-brand/15`.
- The base palette is deliberately **monochrome** (pure neutrals, no hue) in both themes: `--brand` is the max-contrast end, `--brand-2` the mid grey. Light mode is a light grey (not white); dark mode a dark grey (not black).
- The `--accent*` tokens are the **only hued ones**, a three-step warm palette: terracotta `#e35336`, pumpkin `#ff7518` and coral `#ff8559`. Roles, not fixed hexes:
  - `--accent` is the main detail tone and picks whichever step reads best on the theme's background: terracotta in light, coral in dark.
  - `--accent-2` is always the pumpkin, in both themes. It is the progress/loading tone (`NuxtLoadingIndicator`, `BaseProgressBar`).
  - `--accent-3` is the soft step (the lower-contrast one of the pair that `--accent` doesn't take, so coral in light and terracotta in dark), used for decorative rules and markers: post card hover border, experience card quote border, prose bullets and quote borders.
  - `--accent-fg` is dark in **both** themes, since all three oranges are light. Text over `bg-accent` uses `text-accent-fg`, never `text-white`.
- Accent is reserved for **small details** — page loading indicator, the reading progress bar, the post card's left hover rule and arrow, text selection, focus rings, the dot in the logo, tag pills, list bullets and quote borders. Don't use it for large fills, body text, or headings, and don't add other hues. Accent is applied at full opacity: use `--accent-3` when a softer tone is needed instead of an alpha step like `bg-accent/10`.
- `--brand` **inverts between themes** (near-black in light, near-white in dark). So anything drawn *on top of* `bg-brand` must use `text-brand-fg`, never `text-white` — that token inverts with it. This is the easiest bug to introduce here.
- Design direction is flat: no glow/light effects, no hover shadows, no gradient-filled text, and **all text renders at full opacity** (use underline / color / border for hover feedback, not `opacity-*`). There is intentionally no `shadow-glow` utility.

## Dark mode

`darkMode: "class"`, toggled on `<html>`.

The **source of truth for the initial theme is an inline no-flash script** in `app.head.script` in [nuxt.config.ts](nuxt.config.ts) — it runs before paint, reads `localStorage.theme`, falls back to the OS preference, and defaults to **dark**. [composables/useTheme.ts](composables/useTheme.ts) does *not* decide the initial value; its `init()` reads the class back off the DOM to sync reactive state at mount. If you change the default or the storage key, change it in **both** places.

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
- Prose components are overridden in `components/content/` (`ProseA` forces `target="_blank"`, `ProseCodeInline` restyles inline code). Add files there to restyle other elements.
- The `prose` typography classes live on the wrapper in [pages/insights/[...slug].vue](pages/insights/[...slug].vue), with prose CSS variables mapped to the design tokens in tailwind.config.js.
- Syntax highlighting is Shiki **dual-theme** (`github-light` / `dracula-soft`) configured in nuxt.config; the `.shiki` / `.dark .shiki` rules at the bottom of main.css swap the CSS variables. New languages must be added to `content.highlight.langs`.
- Some posts embed raw HTML with stock Tailwind classes in code samples — those are documentation of the snippet, not app styling, and are exempt from the color rules above.

## Pagination

[pages/insights/index.vue](pages/insights/index.vue) (`LIMIT` 14) and [pages/insights/tag/[slug].vue](pages/insights/tag/[slug].vue) (`LIMIT` 10) implement the **same pattern twice**, near-identically: `useAsyncData` + `queryContent().count()` for SSR of the first page, then a client-side `queryContent()` in `fetchNotes()` on page change, driven by the `?page=` query and a `watch`. If you fix a bug in one, fix the other.

## Legacy URL redirects

`routeRules` in nuxt.config keeps already-published URLs alive: `/notes/**` → `/insights/**` and `/about` → `/sobre`, both 301. These are indexed externally — don't remove them or rename those sections without adding new rules.

## Cross-component state

Shared state uses `useState` in composables rather than props:

- [composables/useHeaderScroll.ts](composables/useHeaderScroll.ts) coordinates the header and the hero. `Header` measures its own height into `headerHeight` on mount; `scrolled` derives from window scroll. When scrolled, `Header` reveals the avatar and `Hero` hides its own — two components animating in opposite directions off one flag.
- [composables/useLightbox.ts](composables/useLightbox.ts) and [composables/useContactDialog.ts](composables/useContactDialog.ts) hold the open state of the two overlays. Both are rendered once (`<BaseLightbox />` per page, `<ContactDialog />` inside the footer) and opened by calling `open()` from anywhere.

## Contact form

The footer is the single contact surface of the site: a CTA block that opens `<ContactDialog />`, plus the Github / Linkedin / email icons. There is no contact section on `/sobre` and none in the hero — both were removed once the footer took over.

- [components/Layout/Footer.vue](components/Layout/Footer.vue) holds the CTA, the social row and the copyright line, and mounts the dialog.
- [components/Contact/Dialog.vue](components/Contact/Dialog.vue) is the modal shell (Teleport, scroll lock, Esc and click-outside), mirroring `BaseLightbox`. [components/Contact/Form.vue](components/Contact/Form.vue) has the three fields (`nome`, `email`, `assunto`) and the submit state machine. The form lives inside the dialog's `v-if`, so it remounts on every open: that's where the autofocus and the state reset come from, and it's why there's no manual reset code.
- Social links are data in [constants/social.ts](constants/social.ts) (`socialLinks`, `contactEmail`), typed as `SocialLink` in types.ts, rendered by `<LayoutSocialLinks />`.

Sending goes through [server/api/contato.post.ts](server/api/contato.post.ts), which validates the payload and posts to the **EmailJS REST API** (no SDK dependency). The keys live in `runtimeConfig.emailjs` in nuxt.config, so they stay server-side; see [.env.example](.env.example) for the `NUXT_EMAILJS_*` variables. The private key is required because the request comes from the server, not the browser, and for the same reason "Allow EmailJS API for non-browser applications" has to be enabled in the dashboard.

The dashboard side is documented in [docs/emailjs.md](docs/emailjs.md) (which template field gets which value), and the template body itself lives in the repo as [docs/emailjs-template.html](docs/emailjs-template.html) so it can be edited and re-pasted. Neither file is part of the build. The template gets `nome`, `email`, `assunto`, `reply_to` and `to_email`; `assunto` sits in a `white-space: pre-wrap` div to keep the textarea's line breaks, so the variable has to stay flush against the tags.

Two consequences worth knowing: the route needs the Nitro server, so a pure `pnpm generate` deploy would ship a form that 404s on submit; and validation is duplicated on purpose (client for the inline field errors, server because the endpoint is public) — the length caps in `MAX_LENGTH` mirror the `maxlength` attributes on the fields.

## Conventions

- Components are auto-imported with the directory as prefix: `components/Home/Hero.vue` → `<HomeHero />`, `components/Base/Title.vue` → `<BaseTitle />`.
- `BaseTitle` and `BaseContainer` are the layout/typography primitives — prefer them over ad-hoc headings and width wrappers. In `BaseTitle`, sizes `lg`/`xl` switch to the Lora display serif; smaller sizes use Inter with weight from the `bold` prop.
- Fonts come from `@nuxt/fonts` (Google provider), declared in nuxt.config: **Inter** as `font-sans`, **Lora** as `font-display`.
- Per-page SEO is `useSeoMeta()` in each page; the title suffix is the `titleTemplate` in [app.vue](app.vue). Sitemap uses `strictNuxtContentPaths: true`, so content routes are derived automatically.
- Page transitions are defined once in app.vue (`:transition` on `<NuxtPage>`) with the `.page-enter/leave` CSS in main.css, including scroll/hash restore in `onBeforeEnter`.

## Dash-prefixed files (parked work)

`pages/-projects.vue` and `components/-Portfolio/` are a parked portfolio section. The behaviour differs by directory and is easy to get wrong:

- **Pages**: Nuxt's page scanner ignores a leading `-`, so `-projects.vue` produces **no route**.
- **Components**: the prefix is only stripped from the name — `components/-Portfolio/Card.vue` **is** auto-imported, as `<PortfolioCard />`. It's simply never rendered.

So the page is genuinely disabled, the component is live-but-unused. `types.ts` exports the `Project` type and `constants/projects.ts` the data for that section. Keep these in sync with site-wide refactors (styling passes, token renames) so the section isn't broken when it's turned back on.

## Unused assets

`public/images/codepen-logo.svg` lost its last reference when the social links moved to the footer (which lists only Github, Linkedin and email). Add the entry back to `constants/social.ts` to use it again, or delete the file.

`public/images/logo.svg` and `public/images/projects-shape.svg` are not referenced anywhere (the rendered wordmark is text in [components/Logo.vue](components/Logo.vue)). Both still contain a green `#62E884` accent from an older palette — ignore them when auditing colors, or delete them.

`public/images/wire.svg` is a **third-party brand mark** (the wire agency, linked from [components/Layout/Banner.vue](components/Layout/Banner.vue)) and keeps its own purple/blue. Don't recolor it to match the palette.
