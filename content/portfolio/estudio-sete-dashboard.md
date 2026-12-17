---
title: "Dashboard Estúdio Sete"
category: "Sistema de gestão (PWA)"
group: "sistemas"
origin: "freelance"
order: 2
featured: false
summary: "PWA privado que reúne CRM, projetos, financeiro PJ/PF e rotina diária de um estúdio de design, com regras de negócio testadas e interface pensada para TDAH."
cover:
  src: "/images/portfolio/estudio-sete-dashboard/01-agora-central-do-dia.webp"
  alt: "Central do Dia: follow-ups comerciais, caixa de entrada, carga do dia e a Regra dos 3 prioridades"
stack:
  - "Nuxt 4"
  - "Vue 3"
  - "TypeScript"
  - "Tailwind CSS"
  - "Nuxt UI"
  - "Pinia"
  - "Supabase"
  - "Vitest"
images:
  - src: "/images/portfolio/estudio-sete-dashboard/01-agora-central-do-dia.webp"
    full: "/images/portfolio/estudio-sete-dashboard/01-agora-central-do-dia-full.webp"
    alt: "Central do Dia: follow-ups comerciais, caixa de entrada, carga do dia e a Regra dos 3 prioridades"
    caption: "Central do Dia"
  - src: "/images/portfolio/estudio-sete-dashboard/02-painel-estudio.webp"
    full: "/images/portfolio/estudio-sete-dashboard/02-painel-estudio-full.webp"
    alt: "Painel do estúdio: meta do mês, projeção, caixa do PJ nos próximos 30 dias, teto do MEI e alertas por gravidade"
    caption: "Painel do estúdio"
  - src: "/images/portfolio/estudio-sete-dashboard/03-agora-mobile.webp"
    full: "/images/portfolio/estudio-sete-dashboard/03-agora-mobile-full.webp"
    alt: "Central do Dia no celular, com o mesmo conteúdo em coluna única e botões de captura rápida"
    caption: "No celular"
  - src: "/images/portfolio/estudio-sete-dashboard/04-comercial-kanban.webp"
    alt: "CRM em kanban com cores por etapa do funil, do Radar ao Fechado, e total por coluna"
    caption: "Comercial"
  - src: "/images/portfolio/estudio-sete-dashboard/05-projetos-por-bola.webp"
    alt: "Projetos agrupados por com quem está a bola (comigo, com o cliente, esperando dinheiro), com etapa, prazo, progresso e alerta de Pix atrasado"
    caption: "Projetos"
  - src: "/images/portfolio/estudio-sete-dashboard/06-mes-calendario.webp"
    alt: "Calendário do mês unificando tarefas, follow-ups, prazos de projeto, contas a pagar e receber e rotinas, com filtros por tipo"
    caption: "Calendário"
  - src: "/images/portfolio/estudio-sete-dashboard/07-login.webp"
    alt: "Tela de login com marca, e-mail e senha, lembrar de mim e recuperação de senha"
    caption: "Login"
---

<!-- Texto gerado a partir do projeto.md: revisar e preencher o papel (o que eu fiz, escopo e resultados). -->

## Contexto e propósito

Um único app para operar o Estúdio Sete (estúdio de design) e a rotina pessoal de quem o comanda, no mesmo lugar e sem misturar as contas. Resolve três problemas de quem trabalha sozinho ou em dupla:

- **Comercial e entrega espalhados** em planilhas, WhatsApp e notas: o app cobre o caminho completo, da oportunidade ao projeto entregue e pago.
- **Caixa do estúdio misturado com o pessoal**: financeiro PJ e PF são separados, e pró-labore e caixinha são transferências que não entram no lucro do estúdio.
- **Excesso de tarefas e dispersão**: a tela inicial ("Agora") limita as prioridades do dia, mostra a capacidade em horas e esconde o que não precisa estar visível.

É um app privado, de uso interno (login obrigatório, cadastro fechado, fora dos buscadores). Foi pensado para duas ou poucas pessoas que compartilham os mesmos dados.

## O que foi construído

**Dia**
- **Agora (Central do Dia):** Regra dos 3 (no máximo 3 prioridades do estúdio por dia, com aviso ao tentar adicionar a quarta), barra de capacidade (soma das estimativas vs. horas disponíveis), ritual da véspera, triagem gentil de tarefas atrasadas e timer de foco global (presets de 15/25/45/90 min) que grava o tempo real em `time_entries`.
- **Caixa de entrada** para captura rápida e triagem depois; captura global por atalho (`N` ou `Cmd+K`) e lançamento rápido de gasto (`G`).
- **Semana e Mês:** o calendário do mês junta tarefas, oportunidades, projetos, lançamentos financeiros e rotinas num formato único; itens podem ser arrastados para reagendar.

