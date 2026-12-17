---
title: "Dashboard Estúdio Sete"
category: "Sistema de gestão (PWA)"
group: "sistemas"
origin: "pessoal"
order: 2
featured: false
summary: "PWA privado que reúne CRM, projetos, financeiro PJ/PF e rotina diária de um estúdio de design, com Supabase, RLS, tempo real entre aparelhos e regras de negócio testadas."
cover:
  src: "/images/portfolio/estudio-sete-dashboard/01-agora-central-do-dia.webp"
  alt: "Central do Dia: caixa de entrada, lembrete de retorno comercial, carga do dia e as 3 prioridades do estúdio"
stack:
  - "Nuxt 4"
  - "Vue 3"
  - "TypeScript"
  - "Tailwind CSS"
  - "Nuxt UI"
  - "Pinia"
  - "Supabase"
  - "PostgreSQL"
  - "Vitest"
images:
  - src: "/images/portfolio/estudio-sete-dashboard/01-agora-central-do-dia.webp"
    alt: "Central do Dia: caixa de entrada, lembrete de retorno comercial, carga do dia e as 3 prioridades do estúdio"
    caption: "Central do Dia"
  - src: "/images/portfolio/estudio-sete-dashboard/02-painel-estudio.webp"
    alt: "Painel do estúdio: meta do mês com recebido, a receber e pipeline provável, MRR, lucro, caixa do PJ nos próximos 30 dias e teto do MEI"
    caption: "Painel do estúdio"
  - src: "/images/portfolio/estudio-sete-dashboard/03-agora-mobile.webp"
    full: "/images/portfolio/estudio-sete-dashboard/03-agora-mobile-full.webp"
    alt: "Central do Dia no celular, com menu recolhido, mesmo conteúdo em coluna única e botão flutuante de ação"
    caption: "No celular"
  - src: "/images/portfolio/estudio-sete-dashboard/04-comercial-kanban.webp"
    alt: "CRM em kanban com etapas coloridas do funil, valor por coluna e data de follow-up em cada oportunidade"
    caption: "Comercial"
  - src: "/images/portfolio/estudio-sete-dashboard/05-projetos-por-bola.webp"
    alt: "Projetos agrupados por com quem está a bola (comigo, com o cliente, esperando dinheiro), com status, prazo relativo e alerta de Pix atrasado"
    caption: "Projetos"
  - src: "/images/portfolio/estudio-sete-dashboard/06-financeiro-pj.webp"
    alt: "Financeiro do estúdio: saldo em caixa, caixinha, recebido e lucro do mês, faturamento contra o teto do MEI e lançamentos com status"
    caption: "Financeiro PJ"
---

<!-- Texto atualizado a partir do projeto.md: falta preencher o papel (o que eu fiz, escopo e resultados). Telas com dados fictícios. -->

## Contexto e propósito

Um único app para operar o Estúdio Sete (design e marketing) e a rotina pessoal de quem toca o estúdio, no mesmo lugar e com dados separados. Substitui o conjunto de planilhas, notas e quadros que normalmente cobre essas frentes:

- **Comercial e entrega espalhados** em planilhas, WhatsApp e notas: o app cobre o caminho completo, do funil comercial ao projeto entregue e pago.
- **Caixa do estúdio misturado com o pessoal**: financeiro PJ e PF são separados, e pró-labore e caixinha são transferências que nunca entram no lucro do estúdio.
- **Excesso de tarefas e dispersão**: o desenho é "ADHD-first". A tela inicial responde "o que faço agora?", com a regra dos 3 prioridades, a barra de capacidade do dia, a triagem de atrasados, o timer de foco e um modo de baixa energia que esconde o que não é do dia.

É um app privado, de uso interno (login obrigatório, cadastro fechado, fora dos buscadores), usado por duas pessoas: o estúdio é compartilhado e a vida pessoal é privada para cada uma.

## O que foi construído

**Dia**
- **Agora (Central do Dia):** 3 prioridades do estúdio, vida pessoal do dia, barra de capacidade (minutos estimados contra a capacidade diária), ritual da véspera, triagem de tarefas atrasadas, timer de foco e a seção "Passadas para mim" (tarefas delegadas por outra pessoa).
- **Caixa de entrada e captura rápida:** atalhos globais (`N` para despejo mental, `G` para lançar gasto) e triagem posterior da caixa.
- **Semana e Mês:** calendário que reúne tarefas, oportunidades, projetos, lançamentos financeiros e rotinas; itens podem ser arrastados para reagendar, e o filtro "Equipe" mostra as tarefas de estúdio das outras pessoas.

