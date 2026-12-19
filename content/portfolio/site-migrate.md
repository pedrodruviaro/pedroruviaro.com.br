---
title: "Site Migrate"
category: "Site institucional"
group: "sites"
origin: "migrate"
order: 6
summary: "Site institucional, blog e hub de conteúdos da Migrate, em Next.js com WordPress headless e SEO técnico pensado também para buscadores de IA."
featured: true
liveUrl: "https://migrate.info"
cover:
  src: "/images/portfolio/migrate/01-home.webp"
  alt: "Página inicial do site da Migrate, com o banner de emissão e gestão de documentos fiscais eletrônicos"
stack:
  - "Next.js 16"
  - "React 19"
  - "TypeScript"
  - "WordPress headless"
  - "Tailwind CSS"
  - "Google Gemini"
  - "Docker"
  - "Kubernetes"
images:
  - src: "/images/portfolio/migrate/01-home.webp"
    alt: "Página inicial do site da Migrate, com o banner de emissão e gestão de documentos fiscais eletrônicos"
    caption: "Página inicial"
  - src: "/images/portfolio/migrate/02-invoicy-plataforma.webp"
    alt: "Página do InvoiCy, com o menu lateral das funcionalidades da plataforma de documentos fiscais"
    caption: "InvoiCy"
  - src: "/images/portfolio/migrate/03-apuracao-assistida.webp"
    alt: "Página da Apuração Assistida de IBS e CBS, a primeira no layout novo do redesign, com fundo escuro e demonstração do painel"
    caption: "Apuração Assistida"
  - src: "/images/portfolio/migrate/04-blog-listagem.webp"
    alt: "Home do blog da Migrate, com leitura em destaque, filtro por categoria com contagem de artigos e busca"
    caption: "Blog"
  - src: "/images/portfolio/migrate/05-post-do-blog.webp"
    alt: "Artigo do blog com sumário lateral, botão para resumir com a MIA e resumo executivo estruturado"
    caption: "Artigo"
  - src: "/images/portfolio/migrate/06-hub-de-conteudos.webp"
    alt: "Hub de conteúdos da Migrate, com filtro por tipo de material e cards vindos do WordPress"
    caption: "Hub de conteúdos"
  - src: "/images/portfolio/migrate/07-home-mobile.webp"
    full: "/images/portfolio/migrate/07-home-mobile-full.webp"
    alt: "Página inicial no celular, com o título, o texto de apresentação e o botão para falar com um especialista"
    caption: "No celular"
---

<!-- Texto atualizado a partir do projeto.md: falta preencher o papel (o que eu fiz, escopo e resultados). -->

## Contexto e propósito

Site público da Migrate, empresa que automatiza a emissão, o recebimento e a gestão de documentos fiscais eletrônicos (plataforma InvoiCy). Serve a três frentes:

- **Aquisição comercial:** páginas de produto e formulários que levam o visitante a falar com o time comercial.
- **Conteúdo orgânico:** um blog sobre legislação fiscal e reforma tributária (IBS e CBS), onde o tempo entre a publicação e a indexação importa.
- **Geração de leads:** um hub de materiais (vídeos, e-books, guias, atos oficiais), parte deles atrás de formulário.

O público são gestores fiscais, financeiros e de TI de empresas que emitem nota fiscal, além de quem chega por busca ao conteúdo de legislação.

## O que foi construído

- **Páginas de produto e institucionais:** home, InvoiCy (14 páginas de funcionalidade), Apuração Assistida (IBS e CBS), Audit PRO, Reforma Tributária, cases, comercial, carreiras, ouvidoria, atendimento, contatos, sobre e políticas.
- **Blog** alimentado pela REST API do WordPress:
  - listagem com destaques, filtro por categoria, busca e **paginação por URL**, em vez de "carregar mais" via JavaScript;
  - página de post com sumário lateral, barra de progresso de leitura, resumo executivo estruturado, autor e data de atualização;
  - **"Resumir com a MIA":** resumo gerado com Gemini uma única vez por post e guardado no WordPress, de modo que as visitas seguintes reusam o texto salvo;
  - **"Ouvir este artigo":** narração em áudio resolvida a partir de um anexo do CMS, com o botão só aparecendo quando existe áudio.
