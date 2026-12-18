---
title: "Calcula Imóvel"
category: "Ferramenta gratuita"
group: "ferramentas"
origin: "pessoal"
order: 12
featured: false
summary: "Simulador gratuito de financiamento imobiliário e Minha Casa, Minha Vida 2026 (SAC x Price, faixa, 30% da renda, ITBI), com blog de 50 artigos para tráfego orgânico."
liveUrl: "https://calculaimovel.pedroruviaro.com.br"
cover:
  src: "/images/portfolio/calcula-imovel/01-simulador-home.webp"
  alt: "Home com o simulador: entradas à esquerda e, à direita, primeira e última parcela, totais, barra de comprometimento da renda e alerta dos 30% com a entrada sugerida"
stack:
  - "Nuxt 4"
  - "Vue 3"
  - "TypeScript"
  - "Tailwind CSS"
  - "Nuxt UI"
  - "Nuxt Content"
  - "Chart.js"
  - "Vitest"
images:
  - src: "/images/portfolio/calcula-imovel/01-simulador-home.webp"
    alt: "Home com o simulador: entradas à esquerda e, à direita, primeira e última parcela, totais, barra de comprometimento da renda e alerta dos 30% com a entrada sugerida"
    caption: "Simulador"
  - src: "/images/portfolio/calcula-imovel/02-resultados-sac-price.webp"
    full: "/images/portfolio/calcula-imovel/02-resultados-sac-price-full.webp"
    alt: "Painel de resultados: enquadramento no MCMV, gráfico do saldo devedor SAC x Price, comparativo lado a lado, dinheiro necessário na compra e ações de compartilhar"
    caption: "Resultados"
  - src: "/images/portfolio/calcula-imovel/03-simulador-mobile.webp"
    full: "/images/portfolio/calcula-imovel/03-simulador-mobile-full.webp"
    alt: "Versão mobile do simulador, com a barra fixa de resultado no rodapé"
    caption: "No celular"
  - src: "/images/portfolio/calcula-imovel/04-tabela-mcmv-2026.webp"
    alt: "Tabela do Minha Casa, Minha Vida 2026 com renda, taxa nominal, teto do imóvel e cota máxima por faixa, mais o SBPE"
    caption: "Tabela do MCMV"
  - src: "/images/portfolio/calcula-imovel/05-simulador-faixa-4.webp"
    alt: "Página programática da Faixa 4 (classe média): simulador pré-configurado, título e texto de contexto próprios"
    caption: "Página programática"
  - src: "/images/portfolio/calcula-imovel/06-blog-listagem.webp"
    alt: "Listagem do blog com filtro por categoria"
    caption: "Blog"
  - src: "/images/portfolio/calcula-imovel/07-blog-artigo.webp"
    alt: "Artigo do blog com data de atualização, base legal, tempo de leitura, tabela de cenários e sumário lateral"
    caption: "Artigo"
---

<!-- Texto gerado a partir do projeto.md: revisar e preencher o papel (o que eu fiz, escopo e resultados). -->

## Contexto e propósito

Quem vai financiar o primeiro imóvel costuma decidir sem entender os números: qual faixa do Minha Casa, Minha Vida (MCMV) se aplica, quanto a parcela pesa na renda, quanto custa de fato a diferença entre SAC e Price e quanto dinheiro vivo sai além da entrada (ITBI e cartório). Os simuladores bancários respondem isso em troca de cadastro, CPF e telefone.

O Calcula Imóvel responde às mesmas perguntas sem pedir nada: nenhum dado pessoal é coletado e todo o cálculo roda no navegador. É uma ferramenta gratuita para quem compra o primeiro imóvel (MCMV Faixas 1 a 4) e para quem está na classe média ou no SBPE e quer comparar cenários. O blog explica as regras em linguagem simples e é o canal de aquisição orgânica do simulador.

## O que foi construído

**Simulador (`/`)**
- Entradas com slider e campo numérico sincronizados: valor do imóvel, entrada (em R$ ou %), renda familiar, prazo, sistema de amortização.
- Enquadramento automático na Faixa 1, 2, 3, 4 do MCMV ou no SBPE, mostrando a taxa nominal e a taxa efetiva. Regras versionadas por vigência (Portaria MCID nº 333/2026).
- Parcelas SAC e Price, com a 1ª e a última parcela, total de juros e total pago.
- Comprometimento da renda contra o limite de 30%: barra visual, alerta e cálculo da entrada necessária (ou do valor máximo do imóvel) para caber no limite, aplicável com um clique.
- Comparativo SAC x Price (tabela) e gráfico da evolução do saldo devedor.
- Opções avançadas: cotista do FGTS (desconto de 0,5 p.p. nas Faixas 1 a 3), região Norte/Nordeste, primeiro imóvel (desconto de 50% nos emolumentos), subsídio, taxa personalizada e idade (prazo máximo de acordo com idade + prazo).
- Amortização extra periódica, com opção de reduzir prazo ou parcela e mostrar a economia de juros.
- Custos de compra (ITBI, cartório e registro) em faixa de valores.
- Comparador de cenários: fixa um cenário, altera os dados e compara lado a lado.
- Compartilhar, copiar link e imprimir/PDF. O estado inteiro da simulação fica na URL (`?valor=…&entrada=…&renda=…&prazo=…&sistema=…`), então o link reproduz o cenário.
- Barra de resultado fixa no mobile e anúncio de resultado para leitores de tela.

