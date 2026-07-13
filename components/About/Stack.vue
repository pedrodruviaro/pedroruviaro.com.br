<script setup lang="ts">
const stack = [
  {
    path: "/images/about/vue.png",
    title: "Vue",
    width: 60,
    height: 52,
  },
  {
    path: "/images/about/nuxt.png",
    title: "Nuxt",
    width: 70,
    height: 50,
  },
  {
    path: "/images/about/ts.png",
    title: "TypeScript",
    width: 60,
    height: 60,
  },
  {
    path: "/images/about/laravel.png",
    title: "Laravel",
    width: 60,
    height: 62,
  },
]
</script>

<template>
  <AboutSection>
    <template #header>
      <BaseTitle size="md" label="Stack de trabalho" />
    </template>
    <p>
      Atualmente trabalho principalmente com React e C#, desenvolvendo
      aplicações web e participando de projetos que vão desde a definição dos
      requisitos até a entrega final. Também tenho experiência com TypeScript,
      Next.js e ferramentas do ecossistema moderno de desenvolvimento front-end.
    </p>

    <p>
      Além do desenvolvimento, atuo próximo das equipes de marketing e design,
      transformando layouts em interfaces responsivas e performáticas. Essa
      experiência me trouxe uma boa base em SEO, performance, acessibilidade e
      otimização web, além de vivência com clientes, planejamento de projetos,
      definição de escopo e gestão de entregas.
    </p>
  </AboutSection>
</template>
