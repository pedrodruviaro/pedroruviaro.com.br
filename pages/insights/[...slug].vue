<script setup lang="ts">
import { formatDate } from "~/utils/post/formatDate"
</script>

<template>
  <BaseContainer as="section">
    <BaseProgressBar />

    <article class="mx-auto max-w-[46rem]">
      <ContentDoc>
        <template v-slot="{ doc }">
          <div>
            <NuxtLink
              to="/insights"
              class="microcopy group mb-10 inline-flex items-center gap-1.5 text-text-muted underline-offset-4 transition-all hover:text-text hover:underline"
            >
              <span
                class="transition-transform duration-200 group-hover:-translate-x-1"
                aria-hidden="true"
                >←</span
              >
              Todos os insights
            </NuxtLink>

            <div
              class="mb-8 flex flex-wrap items-center gap-3 border-b border-border/20 pb-6 lg:mb-12"
            >
              <NuxtLink
                :to="`/insights/tag/${doc.tag}`"
                class="text-inherit no-underline font-normal"
              >
                <BaseTag>{{ doc.tag }}</BaseTag>
              </NuxtLink>
              <span class="h-1 w-1 rounded-full bg-text-muted" />
              <p class="microcopy m-0 text-text-muted">
                {{ formatDate(doc.date) }}
              </p>
            </div>

            <div
              class="prose prose-lg max-w-none prose-headings:font-display prose-headings:font-normal prose-headings:tracking-tight prose-h1:text-4xl prose-h1:md:text-5xl prose-h1:mb-10 prose-a:font-medium prose-a:no-underline hover:prose-a:underline prose-a:underline-offset-4 prose-pre:rounded-lg prose-pre:border prose-pre:border-border/20 prose-img:rounded-lg prose-img:border prose-img:border-border/20"
            >
              <ContentRenderer :value="doc" />
            </div>
          </div>
        </template>

        <template #not-found>
          <PostsNotFound />
        </template>
      </ContentDoc>
    </article>
  </BaseContainer>
</template>
