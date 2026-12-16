<script setup lang="ts">
useSeoMeta({
  title: "Insights: código, carreira e tecnologia",
  description:
    "Dicas, trechos de código e reflexões sobre carreira e tecnologia.",
})

const LIMIT = 14

const route = useRoute()

const currentPage = computed(() =>
  Math.max(1, parseInt(route.query.page as string) || 1),
)

const { data: totalCount } = await useAsyncData("notes-count", () =>
  queryCollection("insights").count(),
)

// Refaz a consulta sempre que ?page= muda (SSR na primeira página, depois no cliente).
const { data: notes } = await useAsyncData(
  "notes",
  () =>
    queryCollection("insights")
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
    <BasePageHeader title="Insights">
      <p>
        Por aqui eu compartilho dicas, trechos de código e algumas reflexões
        sobre carreira e tecnologia.
      </p>
    </BasePageHeader>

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
