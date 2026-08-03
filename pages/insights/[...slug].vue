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
              class="group mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-text-muted transition-colors hover:text-text"
            >
              <span
                class="transition-transform duration-200 group-hover:-translate-x-1"
                aria-hidden="true"
                >←</span
              >
              Todos os insights
            </NuxtLink>

            <div class="mb-8 flex flex-wrap items-center gap-3 lg:mb-10">
              <NuxtLink
                :to="`/insights/tag/${doc.tag}`"
                class="text-inherit no-underline font-normal"
              >
                <BaseTag>{{ doc.tag }}</BaseTag>
              </NuxtLink>
              <span class="h-1 w-1 rounded-full bg-text-muted/50" />
              <p class="m-0 text-sm text-text-muted">
                {{ formatDate(doc.date) }}
              </p>
            </div>

            <div
              class="prose prose-lg max-w-none prose-headings:font-display prose-headings:font-normal prose-headings:tracking-tight prose-h1:text-2xl prose-h1:md:text-3xl prose-h1:mb-8 prose-a:font-medium prose-a:no-underline hover:prose-a:underline prose-a:underline-offset-4 prose-pre:rounded-xl prose-pre:border prose-pre:border-border/60 dark:prose-pre:border-border/10 prose-img:rounded-xl prose-img:border prose-img:border-border/60 dark:prose-img:border-border/10"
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
