<script setup lang="ts">
const description =
  "Pedro Ruviaro, desenvolvedor full stack. Construo produtos web e escrevo sobre o processo."

// Título completo (~54 caracteres) em vez de "Início": a home é a página que
// aparece na busca e nos compartilhamentos, e já traz o nome, então o sufixo
// do titleTemplate (app.vue) é dispensado.
const title = "Pedro Ruviaro - Desenvolvedor Full Stack, React e .NET"

useSeoMeta({
  title,
  titleTemplate: "%s",
  description,
  ogTitle: title,
  ogDescription: description,
})
</script>

<template>
  <div>
    <BaseContainer>
      <HomeHero />
      <HomeAbout class="mt-24 lg:mt-40" />
    </BaseContainer>

    <HomeMarquee class="mt-16 lg:mt-24" />

    <BaseContainer>
      <HomeFeaturedProjects class="mt-24 lg:mt-40" />
      <HomeServices class="mt-24 lg:mt-40" />
    </BaseContainer>

    <HomeLatestPosts class="mt-24 lg:mt-40" />
  </div>
</template>