**Estúdio**
- **Painel do Estúdio:** meta do mês (recebido, a receber e pipeline provável), MRR, lucro, fluxo de caixa projetado de 30 dias com alerta de saldo negativo e acompanhamento do teto do MEI.
- **Comercial (CRM em kanban):** funil de 8 etapas (Radar, Abordado, Proposta, Aguardando retorno, Aguardando Pix, Ganho, Pausado e Perdido), com follow-up por data e lembretes na tela inicial.
- **Projetos:** agrupados por "com quem está a bola" (comigo, com o cliente, esperando dinheiro), com prazo relativo, rodadas de ajuste, checklist por serviço, parceiros com repasse e alerta de Pix atrasado.
- **Mensais** (recorrentes): projetos com ciclo mensal e checklist gerado a cada competência.
- **Clientes e Serviços:** cadastro de clientes e catálogo de serviços com modelo de pagamento (à vista, 50/50, 3x, mensal) e etapas padrão que viram tarefas.
- **Financeiro PJ e PF:** lançamentos com status (previsto, aguardando Pix, pago), parcelas geradas pela regra de pagamento, "atrasado" derivado, caixinha e pró-labore como transferência entre contas.

**Pessoal**
- Tarefas por área, sprints e rotinas domésticas, e o financeiro PF.

**Equipe**
- Responsável em cada tarefa, selos "de/para", aba de delegadas, foto de perfil, sino de avisos e sincronização de tarefas em tempo real entre aparelhos e pessoas.

**Operação**
- Backup e restauração em JSON pelo app, backup diário do banco via GitHub Actions e script de restauração.

**Regras de negócio implementadas como funções puras**
- **Trava do Pix:** o projeto só sai de "Aguardando pagamento" com a entrada paga (ou 100% pago, se for de baixo valor).
- **Pipeline ponderado:** chance de fechar por etapa aplicada só sobre a parcela de entrada, que é o que vira caixa no mês.
- **Parcelamento por modelo de pagamento:** à vista, 50/50, 3x no Pix e mensal pré-pago.
- **"Atrasado" é derivado** (venceu e não foi pago), nunca gravado.

## Stack e arquitetura

| Camada | Tecnologia |
|---|---|
| Front-end | Nuxt 4 em modo SPA (`ssr: false`), Vue 3, TypeScript, Nuxt UI v4, Tailwind 4, Pinia, VueUse, date-fns, zod, vue-draggable-plus |
| Back-end | Supabase: Auth, PostgreSQL com RLS, Realtime e Storage (fotos de perfil), com 4 migrations versionadas |
| PWA | `@vite-pwa/nuxt` (Workbox, atualização automática, funciona offline) |
| Testes | Vitest nas regras de domínio (78 casos) |
| Deploy | Netlify, build estático (`nuxt generate`) com fallback de SPA e `X-Robots-Tag: noindex` |
| Backup | GitHub Actions: dump diário do banco, validado e guardado por 60 dias |

**Decisões técnicas relevantes**
- **Controle de acesso no banco:** só quem está na tabela `members` lê ou grava. A RLS separa o escopo do estúdio (compartilhado) do pessoal (só o dono); tarefas pessoais são visíveis para quem criou e para o responsável. Triggers impedem trocar o dono de um registro e geram os avisos. Cadastro público desligado, e só a publishable key vai para o bundle.
- **Persistência trocável:** telas e stores só conhecem uma interface `Repository<T>`, com dois drivers (`localStorage` e Supabase) escolhidos por configuração. Permitiu desenvolver sem backend e migrar depois sem tocar nas telas.
- **UI otimista:** o store muta o estado, persiste e desfaz em caso de erro. Itens que falham ao salvar voltam realçados.
- **Tempo real sem eco:** o canal Realtime abre após a carga inicial; enquanto há gravação própria em voo para um id, a linha remota é retida e depois reconciliada por `updated_at` de servidor, para nada piscar nem duplicar. O app recarrega por completo ao voltar depois de 1 minuto escondido.
- **Regras de negócio isoladas** em `app/domain/rules/` (trava do Pix, parcelas, previsão de caixa, pipeline ponderado, agenda, atribuição, avisos, sincronização), sem dependência de Vue e testadas em unidade.
- **Modelo de dados:** ids `uuid`, chaves estrangeiras explícitas, soft delete via `deleted_at` e dinheiro sempre em centavos (inteiros).
- **Sessão por aparelho:** token renovado sozinho; "lembrar de mim" escolhe entre `localStorage` e `sessionStorage`.

## Performance e experiência

SEO não se aplica por design: é um app privado e o objetivo é ficar fora dos buscadores (`noindex, nofollow, noarchive` na meta e `X-Robots-Tag` em todas as rotas). O que está no código:

- Splash de carregamento (`spaLoadingTemplate`) para evitar tela em branco enquanto o JS baixa.
- Ícones embutidos no bundle e fonte baixada no build: sem chamadas a CDN em runtime.
- Service worker com precache dos assets e `navigateFallback` para uso offline.
- Metadados de PWA completos: manifest, ícones 192/512 (inclui maskable), `theme-color` e ícone Apple.
- Tokens de movimento que ficam mais calmos no modo baixa energia e respeitam "reduzir movimento" do sistema.
