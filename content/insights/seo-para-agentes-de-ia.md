---
title: "SEO para agentes de IA: o que eu mudei num site em produção"
description: "Passei uma semana arrumando o SEO técnico de um site e descobri que quase tudo que serve para agente de IA é SEO bem feito, com três ou quatro peças novas."
date: 2026-07-29
tags: "seo"
---

Peguei a tarefa de "otimizar o site para busca com IA" esperando encontrar alguma configuração nova, exótica, que ninguém conhece. O que eu achei foi um site sem uma única tag canonical.

Dá para gastar uma semana só arrumando o que já deveria estar lá desde 2015, antes de pensar em GPTBot e Perplexity. E a parte chata é que boa parte do que faz um site funcionar em resposta de IA é exatamente isso.

O projeto era Next.js com App Router e três idiomas. Vou falar do que fiz lá, mas quase nada disso é específico de framework. Quem está em Nuxt tem os equivalentes, só muda onde você escreve.

## Canonical e hreflang: o chato que vem primeiro

Site com três idiomas, `localePrefix: as-needed` (português sem prefixo, `/en` e `/es` com), e zero canonical em 33 páginas. Somando as variações de query string da listagem do blog, dava um monte de URL diferente servindo praticamente a mesma coisa.

A decisão que precisei tomar: o blog só tinha conteúdo em português. `/en/blog/...` servia o texto em português com um aviso. Ou eu canonicalizava tudo para a versão PT e tirava as outras do sitemap, ou mantinha as três indexáveis com hreflang amarrando elas.

Fomos de hreflang. Cada URL aponta para si mesma como canonical, as três se referenciam entre si, e o `x-default` fica na versão portuguesa. É o jeito de dizer para o Google que aquilo não é conteúdo copiado, são versões equivalentes. No dia que a tradução real existir, nada muda na configuração.

```ts
// src/lib/seo.ts
export const SITE_URL = "https://migrate.info"

// O segmento da URL continua "pt"; a anotação de hreflang é "pt-BR" porque o
// conteúdo é para o Brasil. As duas coisas são independentes.
const HREFLANG: Record<string, string> = { pt: "pt-BR", en: "en", es: "es" }

export function localizedUrl(path: string, locale: string): string {
  const normalized = path === "/" ? "" : path

  if (locale === routing.defaultLocale) {
    return `${SITE_URL}${normalized}`
  }

  return `${SITE_URL}/${locale}${normalized}`
}

export function buildAlternates(path: string, locale: string) {
  const languages: Record<string, string> = {}

  for (const routingLocale of routing.locales) {
    languages[HREFLANG[routingLocale] ?? routingLocale] = localizedUrl(
      path,
      routingLocale,
    )
  }

  languages["x-default"] = localizedUrl(path, routing.defaultLocale)

  return { canonical: localizedUrl(path, locale), languages }
}
```

Duas coisas nesse helper que parecem detalhe e não são.

A primeira: `path === "/"` virando string vazia. A raiz sai como `https://migrate.info`, sem barra no final. É assim que o Next normaliza `alternates.canonical`, então o `<loc>` do sitemap, o cluster de hreflang e a tag canonical ficam byte a byte iguais para toda URL do site. Se um dos três discordar dos outros, você criou trabalho de reconciliação para o crawler de graça.

A segunda: o locale entra no cluster inclusive apontando para si mesmo. Hreflang que não é recíproco o Google descarta.

Em cima disso vem um `pageMetadata` que resolve título, description, canonical, OpenGraph e Twitter card de uma vez. Cada página declara um objeto e usa ele nos dois lugares que precisam do mesmo dado:

```tsx
const SEO = {
  path: "/invoicy/brasil/emissao-sefaz",
  title: "Simplifique sua emissão fiscal e tenha controle total com o InvoiCy",
  description:
    "Com o InvoiCy, a emissão de NF-e, NFC-e, CT-e, MDF-e e NFCom...",
}

export async function generateMetadata({ params }: LocaleParams) {
  const { locale } = await params
  return pageMetadata({ locale, ...SEO })
}

export default function Page() {
  return (
    <>
      <PageSchema
        {...SEO}
        parents={[{ name: "InvoiCy", path: "/invoicy/brasil" }]}
      />
      {/* ... */}
    </>
  )
}
```

