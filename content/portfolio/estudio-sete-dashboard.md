---
title: "Dashboard Estúdio Sete"
category: "Sistema de gestão (PWA)"
group: "sistemas"
origin: "pessoal"
order: 2
featured: false
summary: "PWA privado que reúne CRM, projetos, financeiro PJ/PF e rotina diária de um estúdio de design, com Supabase, RLS, tempo real entre aparelhos, avisos por push e regras de negócio testadas."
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
  - "Web Push"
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
  - src: "/images/portfolio/estudio-sete-dashboard/07-servicos.webp"
    alt: "Catálogo de serviços agrupado por tipo, com modelo de pagamento, prazo e número de etapas do checklist em cada serviço"
    caption: "Serviços"
  - src: "/images/portfolio/estudio-sete-dashboard/08-sprints-e-rotinas.webp"
    alt: "Sprints domésticos de um clique, que criam a tarefa com os passos e ligam o timer, e a área de rotinas recorrentes"
    caption: "Sprints e rotinas"
  - src: "/images/portfolio/estudio-sete-dashboard/09-configuracoes.webp"
    full: "/images/portfolio/estudio-sete-dashboard/09-configuracoes-full.webp"
    alt: "Configurações: perfil, avisos por push no celular com resumo diário às 9h, rotina e metas pessoais, parâmetros do estúdio e backup em JSON"
    caption: "Configurações e avisos"
  - src: "/images/portfolio/estudio-sete-dashboard/10-modo-escuro.webp"
    alt: "Central do Dia em modo escuro, com as lentes Dia, Estúdio e Pessoal, navegação lateral e a regra das 3 prioridades"
    caption: "Modo escuro"
---

<!-- Texto atualizado a partir do projeto.md (versão com push, 21 tabelas e 107 testes): falta preencher o papel (o que eu fiz, escopo e resultados). Telas com dados fictícios. -->

## Contexto e propósito

Um único app para operar o Estúdio Sete (design e marketing) e a rotina pessoal de quem toca o estúdio, no mesmo lugar e com dados separados. Substitui o conjunto de planilhas, notas e quadros que normalmente cobre essas frentes:

- **Comercial e entrega espalhados** em planilhas, WhatsApp e notas: o app cobre o caminho completo, do funil comercial ao projeto entregue e pago.
- **Caixa do estúdio misturado com o pessoal**: financeiro PJ e PF são separados, e pró-labore e caixinha são transferências que nunca entram no lucro do estúdio.
- **Excesso de tarefas e dispersão**: o desenho é "ADHD-first". A tela inicial responde "o que faço agora?", com a regra das 3 prioridades, a barra de capacidade do dia, a triagem de atrasados, o timer de foco e um modo de baixa energia que esconde o que não é do dia. Capturar qualquer ideia leva uma tecla.

É um app privado, de uso interno (login obrigatório, cadastro fechado, fora dos buscadores), usado por duas pessoas: o estúdio é compartilhado e a vida pessoal é privada para cada uma.

## O que foi construído

**Dia**
- **Agora (Central do Dia):** 3 prioridades do estúdio, vida pessoal do dia, barra de capacidade (minutos estimados contra a capacidade diária), ritual da véspera, triagem de tarefas atrasadas, timer de foco e a seção "Passadas para mim" (tarefas delegadas por outra pessoa).
- **Caixa de entrada e captura rápida:** atalhos globais (`N` para despejo mental, `G` para lançar gasto) e triagem posterior da caixa.
- **Semana e Mês:** calendário que reúne tarefas, follow-ups de oportunidades, prazos de projetos, contas e rotinas; itens podem ser arrastados para reagendar.

**Estúdio**
- **Painel do Estúdio:** meta do mês (recebido, a receber e pipeline provável), MRR garantido, percentual recorrente contra pontual, lucro, fluxo de caixa projetado de 30 dias, teto anual do MEI e projetos ativos por etapa. Os alertas são ordenados por gravidade: pagamento atrasado, serviço pausado, prazo vencido, aguardando Pix e limite de rodadas de ajuste.
- **Comercial (CRM em kanban):** funil por etapas, com seletor de cliente e follow-up por data, com lembretes na tela inicial.
- **Projetos:** criados a partir do catálogo de serviços (com checklist e prazo padrão) e agrupados por "com quem está a bola" (comigo, com o cliente, esperando dinheiro), com prazo relativo, rodadas de ajuste, parceiros com repasse, horas registradas e alertas na própria linha.
- **Mensais** (recorrentes): projetos com ciclo mensal e checklist gerado a cada competência.
- **Clientes e Serviços:** cadastro de clientes, com atalho para o WhatsApp, e catálogo de serviços editável, com modelo de pagamento (à vista, 50/50, 3x, mensal), prazo e etapas padrão que viram tarefas.
- **Financeiro PJ e PF:** lançamentos com status (previsto, aguardando Pix, pago), parcelas geradas pela regra de pagamento, "atrasado" derivado, caixinha e pró-labore como transferência entre contas.

**Pessoal**
- Tarefas por área, **sprints domésticos** (um clique cria a tarefa com os passos e liga o timer), **rotinas recorrentes** que aparecem limpas no dia certo e o financeiro PF.

