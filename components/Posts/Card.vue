<script setup lang="ts">
import { formatDate } from "~/utils/post/formatDate"

const props = defineProps<{
  path: string
  title: string
  date: string
  tag: string
  description?: string
}>()
</script>

<template>
  <NuxtLink
    :to="props.path"
    class="block group rounded-xl p-4 bg-neutral-900/30 border border-neutral-800 transition-all duration-300 hover:-translate-y-1 hover:border-neutral-700 hover:bg-neutral-900/50 hover:shadow-lg"
  >
    <div class="flex items-center gap-2 mb-3">
      <BaseTag v-if="props.tag" class="group-hover:scale-[1.03] transition">
        {{ props.tag }}
      </BaseTag>

      <p class="flex gap-2 items-center text-sm text-neutral-400">
        {{ formatDate(props.date) }}
      </p>
    </div>

    <BaseTitle
      as="h3"
      size="sm"
      :bold="false"
      :label="props.title"
      class="group-hover:text-neutral-100 transition-colors"
    />

    <p
      v-if="props.description"
      class="mt-2 text-sm text-neutral-400 group-hover:text-neutral-300"
    >
      {{ props.description }}
    </p>
  </NuxtLink>
</template>

<style scoped>
.article:last-child {
  border: none !important;
  padding-bottom: 0;
}
</style>
