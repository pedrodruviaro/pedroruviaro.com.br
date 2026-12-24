<script setup lang="ts">
import type { TransitionProps } from "vue"

useHead({
  htmlAttrs: {
    lang: "pt-BR",
  },
  // Antes da primeira pintura: autoriza o CSS a esconder o que vai animar (main.css)
  script: [
    {
      innerHTML: "document.documentElement.classList.add('js')",
      tagPosition: "head",
    },
  ],
  titleTemplate: (chunk) => {
    return chunk ? `${chunk} - pedroruviaro` : "pedroruviaro"
  },
})

// Banner padrão: páginas com `ogImage` próprio sobrescrevem
const siteUrl = useSiteConfig().url
const ogImage = new URL("/og.png", siteUrl).href

useSeoMeta({
  ogSiteName: "pedroruviaro",
  ogImage,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: "Pedro Ruviaro, desenvolvedor full stack",
  twitterCard: "summary_large_image",
  twitterImage: ogImage,
})

const route = useRoute()

// Com `mode: "out-in"` a página antiga já saiu: evita o salto do conteúdo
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
      <NuxtLoadingIndicator :height="2" color="rgb(var(--accent))" />
      <NuxtPage :transition="pageTransition" />
    </NuxtLayout>
  </div>
</template>