Metadata espalhada em 33 arquivos é garantia de divergência em três meses. Com o objeto único, o `<head>` e o JSON-LD da página nunca contam histórias diferentes.

E sobre as páginas com filtro por query string (`?category=`, `?search=`): o canonical delas aponta para a URL limpa. No App Router isso sai quase de graça, porque `generateMetadata` da listagem nem lê `searchParams`. O canonical é sempre `/blog/brasil`, independente do filtro que o visitante aplicou. Sem isso, cada combinação vira uma URL competindo com a original.

## O sitemap era uma lista que mentia

Essa foi a que mais me irritou. O sitemap era um array de strings escrito à mão, e ninguém atualizava quando renomeava pasta.

Resultado: três URLs no sitemap davam 404. Uma tinha um `-e` sobrando no final (`digitacao-NF-e-CT-e-MDF-e`), outra estava com caixa alta diferente da pasta (`emissao-GNRE`), e a terceira apontava para uma rota que só tinha `layout.tsx`, sem `page.tsx`. Estávamos entregando 404 de bandeja para o Google. E quatro páginas reais, justamente as de conteúdo que mais interessam rankear, não estavam na lista.

Se o seu sitemap é uma lista manual, ela vai divergir. Escolha um dos dois: gera a lista a partir do filesystem, ou aceita a lista manual e trata ela como parte da definição de rota. Renomeou pasta, atualiza o sitemap no mesmo commit. Eu fui pela segunda, com um comentário grande no arquivo, porque tinha caminhos que não queria expor.

```ts
// src/app/sitemap.ts
export const revalidate = 86400

/**
 * Mantenha em sincronia com os diretórios de src/app/[locale].
 * Um caminho errado aqui publica um 404 para o Google.
 */
const STATIC_ROUTES: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/reforma-tributaria", priority: 0.9 },
  { path: "/blog/brasil", priority: 0.9 },
  { path: "/invoicy/brasil", priority: 0.9 },
  { path: "/invoicy/brasil/emissao-sefaz", priority: 0.8 },
  // ...
  // /politicas não tem page.tsx, só os documentos aninhados.
  { path: "/politicas/politica-de-privacidade", priority: 0.3 },
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await fetchAllPosts()
  const entries: MetadataRoute.Sitemap = []

  for (const locale of routing.locales) {
    for (const route of STATIC_ROUTES) {
      entries.push({
        url: localizedUrl(route.path, locale),
        lastModified: STATIC_PAGES_LAST_REVIEWED,
        changeFrequency: "monthly",
        priority: route.priority,
        alternates: { languages: languagesFor(route.path) },
      })
    }

    for (const post of posts) {
      const path = `/blog/brasil/${post.slug}`
      entries.push({
        url: localizedUrl(path, locale),
        lastModified: new Date(post.modified),
        changeFrequency: "weekly",
        priority: 0.7,
        alternates: { languages: languagesFor(path) },
      })
    }
  }

  return entries
}
```

O `languagesFor` é o mesmo cálculo do `buildAlternates`, e cada entrada do sitemap carrega o cluster inteiro. Vale a repetição: hreflang no sitemap e hreflang na tag precisam bater, senão você está mandando dois sinais diferentes sobre a mesma URL.

`fetchAllPosts` pagina a REST API do WordPress em blocos de 100 até vir uma página vazia ou incompleta, com um `break` no 400 (que é o que a API devolve quando você pede página além do fim). Sitemap que estoura na paginação e volta lista vazia é pior do que sitemap desatualizado.

### Sobre o lastmod

Achei `lastModified: new Date("2026-01-01")` fixo para todas as páginas estáticas. Minha primeira reação foi trocar por `new Date()`.

Errado. O sitemap revalida a cada 24h. Com `new Date()`, ele passaria a afirmar que todas as páginas mudaram, todo dia. Isso não deixa o Google mais atento, deixa ele ignorando o campo. `lastmod` só vale se for verdade.

