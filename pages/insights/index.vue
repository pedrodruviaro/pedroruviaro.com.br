<script setup lang="ts">
useSeoMeta({
  title: "Insights",
  description: "O que eu ando escrevendo",
})

const LIMIT = 14

const route = useRoute()
const router = useRouter()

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

const { y } = useWindowScroll()
watch(currentPage, () => {
  y.value = 100
})
</script>

<template>
  <BaseContainer as="section">
    <div class="mb-12 max-w-2xl lg:mb-20">
      <p class="microcopy mb-4 text-text-muted">Insights</p>

      <BaseTitle
        as="h1"
        size="xl"
        label="Compartilhando de tudo um pouco"
        class="mb-6"
      />

      <p class="text-text-muted lg:text-lg">
        Por aqui eu gosto de compartilhar dicas, trechos de código algumas
        reflexões sobre carreira e tecnologia.
      </p>
    </div>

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

    <div
      v-if="numOfPages > 1"
      class="flex items-center justify-end gap-2 mt-12"
    >
      <button
        v-for="index in numOfPages"
        :key="index"
        @click="() => router.push({ query: { page: index } })"
        class="microcopy h-10 min-w-10 px-2 grid place-items-center rounded border transition-colors duration-200"
        :class="
          currentPage === index
            ? 'border-brand bg-accent text-accent-fg'
            : 'border-border/20 text-text-muted hover:border-brand hover:text-text'
        "
      >
        {{ index }}
      </button>
    </div>
  </BaseContainer>
</template>
