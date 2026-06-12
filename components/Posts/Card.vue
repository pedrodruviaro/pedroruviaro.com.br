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
    class="group relative block overflow-hidden rounded-2xl border border-border/60 dark:border-border/10 bg-surface/50 px-5 py-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/40 hover:bg-surface hover:shadow-glow"
  >
    <!-- linha de acento à esquerda no hover -->
    <span
      aria-hidden="true"
      class="absolute inset-y-0 left-0 w-px scale-y-0 bg-gradient-to-b from-brand to-brand-2 transition-transform duration-300 group-hover:scale-y-100"
    />

    <div class="mb-3 flex items-center gap-3">
      <BaseTag v-if="props.tag">
        {{ props.tag }}
      </BaseTag>

      <p class="text-sm text-text-muted">
        {{ formatDate(props.date) }}
      </p>
    </div>

    <div class="flex items-start justify-between gap-4">
      <BaseTitle
        as="h3"
        size="sm"
        :bold="false"
        :label="props.title"
        class="transition-colors group-hover:text-brand"
      />

      <span
        aria-hidden="true"
        class="mt-1 shrink-0 text-text-muted opacity-0 -translate-x-1 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-hover:text-brand"
      >
        →
      </span>
    </div>

    <p
      v-if="props.description"
      class="mt-2 text-sm text-text-muted"
    >
      {{ props.description }}
    </p>
  </NuxtLink>
</template>
