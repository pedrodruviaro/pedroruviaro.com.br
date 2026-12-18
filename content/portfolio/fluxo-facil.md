---
title: "Fluxo Fácil"
category: "Ferramenta gratuita"
group: "ferramentas"
origin: "pessoal"
order: 11
featured: false
summary: "Construtor guiado de fluxogramas de processos que roda 100% no navegador e exporta um PDF A4 que pode ser reaberto para continuar a edição."
liveUrl: "https://fluxo-facil.pedroruviaro.com.br"
cover:
  src: "/images/portfolio/fluxo-facil/02-editor-fluxo-vertical.webp"
  alt: "Editor com a lista de etapas à esquerda e o fluxograma gerado automaticamente à direita, com validações Sim/Não, devolução e encerramento"
stack:
  - "React"
  - "TypeScript"
  - "Vite"
  - "Tailwind CSS"
  - "Shadcn UI"
  - "Zustand"
  - "Zod"
  - "pdf-lib"
  - "Vitest"
images:
  - src: "/images/portfolio/fluxo-facil/01-boas-vindas-modelos.webp"
    alt: "Tela de boas-vindas na primeira visita, com os modelos prontos: Entrada de Nota Fiscal, Aprovação de Compra, Fluxo Escolar e Fluxo em Branco"
    caption: "Boas-vindas"
  - src: "/images/portfolio/fluxo-facil/02-editor-fluxo-vertical.webp"
    alt: "Editor com a lista de etapas à esquerda e o fluxograma gerado automaticamente à direita, com validações Sim/Não, devolução e encerramento"
    caption: "Editor"
  - src: "/images/portfolio/fluxo-facil/03-edicao-validacao-sim-nao.webp"
    alt: "Painel de edição de uma validação: pergunta, responsável, ramo Sim e escolha do destino do Não (devolver a uma etapa anterior ou encerrar)"
    caption: "Validação Sim/Não"
  - src: "/images/portfolio/fluxo-facil/04-pdf-a4-exportado.webp"
    full: "/images/portfolio/fluxo-facil/04-pdf-a4-exportado-full.webp"
    alt: "PDF A4 exportado, com cabeçalho, legenda das linhas e o mesmo diagrama da tela; os dados de edição vão embutidos no arquivo"
    caption: "PDF exportado"
  - src: "/images/portfolio/fluxo-facil/05-mobile-fluxograma.webp"
    alt: "Versão mobile: a interface troca as duas colunas por abas Etapas e Fluxograma"
    caption: "No celular"
---

<!-- Texto gerado a partir do projeto.md: revisar e preencher o papel (o que eu fiz, escopo e resultados). -->

## Contexto e propósito

Pequenos e médios negócios têm processos repetitivos de entrada, conferência, aprovação, devolução e arquivamento (contabilidade, pequenas fábricas, escolas, clínicas). Quem toca esses processos sabe explicá-los em voz alta, mas não quer aprender uma ferramenta de desenho para registrá-los.

O Fluxo Fácil resolve isso com um modo guiado: a pessoa descreve o processo em etapas e o app desenha o diagrama sozinho. Não há canvas livre, nem risco de caixas desalinhadas. O resultado sai como PDF A4 pronto para imprimir, e o mesmo PDF pode ser arrastado de volta para o app para continuar de onde parou, sem conta e sem nuvem.

É um projeto próprio, gratuito, sem login e sem infraestrutura recorrente. Também serve como exercício de engenharia de produto: resolver uma dor real com o menor escopo possível.

## O que foi construído

- **Modo guiado por etapas:** lista com título, responsável, ação e observação, com reordenação por arrastar e soltar (e por teclado), duplicação e remoção só após confirmar.
- **Validações Sim/Não:** cada validação tem o ramo "Sim" seguindo o fluxo e um ramo "Não" que devolve a uma etapa anterior ou encerra o fluxo. As setas sequenciais derivam da ordem das etapas; o usuário só escolhe o destino do "Não".
- **Layout automático e determinístico**, vertical ou horizontal, com raias de devolução aninhadas e observações numeradas.
- **Canvas SVG** com zoom, pan e "Ajustar à tela", atualizado em tempo real durante a edição.
- **Modelos prontos** para vencer a folha em branco: Entrada de Nota Fiscal, Aprovação de Compra, Fluxo Escolar / Documentos e Fluxo em Branco.
- **PDF A4 vetorial** com cabeçalho, data, contagem de etapas, legenda de linhas e observações. Documentos longos quebram em várias páginas, em retrato ou paisagem.
- **PDF editável (round-trip):** os dados do fluxo vão embutidos no próprio PDF. A interface só fala em "Baixar PDF" e "Abrir PDF", nunca em `.json`, e o arquivo pode ser aberto pelo botão ou arrastado para a janela.
- **Fallbacks de importação explícitos:** PDF sem dados editáveis, dados corrompidos, arquivo que não é PDF e arquivo grande demais têm mensagem própria, e o fluxo atual nunca é alterado.
- **Rascunho automático** no `localStorage`, com aviso quando o navegador não consegue salvar. "Novo fluxo" substitui o documento com toast de **Desfazer**.
- **Responsivo:** em telas menores, as duas colunas viram abas "Etapas" e "Fluxograma".
- **Acessibilidade:** rótulos ARIA nos controles, reordenação por teclado e respeito a `prefers-reduced-motion`.