- **Hub de Conteúdos:** post type próprio no WordPress, com categorias que definem o tipo do card. Itens com formulário HubSpot ficam atrás do cadastro, e atualizar o hub não exige deploy.
- **Publicação agendada refletida sozinha:** um plugin do WordPress avisa o site, que invalida o cache por tag e por rota.
- **Formulários de lead** (HubSpot, Atendare e formulário próprio de contato), botão flutuante de WhatsApp e popup promocional com supressão de 24 h.
- **Redirecionamentos legados:** URLs antigas do blog e dos idiomas aposentados respondem 308 para a URL equivalente.
- **Redesign em andamento:** a página de Apuração Assistida já usa o layout novo, em Tailwind v4. O restante segue em CSS Modules.

## Stack e arquitetura

| Camada | Tecnologia |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack), React 19, TypeScript |
| Estilo | CSS Modules (legado) e Tailwind CSS v4 (redesign), Framer Motion, Swiper |
| i18n | next-intl, hoje só em português, com inglês e espanhol mantidos no repositório para reativação |
| Formulários | react-hook-form e Zod |
| Conteúdo | WordPress headless via REST API |
| IA | Google Gemini (`gemini-2.5-flash-lite`) para o resumo dos posts |
| Deploy | Docker, Google Cloud Build e Cloud Deploy, com GKE nos ambientes de desenvolvimento e produção |

**Decisões técnicas relevantes**
- **Duas camadas de dados para o WordPress:** o axios é invisível ao data cache do Next, então cada fonte tem um módulo com `unstable_cache` e tag e outro sem cache. Os módulos cacheados só rodam no servidor, e nenhum Client Component busca dados.
- **Invalidação sob demanda com contrato bilateral:** o plugin do WordPress e a rota de revalidação do site se autenticam por segredo compartilhado. O cache guarda resultados negativos, então a revalidação usa expiração imediata para não servir um 404 de post agendado mais uma vez.
- **Renderização estática por regra explícita:** a página de post é estática, desde que a rota tenha `setRequestLocale`, `generateStaticParams` e nenhum `useSearchParams` fora de `Suspense`. Faltando qualquer um, ela volta a ser dinâmica sem aviso, então a conferência é pela resposta HTTP, não pelo rótulo do build.
- **Dicionário i18n fatiado por seção:** em vez de serializar o dicionário inteiro (cerca de 250 KB) no HTML de toda rota, cada seção entrega só os seus namespaces.
- **Mídia do CMS sem `next/image`:** `<img>` direto com URLs normalizadas para o domínio do CMS, para não depender de uma configuração do otimizador que não chega ao container.
- **Tailwind sem quebrar o legado:** sem preflight, utilities fora de `@layer` e detecção de classes opt-in, para que as páginas novas convivam com o CSS global antigo.
- **Sem suíte de testes:** a verificação é `tsc --noEmit`, ESLint, build e conferência das respostas HTTP.

## SEO e performance

- **Metadata por página** a partir de um objeto único, reusado no `generateMetadata` e no JSON-LD, com canonical, Open Graph e Twitter Card.
- **Dados estruturados (JSON-LD):** `Organization` e `WebSite` com `@id` estáveis, `WebPage` e `BreadcrumbList` por página, `SoftwareApplication` na página do InvoiCy e `BlogPosting`, `FAQPage` e `speakable` nos posts. Cada nó vai em um `<script>` separado, para que auditores que leem `@type` direto enxerguem os tipos.
- **Sitemap dinâmico** (páginas, posts e hub) e `robots.ts` que nomeia os crawlers de IA em vez de confiar só no curinga.
- **Busca por agentes de IA:** `/llms.txt` com mapa curado do site, feed RSS, resumo executivo em formato de pergunta e resposta e painel de resumo de IA sempre presente no HTML servido, com a visibilidade controlada só por CSS, para que o conteúdo apareça para os crawlers.
- **Paginação do blog indexável:** canonical autorreferente, `index, follow`, 404 fora do intervalo e número da página no título.
- **Performance:** páginas estáticas com revalidação por tag e rota, fonte via `next/font` com `display: swap`, scripts de terceiros (GTM, GA4, HubSpot) com `lazyOnload` e dicionário i18n fatiado para reduzir o HTML.
- **Consentimento:** um gerenciador de consentimento bloqueia os scripts por categoria e inicia o Consent Mode do Google com tudo negado até o aceite.
