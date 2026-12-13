<script setup lang="ts">
const { data: notes } = await useAsyncData("home-notes", () =>
  queryCollection("insights")
    .select("id", "path", "title", "tag", "date")
    .order("date", "DESC")
    .limit(7)
    .all(),
)
</script>

<template>
  <section>
    <div class="mb-10 flex items-end justify-between gap-4">
      <div>
        <p class="microcopy mb-3 text-text-muted">Insights</p>
        <BaseTitle size="lg" label="O que eu ando escrevendo" />
      </div>

      <NuxtLink
        to="/insights"
        class="microcopy group hidden shrink-0 items-center gap-1.5 text-text underline-offset-4 transition-all hover:underline sm:inline-flex"
      >
        Ver todos
        <span
          class="transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
          >→</span
        >
      </NuxtLink>
    </div>

    <PostsList>
      <PostsCard
        v-for="note in notes"
        :key="note.id"
        :path="note.path"
        :title="note.title"
        :tag="note.tag"
        :date="note.date"
      />
    </PostsList>

    <NuxtLink
      to="/insights"
      class="microcopy group mt-10 inline-flex items-center gap-1.5 rounded border border-brand px-6 py-3 text-text transition-colors duration-200 hover:bg-accent sm:hidden"
    >
      Ver todos os insights
      <span
        class="transition-transform duration-200 group-hover:translate-x-1"
        aria-hidden="true"
        >→</span
      >
    </NuxtLink>
  </section>
</template>
