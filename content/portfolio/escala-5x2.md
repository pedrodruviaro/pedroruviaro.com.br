---
title: "Escala 5x2"
category: "Ferramenta gratuita"
group: "ferramentas"
origin: "pessoal"
order: 10
featured: false
summary: "Simulador gratuito que monta e valida escalas de trabalho 5x2 conforme a nova jornada (EC 141/2026), roda 100% no navegador e não pede cadastro."
liveUrl: "https://escala-cinco-dois.pedroruviaro.com.br"
cover:
  src: "/images/portfolio/escala-5x2/01-landing-hero.webp"
  alt: "Página inicial: chamada principal e demonstração de uma escala 5x2 sendo checada"
stack:
  - "Nuxt 4"
  - "Vue 3"
  - "TypeScript"
  - "Tailwind CSS"
  - "Nuxt UI"
  - "Nuxt Content"
  - "Zod"
  - "Vitest"
images:
  - src: "/images/portfolio/escala-5x2/01-landing-hero.webp"
    alt: "Página inicial: chamada principal e demonstração de uma escala 5x2 sendo checada"
    caption: "Página inicial"
  - src: "/images/portfolio/escala-5x2/02-landing-regras.webp"
    alt: "Os quatro números que a escala precisa respeitar: 42 horas semanais, 2 folgas, 35 horas de descanso com folga isolada e domingo a cada 3 semanas no comércio"
    caption: "As regras"
  - src: "/images/portfolio/escala-5x2/03-landing-como-funciona.webp"
    alt: "Os três passos de uso: descrever a empresa, informar a equipe e receber a escala conferida"
    caption: "Como funciona"
  - src: "/images/portfolio/escala-5x2/04-simulador-configuracao.webp"
    alt: "Simulador com modelos prontos, regra da jornada, dias de funcionamento e escala gerada dentro da lei"
    caption: "Configuração"
  - src: "/images/portfolio/escala-5x2/05-simulador-grade-semanal.webp"
    alt: "Grade por semana do ciclo, com horários, pausas, folgas e total de horas por pessoa"
    caption: "Grade semanal"
  - src: "/images/portfolio/escala-5x2/06-simulador-editor-de-turno.webp"
    alt: "Edição de um dia: a janela mostra descansos e as regras que seriam violadas antes de salvar"
    caption: "Editor de turno"
  - src: "/images/portfolio/escala-5x2/07-simulador-checagem-da-lei.webp"
    alt: "Checagem da lei com erros: limite semanal excedido, dias acima de 8 horas sem acordo, base legal e ação de correção"
    caption: "Checagem da lei"
  - src: "/images/portfolio/escala-5x2/08-simulador-mobile.webp"
    full: "/images/portfolio/escala-5x2/08-simulador-mobile-full.webp"
    alt: "Simulador no celular, com a grade da escala rolando na horizontal"
    caption: "No celular"
  - src: "/images/portfolio/escala-5x2/09-blog-indice.webp"
    alt: "Índice do blog com filtro por tema e busca"
    caption: "Blog"
  - src: "/images/portfolio/escala-5x2/10-blog-artigo.webp"
    alt: "Artigo do blog: guia da jornada a partir de 16/12/2026"
    caption: "Artigo"
---

<!-- Texto gerado a partir do projeto.md: revisar e preencher o papel (o que eu fiz, escopo e resultados). -->

## Contexto e propósito

A partir de 16/12/2026 a jornada passa a exigir 2 folgas por semana, limite de 42h semanais (40h a partir de 16/12/2027) e descansos mínimos entre jornadas. Pequenos comércios e serviços (mercados, farmácias, salões, restaurantes, clínicas) e os contadores que atendem esses negócios precisam saber se a escala da equipe fecha com essas regras, e hoje isso costuma ser feito em planilha, de cabeça ou por tentativa e erro.

O Escala 5x2 recebe o horário de funcionamento e a equipe, monta a escala e aponta cada regra que não fecha, com a norma de origem e uma sugestão de correção. É gratuito, sem login e sem coleta de dados pessoais. O público é o dono do pequeno negócio e o escritório de contabilidade.

## O que foi construído

- **Landing page** (`/`) com as quatro regras que a escala precisa respeitar, passo a passo de uso, seção de privacidade e demonstração animada de uma escala sendo checada.
- **Simulador** (`/simulador`) em três passos:
  1. **Como a empresa funciona:** dias e horário de abertura, fechamento para almoço, dias com horário próprio (ex.: sábado só de manhã, domingo em outro horário, horário que alterna entre semanas do ciclo) e mínimo de pessoas simultâneas. Há 4 modelos prontos (loja Seg a Sáb, fecha no almoço, mercado/farmácia, clínica/escritório).
  2. **Equipe:** até 30 pessoas, por apelido e horas semanais. Suporta menor de 18 anos e aprendiz (limites próprios de jornada) e hora noturna reduzida. Não pede CPF nem salário.
  3. **Escala da equipe:** grade por semana do ciclo (1 a N semanas), com total de horas e folgas por pessoa e contagem de pessoas por dia. Cada célula pode ser editada: o modal de turno mostra, antes de salvar, quais regras passariam a ser violadas.
