---
date: "2026-08-10"
tag: "css"
description: "Aprenda a criar um layout com CSS flexbox passo a passo: cabeçalho, conteúdo, barra lateral, cards e rodapé, com código e erros comuns."
---

<!--more-->

# Como criar um layout com CSS flexbox: guia passo a passo

Para criar um layout com CSS flexbox, aplicamos `display: flex` no elemento pai, definimos a direção com `flex-direction` e organizamos os itens com `justify-content`, `align-items` e `gap`. Para ele se adaptar a telas menores, usamos `flex-wrap: wrap` e definimos nos filhos um `flex` como `1 1 250px`.

Vamos montar uma página com cabeçalho, conteúdo principal, barra lateral, cards e rodapé. O flexbox é o modo do CSS que distribui elementos em linha ou em coluna, e usaremos as duas direções.

## A estrutura em HTML

Começamos pelo HTML, ainda sem estilo. A `div` com a classe `meio` agrupa o conteúdo e a barra lateral, porque os dois vão ficar lado a lado.

```html
<div class="pagina">
  <header class="cabecalho">
    <strong>Meu site</strong>
    <nav>
      <a href="#">Início</a>
      <a href="#">Blog</a>
      <a href="#">Contato</a>
    </nav>
  </header>

  <div class="meio">
    <main class="conteudo">
      <h1>Conteúdo principal</h1>
      <div class="cards">
        <article class="card">Card 1</article>
        <article class="card">Card 2</article>
        <article class="card">Card 3</article>
      </div>
    </main>

    <aside class="lateral">Barra lateral</aside>
  </div>

  <footer class="rodape">Rodapé</footer>
</div>
```

## Empilhando as partes da página

No CSS, começamos com um ajuste para o `padding` não aumentar o tamanho final dos elementos. Depois transformamos a classe `pagina` em um container flex em coluna.

```css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: sans-serif;
}

.pagina {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  min-height: 100vh;
  padding: 1rem;
}
```

Com `flex-direction: column`, o cabeçalho, o meio e o rodapé ficam um embaixo do outro. O `gap` cria o espaço entre eles e o `min-height: 100vh` faz a página ocupar pelo menos a altura da tela.

## Alinhando o cabeçalho

```css
.cabecalho {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.cabecalho nav {
  display: flex;
  gap: 1rem;
}
```

O `justify-content` alinha os itens no eixo principal, que é a direção definida pelo `flex-direction` (por padrão, a linha). O `align-items` alinha no outro eixo.

Aqui o nome vai para a esquerda, o menu para a direita e os dois ficam centralizados na altura.

## Conteúdo e barra lateral

```css
.meio {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  flex: 1;
}

.conteudo {
  flex: 3 1 400px;
  min-width: 0;
}

.lateral {
  flex: 1 1 250px;
}
```

O `flex` é um atalho para três propriedades: `flex-grow` (quanto o item pode crescer), `flex-shrink` (quanto pode encolher) e `flex-basis` (o tamanho de partida). Com `flex: 1 1 250px`, a barra lateral parte de `250px` e pode crescer ou encolher.

O conteúdo usa `flex: 3 1 400px`, por isso recebe uma parte maior do espaço que sobra. Quando os dois tamanhos de partida não cabem na mesma linha, o `flex-wrap: wrap` joga a barra lateral para baixo.

Assim o layout se adapta ao celular sem media query (a regra do CSS que aplica estilos conforme o tamanho da tela).

Já o `flex: 1` na classe `meio` faz essa área ocupar a altura que sobra, mantendo o rodapé embaixo quando há pouco conteúdo.

## Distribuindo os cards

```css
.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.card {
  flex: 1 1 250px;
}
```

Em telas largas, os três cards ficam na mesma linha. Conforme o espaço diminui, eles passam para a linha de baixo.

## Rodapé e cores de apoio

Por último, centralizamos o texto do rodapé e colocamos um fundo para enxergar cada área.

```css
.rodape {
  display: flex;
  justify-content: center;
}

.cabecalho,
.lateral,
.card,
.rodape {
  background: #eee;
  padding: 1rem;
}
```

Juntando o HTML com os blocos de CSS na ordem em que aparecem, temos a página completa.

## Erros comuns no flexbox

### Colocar a propriedade no elemento errado

`flex-direction`, `flex-wrap`, `justify-content`, `align-items` e `gap` vão no elemento pai. O `flex` vai no filho.

### Esquecer que os eixos trocam

Com `flex-direction: column`, o `justify-content` passa a alinhar na vertical e o `align-items` na horizontal.

### Conteúdo largo estourando a tela

Por padrão, um item flex não encolhe abaixo do tamanho do próprio conteúdo. Um bloco de código ou uma tabela grande pode alargar o layout inteiro.

O `min-width: 0` no item libera esse encolhimento, por isso ele está na classe `conteudo`. O bloco largo também precisa de `overflow-x: auto` para ganhar a própria rolagem.

### Card sozinho ocupando a linha inteira

Quando sobra um card na última linha, o `flex-grow` faz ele esticar até o fim. Se queremos todos com a mesma largura, o grid resolve melhor.

## Quando usar grid no lugar do flexbox

O flexbox trabalha em uma direção por vez. Cada linha calcula as larguras por conta própria, então itens de linhas diferentes podem ficar desalinhados.

Usamos grid quando precisamos controlar linhas e colunas juntas, como em uma galeria ou em uma lista de produtos com colunas iguais. Mostro como fazer isso sem media query em [Criando grids responsivos de maneira simples](/insights/criando-grids-responsivos-de-maneira-simples).

Os dois convivem bem. O grid pode organizar a lista de cards enquanto o flexbox alinha o que está dentro de cada um.
