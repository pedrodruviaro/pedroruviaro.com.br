<script setup lang="ts">
const { data: projects } = await useAsyncData("featured-projects", () =>
  queryCollection("portfolio")
    .where("featured", "=", true)
    .select("id", "path", "title", "category", "cover", "order")
    .order("order", "ASC")
    .limit(4)
    .all(),
)
</script>

<template>
  <section aria-labelledby="home-projetos">
    <div
      v-reveal="{ group: true }"
      class="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:mb-14"
    >
      <BaseTitle id="home-projetos" size="xl" caps>
        Projetos<br />
        em destaque
      </BaseTitle>

      <div class="w-full sm:w-64">
        <BaseButton to="/portfolio" block arrow>Todos os projetos</BaseButton>
      </div>
    </div>

    <ul v-reveal="{ group: true }" class="grid gap-x-4 gap-y-10 md:grid-cols-2">
      <li v-for="project in projects" :key="project.id">
        <PortfolioCard
          :path="project.path"
          :title="project.title"
          :category="project.category"
          :cover="project.cover"
        />
      </li>
    </ul>
  </section>
</template>
