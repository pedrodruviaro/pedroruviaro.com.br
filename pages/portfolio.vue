<script setup lang="ts">
import { portfolio } from "~/constants/portfolio"

const description =
  "Uma seleção de projetos em que eu atuei do primeiro rascunho até o deploy, com a stack usada em cada um."

useSeoMeta({
  title: "Portfólio",
  description,
  ogTitle: "Portfólio",
  ogDescription: description,
})
</script>

<template>
  <BaseContainer as="section" size="lg">
    <div class="mx-auto max-w-[76rem]">
      <header class="mb-16 max-w-2xl lg:mb-24">
        <p
          class="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-accent"
        >
          Portfólio
        </p>

        <BaseTitle
          as="h1"
          size="xl"
          label="Projetos que eu ajudei a construir"
          class="mb-5"
        />

        <p class="leading-relaxed text-text-muted lg:text-lg">
          Aqui ficam alguns trabalhos em que eu participei do começo ao fim, do
          primeiro rascunho até o deploy. Se quiser ler o que eu ando
          escrevendo, dá uma passada nos
          <NuxtLink
            to="/insights"
            class="font-medium text-text underline decoration-accent-3 decoration-2 underline-offset-4 transition-colors duration-200 hover:decoration-brand"
          >
            insights </NuxtLink
          >. E se a ideia for me conhecer melhor, a página
          <NuxtLink
            to="/sobre"
            class="font-medium text-text underline decoration-accent-3 decoration-2 underline-offset-4 transition-colors duration-200 hover:decoration-brand"
          >
            sobre </NuxtLink
          >
          conta o resto da história.
        </p>
      </header>

      <div class="space-y-24 lg:space-y-36">
        <PortfolioBlock
          v-for="(item, index) in portfolio"
          :key="item.title"
          :item="item"
          :reversed="index % 2 === 1"
        />
      </div>
    </div>

    <!-- Montado uma vez por página: qualquer bloco abre pelo `useLightbox()`. -->
    <BaseLightbox />
  </BaseContainer>
</template>
