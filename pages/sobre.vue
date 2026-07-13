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
  <BaseContainer class="space-y-10 lg:space-y-12">
    <AboutMe />
    <AboutStack />
    <AboutExperiences />
    <AboutVolunteer />
    <AboutContact />
  </BaseContainer>
</template>
