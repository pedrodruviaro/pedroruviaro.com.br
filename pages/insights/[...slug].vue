<script setup lang="ts">
import { formatDate } from "~/utils/post/formatDate"

const route = useRoute()

const { data: doc } = await useAsyncData(`insight-${route.path}`, () =>
  queryCollection("insights").path(route.path).first(),
)

// Post inexistente: mantém a mensagem amigável, mas responde 404 (SEO).
if (!doc.value) setResponseStatus(404)

// O título do post vive no h1 do markdown (doc.title); a descrição é o
// primeiro parágrafo, que o Content extrai sozinho.
useSeoMeta({
  title: () => doc.value?.title ?? "Post não encontrado",
  description: () => doc.value?.description,
  ogTitle: () => doc.value?.title,
  ogDescription: () => doc.value?.description,
})
</script>

<template>
  <BaseContainer as="section">
    <BaseProgressBar />

    <article class="mx-auto max-w-3xl">
      <template v-if="doc">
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

        <div
          class="mb-8 flex flex-wrap items-center gap-3 border-b border-border/40 pb-6 lg:mb-12"
        >
          <NuxtLink :to="`/insights/tag/${doc.tag}`">
            <BaseTag class="transition-colors duration-200 hover:border-text">
              {{ doc.tag }}
            </BaseTag>
          </NuxtLink>
          <span class="size-1 rounded-full bg-accent" aria-hidden="true" />
          <p class="text-sm text-text-muted">
            {{ formatDate(doc.date) }}
          </p>
        </div>

        <div
          class="prose prose-lg prose-h1:text-4xl prose-h1:tracking-[-0.03em] md:prose-h1:text-5xl prose-h1:mb-10"
        >
          <ContentRenderer :value="doc" />
        </div>
      </template>

      <PostsNotFound v-else />
    </article>
  </BaseContainer>
</template>
