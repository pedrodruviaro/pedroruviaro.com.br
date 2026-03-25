<script setup lang="ts">
const { data: notes } = await useAsyncData("home-notes", () =>
  queryContent("/notes").sort({ date: -1 }).limit(7).find(),
)
</script>

<template>
  <section>
    <BaseTitle size="lg" class="mb-8" label="O que eu ando escrevendo" />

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
      to="/notes"
      class="font-medium text-base mt-8 lg:mt-12 block max-w-max ml-auto items-center gap-2 text-zinc-300 hover:text-white transition-colors"
    >
      Ver todas as notas
    </NuxtLink>
  </section>
</template>
