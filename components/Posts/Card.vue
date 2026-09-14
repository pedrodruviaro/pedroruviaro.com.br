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
    class="group relative -mx-4 block rounded px-4 py-7 transition-colors duration-300 hover:bg-accent/25"
  >
    <div class="mb-3 flex items-center gap-3">
      <BaseTag v-if="props.tag">
        {{ props.tag }}
      </BaseTag>

      <p class="microcopy text-text-muted">
        {{ formatDate(props.date) }}
      </p>
    </div>

    <div class="flex items-start justify-between gap-4">
      <BaseTitle
        as="h3"
        size="xs"
        :label="props.title"
        class="underline-offset-[6px] group-hover:underline"
      />

      <span
        aria-hidden="true"
        class="mt-1 shrink-0 text-text opacity-0 -translate-x-1 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
      >
        →
      </span>
    </div>

    <p v-if="props.description" class="mt-2 text-sm text-text-muted">
      {{ props.description }}
    </p>
  </NuxtLink>
</template>
