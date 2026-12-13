<script setup lang="ts">
const route = useRoute()
const router = useRouter()
const slug = computed(() => route.params.slug as string)

useSeoMeta({
  title: `Posts sobre: ${slug.value}`,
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

const { y } = useWindowScroll()
watch(currentPage, () => {
  y.value = 100
})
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
        :key="note.id"
        :path="note.path"
        :title="note.title"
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
