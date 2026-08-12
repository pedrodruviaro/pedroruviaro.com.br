<script setup lang="ts">
import type { TransitionProps } from "vue"

useHead({
  htmlAttrs: {
    lang: "pt-BR",
  },
  titleTemplate: (chunk) => {
    return chunk ? `${chunk} - pedroruviaro` : "pedroruviaro"
  },
})

const route = useRoute()

// Com `mode: "out-in"` esse momento ocorre depois que a página antiga já
// saiu e enquanto a nova ainda está invisível, evitando o "salto" do
// conteúdo que estava saindo.
const pageTransition: TransitionProps = {
  name: "page",
  mode: "out-in",
  onBeforeEnter() {
    if (route.hash) {
      document.querySelector(route.hash)?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  },
}
</script>

<template>
  <div>
    <NuxtLayout>
      <NuxtLoadingIndicator :height="3" color="rgb(var(--accent-1))" />
      <NuxtPage :transition="pageTransition" />
    </NuxtLayout>
  </div>
</template>
