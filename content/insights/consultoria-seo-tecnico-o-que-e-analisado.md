---
date: "2026-09-08"
tag: "seo"
description: "Consultoria de SEO técnico: veja o que a auditoria analisa no site, como cada problema aparece e quem costuma corrigir, sem jargão."
---

<!--more-->

# Consultoria de SEO técnico: o que é analisado em uma auditoria

SEO técnico é a parte do SEO que cuida de como o site é construído e entregue, para que o Google consiga encontrar (rastrear), ler e guardar (indexar) as páginas e para que elas funcionem bem para quem visita. Em uma consultoria de SEO técnico, a auditoria percorre o site em busca de falhas nessas áreas e entrega a lista do que corrigir, em ordem de prioridade.

Parte da análise vem do Search Console, o painel que o Google oferece ao dono do site para acompanhar as buscas, e parte vem de programas que percorrem o site como um robô. Esses programas ajudam a achar problemas, mas o Google diz que não os avalia nem endossa e que eles não têm acesso aos dados internos de classificação dele. Cabe ao consultor interpretar o que cada um aponta.

Para ver o serviço como um todo, leia [O que é consultoria de SEO e o que ela entrega na prática](/insights/o-que-e-consultoria-de-seo).

A seguir estão as áreas que costumam ser verificadas, com o sintoma que o dono do site percebe e quem costuma resolver. Conteúdo e pesquisa de palavras-chave ficam de fora do SEO técnico, embora uma consultoria completa também cuide deles.

## Rastreamento: se o Google consegue chegar às páginas

A auditoria confere o `robots.txt`, o arquivo que indica aos robôs quais endereços podem visitar. Segundo o Google, ele serve para controlar o tráfego dos robôs no site e não para manter uma página fora do Google, função do `noindex` e da proteção por senha.

Os links também entram na conta. Em geral, o Google só segue links escritos como um endereço comum do HTML (a tag `<a>` com um `href`), e os que dependem de um script para funcionar podem não ser lidos.

O sitemap é o arquivo que lista as páginas que o Google deve conhecer. Em um site pequeno, onde dá para chegar a qualquer página por links a partir da inicial, o Google diz que provavelmente não é preciso usar um.

O sintoma é uma página que existe e não aparece em busca nenhuma, nem pelo nome da empresa. Quem costuma corrigir é o desenvolvedor ou a agência responsável pelo site.

## Indexação: quais páginas estão no Google e quais deveriam estar

A auditoria compara a lista de páginas do site com o relatório de indexação de páginas do Search Console, para ver quais estão no Google e se cada ausência é proposital. O Google diz que não há problema em certas páginas ficarem de fora, como as marcadas com `noindex`, as duplicadas e as inadequadas para indexação, por exemplo variações de uma mesma página com filtros diferentes.

O `noindex` é uma marcação na página que diz ao Google que ela deve ficar fora do índice. Ele só funciona se o robô conseguir abrir a página, então ela não pode estar bloqueada no `robots.txt`.

Quando duas páginas são quase iguais, o Google escolhe uma delas como a principal (a canônica). O site pode indicar a que prefere por redirecionamento, pela marcação `rel="canonical"` ou pelo sitemap, e o Google diz que nenhum desses métodos é obrigatório. A auditoria procura os casos em que a escolha do Google difere da que você quer.

O sintoma é uma página importante que some da busca ou aparece com um endereço diferente do esperado. A correção costuma ser do desenvolvedor, e de quem cuida do conteúdo quando a página repete o texto de outra.

## Erros e redirecionamentos

Toda página responde ao robô com um código de status. O Search Console gera mensagens de erro para os códigos 4xx e 5xx e para redirecionamentos que falham, e o conteúdo de respostas 2xx pode ser considerado para indexação. A auditoria lista as páginas com erro e confere se elas deveriam estar funcionando.

Quando uma página muda de endereço, o redirecionamento permanente (o código 301) leva visitantes e o Google para o endereço novo e faz esse endereço aparecer nos resultados. O temporário (302) mantém o endereço antigo nos resultados, então só serve quando a mudança é provisória.

O mesmo cuidado vale para as variações do endereço do site, como com e sem `www` ou com `http` e `https`. O Google recomenda escolher uma como a preferida e redirecionar as outras para ela.

O sintoma costuma aparecer depois de uma reforma do site, quando o link que está no Google leva a uma página de "não encontrada". Quem corrige é o desenvolvedor.

