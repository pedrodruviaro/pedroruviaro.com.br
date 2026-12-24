---
date: "2026-10-15"
tag: "nuxt"
description: "Entenda o server side rendering no Nuxt: o que é hidratação, como buscar dados com useFetch, erros comuns e como mudar a renderização por rota."
---

<!--more-->

# Nuxt.js server side rendering: o que é e como funciona

No Nuxt, server side rendering (SSR) é quando o servidor monta o HTML da página antes de enviá-lo ao navegador. Isso já vem ativado por padrão e ajuda o conteúdo a aparecer mais rápido e a ser lido pelos buscadores.

O HTML é o código que descreve o que aparece na tela. Os exemplos abaixo usam Nuxt 4.

## SSR e renderização só no navegador

Na renderização só no navegador, o servidor envia um HTML quase vazio e o JavaScript monta a tela depois. O corpo da página chega parecido com isto:

```html
<div id="__nuxt"></div>
<script type="module" src="/_nuxt/entry.js"></script>
```

Com SSR, essa `div` já chega com títulos, textos e links. O Nuxt chama esse modo padrão de renderização universal, porque o mesmo código Vue roda no servidor e no navegador.

Para desligar o SSR no projeto inteiro, mudamos a configuração:

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  ssr: false,
})
```

## O que é hidratação

Hidratação é o momento em que o Vue, já no navegador, assume o HTML que veio pronto e liga nele os eventos e a reatividade (a atualização da tela quando um dado muda). Antes disso, a pessoa vê a página, mas o que depende de JavaScript ainda não responde.

Para funcionar bem, servidor e navegador precisam gerar o mesmo conteúdo. Quando há diferença, o Vue avisa no console com um erro de "hydration mismatch".

## Como buscar dados com useFetch

O `useFetch` é a função do Nuxt para buscar os dados que a página precisa para ser montada. Para o exemplo, criamos no próprio projeto uma rota de API (um endereço que devolve dados):

```ts
// server/api/produtos.get.ts
export default defineEventHandler(() => [
  { id: 1, nome: "Teclado" },
  { id: 2, nome: "Mouse" },
])
```

Depois consumimos essa rota na página:

```vue
<!-- app/pages/produtos.vue -->
<script setup lang="ts">
const { data: produtos, error } = await useFetch("/api/produtos")
</script>

<template>
  <p v-if="error">Não foi possível carregar os produtos.</p>

  <ul v-else>
    <li v-for="produto in produtos" :key="produto.id">{{ produto.nome }}</li>
  </ul>
</template>
```

O servidor busca os produtos, monta o HTML e envia os dados junto, em um pacote chamado payload. Na hidratação, o navegador reaproveita esse pacote e não repete a requisição.

Um `$fetch` solto no `script setup` faria a busca duas vezes, uma no servidor e outra no navegador. Deixamos o `$fetch` para ações de quem usa a página, como enviar um formulário.

Sobre buscar dados sem travar a troca de página, veja [useAsyncData ou useLazyAsyncData, qual usar?](/insights/use-lazy-async-data-nuxt).

## Erros comuns com SSR

### Usar window no servidor

`window` e `document` só existem no navegador, e o mesmo vale para o `localStorage` do visitante. Usar `window.innerWidth` direto no `script setup` quebra a página no servidor, com o erro `Cannot read properties of undefined (reading 'innerWidth')`. Em bibliotecas externas, é comum a mensagem ser `window is not defined`.

A solução é acessar dentro do `onMounted`, que só roda no navegador:

```vue
<script setup lang="ts">
const largura = ref<number>()

onMounted(() => {
  largura.value = window.innerWidth
})
</script>

<template>
  <div>
    <p v-if="largura">Largura da janela: {{ largura }}px</p>
  </div>
</template>
```

Outra opção é verificar `import.meta.client` antes de usar essas APIs.

### Valores diferentes em cada lado

Um `Math.random()` gera um número no servidor e outro no navegador, o que quebra a hidratação. Com o `useState`, o valor criado no servidor é reaproveitado:

```vue
<script setup lang="ts">
const sorteado = useState("sorteado", () => Math.floor(Math.random() * 100))
</script>

<template>
  <p>Número sorteado: {{ sorteado }}</p>
</template>
```

Datas e horários pedem o mesmo cuidado.

### Componente que só funciona no navegador

Algumas bibliotecas de gráfico ou mapa precisam do navegador. Nesse caso, envolvemos o componente com `ClientOnly`:

```vue
<template>
  <div>
    <ClientOnly>
      <GraficoDeVendas />

      <template #fallback>
        <p>Carregando gráfico...</p>
      </template>
    </ClientOnly>
  </div>
</template>
```

O que fica dentro do `ClientOnly` não vai no HTML do servidor, então evitamos colocar ali o conteúdo que os buscadores precisam ler.

Para carregar o código de um componente só quando ele for necessário, existe o prefixo `Lazy`, que mostro em [Nuxt DX e Lazy components](/insights/nuxt-dx-e-lazy-components). Já para isolar falhas em uma parte da tela, veja o [NuxtErrorBoundary](/insights/lidando-com-erros-no-nuxt-utilizando-o-nuxterrorboundary).

## Como mudar a renderização por rota

Com `routeRules`, cada grupo de páginas pode ter um comportamento diferente:

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  routeRules: {
    "/": { prerender: true },
    "/blog/**": { swr: 3600 },
    "/painel/**": { ssr: false },
  },
})
```

Com `prerender`, o HTML é gerado uma vez, no build (a etapa que prepara o projeto para publicação). Com `swr`, o servidor guarda a resposta e, passados 3600 segundos, entrega a versão guardada enquanto gera uma nova em segundo plano.

Com `ssr: false`, a página é montada só no navegador. Pode fazer sentido em um painel com login, que não precisa aparecer em buscas.

Existem outras opções, como `isr`, que dependem de onde o projeto está hospedado. Essa mistura de modos também não está disponível quando publicamos com `nuxt generate`, que gera um site estático.

Se o seu foco é aparecer nas buscas, veja também [Minha stack preferida para SEO com Nuxt](/insights/minha-stack-preferida-para-seo-com-nuxt).