**Estúdio**
- **Painel executivo** com fluxo de caixa projetado, pipeline ponderado por etapa e alertas ordenados por gravidade (dinheiro atrasado primeiro, depois serviço pausado, prazo vencido, Pix pendente e limite de rodadas).
- **Comercial (CRM):** kanban com etapas Radar → Abordado → Proposta enviada → Aguardando retorno → Aguardando Pix inicial → Fechado, mais Pausado e Perdido (com motivo). Cores acompanham o avanço do funil.
- **Projetos:** lista agrupada por "com quem está a bola" (comigo, com o cliente, esperando dinheiro, entregues), prazo relativo e alertas na linha; página de detalhe com checklist, parceiros, tempo registrado e cobrança adicional.
- **Mensais** (recorrentes), **Clientes**, **Serviços** (catálogo com preço base, prazo, checklist e modelo de pagamento) e **Financeiro PJ**.

**Pessoal**
- Tarefas por categoria, **Sprints e rotinas domésticas** (templates com itens, recorrência diária/dias úteis/semanal/mensal) e **Financeiro PF**.

**Transversal**
- Lentes (Dia / Estúdio / Pessoal) que filtram a navegação, **modo baixa energia** (reduz a interface ao essencial e acalma as animações), dark mode, respeito a "reduzir movimento", instalação como PWA e **backup/restauração em JSON** (também usado para migrar dados do localStorage para a nuvem).
- Fluxo de autenticação completo: login com "lembrar de mim", recuperação e redefinição de senha.

**Regras de negócio implementadas como funções puras**
- **Trava do Pix inicial:** o projeto só sai de "Aguardando pagamento" com a parcela inicial paga (ou 100% pago, nos projetos avulsos de baixo valor).
- **Pipeline ponderado:** chance de fechar por etapa (30%, 50% e 90%) aplicada só sobre a parcela de entrada, que é o que vira caixa no mês.
- **Parcelamento por modelo de pagamento:** 100% à vista, 50/50, 3x no Pix e mensal pré-pago.
- **"Atrasado" é derivado** (venceu e não foi pago), nunca gravado.

## Stack e decisões técnicas

| Camada | Tecnologia |
|---|---|
| Framework | Nuxt 4 em modo SPA (`ssr: false`), Vue 3, TypeScript |
| UI | Nuxt UI v4, Tailwind CSS 4, ícones Lucide embutidos no bundle, fonte Chillax via Fontshare (baixada no build) |
| Estado | Pinia (um store por agregado), VueUse, date-fns, Zod |
| Backend | Supabase: Auth + Postgres com RLS |
| PWA | `@vite-pwa/nuxt` (Workbox, atualização automática, funciona offline) |
| Testes | Vitest nas regras de domínio (43 casos em 4 arquivos) |
| Deploy | Netlify, build estático (`nuxt generate` → `dist/`), Node 22 |

**Decisões técnicas relevantes**
- **Persistência trocável:** telas e stores só conhecem `useRepositories()`, uma interface `Repository<T>` com dois drivers (`localStorage` e Supabase), escolhidos por `runtimeConfig`. Permitiu desenvolver sem backend e migrar depois sem tocar nas telas.
- **UI otimista:** o store muta o estado, persiste e desfaz em caso de erro (`stores/collection.ts`).
- **Modelo relacional pensado desde o início:** ids `uuid` gerados no cliente, chaves estrangeiras explícitas, `snake_case`, soft delete (`deleted_at`) e tipos TypeScript espelhando as tabelas 1:1. Dinheiro sempre em centavos (inteiros).
- **Segurança no banco:** RLS em todas as tabelas, com acesso restrito a usuários cadastrados em `members` (`is_member()`); cadastro público desligado; só a publishable key vai para o bundle. A função `import_backup()` é restrita a usuários autenticados.
- **Regras de negócio isoladas em `domain/rules/`**, sem dependência de Vue, o que as torna testáveis em unidade.
- **Sessão por aparelho:** token renovado sozinho; "lembrar de mim" escolhe entre `localStorage` e `sessionStorage`.
- **Motion como sistema:** tokens de duração e easing em CSS, com integração ao modo baixa energia e a `prefers-reduced-motion`.
- **Qualidade:** ESLint (`@nuxt/eslint`, `better-tailwindcss`), `vue-tsc` e suíte Vitest.

## Performance e experiência

SEO não se aplica por design: é um app privado e o objetivo é ficar fora dos buscadores (`noindex, nofollow, noarchive` e `X-Robots-Tag` em todas as rotas). O que está no código:

- Splash de carregamento (`spaLoadingTemplate`) para evitar tela em branco enquanto o JS baixa.
- Ícones embutidos no bundle e fonte baixada no build: sem chamadas a CDN em runtime.
- Service worker com precache dos assets e `navigateFallback` para uso offline.
- Metadados de PWA completos: manifest, ícones 192/512 (inclui maskable), `theme-color` e ícone Apple.
