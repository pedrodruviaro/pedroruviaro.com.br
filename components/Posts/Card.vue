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
    class="block group rounded-2xl px-5 py-4 bg-zinc-950 border border-zinc-900 transition-all duration-200 hover:border-zinc-700 hover:bg-zinc-900/70"
  >
    <div class="flex items-center gap-2 mb-3">
      <BaseTag v-if="props.tag">
        {{ props.tag }}
      </BaseTag>

      <p class="flex gap-2 items-center text-sm text-zinc-500">
        {{ formatDate(props.date) }}
      </p>
    </div>

    <BaseTitle
      as="h3"
      size="sm"
      :bold="false"
      :label="props.title"
      class="group-hover:text-zinc-100 transition-colors"
    />

    <p
      v-if="props.description"
      class="mt-2 text-sm text-zinc-400 group-hover:text-zinc-300"
    >
      {{ props.description }}
    </p>
  </NuxtLink>
</template>
