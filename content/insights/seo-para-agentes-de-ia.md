---
title: "SEO para agentes de IA: o que eu mudei num site em produção"
description: "Passei uma semana arrumando o SEO técnico de um site e descobri que quase tudo que serve para agente de IA é SEO bem feito. Com três ou quatro peças novas."
date: 2026-07-29
tags: "seo"
---

Peguei a tarefa de "otimizar o site para busca com IA" esperando encontrar alguma configuração nova, exótica, que ninguém conhece. O que eu achei foi um site sem uma única tag canonical.

Isso muda a conversa. Antes de pensar em GPTBot e Perplexity, dá para gastar uma semana só arrumando o que já deveria estar lá desde 2015. E a parte chata: boa parte do que faz um site funcionar em resposta de IA é exatamente isso.

O projeto era Next.js com App Router e três idiomas. Vou falar do que fiz lá, mas quase nada disso é específico de framework — quem está em Nuxt tem os equivalentes, só muda onde você escreve.

## Canonical e hreflang: o chato que vem primeiro

Site com três idiomas, `localePrefix: as-needed` (português sem prefixo, `/en` e `/es` com), e zero canonical em 33 páginas. Somando as variações de query string da listagem do blog, dava um monte de URL diferente servindo praticamente a mesma coisa.

A decisão que precisei tomar: o blog só tinha conteúdo em português. `/en/blog/...` servia o texto em português com um aviso. Ou eu canonicalizava tudo para a versão PT e tirava as outras do sitemap, ou mantinha as três indexáveis com hreflang amarrando elas.

Fomos de hreflang. Cada URL aponta para si mesma como canonical, as três se referenciam entre si, e o `x-default` fica na versão portuguesa. É o jeito de dizer para o Google "isso não é conteúdo copiado, são versões equivalentes" — e o dia que a tradução real existir, nada muda na configuração.

[INSERIR CÓDIGO DE EXEMPLO: um helper que recebe o path e o locale atual e devolve o objeto de alternates com canonical autorreferente + as três versões de hreflang + x-default]

Detalhe que economiza dor de cabeça: eu centralizei isso num único arquivo e todas as páginas chamam a mesma função. Metadata espalhada em 33 arquivos é garantia de divergência em três meses.

Outra coisa: as páginas com filtro por query string (`?category=`, `?search=`) apontam o canonical para a URL limpa. Se não fizer isso, cada combinação de filtro vira uma URL competindo com a original.

## O sitemap era uma lista que mentia

Essa foi a que mais me irritou. O sitemap era um array de strings escrito à mão, e ninguém atualizava quando renomeava pasta.

Resultado: três URLs no sitemap davam 404. Uma tinha um `-e` sobrando no final, outra estava com caixa alta diferente da pasta, e a terceira apontava para uma rota que só tinha `layout.tsx`, sem `page.tsx`. Estávamos entregando 404 de bandeja para o Google. E quatro páginas reais — justamente as de conteúdo, que mais interessam rankear — não estavam na lista.

Se o seu sitemap é uma lista manual, ela vai divergir. Escolha um dos dois: gera a lista a partir do filesystem/rotas, ou aceita a lista manual e trata ela como parte da definição de rota — renomeou pasta, atualiza o sitemap no mesmo commit. Eu fui pela segunda com um comentário grande no arquivo, porque tinha caminhos que não queria expor.

[INSERIR CÓDIGO DE EXEMPLO: sitemap com a lista de rotas estáticas + os posts vindos do CMS, cada entrada com o bloco de alternates de hreflang]

### Sobre o lastmod

Achei `lastModified: new Date("2026-01-01")` fixo para todas as páginas estáticas. Minha primeira reação foi trocar por `new Date()`.

Errado. O sitemap revalida a cada hora — com `new Date()`, ele passaria a afirmar que todas as páginas mudaram, toda hora. Isso não deixa o Google mais atento, deixa ele ignorando o campo. `lastmod` só vale se for verdade.

Deixei uma constante com a data da última revisão real e um comentário explicando por que não é `new Date()`. Para os posts, o `modified` vem do CMS, aí é dado de verdade.

## JSON-LD é o que mais rende

Se você tem tempo para uma coisa só, é essa. O site tinha zero structured data. Nenhum `Organization`, nenhum `BlogPosting`, nenhum breadcrumb marcado.

Para agente de IA isso importa mais do que para busca tradicional. O modelo precisa resolver entidade: quem escreveu, quando, qual organização publicou, isso ainda é válido. Sem `datePublished`, `dateModified` e `author` declarados, ele não tem como atribuir nada — e atribuição é o que gera citação.