**Páginas programáticas (`/simulador/[slug]`)**
- 7 páginas pré-configuradas (imóvel de R$ 200, 250, 300, 350, 400 e 500 mil e Faixa 4 classe média), cada uma com H1, meta tags, texto de contexto e tabela de cenários próprios.

**Blog (`/blog`)**
- 50 artigos em Markdown, 4 categorias com página própria, paginação, busca com atalho Cmd/Ctrl+K e sumário lateral (TOC) nos artigos.
- Componente MDC `<MiniSimulador>` embutido nos artigos, com botão que abre o simulador completo já com os parâmetros do artigo.
- Cada artigo mostra data de publicação, data de atualização, tempo de leitura e a base legal citada.

**Conteúdo da home abaixo do simulador:** tabela do MCMV 2026, explicação da metodologia de cálculo, FAQ e aviso legal.

## Stack e decisões técnicas

- **Framework:** Nuxt 4 (Vue 3) em modo estático (SSG), TypeScript estrito.
- **UI:** Nuxt UI 4 e Tailwind CSS 4, somente light mode. Fontes via `@nuxt/fonts` (Plus Jakarta Sans e Inter).
- **Conteúdo:** `@nuxt/content` v3 com coleção tipada por Zod (datas, categoria, `legalBasis`, `simulatorPreset`).
- **Gráficos:** Chart.js via `vue-chartjs`, carregado só no cliente (componente `.client.vue` com lazy load).
- **Sem backend de aplicação:** a única rota de servidor (`/api/busca.json`) é pré-renderizada no build; o navegador baixa o índice de busca só quando a busca é aberta.
- **Motor de cálculo separado da UI:** funções puras em `app/utils/financiamento/` (`simular`, `cronograma`, `enquadramento`, `comprometimento`, `custosAcessorios`, `seguros`), com as constantes normativas isoladas em `app/config/regrasMcmv2026.ts` (apenas dados, com a fonte legal de cada regra comentada).
- **Testes:** 88 testes unitários em Vitest (9 arquivos) cobrindo SAC, Price, enquadramento, comprometimento, amortização extra, parse e query string.
- **Deploy:** Netlify (preset `netlify-static`). O build roda `typecheck`, `test` e `generate`; se qualquer etapa falhar, o deploy não é publicado. O prerender usa `failOnError`, então link interno quebrado também interrompe o build.
- **Decisões de projeto** registradas em `ADR.md` (stack, identidade visual, rotas, regras de negócio).

## SEO e performance

- **Site estático pré-renderizado** com `crawlLinks` e rotas explícitas (home, blog, categorias, presets, sitemap, robots).
- **`@nuxtjs/seo`:** `sitemap.xml` automático (artigos do blog com `lastmod` vindo do `updatedAt` do frontmatter), `robots.txt` apontando para o sitemap e verificação de links.
- **Meta tags por página** via composable próprio (`usePaginaSeo`): `title` com sufixo da marca só quando cabe em 60 caracteres, `og:description`/`twitter:description` encurtadas para ~125 caracteres, imagem social padrão 1200x630 (gerada por script em `scripts/`).
- **Schema.org (JSON-LD):** `WebApplication` (`FinanceApplication`, gratuita) na home, `FAQPage` no FAQ, `Article` e `BreadcrumbList` nos artigos, mais a listagem do blog e as páginas de simulação.
- **Conteúdo para SEO:** guia editorial em `docs/` (padrão YMYL/E-E-A-T, tom de voz, base legal citada nos artigos), páginas programáticas para buscas de cauda longa e redirects 301 de `/blog/1` para `/blog` (evita conteúdo duplicado de paginação).
- **Performance e UX de carregamento:** HTML estático, gráfico carregado sob demanda, índice de busca baixado apenas ao abrir a busca, script inline que evita exibir os valores padrão antes de hidratar quando a URL traz uma simulação compartilhada. Cache imutável para assets (`_headers` gerado pelo Nitro).
- **Acessibilidade:** link "Pular para o conteúdo", `aria-live` com resumo do resultado e `tabular-nums` nos valores monetários.
- **Analytics / tag manager:** não há nenhum script de analytics ou tag manager no código.
