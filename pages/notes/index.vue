<script setup lang="ts">
import type { ParsedContent } from "@nuxt/content"

useSeoMeta({
  title: "Notas",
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
  queryContent("/notes").count()
)

const { data } = await useAsyncData("notes", () =>
  queryContent("/notes").sort({ date: -1 }).limit(LIMIT).skip(skip.value).find()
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
      <BaseTitle
        as="h1"
        size="lg"
        label="Compartilhando de tudo um pouco"
        class="mb-3"
      />

      <p class="text-zinc-400 leading-relaxed">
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

    <p v-else class="text-zinc-500">Sem posts por aqui.</p>

    <div class="flex items-center justify-end gap-2 mt-10">
      <button
        v-for="index in numOfPages"
        :key="index"
        @click="() => router.push({ query: { page: index } })"
        class="h-9 min-w-9 px-2 grid place-items-center rounded-lg border border-zinc-800 bg-zinc-950 text-sm text-zinc-400 hover:border-zinc-700 hover:text-zinc-100 transition-colors duration-200"
        :class="{
          'bg-zinc-100 border-zinc-100 text-black': currentPage === index,
        }"
      >
        {{ index }}
      </button>
    </div>
  </BaseContainer>
</template>
