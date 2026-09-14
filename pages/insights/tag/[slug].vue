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
  queryContent("/insights").where({ tag: slug.value }).count()
)

const { data } = await useAsyncData("notes-tag-slug", () =>
  queryContent("/insights")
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
    const data = await queryContent("/insights")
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
    <div class="mb-12 lg:mb-20 max-w-2xl">
      <NuxtLink
        to="/insights"
        class="microcopy group mb-6 inline-flex items-center gap-1.5 text-text-muted underline-offset-4 transition-all hover:text-text hover:underline"
      >
        <span
          class="transition-transform duration-200 group-hover:-translate-x-1"
          aria-hidden="true"
          >←</span
        >
        Todos os insights
      </NuxtLink>
      <BaseTitle as="h1" size="xl">
        Posts sobre <span class="italic">{{ slug }}</span>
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

    <p v-else class="text-text-muted">Sem posts por aqui.</p>

    <div v-if="numOfPages > 1" class="flex items-center justify-end gap-2 mt-12">
      <button
        v-for="index in numOfPages"
        :key="index"
        class="microcopy h-10 min-w-10 px-2 grid place-items-center rounded border transition-colors duration-200"
        :class="
          currentPage === index
            ? 'border-brand bg-accent text-accent-fg'
            : 'border-border/20 text-text-muted hover:border-brand hover:text-text'
        "
        @click="() => router.push({ query: { page: index } })"
      >
        {{ index }}
      </button>
    </div>
  </BaseContainer>
</template>
