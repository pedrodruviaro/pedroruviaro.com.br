---
date: "2026-09-12"
tag: "seo"
description: "Indexar é guardar a página no índice do Google. Ranquear é definir a posição dela na busca. Veja como conferir cada caso no Search Console."
---

<!--more-->

# Qual a diferença entre ranquear e indexar no Google?

Indexar é o Google analisar uma página e guardá-la no índice dele, e ranquear é definir em que posição ela aparece quando alguém pesquisa. Sem indexação a página não ranqueia, mas estar indexada não garante uma boa posição.

Antes das duas ainda existe o rastreamento. Entender as três etapas ajuda a descobrir onde está o problema quando uma página não aparece.

## Rastreamento, indexação e ranqueamento

No rastreamento, programas do Google (os robôs, como o Googlebot) visitam a página e baixam o conteúdo. Eles descobrem endereços novos por links e pelo sitemap, um arquivo que lista as páginas do site.

Na indexação, o Google analisa o texto, as imagens e o restante da página e guarda essas informações no índice, um banco de dados com as páginas que ele conhece.

No ranqueamento, quando alguém pesquisa, o Google escolhe no índice o que considera mais relevante e coloca em ordem. O resultado pode mudar conforme o local, o idioma e o aparelho de quem pesquisa.

O Google não garante nenhuma das três etapas, mesmo para páginas que seguem as recomendações dele.

## Como saber se a página está indexada

O Search Console é a ferramenta gratuita do Google para acompanhar um site nas buscas. Depois de confirmar que o site é nosso, colamos o endereço da página (a URL) na barra de inspeção, no topo da tela.

Se aparecer "O URL está no Google", a página está indexada e pode aparecer nas pesquisas, sem garantia de que vá aparecer. Se aparecer "O URL não está no Google", a mesma tela ajuda a entender o motivo.

Sem acesso ao Search Console, podemos pesquisar no Google por `site:` seguido do endereço da página. Serve como indício, mas a inspeção é a fonte mais confiável.

## O que fazer quando a página não está indexada

### Detectada, mas não indexada no momento

O Google sabe que a página existe, mas ainda não a rastreou. Conferimos se ela está no sitemap e se outras páginas do site têm link para ela. Depois disso, aguardamos.

### Rastreada, mas ainda não indexada

O Google visitou a página e não a colocou no índice. Vale conferir na inspeção se há algum bloqueio e revisar se o conteúdo responde a uma dúvida com clareza, sem repetir o que outra página do site já diz.

### Marcada com noindex

O `noindex` é uma instrução no código que pede ao Google para não indexar a página. Se ela deveria aparecer, removemos a instrução.

### Bloqueada pelo robots.txt

O `robots.txt` é o arquivo que diz aos robôs o que eles podem rastrear. Se a página deve aparecer na busca, liberamos o acesso.

Se ela não deve aparecer, liberamos o rastreamento e usamos `noindex`. Com o bloqueio, o Google não consegue ler o `noindex`, e o endereço ainda pode ser indexado a partir de links.

### Tratada como cópia de outra

Entre páginas muito parecidas, o Google escolhe uma como principal (a canônica). Conferimos qual ele escolheu.

Se for a errada, ajustamos a indicação no código (`rel="canonical"`). Se as páginas tratam de coisas diferentes, deixamos essa diferença clara no conteúdo.

### Depois da correção

Na inspeção, usamos "Testar o URL publicado" e depois "Solicitar indexação". O pedido coloca a página em uma fila, sem garantia de que ela entre no índice. Para muitas páginas de uma vez, o caminho é enviar o sitemap.

## E quando está indexada, mas mal posicionada

Aqui pedir a indexação de novo não ajuda, porque essa etapa já aconteceu. No relatório de desempenho do Search Console, vemos em quais pesquisas a página apareceu, quantas vezes apareceu (impressões), os cliques e a posição média.

Com esses dados, comparamos o que as pessoas pesquisam com o que a página entrega. Conferimos se ela responde logo no começo, se o título descreve o assunto, se outras páginas apontam para ela e se funciona bem no celular.

A forma como o site entrega o HTML (o código da página) também pesa na leitura pelos robôs. Falo sobre isso em [Migrando de React para NextJS: SEO não é mais só sobre Google](/insights/migrando-de-react-para-nextjs-seo-nao-e-mais-so-sobre-google). Sobre a base técnica, veja [Um papo sobre SEO e rankeamento no Google](/insights/um-papo-sobre-seo-e-rankeamento-no-google).

Se precisar de ajuda para descobrir em qual etapa o seu site está parando, faço uma [consultoria de SEO](/consultoria-seo) (o trabalho de melhorar como um site aparece nas buscas) com diagnóstico gratuito.
