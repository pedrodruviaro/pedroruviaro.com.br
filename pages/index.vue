<script setup lang="ts">
useSeoMeta({
  title: "Início",
  description: "Olá, eu sou o Pedro. Desenvolvedor Front-End",
  ogTitle: "Início",
  ogDescription: "Olá, eu sou o Pedro. Desenvolvedor Front-End",
})
</script>

<template>
  <div class="relative isolate w-full">
    <BaseContainer>
      <HomeHero />
      <HomeSocialLinks class="mt-10" />
      <HomeLatestPosts class="mt-10 lg:mt-20" />
    </BaseContainer>
  </div>
</template>
