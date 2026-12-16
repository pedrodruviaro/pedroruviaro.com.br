<script setup lang="ts">
const description =
  "Uma seleção de projetos em que eu atuei do primeiro rascunho até o deploy."

const title = "Portfólio: projetos web de ponta a ponta"

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
})

const { data: projects } = await useAsyncData("portfolio-list", () =>
  queryCollection("portfolio")
    .select("id", "path", "title", "category", "cover", "order")
    .order("order", "ASC")
    .all(),
)
</script>

<template>
  <BaseContainer as="section">
    <BasePageHeader title="Projetos">
      <p>
        Trabalhos em que eu participei do começo ao fim, do primeiro rascunho
        até o deploy. Clique em um projeto para ver os detalhes e as telas.
      </p>
    </BasePageHeader>

    <ul class="grid gap-x-4 gap-y-10 md:grid-cols-2">
      <li v-for="project in projects" :key="project.id">
        <PortfolioCard
          :path="project.path"
          :title="project.title"
          :category="project.category"
          :cover="project.cover"
          heading-as="h2"
        />
      </li>
    </ul>
  </BaseContainer>
</template>
