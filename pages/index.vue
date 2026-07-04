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
    <div
      aria-hidden="true"
      class="pointer-events-none absolute -top-56 right-0 -z-10 h-[48rem] w-[56rem] opacity-50 blur-[100px] dark:opacity-25"
      style="
        background: radial-gradient(
          closest-side,
          rgb(var(--brand) / 0.4),
          rgb(var(--brand) / 0) 70%
        );
      "
    />

    <BaseContainer>
      <HomeHero />
      <HomeSocialLinks class="mt-10" />
      <HomeLatestPosts class="mt-10 lg:mt-20" />
    </BaseContainer>
  </div>
</template>
