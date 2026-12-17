---
title: "Bad Integration Hunter"
category: "Sistema interno"
group: "sistemas"
origin: "migrate"
order: 3
featured: false
summary: "Detecta integrações em loop no Elastic, mede volume e custo estimado e entrega ao time de CS um caso pronto para abordar o cliente."
cover:
  src: "/images/portfolio/bad-integration-hunter/01-fila-de-triagem.webp"
  alt: "Fila de triagem do Bad Integration Hunter, com casos por severidade, volume e status, filas, busca e ordenação"
stack:
  - "React"
  - "TypeScript"
  - "Tailwind CSS"
  - "Vite"
  - ".NET"
  - "PostgreSQL"
  - "Python"
  - "Elasticsearch"
images:
  - src: "/images/portfolio/bad-integration-hunter/01-fila-de-triagem.webp"
    alt: "Fila de triagem do Bad Integration Hunter, com casos por severidade, volume e status, filas, busca e ordenação"
    caption: "Fila de triagem"
  - src: "/images/portfolio/bad-integration-hunter/02-detalhe-do-caso.webp"
    alt: "Detalhe de um caso, com o resumo do loop, projeção em 24 horas e histórico por hora"
    caption: "Detalhe do caso"
  - src: "/images/portfolio/bad-integration-hunter/03-consulta-x-envio.webp"
    alt: "Consumo do cliente nas últimas 24 horas, com a relação entre consultas e envios e o volume por tipo de requisição"
    caption: "Consulta x envio"
  - src: "/images/portfolio/bad-integration-hunter/04-conferir-no-kibana.webp"
    alt: "Filtros KQL prontos e link para conferir o loop no Kibana, com dados do contrato e histórico de status"
    caption: "Conferir no Kibana"
  - src: "/images/portfolio/bad-integration-hunter/05-notificar-cs.webp"
    alt: "Janela para notificar o time de CS, com escolha entre Suporte e Onboarding e observação opcional"
    caption: "Notificar o CS"
  - src: "/images/portfolio/bad-integration-hunter/06-indicadores.webp"
    full: "/images/portfolio/bad-integration-hunter/06-indicadores-full.webp"
    alt: "Indicadores: casos abertos, requisições em loop, custo estimado, fila do CS e volume por severidade e por tipo de requisição"
    caption: "Indicadores"
---

<!-- Texto gerado a partir do projeto.md: revisar e preencher o papel (o que eu fiz, escopo e resultados). -->

Projeto desenvolvido no hackathon da Migrate.

## Contexto e propósito

Clientes com integrações mal otimizadas repetem a mesma requisição (em geral uma consulta) milhares de vezes. Essas consultas não são cobradas, mas consomem infraestrutura. O Elastic já guardava todas as requisições com o hash do payload, então o loop era visível, mas achá-lo, medir o impacto e levar ao CS era trabalho manual.

O projeto automatiza esse caminho para o time de Customer Success: o sistema encontra o loop, calcula volume, ritmo e custo estimado, junta contrato e contatos do cliente e abre o caso para o CS agir, com evidências para mostrar ao cliente onde está o problema.

Público: time de CS (usuário do dashboard) e infraestrutura (origem do problema e do custo).

## O que foi construído

**Detector (Python)**
- Lê as requisições recentes no Elastic e separa os payloads (hash) repetidos acima de um mínimo configurável.
- Agrupa por cliente + módulo + tipo de requisição + código de retorno. Essa combinação é a *assinatura do loop*.
- Calcula, para cada caso, o histórico das últimas 24 h (por hora, com a parte repetida) e o consumo do cliente na janela (consultas, envios e razão consulta × envio).
- Atualiza as métricas dos casos já abertos mesmo quando o loop não aparece mais na janela, para a severidade cair quando o loop para.

**API de casos (.NET)**
- Registro idempotente: no máximo um caso aberto por assinatura, garantido por índice único parcial no banco. Loop que volta depois de encerrado vira caso novo ligado ao anterior (reincidência).
- Severidade pelo volume de 24 h, ajustada pelo tipo de contrato do cliente (o loop pesa mais quando o contrato não cobra consulta).
- Custo estimado por caso, a partir de um valor unitário configurável.
- Consulta de contrato e contatos do cliente no BMS Core; abertura da solicitação para o CS no BMS Projetos.
- Geração do filtro KQL e do link direto para o Kibana, para conferir o loop na fonte.
- E-mail ao cliente montado a partir de template, revisado pelo CS antes do envio. Fora de produção o envio real fica bloqueado por padrão.
- Histórico de cada mudança de status, com observação.

