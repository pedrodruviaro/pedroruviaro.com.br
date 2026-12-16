<script setup lang="ts">
const route = useRoute()
const slug = computed(() => route.params.slug as string)

useSeoMeta({
  title: `Posts sobre ${slug.value}: artigos e dicas de código`,
  description: `Confira o que eu ando escrevendo sobre ${slug.value}`,
})

const LIMIT = 10

const currentPage = computed(() =>
  Math.max(1, parseInt(route.query.page as string) || 1),
)

const { data: totalCount } = await useAsyncData("slug-notes-count", () =>
  queryCollection("insights").where("tag", "=", slug.value).count(),
)

// Refaz a consulta sempre que ?page= muda (SSR na primeira página, depois no cliente).
const { data: notes } = await useAsyncData(
  "notes-tag-slug",
  () =>
    queryCollection("insights")
      .where("tag", "=", slug.value)
      .select("id", "path", "title", "tag", "date")
      .order("date", "DESC")
      .limit(LIMIT)
      .skip((currentPage.value - 1) * LIMIT)
      .all(),
  { watch: [currentPage] },
)

const numOfPages = computed(() => Math.ceil((totalCount.value ?? 0) / LIMIT))

// Ao trocar de página volta ao topo: com um offset fixo o título gigante
// ficava cortado debaixo do header.
const { y } = useWindowScroll()
watch(currentPage, () => {
  y.value = 0
})
</script>

<template>
  <BaseContainer as="section">
    <NuxtLink
      to="/insights"
      class="group mb-10 inline-flex items-center gap-1.5 text-sm text-text-muted underline-offset-4 hover:text-text hover:underline"
    >
      <span
        class="transition-transform duration-200 group-hover:-translate-x-1"
        aria-hidden="true"
        >←</span
      >
      Todos os insights
    </NuxtLink>

    <BasePageHeader :title="slug" />

    <PostsList v-if="notes && notes.length > 0">
      <PostsCard
        v-for="note in notes"
        :key="note.id"
        :path="note.path"
        :title="note.title"
        :tag="note.tag"
        :date="note.date"
      />
    </PostsList>

    <p v-else class="text-text-muted">Sem posts por aqui.</p>

    <PostsPagination :current="currentPage" :total="numOfPages" />
  </BaseContainer>
</template>
