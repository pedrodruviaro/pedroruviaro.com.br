<script setup lang="ts">
import { formatDate } from "~/utils/post/formatDate"
</script>

<template>
  <BaseContainer as="section">
    <BaseProgressBar />

    <div
      class="prose prose-invert max-w-[100%] prose-headings:text-zinc-100 prose-p:text-zinc-300 prose-strong:text-zinc-100 prose-code:text-zinc-100 prose-pre:border prose-pre:border-zinc-800 prose-pre:bg-zinc-950 prose-a:text-zinc-200 prose-a:underline-offset-4 hover:prose-a:text-white"
    >
      <ContentDoc>
        <template v-slot="{ doc }">
          <div>
            <div class="mb-6 lg:mb-8 flex gap-3 items-center flex-wrap">
              <NuxtLink
                :to="`/notes/tag/${doc.tag}`"
                class="text-inherit no-underline font-normal"
              >
                <BaseTag>{{ doc.tag }}</BaseTag>
              </NuxtLink>
              <p class="text-sm mb-0 mt-0 text-zinc-500">
                {{ formatDate(doc.date) }}
              </p>
            </div>
            <ContentRenderer :value="doc" />
          </div>
        </template>

        <template #not-found>
          <PostsNotFound />
        </template>
      </ContentDoc>
    </div>
  </BaseContainer>
</template>