O que eu coloquei:

- `Organization` e `WebSite` no layout, com `@id` estáveis
- `WebPage` e `BreadcrumbList` nas páginas
- `BlogPosting` nos posts
- `FAQPage` nos FAQs
- `SoftwareApplication` na página do produto

O truque dos `@id` estáveis vale explicar. Em vez de repetir os dados da empresa em cada página, você declara `Organization` uma vez com um `@id` tipo `https://site.com/#organization`, e nos outros nós só referencia `{"@id": "https://site.com/#organization"}`. Aí tudo resolve para uma entidade única em vez de virar dez organizações parecidas.

[INSERIR CÓDIGO DE EXEMPLO: nó Organization com @id estável + um BlogPosting referenciando esse @id em publisher, mostrando o padrão de referência cruzada]

Uma coisa que descobri no meio: se você já tem um FAQ na tela, marcar como `FAQPage` é praticamente de graça. O conteúdo existe, as perguntas e respostas estão lá, você só está declarando o que aquilo é. Foram uns 15 minutos e virou candidato a snippet.

E cuidado com campo inventado. Eu tinha colocado `encodingFormat: "audio/mpeg"` num `AudioObject` sem verificar — o arquivo real era WAV. Declarar errado é pior que omitir. Tirei o campo.

## Conteúdo atrás de clique não existe

Esse é o item que eu levaria para qualquer projeto.

Achei componentes que só montavam o conteúdo depois de interação do usuário. Painel que renderiza no `onClick`, aquele padrão de `{open && <div>...</div>}`. Visualmente impecável. Só que crawler não clica em nada — nem Google, nem GPTBot, nem ClaudeBot.

Ou seja: tinha conteúdo bom, escrito, revisado, que não existia para nenhum buscador.

A correção é pequena. Em vez de montar condicionalmente, você mantém no DOM e controla visibilidade por CSS. O texto entra no HTML servido, a experiência do usuário fica igual, e progressive disclosure desse tipo é padrão aceito — accordion faz isso desde sempre.

[INSERIR CÓDIGO DE EXEMPLO: o antes com renderização condicional `{open && ...}` e o depois com o elemento sempre montado + classe condicional, mais o CSS com display none no estado fechado]

O teste é trivial e eu recomendo fazer hoje no seu projeto: abra o view-source (não o DevTools, o view-source mesmo) e procure um trecho de texto que está atrás de tab, modal ou "ver mais". Se não achar, aquele conteúdo não está sendo indexado.

## robots.txt: nomear os crawlers de IA

O robots já tinha `User-Agent: *` com `Allow: /`, o que na prática libera GPTBot, ClaudeBot, PerplexityBot e companhia. Tecnicamente não precisava mexer.

Mexi de propósito. Listei uns 18 agentes de IA explicitamente, com a mesma regra permissiva.

O motivo não é técnico, é de manutenção. No dia que alguém for "endurecer o robots" e mexer na regra genérica, vai ver uma lista de agentes com nome e sobrenome e vai ter que decidir consciente se quer cortar o site das respostas de IA. Sem isso, o site sai do ChatGPT e do Perplexity num commit de sexta à tarde e ninguém percebe por seis meses.

[INSERIR CÓDIGO DE EXEMPLO: robots com a regra genérica + o array de user agents de IA nomeados, e o sitemap declarado]

Vale separar mentalmente dois grupos: os que crawleiam para treinar/indexar (GPTBot, CCBot) e os que buscam a página na hora de responder uma pergunta do usuário (`ChatGPT-User`, `Perplexity-User`, `OAI-SearchBot`). O segundo grupo é o que gera citação com link. Se você for bloquear algo por decisão de negócio, saiba qual dos dois está bloqueando.

## llms.txt e feed RSS

Coloquei um `/llms.txt`. Vou ser honesto: não é padrão oficial, não tem garantia de que alguém lê, e pode não dar em nada.

Coloquei porque custa quase nada e o raciocínio faz sentido. É um arquivo em texto com o que a empresa faz, o vocabulário do domínio e as URLs que respondem pergunta de verdade. O sitemap lista URL sem contexto nenhum; esse dá contexto. Se um agente fizer uma requisição antes de responder, ele encontra algo curado em vez de ter que inferir tudo.

[INSERIR CÓDIGO DE EXEMPLO: route handler gerando o llms.txt em texto, com as seções fixas e uma lista de artigos recentes vinda do CMS]