Para sites grandes, o relatório de estatísticas de rastreamento do Search Console mostra como o servidor respondeu ao Google. O próprio Google diz que quem tem menos de mil páginas não precisa se preocupar com esse nível de detalhe.

## JavaScript: como as páginas são montadas

Muitos sites montam a página no navegador, com JavaScript (a linguagem que faz o site reagir a cliques e carregar conteúdo). O Google executa JavaScript com uma versão do navegador Chromium, mas a página espera em uma fila para ser processada, o que pode levar alguns segundos ou mais. O Google também não carrega o conteúdo que só aparece depois de uma interação, como um clique, uma rolagem ou digitar algo.

A auditoria confere se o texto e os links importantes chegam ao Google. O teste ao vivo da inspeção de URL, no Search Console, mostra uma captura de tela de como o Google processa a página. Sobre uma migração de React para NextJS, veja [Migrando de React para NextJS: SEO não é mais só sobre Google](/insights/migrando-de-react-para-nextjs-seo-nao-e-mais-so-sobre-google).

O sintoma é uma página que parece completa para quem a visita e aparece vazia ou incompleta nessa captura. A correção está na forma como o site foi desenvolvido, então é trabalho do desenvolvedor.

## Celular e velocidade

O Google usa a versão para celular do conteúdo para indexar e ranquear o site (indexação mobile-first). A auditoria confere se essa versão tem o mesmo conteúdo da versão para computador e se funciona bem em tela pequena, porque o mesmo conteúdo nas duas é o que permite que elas ranqueiem para os mesmos termos.

Sobre velocidade, o Google usa as Core Web Vitals, três medidas da experiência real de quem visita: quanto tempo o conteúdo principal leva para carregar, quanto tempo a página leva para responder a um toque ou clique e se o conteúdo muda de lugar durante o carregamento. O PageSpeed Insights, ferramenta do Google para essa análise, mostra as medidas para celular e computador com dados de teste e de uso real.

O Google recomenda boas medidas e diz que elas, junto com outros aspectos da experiência de uso, combinam com o que os sistemas de classificação dele buscam recompensar.

O sintoma é o site lento no celular, ou que muda de lugar enquanto a pessoa tenta tocar em um botão. A correção costuma envolver o desenvolvedor e a hospedagem, e quem cuida do conteúdo quando o problema são imagens muito pesadas.

## Títulos, descrições, imagens e dados estruturados

Cada página precisa de um título (o elemento `<title>`) descritivo e conciso. O Google recomenda evitar termos vagos como "Home" na página inicial. A descrição (a meta description) pode aparecer abaixo do título nos resultados, mas o Google monta o trecho principalmente com o conteúdo da página e só usa a descrição quando ela explica a página melhor do que o texto.

Nas imagens, a auditoria olha os nomes dos arquivos e o texto alternativo (o `alt`). O Google recomenda nomes curtos e descritivos, no lugar de nomes como `image1.jpg`.

Os dados estruturados são um formato padronizado para dizer ao Google do que trata a página, como os ingredientes e o tempo de preparo em uma página de receita. Eles podem habilitar resultados mais ricos nas buscas, e a auditoria confere se existem e se estão corretos.

O sintoma é o resultado do site aparecer no Google com um título genérico ou sem relação com a página. Quem corrige é quem cuida do conteúdo, com ajuda do desenvolvedor nos dados estruturados.

## Segurança e avisos do Google

A auditoria olha os relatórios de ações manuais e de problemas de segurança do Search Console. Uma ação manual é aplicada por uma pessoa do Google quando o site não segue as políticas contra spam, e o site pode deixar de aparecer, em parte ou por completo, nos resultados. Os problemas de segurança incluem conteúdo invadido, malware e páginas que enganam o visitante, e podem gerar um aviso nos resultados ou uma tela de alerta no navegador.

Se houver algum desses avisos, o desenvolvedor corrige o problema e, depois, o dono do site pede a revisão no próprio relatório. O Google diz que a análise pode levar de vários dias a semanas.

## O que sai da auditoria

O resultado é uma lista dos problemas, com as páginas afetadas, o motivo de cada um, quem corrige e a ordem sugerida. Corrigir remove obstáculos, mas a posição final é decisão do Google, e nenhuma auditoria consegue garantir um resultado.

Faço essa análise na minha [consultoria de SEO](/consultoria-seo). Se quiser saber como está a parte técnica do seu site, é só [falar comigo](/contato).