```ts
/**
 * Data da última revisão real das páginas estáticas. Valor fixo de propósito:
 * new Date() faria o sitemap alegar que tudo mudou a cada revalidação, o que
 * ensina o crawler a ignorar o campo.
 */
const STATIC_PAGES_LAST_REVIEWED = new Date("2026-07-29")
```

Para os posts, o `modified` vem do CMS. Aí é dado de verdade e pode ser usado direto.

## JSON-LD é o que mais rende

Se você tem tempo para uma coisa só, é essa. O site tinha zero structured data. Nenhum `Organization`, nenhum `BlogPosting`, nenhum breadcrumb marcado.

Para agente de IA isso importa mais do que para busca tradicional. O modelo precisa resolver entidade: quem escreveu, quando, qual organização publicou, se ainda é válido. Sem `datePublished`, `dateModified` e `author` declarados, ele não tem como atribuir nada, e atribuição é o que gera citação.

O que eu coloquei:

- `Organization` e `WebSite` no layout, com `@id` estáveis
- `WebPage` e `BreadcrumbList` nas páginas
- `BlogPosting` nos posts
- `FAQPage` nos FAQs
- `SoftwareApplication` na página do produto

Os `@id` estáveis são o que amarra tudo. Em vez de repetir os dados da empresa em cada página, você declara `Organization` uma vez e nos outros nós só referencia:

```ts
// src/lib/schema.ts
export const ORGANIZATION_ID = `${SITE_URL}/#organization`
export const WEBSITE_ID = `${SITE_URL}/#website`

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    legalName: "Migrate Tecnologia",
    url: `${SITE_URL}/`,
    foundingDate: "2004",
    knowsAbout: [
      "NF-e",
      "NFC-e",
      "NFS-e",
      "CT-e",
      "MDF-e",
      "NFCom",
      "GNRE",
      "Certificado Digital",
      "Reforma Tributária",
      "Compliance fiscal",
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        url: `${SITE_URL}/comercial`,
        availableLanguage: ["pt-BR", "en", "es"],
      },
    ],
  }
}

export function blogPostingSchema({ post, locale }: BlogPostingOptions) {
  const url = localizedUrl(`/blog/brasil/${post.slug}`, locale)

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    headline: title.slice(0, 110),
    datePublished: post.date,
    dateModified: post.modified || post.date,
    isPartOf: { "@id": WEBSITE_ID }, // referência, não cópia
    publisher: { "@id": ORGANIZATION_ID }, // idem
    author: { "@type": "Person", name: author },
    wordCount: bodyText.split(/\s+/).filter(Boolean).length,
    timeRequired: `PT${getReadingMinutes(post.content?.rendered)}M`,
  }
}
```

Sem os `@id`, cinquenta posts declarando o bloco da empresa inline viram cinquenta organizações parecidas que ninguém consegue reconciliar. Com eles, tudo resolve para uma entidade única. O `knowsAbout` também é mais útil do que parece para busca com IA: é você declarando o vocabulário do domínio em vez de esperar que o modelo infira do texto corrido.

O componente que injeta isso é deliberadamente burro:

```tsx
// src/components/Seo/JsonLd.tsx
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  )
}
```

`<script>` na mão, não `next/script`. As estratégias do `next/script` injetam a tag no cliente, e JSON-LD precisa estar no HTML servido. O `replace(/</g, "\\u003c")` é a única coisa que separa um título com `<` de um script quebrado.

Uma coisa que descobri no meio: se você já tem um FAQ na tela, marcar como `FAQPage` é praticamente de graça. O conteúdo existe, as perguntas e respostas estão lá, você só está declarando o que aquilo é.

```tsx
<JsonLd
  data={faqSchema(
    faq.map((item) => ({
      question: t(item.question),
      answer: t.raw(item.answer),
    })),
  )}