- **Gerador determinístico de escala:** mesma entrada gera a mesma saída. Escolhe folgas por enumeração de combinações pontuadas (dias seguidos, rodízio de domingo, cobertura, horas perdidas) e depois define os turnos de cada dia para a equipe inteira, respeitando as 11h entre jornadas e a virada do ciclo.
- **Checagem da lei:** diagnósticos classificados em erro, atenção e informativo, cada um com a base legal, como resolver e botão "Ver na escala" que destaca a célula. Cobre limite semanal e diário, 2 folgas de 24h por semana, 35h/59h entre saída e volta com folga, máximo de 6 dias seguidos, 11h entre jornadas, pausa mínima (CLT art. 71), domingo (rodízio) e hora noturna.
- **Ajustes de convenção coletiva:** aceitos somente quando mais favoráveis ao empregado. Valores fora disso são rejeitados e a checagem usa o da lei.
- **Exportação:** CSV, resumo em texto para copiar (WhatsApp, e-mail) e PDF pela impressão do navegador (CSS `@media print`).
- **Rascunho local:** a simulação fica no `localStorage`, é validada com Zod ao restaurar e tem aviso de armazenamento. A escala guarda a versão do gerador que a montou e sinaliza quando foi feita por uma versão anterior.
- **Blog** (`/blog`) com 7 artigos em Markdown sobre o tema (guia da nova jornada, folgas e DSR, sábado e domingo, hora noturna, menor e aprendiz, equipes de 3 a 6 pessoas, almoço e descanso entre turnos), com filtro por categoria, busca, FAQ e artigos relacionados.
- **Botão de WhatsApp opcional**, configurado por variável de ambiente, para escritórios de contabilidade usarem o simulador com a própria marca de contato.

## Stack e decisões técnicas

**Stack:** Nuxt 4, Vue 3, Nuxt UI 4 (Tailwind CSS 4), TypeScript strict (com `noUncheckedIndexedAccess`), Zod 4, Nuxt Content 3 (blog), `@nuxtjs/seo`, motion-v e componentes do Inspira UI na landing, ícones Remix empacotados localmente. Testes com Vitest.

**Arquitetura e decisões:**

- **Sem backend de dados.** Não há banco, login nem API própria: a geração, a validação e a exportação rodam no navegador. Isso zera o custo de servidor e elimina o tratamento de dados pessoais.
- **Domínio puro e isolado** em `shared/domain/labor-rules/` (cerca de 3,5 mil linhas de TypeScript no domínio, exportação e validação, sem dependência de Vue/Nuxt): gerador, validador de conformidade, métricas, cobertura, horários de funcionamento e catálogo de regras. A interface só orquestra estado em `useSimulator`.
- **Catálogo de regras versionado** (`rules-registry.ts`): cada versão de regras tem `versionId`, vigência e referências legais (EC 141/2026, Decreto 13.173/2026, Portarias MTE 2.041, 2.141 e 2.184, CLT). Versões publicadas não mudam, porque rascunhos nos navegadores apontam para elas. Atualizar a legislação é criar uma nova versão.
- **Versão do gerador gravada em cada escala**, com teste de "fingerprint" que falha se a saída do gerador mudar sem a versão subir. Escalas antigas ganham aviso em vez de parecerem editadas à mão.
- **Validação com Zod** nos formulários e no rascunho restaurado, já que o usuário pode editar o `localStorage`.
- **Testes:** 77 testes em 7 arquivos (gerador, validador, horários de funcionamento, prévia de edição, trabalhadores especiais, versão do gerador e schemas), todos passando na última execução.
- **Renderização híbrida:** landing e blog pré-renderizados no build (HTML estático servido por CDN); `/simulador` renderizado no servidor. O blog usa o SQLite nativo do Node (>= 22.5) no build do Nuxt Content, sem dependência nativa para compilar.
- **Sem dependências externas em runtime:** fonte Manrope via `@fontsource-variable` e ícones empacotados, sem chamadas a CDN de fontes ou ícones.
- **Deploy:** um único `npm run build` publica tudo (o README indica Vercel, Netlify ou Cloudflare Pages, que o Nuxt detecta sozinho). O repositório não fixa um provedor. A URL canônica configurada é `escala-cinco-dois.pedroruviaro.com.br`. Variáveis de ambiente são todas opcionais e lidas em runtime (WhatsApp e URL do site).
- **Segurança:** headers `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` e `Permissions-Policy` restritiva em todas as rotas.

## SEO e performance

- **SEO técnico com `@nuxtjs/seo`:** `sitemap.xml` com landing, simulador, índice do blog e os 7 artigos; `robots.txt` apontando para o sitemap; canonical em cada página; metas de título e descrição por rota; Open Graph e `og:locale pt_BR` nas páginas principais.
- **Dados estruturados (JSON-LD):** `Organization` e `WebSite` do site; `Article` e `BreadcrumbList` em cada post; `FAQPage` quando o artigo tem perguntas frequentes no frontmatter; `CollectionPage` no índice do blog.
- **Conteúdo orientado a busca:** artigos em Markdown com schema validado por Zod (data de publicação e atualização, categoria, tempo de leitura, FAQ, links "Leia também" e chamada para o simulador).
- **Performance:** landing e blog como HTML estático; fonte e ícones locais; sem scripts de terceiros. O CSS trata `prefers-reduced-motion: reduce` e o destaque de "Ver na escala" só pulsa em `motion-safe`.
- **Analytics e tag manager:** não encontrados no código. O projeto não carrega nenhum script de medição, por decisão de privacidade.
