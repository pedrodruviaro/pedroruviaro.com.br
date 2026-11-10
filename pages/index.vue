<script setup lang="ts">
useSeoMeta({
  title: "Início",
  description: "Olá, eu sou o Pedro. Desenvolvedor Full Stack",
  ogTitle: "Início",
  ogDescription: "Olá, eu sou o Pedro. Desenvolvedor Full Stack",
})
</script>

<template>
  <div class="relative isolate w-full">
    <BaseContainer>
      <HomeHero />
      <HomeLatestPosts class="mt-10 lg:mt-20" />
    </BaseContainer>
  </div>
</template>