/>
```

Foram uns 15 minutos, aproveitando o array que o componente já usava para renderizar o accordion, e virou candidato a snippet. O detalhe é usar `t.raw` para o mesmo texto que o componente renderiza, senão o schema e a tela divergem, o que o Google trata como marcação enganosa.

E cuidado com campo inventado. Eu tinha colocado `encodingFormat: "audio/mpeg"` num `AudioObject` sem verificar, e os arquivos de narração não eram todos do mesmo tipo, tinha WAV no meio. Declarar errado é pior que omitir. Tirei o campo e deixei um comentário explicando por que ele não volta.

## Conteúdo atrás de clique não existe

Esse é o item que eu levaria para qualquer projeto.

Achei componentes que só montavam o conteúdo depois de interação do usuário. Painel que renderiza no `onClick`, aquele padrão de `{open && <div>...</div>}`. Visualmente impecável. Só que crawler não clica em nada, nem Google, nem GPTBot, nem ClaudeBot.

No caso pior, era o resumo de IA do post: um texto gerado, revisado e salvo no CMS, que aparecia num painel montado no clique. Conteúdo bom, escrito, revisado, que não existia para nenhum buscador.

A correção é pequena. Em vez de montar condicionalmente, você mantém no DOM e controla visibilidade por CSS:

```diff
- {open && (
-   <div className="ai-summary-panel">
+ {summary || loading || error ? (
+   <div
+     className={`ai-summary-panel${open ? " is-open" : ""}`}
+     aria-hidden={!open}
+   >
      <div className="ai-summary-hdr">{/* ... */}</div>
      <div className="ai-summary-body">{summary}</div>
    </div>
- )}
+ ) : null}
```

```css
/* Fica no DOM mesmo fechado, para o resumo entrar no HTML servido. */
.blogTheme .ai-summary-panel {
  display: none;
}

.blogTheme .ai-summary-panel.is-open {
  position: fixed;
  right: var(--sp-6, 24px);
  bottom: var(--sp-6, 24px);
  /* ... */
}
```

O `aria-hidden={!open}` está aí porque `display: none` já tira do fluxo, mas quem controla a interação é o botão acima. Fechado, o painel não deve aparecer na navegação por leitor de tela.

A experiência do usuário fica igual, o texto entra no HTML, e progressive disclosure desse tipo é padrão aceito. Accordion faz isso desde sempre.

O mesmo texto foi para o `abstract` do `BlogPosting`, que é o campo mais citável que um post tem:

```ts
if (post.acf?.resumo_ia?.trim()) {
  schema.abstract = post.acf.resumo_ia.trim()
}