## Stack e decisões técnicas

**Stack:** React 19, TypeScript, Vite, Tailwind CSS 4, Shadcn UI (Radix), Zustand, Zod, pdf-lib, dnd-kit, Motion e Vitest com Testing Library.

**Arquitetura:** SPA estática, 100% client-side. Não há backend, banco, login nem chamadas de rede em tempo de execução. A CSP usa `connect-src 'self'`, então o isolamento é imposto pelo navegador, não apenas pela convenção.

- **Camadas com dependência em um só sentido:** `components → state → storage/domain` e `pdf → domain`. O `domain` (tipos, schemas, layout, presets) não importa React nem DOM.
- **Um só layout para tela e PDF:** `layoutFlow()` produz a geometria pura, e tanto o SVG da tela quanto o pdf-lib desenham a partir dela. A quebra de linha usa as métricas da Helvetica nos dois lados, e um teste confere que elas batem com a fonte do pdf-lib. O que se vê é o que se imprime.
- **Round-trip do PDF com redundância e validação:** o payload do fluxo é embutido como anexo do PDF e, em duplicata, em uma chave própria do dicionário Info. A leitura verifica envelope, checksum SHA-256 e schema Zod, e depois normaliza o documento. A importação nunca lança: sempre devolve um status (`restored`, `no-payload`, `corrupted`, `invalid-file`, `too-large`). O checksum detecta alteração acidental; não é assinatura, e isso está documentado.
- **Normalização central:** toda mutação passa por `commit()`, que reaplica as invariantes (ramos coerentes, ordem, destinos válidos) e avisa o usuário quando precisa corrigir algo.
- **Persistência resiliente:** rascunho versionado no `localStorage`, escrita com debounce de 400 ms e descarga em `pagehide`/`visibilitychange`. Um rascunho corrompido é copiado para outra chave e o app inicia em branco, sem travar.
- **pdf-lib sob demanda:** exportar e importar usam `import()` dinâmico, então a biblioteca fica fora do bundle inicial.
- **Qualidade como gate de deploy:** a Netlify roda `npm run ci` (testes, typecheck e build). Se algo falhar, o deploy não avança e a versão anterior continua no ar.
- **Testes:** suíte Vitest dividida em projetos `unit` (Node) e `dom` (jsdom), cobrindo schema, layout, checksum, round-trip de cada preset, fluxos longos e com emoji, PDFs adulterados, store, persistência, fluxos de UI e contraste WCAG dos tokens de cor. Não há testes end-to-end em navegador real nem comparação visual do PDF.
- **Documentação de decisões:** a pasta `docs/` traz produto/ICP, arquitetura com 10 ADRs, design system, SEO e testes/deploy.

**Deploy:** Netlify, com fallback de SPA, headers de segurança (`nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, CSP restritiva) e cache imutável para `/assets/*` (arquivos com hash). O `index.html` é servido com `no-cache`.

## SEO e performance

- **SEO no `index.html` estático:** `title` e `description` carregam a proposta completa, já que o conteúdo visível só existe depois do JavaScript. `canonical` aponta para a raiz de produção, inclusive em deploy previews, e `robots` usa `index, follow, max-image-preview:large`.
- **Compartilhamento:** Open Graph completo (`type`, `site_name`, `locale pt_BR`, `url`, `title`, `description` e imagem 1200×630 com `alt`) e Twitter Card `summary_large_image`. O banner (`og-banner.png`) tem fonte editável em SVG, e há `favicon.svg`, `theme-color` e `color-scheme`.
- **Rastreamento por crawlers:** `robots.txt` e `sitemap.xml` com a URL única da aplicação, `<noscript>` informando a necessidade de JavaScript e URLs absolutas em todas as tags, porque crawlers de preview não resolvem caminhos relativos.
- **Limites documentados:** o HTML é o mesmo para qualquer rota, então todo link compartilha o mesmo preview. Não há SSR, pré-renderização nem dados estruturados (JSON-LD). Esses pontos estão descritos como limitações conhecidas em `docs/seo-e-compartilhamento.md`.
- **Performance:** pdf-lib carregado sob demanda, assets com hash e cache imutável de um ano, HTML sempre revalidado e autosave com debounce, para não escrever no `localStorage` a cada tecla.
- **Analytics e tag manager:** não há nenhum script de análise ou rastreamento no código, e a CSP bloqueia chamadas externas.
