---
date: "2026-09-22"
tag: "seo"
description: "Por que meu site não aparece no Google? Veja um checklist para descobrir se o problema é a pesquisa, um bloqueio, a mudança de endereço ou a posição."
---

<!--more-->

# Por que meu site não aparece no Google? Checklist de diagnóstico

Quando a pergunta é "por que meu site não aparece no Google", a resposta costuma estar em uma destas situações: o Google ainda não conhece o site, existe um bloqueio esquecido, o endereço das páginas mudou, há um problema de segurança ou o site está no Google, só que longe da posição esperada. O checklist abaixo segue essa ordem, da checagem mais rápida para a mais demorada.

Cada etapa explica como conferir sem conhecimento técnico e quando vale chamar quem cuida do site. O caminho dentro do Search Console para cada situação de indexação está em [Qual a diferença entre ranquear e indexar no Google?](/insights/qual-a-diferenca-entre-ranquear-e-indexar-no-google).

## Confira se a pesquisa está sendo feita do jeito certo

Pesquisar pelo nome da empresa e pesquisar por um assunto geral dão resultados bem diferentes. Um site pode ser o primeiro resultado para o próprio nome e não aparecer para "dentista em Campinas", por exemplo. O Google também diz que os resultados dependem de onde a pessoa está, do idioma e do aparelho que usa, e dá o exemplo de uma busca por oficinas de bicicleta, que mostra resultados diferentes em Paris e em Hong Kong.

Para testar, pesquisamos o nome da empresa e o endereço do site (algo como `nomedaempresa.com.br`). Se a página inicial aparece nas duas pesquisas, o Google já conhece o site, e o que falta investigar é uma página específica (próxima etapa) ou a posição (última etapa).

## Veja se o Google já conhece o site

Um site novo precisa ser descoberto antes de aparecer. O Google descobre páginas por links de páginas que ele já conhece e por sitemaps (o arquivo em que o site informa quais páginas existem), e diz que o rastreamento pode levar de alguns dias a algumas semanas depois de um pedido. Ele também não garante que vai rastrear, indexar ou exibir uma página, mesmo que ela siga as recomendações dele.

Se o site é recente, vale esperar um pouco e conferir os próximos itens enquanto isso. Se é antigo e nunca apareceu, os próximos itens são os mais prováveis. Para saber se uma página específica está no Google, a inspeção de URL do Search Console mostra o status dela e o motivo quando não está indexada.

## Procure bloqueios esquecidos do tempo em que o site era feito

Durante o desenvolvimento, é comum bloquear o site para os robôs de busca, para que a versão em construção não apareça no Google. O problema surge quando o bloqueio continua depois do lançamento. Há três lugares para olhar:

- No arquivo `robots.txt`. Abrimos `seusite.com.br/robots.txt` no navegador. Se aparecer `User-agent: *` seguido de `Disallow: /`, o arquivo pede a todos os robôs que não visitem nenhuma página do site. O Google mostra exatamente esse trecho como exemplo de bloqueio a todos os rastreadores, com exceção dos de anúncios.
- Na marcação `noindex` da página. Ela pede ao Google para não mostrar a página nos resultados. Abrimos a página, clicamos com o botão direito, escolhemos a opção de ver o código-fonte e procuramos por `noindex`. O Google cita uma marcação `noindex` no lugar errado como causa possível de queda de tráfego.
- No WordPress. A opção "Evitar que mecanismos de busca indexem este site", em Configurações > Leitura, faz o site incluir o `noindex` no código quando está marcada. A documentação do WordPress lembra que a opção não bloqueia o acesso ao site e que cabe aos buscadores respeitar o pedido.

Se encontrarmos algum desses bloqueios, quem cuida do site precisa removê-lo. Depois o Google precisa visitar as páginas de novo, o que leva de alguns dias a algumas semanas.

## Lembre se o endereço do site ou das páginas mudou

Quando o site é refeito, troca de domínio ou as páginas ganham endereços novos, o Google precisa ser avisado por redirecionamentos (a página antiga leva automaticamente para a nova). Sem eles, quem clica no resultado antigo cai em uma página de erro, e os endereços novos demoram a aparecer.

Mesmo com tudo certo, o Google diz que a posição pode oscilar durante a mudança e que pode levar algumas semanas ou mais para ele passar a mostrar os endereços novos no lugar dos antigos. O sinal é a queda das visitas vindas do Google logo depois do lançamento do site novo. Nesse caso, pedimos ao desenvolvedor que confira se cada endereço antigo tem um redirecionamento para o novo.

## Confira avisos de segurança e ações manuais

Se o site sumiu depois de uma invasão ou de práticas de spam, os relatórios Ações manuais e Problemas de segurança, no Search Console, dizem se o Google identificou algo. Havendo aviso, o primeiro passo é corrigir o que o relatório lista e depois pedir a revisão ali mesmo. Esses relatórios também fazem parte de uma auditoria técnica, descrita em [Consultoria de SEO técnico: o que é analisado em uma auditoria](/insights/consultoria-seo-tecnico-o-que-e-analisado).

## Quando o site está no Google, mas longe do topo

Se o site aparece para o próprio nome e não para o que as pessoas pesquisam, a indexação deixou de ser o problema e entra a posição. Nesse caso a posição resulta de vários fatores: do que as pessoas procuram, do que as páginas respondem e de quem mais aparece naquela pesquisa. O relatório de desempenho do Search Console mostra para quais pesquisas o site apareceu e em que posição média, e a parte final do post sobre ranquear e indexar, citado acima, explica como ler esses dados.

Para um negócio que atende uma região, parte do resultado vem do Perfil da Empresa no Google. A ajuda do Google diz que os resultados locais se baseiam principalmente em relevância, distância e popularidade, e que perfis com informações completas e precisas têm mais chances de aparecer.

## Quando pedir ajuda

Se nenhuma etapa explicar o problema, ou se a causa estiver no código do site, o passo seguinte é passar essa lista para quem desenvolve ou mantém o site. Uma [consultoria de SEO](/consultoria-seo) faz esse diagnóstico e indica o que mudar, e o serviço está explicado em [O que é consultoria de SEO e o que ela entrega na prática](/insights/o-que-e-consultoria-de-seo).

Para descobrir o motivo no seu caso, é só [falar comigo](/contato).
