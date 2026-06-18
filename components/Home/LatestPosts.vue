<script setup lang="ts">
const { data: notes } = await useAsyncData("home-notes", () =>
  queryContent("/insights").sort({ date: -1 }).limit(7).find(),
)
</script>

<template>
  <section>
    <div class="mb-8 flex items-end justify-between gap-4">
      <div>
        <p
          class="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-brand"
        >
          Insights
        </p>
        <BaseTitle size="lg" label="O que eu ando escrevendo" />
      </div>

      <NuxtLink
        to="/insights"
        class="group hidden shrink-0 items-center gap-1.5 text-sm font-medium text-text-muted transition-colors hover:text-text sm:inline-flex"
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
        :key="note._id"
        :path="note._path!"
        :title="note.title!"
        :tag="note.tag"
        :date="note.date"
      />
    </PostsList>

    <NuxtLink
      to="/insights"
      class="group mt-8 inline-flex items-center gap-1.5 rounded-full border border-border/60 dark:border-border/10 bg-surface/60 px-5 py-2.5 text-sm font-medium text-text transition-all duration-200 hover:border-brand/40 hover:shadow-glow sm:hidden"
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
