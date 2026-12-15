<script setup lang="ts">
const description =
  "Pedro Ruviaro, desenvolvedor full stack. Construo produtos web e escrevo sobre o processo."

useSeoMeta({
  title: "Início",
  description,
  ogTitle: "Início",
  ogDescription: description,
})
</script>

<template>
  <div>
    <BaseContainer>
      <HomeHero />
      <HomeAbout class="mt-24 lg:mt-40" />
      <HomeFeaturedProjects class="mt-24 lg:mt-40" />
      <HomeServices class="mt-24 lg:mt-40" />
    </BaseContainer>

    <HomeLatestPosts class="mt-24 lg:mt-40" />
  </div>
</template>
