---
date: "2026-11-10"
tag: "seo"
description: "SEO e GEO: veja o que o Google diz sobre aparecer nas respostas de IA, o que uma consultoria de SEO e GEO pode fazer e o que ninguém garante."
---

<!--more-->

# SEO e GEO: como aparecer no Google e nas respostas das IAs

Para o Google, aparecer nas respostas de IA da busca (como a Visão Geral criada por IA) depende das mesmas bases do SEO: páginas que ele consegue rastrear e indexar e conteúdo original e útil. GEO, sigla em inglês para otimização para mecanismos generativos, é o nome dado ao trabalho de aparecer nessas respostas. Uma consultoria de SEO e GEO cuida do que dá para controlar, sem poder prometer que o site será citado.

A seguir, o que o Google diz sobre o assunto, o que ele considera desnecessário, o que dá para controlar nas IAs de outras empresas e como acompanhar os resultados.

## O que o Google diz sobre GEO

AEO é a sigla de "answer engine optimization" (otimização para mecanismos de resposta) e GEO a de "generative engine optimization". O Google diz que, do ponto de vista dele, otimizar para a busca com IA é otimizar para a experiência de busca e, portanto, continua sendo SEO. Também diz que muitos "atalhos" sugeridos na internet são ineficazes e combinam pouco com o funcionamento da Pesquisa.

Quem pensa em contratar um serviço de AEO ou GEO pode seguir a orientação do Google para avaliar conselhos de SEO de terceiros, que resumi em [O que é consultoria de SEO e o que ela entrega na prática](/insights/o-que-e-consultoria-de-seo).

Os recursos de IA da busca, como a Visão Geral criada por IA e o Modo IA, se apoiam nos sistemas de classificação e de qualidade do Google. Ele procura no próprio índice páginas relevantes e atuais, usa essas páginas para montar a resposta e mostra links para elas. O modelo também faz várias pesquisas relacionadas à pergunta original para buscar mais resultados.

Nem toda pesquisa mostra uma resposta de IA. Segundo a ajuda do Google, ela aparece quando os sistemas determinam que a IA generativa pode ser útil, e o próprio Google avisa que as respostas podem conter erros. O Brasil e o português estão entre os países e idiomas em que a Visão Geral criada por IA está disponível.

## O que ajuda a aparecer nas respostas de IA do Google

### Conteúdo que as outras páginas não têm

Segundo o Google, entre todas as sugestões do guia dele, o conteúdo que as pessoas consideram único e útil é provavelmente o que mais influencia, a longo prazo, a presença do site nessas respostas.

O guia chama de conteúdo comum aquele que se apoia em conhecimento geral, que poderia vir de qualquer pessoa, como uma lista de dicas genéricas. Ele recomenda o conteúdo com ponto de vista próprio, experiência real e informações que vão além do óbvio, com os dados corretos e atualizados e o texto organizado em seções com títulos.

### Estrutura técnica que deixa o Google ler o site

Para aparecer em um recurso de IA, a página precisa estar indexada e poder ser exibida com um trecho (snippet) na busca. O Google lembra que indexar e exibir não são garantidos, mesmo quando tudo está certo. O guia também cita rastreamento liberado, JavaScript usado conforme as boas práticas, boa experiência de uso e menos conteúdo duplicado. Sobre o JavaScript, o Google diz que processa o conteúdo desde que ele não esteja bloqueado, mas que o trabalho com frameworks de JavaScript costuma ser mais complexo.

O que uma auditoria verifica em cada um desses pontos está em [Consultoria de SEO técnico: o que é analisado em uma auditoria](/insights/consultoria-seo-tecnico-o-que-e-analisado), e como conferir se uma página está no Google, em [Qual a diferença entre ranquear e indexar no Google?](/insights/qual-a-diferenca-entre-ranquear-e-indexar-no-google).

### Informações do negócio

Quando a resposta envolve empresas locais ou produtos, o Google cita o Perfil da Empresa e o Merchant Center como formas de deixar as informações visíveis. O que fazer no Perfil está em [Consultoria de SEO para pequenas empresas: por onde começar](/insights/consultoria-seo-para-pequenas-empresas).