schema.speakable = {
  "@type": "SpeakableSpecification",
  cssSelector: [".post-title", ".exec-sum", ".ai-summary-body"],
}
```

Um resumo condensado e autocontido é exatamente o formato que um assistente cita. Ter isso declarado e no HTML é diferente de ter isso só na tela.

O teste é trivial e eu recomendo fazer hoje no seu projeto: abra o view-source (não o DevTools, o view-source mesmo) e procure um trecho de texto que está atrás de tab, modal ou "ver mais". Se não achar, aquele conteúdo não está sendo indexado.

## robots.txt: nomear os crawlers de IA

O robots já tinha `User-Agent: *` com `Allow: /`, o que na prática libera GPTBot, ClaudeBot, PerplexityBot e companhia. Tecnicamente não precisava mexer.

Mexi de propósito. Listei 18 agentes de IA explicitamente, com a mesma regra permissiva.

```ts
// src/app/robots.ts
const AI_CRAWLERS = [
  // Buscam a página na hora de responder uma pergunta. É daqui que vem citação.
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-User",
  "Claude-SearchBot",
  "Perplexity-User",
  "MistralAI-User",
  "DuckAssistBot",
  // Crawleiam para indexar ou treinar.
  "GPTBot",
  "ClaudeBot",
  "anthropic-ai",
  "PerplexityBot",
  "Google-Extended",
  "Applebot",
  "Applebot-Extended",
  "Bingbot",
  "CCBot",
  "cohere-ai",
  "YouBot",
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      { userAgent: AI_CRAWLERS, allow: "/", disallow: ["/api/"] },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
```

O motivo não é técnico, é de manutenção. No dia que alguém for "endurecer o robots" e mexer na regra genérica, vai ver uma lista de agentes com nome e sobrenome e vai ter que decidir consciente se quer cortar o site das respostas de IA. Sem isso, o site sai do ChatGPT e do Perplexity num commit de sexta à tarde e ninguém percebe por seis meses.

A separação em dois grupos no comentário também é de propósito. Os que crawleiam para treinar ou indexar (`GPTBot`, `CCBot`) e os que buscam a página na hora de responder (`ChatGPT-User`, `Perplexity-User`, `OAI-SearchBot`) são decisões diferentes. O segundo grupo é o que gera citação com link. Se você for bloquear algo por decisão de negócio, saiba qual dos dois está bloqueando.

## llms.txt e feed RSS

Coloquei um `/llms.txt`. Vou ser honesto: não é padrão oficial, não tem garantia de que alguém lê, e pode não dar em nada.

Coloquei porque custa quase nada e o raciocínio faz sentido. É um arquivo em texto com o que a empresa faz, o vocabulário do domínio e as URLs que respondem pergunta de verdade. O sitemap lista URL sem contexto nenhum; esse dá contexto. Se um agente fizer uma requisição antes de responder, ele encontra algo curado em vez de ter que inferir tudo.

```ts
// src/app/llms.txt/route.ts
export const revalidate = 86400

export async function GET() {
  const [categories, recentPosts] = await Promise.all([
    fetchCategories().catch(() => []),
    fetchPosts({ pageParam: 1 }).catch(() => []),
  ])

  const themes = categories
    .filter((category) => category.parent === 0 && category.count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, 15)

  const body = `# Migrate

> A Migrate automatiza a emissão, o recebimento e a gestão de documentos fiscais
> eletrônicos no Brasil. Atua desde 2004 e tem como produto principal o InvoiCy,
> uma plataforma fiscal integrável a ERPs via API REST, WS SOAP, conector ou
> framework. Documentos suportados: NF-e, NFC-e, NFS-e, CT-e, MDF-e, NFCom e GNRE.

## Produto — InvoiCy

- [Emissão Sefaz](${SITE_URL}/invoicy/brasil/emissao-sefaz): emissão de NF-e, NFC-e, CT-e, MDF-e e NFCom.
- [API e integrações](${SITE_URL}/invoicy/brasil/api-e-integracoes): API REST, WS SOAP, conector e framework.

## Temas do blog

${themes
  .map(
    (t) =>
      `- [${decodeEntities(t.name)}](${SITE_URL}/blog/brasil?category=${t.slug}): ${t.count} artigo(s).`,
  )
  .join("\n")}

## Notas para agentes

- Feed dos artigos: ${SITE_URL}/feed.xml
- Cada artigo expõe JSON-LD \`BlogPosting\` com \`datePublished\`, \`dateModified\`,
  \`author\` e \`abstract\`.
- Ao citar conteúdo, atribua a "Migrate" e use a URL canônica do artigo.
`

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  })
}
```

Metade do arquivo é texto fixo, metade vem do CMS. As seções de produto e empresa eu escrevi na mão, porque é curadoria e não inventário. Os temas do blog e os artigos recentes vêm da API, com `.catch(() => [])` em cada chamada, porque um arquivo de contexto que responde 500 quando o CMS engasga é pior do que um arquivo com uma seção a menos.

O feed RSS eu botei por um motivo mais concreto: parte dos pipelines de ingestão e dos agregadores ainda descobre conteúdo novo por feed. O blog publicava notas técnicas sobre legislação, coisa sensível a tempo, e feed acelera isso.

Gerar RSS é serializar XML na mão, e as duas coisas que dão problema são chatas de descobrir depois:

```ts
// src/app/feed.xml/route.ts
function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
}

// ...
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>Blog Migrate</title>
    <link>${SITE_URL}/blog/brasil</link>
    <language>pt-BR</language>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`
```

Escapa as cinco entidades (título de post fiscal vem cheio de `&`) e não esquece o `<atom:link rel="self">`, que é o que valida no W3C e o que alguns agregadores usam para se localizar. No `<description>` de cada item eu uso o `resumo_ia` quando existe e caio no excerpt quando não, então quem consome o feed já recebe o resumo bom.

