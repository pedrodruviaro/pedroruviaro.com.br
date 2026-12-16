<script setup lang="ts">
import type { TransitionProps } from "vue"

useHead({
  htmlAttrs: {
    lang: "pt-BR",
  },
  // Marca que o JS está ativo antes da primeira pintura: é o que autoriza o
  // CSS a esconder os elementos que vão animar na entrada (ver main.css).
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

// Banner padrão de compartilhamento (public/og.png, 1200x630). Páginas que
// definem o próprio `ogImage` (ex.: projetos do portfólio) sobrescrevem este.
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
      <NuxtLoadingIndicator :height="2" color="rgb(var(--accent))" />
      <NuxtPage :transition="pageTransition" />
    </NuxtLayout>
  </div>
</template>