**Dashboard (React)**
- **Fila de triagem:** filas (abertos, aguardando CS, reincidentes, encerrados), busca, filtro por severidade e ordenação. Filtros ficam na URL, então o link da fila é compartilhável.
- **Detalhe do caso:** resumo do loop (volume, ritmo, projeção em 24 h, período), gráfico das últimas 24 h, comparação consulta × envio, evidências (hashes), contrato do cliente, filtros prontos do Kibana e histórico de status.
- **Ações do CS:** mudar status com observação, notificar o CS pelo BMS Projetos, escrever ao cliente com seleção de contatos.
- **Indicadores:** casos abertos, requisições em loop, custo estimado, casos aguardando o CS, taxa de falso positivo e reincidências, com volume por tipo de requisição e casos por severidade. Cada número leva à fila correspondente.

**Decisões de produto**
- Sem IA: detecção, diagnóstico e texto das mensagens são determinísticos, por algoritmo e template.
- Integrações simuladas ficam identificadas na tela (`simulado: true`), para nunca passarem por reais.
- CNPJ e nome do cliente saem mascarados da API para a tela, por configuração.

## Stack e decisões técnicas

Monorepo com três serviços:

| Parte | Tecnologias |
|-------|-------------|
| `detector/` | Python 3.12, só biblioteca padrão em runtime; pytest, ruff e mypy (strict) no desenvolvimento; imagem Docker com usuário sem privilégio |
| `backend/` | .NET 10, Clean Architecture (API → Application → Domain; Infrastructure implementa as interfaces), EF Core + PostgreSQL, Swagger, health check |
| `frontend/` | React 19, TypeScript, Vite, Tailwind CSS 4, React Router 7, TanStack Query, Zod, Recharts, Sonner |

```
Elastic ──leitura──> Detector (Python) ──POST/PUT──> API de casos (.NET) <──> PostgreSQL
                                                          ▲        │
                                              Dashboard (React)    ├─> BMS Core (contrato e contatos)
                                                                   ├─> BMS Projetos (solicitação ao CS)
                                                                   └─> E-mail ao cliente (revisado pelo CS)
```

Decisões técnicas relevantes:
- **Deduplicação no banco, não na aplicação.** O índice único parcial por assinatura resolve a corrida entre execuções simultâneas do detector: quem perde captura a violação e atualiza o caso criado pela outra.
- **Contrato validado no front.** Toda resposta da API passa por um schema Zod; se o backend mudar o formato, o erro aparece na chamada, não como `undefined` na tela. Os tipos vêm do schema.
- **Estado de servidor no TanStack Query**, filtros e paginação na URL (valor inválido na URL é ignorado, não quebra a tela).
- **Mocks com o mesmo schema** (`VITE_USE_MOCKS`) para desenvolver a UI sem backend; os testes rodam contra eles.
- **Falha de integração não derruba o fluxo.** BMS Core fora do ar segue com aviso; BMS Projetos fora do ar devolve 502 sem alterar o caso. No detector, falha em histórico ou consumo não impede o registro do caso. Chamadas têm timeout e retry só em erro de rede, 429 e 5xx.
- **Build rígido no backend:** avisos viram erro, análise estática no máximo, convenções de banco e de nomes verificadas no build.
- **Design system próprio** (documentado em HTML), traduzido em tokens do Tailwind e componentes base; apenas light mode.
- **Privacidade:** a base de empresas (carregada de CSV) vai só para o banco, nunca para repositório, imagem ou log; documentos de pessoa física não são carregados; o XML da requisição, quando coletado, vai direto como anexo ao BMS Projetos, sem passar por banco nem log.
- **Testes:** unitários nas três camadas (xUnit + Moq no backend; pytest com servidor HTTP falso no detector; Vitest + Testing Library no front).

**Deploy:** ambiente local por `docker-compose` (PostgreSQL) e um script que sobe banco, API e detector. O plano de deploy em nuvem está documentado, mas ainda não foi executado: foi adiado até existir autenticação de usuários.

## Performance e segurança

Como é uma SPA interna, SEO e analytics não se aplicam. O que existe no código:

- Rotas carregadas sob demanda (`lazy`); o Recharts só baixa na tela de indicadores.
- Tela de abertura em HTML/CSS puro, antes do JavaScript, sem tela branca.
- Fonte Montserrat servida localmente (sem Google Fonts).
- Barra de progresso na troca de rota e skeletons nas telas que carregam dados.
- Na API: rate limit por IP, CORS restrito ao front e cabeçalhos de segurança (CSP restritiva, `nosniff`, `X-Frame-Options`, HSTS fora do desenvolvimento).