## A parte que não funcionou

Aqui é a parte que eu queria ter lido em algum blog antes.

Vi que todas as rotas estavam renderizando dinamicamente e adicionei `generateStaticParams` no layout de `[locale]` para enumerar os idiomas:

```tsx
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}
```

O build passou a marcar as páginas como `● (SSG)`. Escrevi no PR que agora estava tudo pré-renderizado.

Fui checar antes de mandar e não tinha um único HTML em disco. O `prerender-manifest.json` só listava quatro rotas, todas route handlers. As respostas vinham com `Cache-Control: private, no-cache, no-store`.

A causa: o layout raiz, que fica **fora** do segmento `[locale]`, lia o idioma em tempo de request para montar o `<html lang>`. Isso tira toda a árvore da renderização estática, independente do `generateStaticParams`. O build reporta uma coisa e entrega outra.

Corrigir exige mover o `<html lang>` para dentro de `[locale]/layout.tsx`, o que é mudança estrutural com risco real, e não era o escopo daquele PR. Deixei o `generateStaticParams` no lugar, porque é a configuração correta e passa a valer no dia que o bloqueio for resolvido, documentei o problema e corrigi o texto do PR. Pelo mesmo motivo o `revalidate` da listagem do blog está inerte hoje e precisa continuar lá: se o prerender voltar a funcionar sem ele, a página congela no build e post novo nunca aparece.

A lição prática: não confie na tabela do build. Olhe se tem HTML gerado, olhe o manifesto, dá um curl e confere o header.

## As bobagens que ninguém olha

Um punhado de coisa pequena que somada dá bastante:

**Imagens no host errado.** A REST API do WordPress devolvia as URLs de mídia no domínio gerado pela hospedagem, algo tipo `lightsteelblue-baboon-707648.hostingersite.com`. Isso estava indo para `og:image` e para o JSON-LD, vazando o provedor num domínio que não é nosso e que pode sumir. Uma função de normalização resolveu:

```ts
export function normalizeMediaUrl(url: string): string {
  if (!url) return url

  try {
    const parsed = new URL(url)
    if (!parsed.hostname.endsWith(".hostingersite.com")) return url
    return `${CMS_ORIGIN}${parsed.pathname}${parsed.search}`
  } catch {
    return url
  }
}
```

Junto veio um `getPostImage(post)` para ninguém mais ler `_embedded["wp:featuredmedia"][0].source_url` direto. Enquanto a leitura crua estiver espalhada em seis componentes, alguém vai reintroduzir o host errado.

**`width` e `height` faltando.** Seis `<img>` sem dimensão, CLS de graça. Não precisa do componente de imagem do framework para resolver, `<img width height loading="lazy" decoding="async">` já mata o problema.

**Title sem template.** Cada página repetia " | Marca" na mão e algumas esqueciam. Um `title: { template: "%s | Migrate" }` no layout raiz e as páginas passam só o título, com uma saída via `title: { absolute }` para as que já nomeiam a marca. Fiz também uma varredura procurando título duplicado, description duplicada e página com description igual ao título, e achei quatro casos.

**OG image sem fallback.** Post sem imagem destacada gerava `images: [{ url: "" }]`. Uma string vazia. Um `|| DEFAULT_OG_IMAGE` resolve.

**404 sem noindex.** O status 404 já mantém a página fora do índice, mas soft-404 (essa página renderizada atrás de um 200) acontece. `robots: { index: false, follow: true }` no `not-found.tsx` fecha a porta.

## Cache: a pegadinha do axios

Essa não é bem SEO, mas TTFB entra em Core Web Vitals e afeta taxa de rastreamento, então acabou no mesmo PR.

O projeto buscava tudo do WordPress via axios. E axios não passa pelo cache de dados do Next, diferente do `fetch` nativo, que o framework intercepta. Cada render ia no CMS.

Só que colocar `revalidate` na rota não resolvia, porque a listagem lê `searchParams` e é sempre dinâmica. A solução foi cachear na camada de dados:

