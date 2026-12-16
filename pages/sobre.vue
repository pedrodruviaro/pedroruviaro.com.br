<script setup lang="ts">
const description =
  "Desenvolvedor full stack com foco em React, TypeScript e C#/.NET. Saiba mais sobre minha experiência, habilidades e projetos."

useSeoMeta({
  title: "Sobre mim",
  description,
  ogTitle: "Sobre mim",
  ogDescription: description,
})
</script>

<template>
  <BaseContainer>
    <!-- O respiro vem do padding da primeira AboutSection, sem filete acima dela -->
    <BasePageHeader title="Sobre mim" class="!mb-0" />

    <AboutMe class="!border-t-0" />
    <AboutExperiences />
    <AboutVolunteer />
  </BaseContainer>
</template>