## O que o Google diz que dá para ignorar

O guia do Google tem uma seção sobre o que pode ficar de fora do trabalho:

- Arquivos `llms.txt` e outras marcações "especiais". O Google não usa esses arquivos, e mantê-los para outros serviços não ajuda nem atrapalha o site na busca dele.
- Quebrar o texto em pedaços minúsculos para a IA entender melhor. Esse requisito não existe, e também não há um tamanho ideal de página.
- Reescrever o conteúdo só para sistemas de IA. Eles entendem sinônimos e o sentido geral da pergunta, então dá para deixar de lado a preocupação com cada variação de como alguém pesquisa.
- Buscar "menções" artificiais em outros sites. Segundo o Google, isso ajuda menos do que parece.
- Dar importância demais aos dados estruturados. Eles não são obrigatórios para a busca com IA, e continuam úteis para os resultados enriquecidos.

O Google também avisa que criar uma página separada para cada variação possível de pergunta, para manipular as respostas, vai contra a política de spam sobre conteúdo em escala. As políticas de spam valem para as respostas de IA da busca.

## Outras IAs: o que dá para controlar

ChatGPT, Claude e Perplexity têm robôs próprios, e cada empresa explica em uma página como eles funcionam e como o dono do site pode liberar ou bloquear o acesso pelo `robots.txt`:

- OpenAI: o `OAI-SearchBot` mostra sites nos resultados da busca do ChatGPT, e quem o bloqueia não aparece nas respostas de busca, embora possa aparecer como link de navegação. O `GPTBot` coleta conteúdo que pode ser usado no treinamento dos modelos. O `ChatGPT-User` visita páginas a pedido de uma pessoa, e a OpenAI diz que as regras do `robots.txt` podem não valer para ele.
- Anthropic: o `ClaudeBot` coleta conteúdo que pode contribuir para o treinamento, o `Claude-User` acessa páginas quando alguém pergunta algo ao Claude e o `Claude-SearchBot` analisa páginas para melhorar as respostas de busca. A Anthropic diz que desativar os dois últimos pode reduzir a visibilidade do site e que os robôs respeitam o `robots.txt`.
- Perplexity: o `PerplexityBot` mostra e linka sites nos resultados do Perplexity e não é usado para treinar modelos. O `Perplexity-User` atende ações de usuários e, por ser um pedido feito por uma pessoa, em geral ignora o `robots.txt`.

Busca e treinamento são configurações separadas, e cabe ao dono do site decidir cada uma. A OpenAI e a Perplexity recomendam liberar os robôs de busca no `robots.txt` e permitir as requisições vindas das faixas de IP que elas publicam, o que pode exigir um ajuste no firewall do site. Nenhuma dessas páginas promete que o site será citado.

## Como acompanhar no Search Console

O Google lançou em junho de 2026 relatórios de desempenho da IA generativa no Search Console e informou que, desde 31 de agosto de 2026, eles estão disponíveis para todos os sites. Segundo o [anúncio do Google](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports), os relatórios mostram quantas vezes as páginas do site apareceram em recursos de IA generativa da Pesquisa, quais páginas, em quais países e aparelhos e em quais datas. Esses dados também entram no relatório de desempenho geral.

## O que uma consultoria de SEO e GEO faz e o que ela não promete

O trabalho se concentra no que o dono do site controla: conferir se os robôs de busca conseguem acessar as páginas, apontar o conteúdo que acrescenta pouco ou precisa de atualização, organizar as informações do negócio e acompanhar os relatórios do Search Console. Nenhuma consultoria controla o que o Google, o ChatGPT, o Claude ou o Perplexity escolhem citar.

Conto por que a Migrate migrou o site de React para NextJS, com a presença em buscas feitas por IA entre os motivos, em [Migrando de React para NextJS: SEO não é mais só sobre Google](/insights/migrando-de-react-para-nextjs-seo-nao-e-mais-so-sobre-google).

Na minha [consultoria de SEO](/consultoria-seo), não prometo posição no Google nem citação nas respostas de IA. Para conversar sobre o seu caso, é só [falar comigo](/contato).
