---
title: "ERP BMS Core"
category: "Sistema web"
group: "sistemas"
origin: "migrate"
order: 1
summary: "ERP web da Migrate para acompanhar consumo, faturas e assinaturas dos clientes. Atuei do front-end em React ao back-end em .NET, com testes automatizados e deploy em Kubernetes."
featured: true
cover:
  src: "/images/portfolio/bms-core/01-consumo.webp"
  alt: "Tela de consumo do ERP BMS Core, com busca, filtros e tabela paginada de registros"
stack:
  - "React 19"
  - "TypeScript"
  - "Vite"
  - "TanStack Router e Query"
  - "Tailwind CSS"
  - ".NET 10"
  - "C#"
  - "PostgreSQL"
  - "Keycloak"
  - "Docker"
  - "Kubernetes"
  - "Google Cloud"
images:
  - src: "/images/portfolio/bms-core/01-consumo.webp"
    alt: "Tela de consumo do ERP BMS Core, com busca, filtros e tabela paginada de registros"
    caption: "Consumo"
  - src: "/images/portfolio/bms-core/02-faturas.webp"
    alt: "Tela de faturas do ERP BMS Core, com os status paga, em cálculo, em atraso, cancelada e contestada"
    caption: "Faturas"
  - src: "/images/portfolio/bms-core/03-assinaturas.webp"
    alt: "Formulário de cadastro de assinatura, com plano, critério de fechamento da fatura e configuração de cobrança"
    caption: "Cadastro de assinatura"
  - src: "/images/portfolio/bms-core/04-assistente-ia.webp"
    alt: "Assistente de inteligência artificial do BMS Core, em versão beta, com campo de comando"
    caption: "Assistente de IA, em beta"
---

<!-- Texto sem detalhar módulos, regras de negócio nem integrações: o ERP é interno. Falta preencher o papel (o que eu fiz, escopo e resultados). Telas com dados fictícios. -->

## O que é

O BMS Core é o ERP da Migrate. Num só lugar, o time acompanha o que cada cliente consumiu, quais faturas foram geradas e como cada assinatura está configurada, do cadastro do cliente até a cobrança e a emissão do documento fiscal.

É um sistema de uso interno, usado por várias organizações, com login único e permissões por perfil. Atuei nas duas pontas do projeto, o front-end e o back-end, e no que existe entre elas e depois delas: testes, integração contínua e deploy.

## Telas em destaque

- **Consumo:** busca por cliente ou conta de faturamento, filtros e tabela paginada.
- **Faturas:** listagem com os status paga, em cálculo, em atraso, cancelada e contestada.
- **Assinaturas:** cadastro com plano, critério de fechamento da fatura e configuração de cobrança.
- **Assistente de IA (beta):** campo de comando para consultar o sistema em linguagem natural.

## Onde atuei

**Front-end**
- Aplicação de página única em React e TypeScript, com rotas por tela, carregamento sob demanda e dados de servidor com cache.
- Biblioteca própria de componentes sobre Tailwind: tabelas, formulários com validação, gráficos, editor de texto, Kanban com arrastar e soltar e exportação para PDF e XLSX.
- Login único com controle de acesso: o menu e as rotas mostram só o que o perfil do usuário permite.
- Troca de organização, de idioma (português, inglês e espanhol) e de moeda sem recarregar a página, além de tema claro e escuro.
- Assistente de IA em formato de conversa e paleta de comandos para navegar pelo sistema.
- Resiliência: renovação de sessão, tela de indisponibilidade e recarga automática quando uma nova versão é publicada.

**Back-end**
- API REST em .NET e C#, organizada em módulos independentes com Clean Architecture, para que o sistema cresça sem que uma área dependa das outras.
- Persistência em PostgreSQL com EF Core, histórico de quem criou e alterou cada registro e migrations aplicadas automaticamente no deploy.
- Faturamento e emissão fiscal integrados a provedores externos, geração de PDF de cobrança e envio de e-mail de fatura.
- Controle de acesso por papel e por organização em todas as operações.
- Rotinas agendadas e um servidor MCP que expõe parte do sistema para assistentes de IA.

**Testes e qualidade**
- Testes unitários e de integração, estes com banco e serviços externos simulados, executados toda semana no GitHub Actions, com aviso quando algum falha.
- Regra de equipe: correção de bug só entra com um teste que falha antes e passa depois.
- Decisões de arquitetura registradas em documentação versionada junto com o código.

**Deploy e operação**
- Imagens Docker publicadas por pipeline no Google Cloud Build e liberadas pelo Cloud Deploy, em Kubernetes, com ambientes de desenvolvimento e produção.
- Logs estruturados, identificador de correlação por requisição e verificação de saúde da aplicação.
