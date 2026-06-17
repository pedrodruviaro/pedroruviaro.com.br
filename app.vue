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

const { $lenis } = useNuxtApp()
const route = useRoute()

// Como o Lenis controla a posição do scroll, o reset precisa passar por ele.
// Fazemos isso no `onBeforeEnter`: com `mode: "out-in"` ele dispara depois que
// a página antiga saiu e enquanto a nova ainda está invisível, então o ajuste
// de posição não causa nenhum salto visível.
const pageTransition: TransitionProps = {
  name: "page",
  mode: "out-in",
  onBeforeEnter() {
    if (route.hash) {
      $lenis?.scrollTo(route.hash, { offset: -100, immediate: true })
    } else {
      $lenis?.scrollTo(0, { immediate: true })
    }
  },
}
</script>

<template>
  <div>
    <NuxtLayout>
      <NuxtLoadingIndicator :height="3" color="rgb(129 140 248)" />
      <NuxtPage :transition="pageTransition" />
    </NuxtLayout>
  </div>
</template>