O feed RSS eu botei por um motivo mais concreto: parte dos pipelines de ingestão e dos agregadores ainda descobre conteúdo novo por feed. O blog publicava notas técnicas sobre legislação, coisa sensível a tempo. Feed acelera.

Se você usa Nuxt Content, gerar feed é quase trivial — você já tem a query da coleção, é só serializar em XML. Escapa as entidades e não esquece o `<atom:link rel="self">`.

## A parte que não funcionou

Aqui é a parte que eu queria ter lido em algum blog antes.

Vi que todas as rotas estavam renderizando dinamicamente e adicionei `generateStaticParams` para enumerar os locales. O build passou a marcar as páginas como estáticas. Escrevi no PR que agora estava tudo pré-renderizado.

Fui checar antes de mandar e não tinha um único HTML em disco. O manifesto de prerender só listava quatro rotas. As respostas vinham com `Cache-Control: no-store`.

A causa: o layout raiz lia o idioma em tempo de request, fora do segmento dinâmico. Isso tira toda a árvore da renderização estática, independente do `generateStaticParams`. O build reporta uma coisa e entrega outra.

Deixei o `generateStaticParams` (é a configuração correta, passa a valer quando o bloqueio for resolvido), documentei o problema real e corrigi o PR. A lição prática: não confie na tabela do build. Olhe se tem HTML gerado, olhe o manifesto, dá um curl e confere o header.

## As bobagens que ninguém olha

Um punhado de coisa pequena que somada dá bastante:

**Imagens no host errado.** A REST API do WordPress devolvia as URLs de mídia no domínio gerado pela hospedagem, algo tipo `lightsteelblue-baboon-707648.hostingersite.com`. Isso estava indo para `og:image` e para o JSON-LD. Vazando o provedor num domínio que não é nosso e que pode sumir. Uma função normalizando o host resolveu.

**`width` e `height` faltando.** Oito imagens sem dimensão. CLS de graça. Você não precisa do componente de imagem do framework para resolver isso, `<img>` com width/height já mata o problema.

**Title sem template.** Cada página repetia " | Marca" na mão e algumas esqueciam. Um template no layout raiz e as páginas passam só o título. Fiz também uma varredura procurando título duplicado, description duplicada e página com description igual ao título — achei quatro casos.

**OG image sem fallback.** Post sem imagem destacada gerava `images: [{ url: "" }]`. Uma string vazia. Um `|| DEFAULT_IMAGE` resolve.

## Cache: a pegadinha do axios

Essa não é bem SEO, mas TTFB entra em Core Web Vitals e afeta taxa de rastreamento, então acabou no mesmo PR.

O projeto buscava tudo do WordPress via axios. E axios não passa pelo cache de dados do Next — diferente do `fetch` nativo, que o framework intercepta. Cada render ia no CMS.

Só que colocar `revalidate` na rota não resolvia, porque a listagem lê `searchParams` e é sempre dinâmica. A solução foi cachear na camada de dados, envolvendo as funções de leitura.

[INSERIR CÓDIGO DE EXEMPLO: função de fetch com axios envolvida no cache do framework, com revalidate e tag para invalidação sob demanda]

E aqui eu quase quebrei a aplicação. O módulo com o cache é server-only, e um componente client importava a mesma função para a paginação. Tive que separar em dois arquivos: um com as chamadas cacheadas para o servidor, outro com as chamadas cruas para o browser.

Efeito colateral bom: o bundle da listagem caiu de 64 kB para 30 kB, porque parou de arrastar código de servidor para o client.

Dois cuidados que só apareceram quando testei de verdade. O cache é _stale-while-revalidate_: a primeira request depois da janela expirar ainda entrega o valor antigo e só a seguinte traz o novo. E resultado negativo também é cacheado — se alguém abrir a URL de um post antes dele existir, aquele 404 fica preso pela duração da janela.

Comecei com 15 minutos de cache. Errado para um blog de conteúdo sensível a tempo. Com 60 segundos você já reduz a carga no CMS em quase tudo que importa — cem acessos por minuto viram uma chamada — e o time editorial não fica esperando um quarto de hora para ver o post na listagem.

Se você tem controle do CMS, o certo é invalidação sob demanda: um webhook no hook de publish que limpa o cache pela tag. Cache longo e publicação instantânea, sem escolher entre os dois.

---

Se eu tivesse que escolher três coisas para fazer amanhã num projeto qualquer: colocar `BlogPosting` e `BreadcrumbList` nos posts, conferir se o sitemap não está publicando 404, e abrir o view-source procurando conteúdo que só aparece depois de clique.

O resto é ganho marginal. Esses três são os que mudam se o seu conteúdo é citável ou não.
