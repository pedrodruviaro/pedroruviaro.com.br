<script setup lang="ts">
import type { ParsedContent } from "@nuxt/content"

const route = useRoute()
const slug = computed(() => route.params.slug as string)

useSeoMeta({
  title: `Posts sobre: ${slug.value}`,
  description: `Confira o que eu ando escrevendo sobre ${slug.value}`,
})

const notes = ref<ParsedContent[]>([])

const LIMIT = 10
const skip = ref(0)
const numOfPages = ref(0)
const currentPage = ref(1)

const initialPage = computed(() => parseInt(route.query.page as string) || 1)
currentPage.value = initialPage.value
skip.value = (currentPage.value - 1) * LIMIT

const { data: totalCount } = await useAsyncData("slug-notes-count", () =>
  queryContent("/notes").where({ tag: slug.value }).count()
)

const { data } = await useAsyncData("notes-tag-slug", () =>
  queryContent("/notes")
    .sort({ date: -1 })
    .limit(LIMIT)
    .skip(skip.value)
    .where({ tag: slug.value })
    .find()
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
    const data = await queryContent("/notes")
      .sort({ date: -1 })
      .limit(LIMIT)
      .skip(skip.value)
      .where({ tag: slug.value })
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
  }
)
</script>

<template>
  <BaseContainer as="section">
    <div class="mb-10 lg:mb-14 max-w-2xl">
      <BaseTitle as="h1" size="lg" class="mb-4">
        Posts sobre: <strong>{{ slug }}</strong>
      </BaseTitle>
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

    <p v-else class="text-zinc-500">Sem posts por aqui.</p>

    <div class="flex items-center justify-end gap-2 mt-10">
      <button
        class="h-9 min-w-9 px-2 grid place-items-center rounded-lg border border-zinc-800 bg-zinc-950 text-sm text-zinc-400 hover:border-zinc-700 hover:text-zinc-100 transition-colors duration-200"
        v-for="index in numOfPages"
        :key="index"
        :class="{ 'bg-zinc-100 border-zinc-100 text-black': currentPage === index }"
        @click="() => router.push({ query: { page: index } })"
      >
        {{ index }}
      </button>
    </div>
  </BaseContainer>
</template>
