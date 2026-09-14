<script setup lang="ts">
import type { ParsedContent } from "@nuxt/content"

useSeoMeta({
  title: "Insights",
  description: "O que eu ando escrevendo",
})

const notes = ref<ParsedContent[]>([])

const LIMIT = 14
const skip = ref(0)
const numOfPages = ref(0)
const currentPage = ref(1)

const route = useRoute()

const initialPage = computed(() => parseInt(route.query.page as string) || 1)
currentPage.value = initialPage.value
skip.value = (currentPage.value - 1) * LIMIT

const { data: totalCount } = await useAsyncData("notes-count", () =>
  queryContent("/insights").count(),
)

const { data } = await useAsyncData("notes", () =>
  queryContent("/insights")
    .sort({ date: -1 })
    .limit(LIMIT)
    .skip(skip.value)
    .find(),
)

if (data.value && totalCount.value) {
  numOfPages.value = Math.ceil(Number(totalCount.value) / LIMIT)
  notes.value = data.value
}

const router = useRouter()
const { y } = useWindowScroll()

async function fetchNotes(page: number) {
  if (page === currentPage.value) return

  currentPage.value = page
  skip.value = (currentPage.value - 1) * LIMIT

  try {
    const data = await queryContent("/insights")
      .sort({ date: -1 })
      .limit(LIMIT)
      .skip(skip.value)
      .find()

    notes.value = data
    y.value = 100

    router.push({ query: { page: currentPage.value.toString() } })
  } catch (error) {
    console.error(error)
  }
}

watch(
  () => initialPage.value,
  (val) => {
    fetchNotes(val)
  },
)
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
        :key="note._id"
        :path="note._path!"
        :title="note.title!"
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