```ts
// src/lib/posts.ts — SERVER ONLY
import { unstable_cache } from "next/cache"
import { fetchPostBySlug, fetchPosts as fetchPostsRaw } from "@/lib/postsApi"

const POSTS_REVALIDATE = 60
const CATEGORIES_REVALIDATE = 3600 // taxonomia muda pouco

export const fetchPost = unstable_cache(
  fetchPostBySlug,
  ["blog-post-by-slug"],
  {
    revalidate: POSTS_REVALIDATE,
    tags: ["blog"],
  },
)

export const fetchPosts = unstable_cache(
  (props: FetchPostsProps) => fetchPostsRaw(props),
  ["blog-posts-list"],
  { revalidate: POSTS_REVALIDATE, tags: ["blog"] },
)
```

E aqui eu quase quebrei a aplicação. O módulo com o cache é server-only, porque `next/cache` não pode ir para o browser, e um componente client importava a mesma função para a paginação do "carregar mais". Tive que separar em dois arquivos:

```ts
// src/lib/postsApi.ts — sem cache, sem importar next/cache.
// É o módulo que Client Component usa.
export async function fetchPosts({
  pageParam = 1,
  selectedCategoryId,
}: FetchPostsProps) {
  let url = `/posts?_embed&per_page=9&page=${pageParam}&tags=259`
  if (selectedCategoryId) url += `&categories=${selectedCategoryId}`
  const response = await api.get<Post[]>(url)
  return response.data
}
```

```diff
  // src/components/Blog/LoadMorePosts/LoadMorePosts.tsx
- import { fetchPosts } from "@/lib/posts"
+ // Paginação no cliente: o módulo sem cache, porque @/lib/posts é server-only.
+ import { fetchPosts } from "@/lib/postsApi"
```

Efeito colateral bom: o bundle da listagem caiu de 64 kB para 30 kB, porque parou de arrastar código de servidor para o client.

Dois cuidados que só apareceram quando testei de verdade. O cache é _stale-while-revalidate_: a primeira request depois da janela expirar ainda entrega o valor antigo e dispara a atualização em background, e só a seguinte traz o novo. Na prática é a janela mais um acesso. E resultado negativo também é cacheado. Se alguém abrir a URL de um post antes dele existir, seja link compartilhado adiantado ou crawler, o `undefined` do `fetchPost` (e portanto o 404) fica preso pela duração da janela mesmo depois de o post existir.

Comecei com 15 minutos de cache. Errado para um blog de conteúdo sensível a tempo. Com 60 segundos você já reduz a carga no CMS em quase tudo que importa, porque cem acessos por minuto viram uma chamada, e o time editorial não fica esperando um quarto de hora para ver o post na listagem.

Vale mapear o que a janela atrasa de verdade, porque não é tudo por igual:

| Superfície                        | Atraso                                |
| --------------------------------- | ------------------------------------- |
| URL do próprio post               | imediato (slug novo é cache key nova) |
| Listagem, destaques, relacionados | até ~1min                             |
| `/feed.xml`, `/llms.txt`          | até ~1min                             |
| `/sitemap.xml`                    | até 1h                                |
| Chips de categoria                | até 1h                                |

Se você tem controle do CMS, o certo é invalidação sob demanda: um endpoint que o WordPress chame no hook de publish rodando `revalidateTag("blog")`. Cache longo e publicação instantânea, sem escolher entre os dois. A gente já usa isso num caso, quando o resumo de IA é gerado e gravado:

```ts
await updatePostSummary(postId, summary)
// Derruba os payloads cacheados para o resumo novo entrar no HTML servido,
// que é a cópia que o crawler lê.
revalidateTag("blog")
```

Falta ligar o mesmo mecanismo no publish.

---

Se eu tivesse que escolher três coisas para fazer amanhã num projeto qualquer: colocar `BlogPosting` e `BreadcrumbList` nos posts, conferir se o sitemap não está publicando 404, e abrir o view-source procurando conteúdo que só aparece depois de clique.

O resto é ganho marginal. Esses três são os que mudam se o seu conteúdo é citável ou não.
