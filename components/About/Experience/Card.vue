<script setup lang="ts">
const props = defineProps<{
  title: string
  subtitle: string
  content: string[]
  infos?: string
}>()
</script>

<template>
  <article
    class="rounded-2xl border border-border/60 dark:border-border/10 bg-surface/50 p-5 backdrop-blur-sm transition-colors duration-200 hover:border-brand/30 lg:p-6"
  >
    <div
      class="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
    >
      <BaseTitle
        as="h3"
        size="sm"
        :label="props.title"
        :bold="false"
        class="!text-text"
      />
      <p class="shrink-0 text-sm font-medium text-text-muted">
        {{ props.subtitle }}
      </p>
    </div>

    <ul v-if="props.content.length" class="mt-4 space-y-2">
      <li
        v-for="exp in props.content"
        :key="exp"
        class="flex gap-2.5 text-sm text-text-muted"
      >
        <span
          class="mt-2 h-1 w-1 shrink-0 rounded-full bg-gradient-to-br from-brand to-brand-2"
          aria-hidden="true"
        />
        <span>{{ exp }}</span>
      </li>
    </ul>

    <p v-if="!!props.infos" class="mt-4 text-sm text-text-muted">
      Stack de trabalho:
      <span class="font-medium text-text">{{ props.infos }}</span>
    </p>
  </article>
</template>
