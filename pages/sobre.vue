<script setup lang="ts">
useSeoMeta({
  title: "Sobre mim",
  description:
    "Desenvolvedor front-end especializado em Vue e React. Saiba mais sobre minha experiência, habilidades e projetos.",
  ogTitle: "Sobre mim",
  ogDescription:
    "Desenvolvedor front-end especializado em Vue e React. Saiba mais sobre minha experiência, habilidades e projetos.",
})
</script>

<template>
  <BaseContainer
    class="divide-y divide-border/20 [&>section]:py-12 [&>section:first-child]:pt-0 lg:[&>section]:py-20"
  >
    <AboutMe />
    <AboutStack />
    <AboutExperiences />
    <AboutVolunteer />
  </BaseContainer>
</template>
