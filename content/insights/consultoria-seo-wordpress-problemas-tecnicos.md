---
date: "2026-10-27"
tag: "seo"
description: "SEO no WordPress: os problemas técnicos mais comuns, como reconhecer cada um e o que corrigir, e quando vale uma consultoria de SEO para WordPress."
---

<!--more-->

# SEO no WordPress: problemas técnicos comuns e como corrigir

O SEO no WordPress tem problemas técnicos recorrentes, e uma consultoria de SEO para WordPress costuma conferir estes: a opção que pede aos buscadores para não indexar o site, endereços de página sem palavras (como `?p=123`), sitemap e páginas de arquivo (categorias, tags e autores), lentidão causada por plugins e imagens pesadas, e site desatualizado ou com spam. Abaixo, como reconhecer cada um e o que corrigir.

As telas citadas seguem os nomes do WordPress em português. Quem não mexe no painel pode entregar a lista à agência ou ao desenvolvedor responsável pelo site.

## Bloqueios esquecidos do tempo em que o site era feito

### A opção de visibilidade nos buscadores

Em Configurações > Leitura existe a opção "Evitar que mecanismos de busca indexem este site". Quando ela está marcada, o WordPress inclui no código do site (desde a versão 5.3) a marcação `noindex,nofollow`, que pede aos buscadores para ignorá-lo. A documentação do WordPress diz que a opção funciona como um pedido aos buscadores, sem impedir o acesso ao site, e que cada buscador decide se o atende.

Para corrigir, desmarcamos a opção e salvamos as alterações. Depois abrimos uma página do site, vemos o código-fonte pelo navegador e procuramos por `noindex` para confirmar que ele saiu. Se ainda aparecer, a marcação pode vir do tema ou de um plugin. Depois da correção, o Google pode levar entre alguns dias e algumas semanas para visitar as páginas de novo, e o passo a passo no Search Console está em [Qual a diferença entre ranquear e indexar no Google?](/insights/qual-a-diferenca-entre-ranquear-e-indexar-no-google).

### Cópia de testes aberta ao Google

Quem testa mudanças em uma cópia do site precisa garantir que ela não esteja aberta ao Google, para não existirem dois sites iguais. Para manter uma página fora dos resultados, o Google indica o `noindex` ou a proteção por senha. O `robots.txt` cumpre outro papel: orientar quais endereços os robôs podem visitar.

## Endereços das páginas sem palavras

O WordPress deixa escolher a estrutura dos endereços na tela de links permanentes, em Configurações. A estrutura mais básica gera endereços como `?p=123`, e a opção "Nome do post" gera endereços como `/exemplo-de-post`. O Google diz que um endereço feito só de identificadores ajuda menos quem lê e que partes do endereço podem aparecer nos resultados da busca.

Se o site é novo, escolhemos "Nome do post" antes de publicar. Se o site já está no Google, a troca muda o endereço de todas as páginas, e o Google trata isso como uma mudança de endereços: cada endereço antigo precisa de um redirecionamento permanente para o novo. O próprio guia do Google lembra que os buscadores provavelmente entendem as páginas como elas estão agora, então vale pesar se o ganho compensa o trabalho. Sobre os redirecionamentos, veja [Consultoria de SEO técnico: o que é analisado em uma auditoria](/insights/consultoria-seo-tecnico-o-que-e-analisado).

## Sitemap e páginas de arquivo

Desde a versão 5.5, o WordPress gera um sitemap sozinho, em `/wp-sitemap.xml`, e o `robots.txt` do próprio WordPress faz referência a ele. Por padrão entram o conteúdo público, as taxonomias (as formas de agrupar conteúdo, como categorias e tags), as páginas de autor e a página inicial.

Conferimos se o endereço do sitemap abre e se ele foi enviado no Search Console. Se um plugin de SEO também gera sitemap, vale ver qual está enviado e se não existem dois. O Google diz que, em um site pequeno com todas as páginas ligadas à página inicial, o sitemap provavelmente não faz falta.

As páginas de arquivo (a lista de posts de uma categoria, de uma tag ou de um autor) reúnem conteúdo que também existe em outro endereço. O Google diz que conteúdo repetido em endereços diferentes está dentro das políticas de spam, e que o problema é a experiência de quem visita e o rastreamento gasto com endereços sem importância.

A auditoria procura tags com um único post, páginas de autor sem utilidade e variações do mesmo endereço, e indica o que redirecionar, o que marcar com `rel="canonical"` e o que deixar fora do sitemap.

## Lentidão por plugins, tema e imagens

Segundo a documentação do WordPress, o número de plugins e o desempenho de cada um têm grande impacto na velocidade do site, e desativar e excluir os que não são necessários é uma forma significativa de melhorar. Entre os fatores que ela lista estão também a hospedagem, as versões do software e o número de imagens e o tamanho dos arquivos.

Medimos o ponto de partida com o PageSpeed Insights, a ferramenta do Google que mostra o desempenho no celular e no computador. Depois testamos desativar os plugins um a um, para ver o efeito de cada um, e confirmamos que nenhuma função do site depende do plugin antes de excluí-lo. Um plugin de cache guarda as páginas como arquivos prontos e reduz o trabalho do servidor, e otimizar as imagens para a web economiza tempo de carregamento e dados.

## Atualizações, segurança e spam nos comentários

A documentação do WordPress recomenda manter o WordPress sempre na versão mais recente, fazer um backup antes de atualizar e conferir se o tema e os plugins são compatíveis com a nova versão, já que não existe uma ordem de atualização que sirva para todo site. Atualizações menores e de segurança costumam ser aplicadas sozinhas, em segundo plano.

Um site invadido pode aparecer no relatório de problemas de segurança do Search Console, e quem pesquisa pode ver um aviso nos resultados da busca ou uma tela de alerta ao tentar abrir a página.

Os comentários são outro ponto: o Google chama de spam gerado por usuários o conteúdo indevido que as pessoas colocam por canais abertos, como os comentários de um blog, e diz que muitas vezes o dono do site nem percebe. Em Configurações > Discussão, o WordPress permite segurar um comentário para aprovação quando ele tem um certo número de links.

## Títulos e descrições das páginas

Em um site WordPress, o título e a descrição de cada página podem ser editados no painel, com a ajuda de um plugin de SEO, se o site tiver um. O Google recomenda um título descritivo e conciso em cada página e cria o trecho exibido nos resultados sobretudo a partir do texto da própria página. O Google não avalia nem endossa ferramentas de SEO de terceiros e sugere conferir se as recomendações delas batem com a documentação oficial dele.

## Quando vale uma consultoria de SEO para WordPress

Vale quando o diagnóstico aponta problemas que envolvem código, hospedagem ou muitos redirecionamentos, e quando o site vai ser refeito: o Google diz que um bom momento para chamar um especialista é antes do redesenho. O serviço está explicado em [O que é consultoria de SEO e o que ela entrega na prática](/insights/o-que-e-consultoria-de-seo).

Se o seu site é WordPress e você quer saber quais desses pontos se aplicam a ele, é só [falar comigo](/contato). Sobre o serviço, veja a página de [consultoria de SEO](/consultoria-seo).