**Equipe**
- Responsável em cada tarefa, selos "de/para", aba de delegadas, foto de perfil e sino de avisos no cabeçalho.
- **Avisos por push** no celular ou no desktop, com o app fechado, quando alguém passa uma tarefa ou conclui a que foi delegada, mais um **resumo diário às 9h** com as tarefas do dia (com interruptor por pessoa).
- Tarefas e micro-passos sincronizados em tempo real entre aparelhos e pessoas.

**Operação**
- Lentes (Dia, Estúdio e Pessoal), modo baixa energia e modo escuro.
- Backup e restauração em JSON pelo app, backup diário do banco via GitHub Actions e script de restauração.

**Regras de negócio implementadas como funções puras**
- **Trava do Pix:** o projeto só sai de "Aguardando pagamento" com a entrada paga (ou 100% pago, se for de baixo valor, com limite configurável).
- **Pipeline ponderado:** chance de fechar por etapa aplicada só sobre a parcela de entrada, que é o que vira caixa no mês.
- **Parcelamento por modelo de pagamento:** à vista, 50/50, 3x no Pix e mensal pré-pago.
- **"Atrasado" é derivado** (venceu e não foi pago), nunca gravado.

## Stack e arquitetura

| Camada | Tecnologia |
|---|---|
| Front-end | Nuxt 4 em modo SPA (`ssr: false`), Vue 3, TypeScript, Nuxt UI v4, Tailwind 4, Pinia, VueUse, date-fns, zod, vue-draggable-plus |
| Back-end | Supabase: Auth, PostgreSQL com RLS (21 tabelas), Realtime, Storage (fotos de perfil) e Edge Functions (Deno), com 9 migrations versionadas e scripts de teste da RLS e dos avisos |
| PWA | Instalável e com abertura offline, atualiza sozinho. Service worker próprio (Workbox) para o cache do app e o tratamento de `push` e `notificationclick` |
| Testes | Vitest nas regras de domínio (107 testes em 10 arquivos) |
| Deploy | Netlify, build estático (`nuxt generate`) com fallback de SPA e `X-Robots-Tag: noindex`. As migrations e a Edge Function `send-push` têm deploy próprio no Supabase |
| Backup | GitHub Actions: dump diário do banco, validado e guardado por 60 dias |

**Decisões técnicas relevantes**
- **Controle de acesso no banco:** só quem está na tabela `members` lê ou grava. A RLS separa o escopo do estúdio (compartilhado) do pessoal (só o dono); tarefas pessoais são visíveis para quem criou e para o responsável. Triggers impedem trocar o dono de um registro e geram os avisos. Cadastro público desligado (usuários criados só pelo painel), e só a publishable key vai para o bundle.
- **Persistência trocável:** telas e stores só conhecem uma interface `Repository<T>`, com dois drivers (`localStorage` e Supabase) escolhidos por configuração. O app nasceu em `localStorage` e migrou para a nuvem sem tocar nas telas.
- **UI otimista:** o store muta o estado, persiste e desfaz em caso de erro. Itens que falham ao salvar voltam realçados.
- **Tempo real sem eco:** o canal Realtime abre após a carga inicial; enquanto há gravação própria em voo para um id, a linha remota é retida e depois reconciliada por `updated_at` de servidor (servidor contra servidor, então o relógio do aparelho não entra), para nada piscar nem duplicar.
- **Push decidido no servidor:** a Edge Function `send-push` tem duas entradas autenticadas por segredo, um Database Webhook em `notifications` e um job do `pg_cron` para o resumo das 9h. A regra de recorrência é repetida em Deno, porque às 9h o app não está aberto para gerar as rotinas.
- **Carga de tarefas por janela:** carrega as abertas e as concluídas dos últimos 45 dias; o resto vem sob demanda. Um job semanal no `pg_cron` apaga de verdade as tarefas antigas, e há índices para essa consulta.
- **Regras de negócio isoladas** em `domain/rules/` (trava do Pix, ordenação de alertas, parcelas, previsão de caixa, pipeline ponderado, atribuição, janela de carga, sincronização e regras de push), sem dependência de Vue e testadas em unidade.
- **Modelo de dados:** ids `uuid`, chaves estrangeiras explícitas, soft delete via `deleted_at` e dinheiro sempre em centavos (inteiros).
- **Sessão por aparelho:** token renovado sozinho; "lembrar de mim" escolhe entre `localStorage` e `sessionStorage`.

## Performance e experiência

SEO e ASO não se aplicam por design: é um app privado e o objetivo é ficar fora dos buscadores (`noindex, nofollow, noarchive` na meta e `X-Robots-Tag` em todas as rotas). Não há sitemap, schema, analytics nem tag manager. O que está no código:

- Splash de carregamento (`spaLoadingTemplate`) para evitar tela em branco enquanto o JS baixa.
- Ícones embutidos no bundle e fonte baixada no build: sem chamadas a CDN em runtime.
- Service worker com precache dos assets e rota de navegação para uso offline.
- Carga inicial de tarefas limitada por janela de tempo, para reduzir os dados trafegados do banco.
- Metadados de PWA completos: manifest, ícones 192/512 (inclui maskable), `theme-color` e ícone Apple.
- Tokens de movimento que ficam mais calmos no modo baixa energia e respeitam "reduzir movimento" do sistema.
