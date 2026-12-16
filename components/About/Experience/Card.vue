<script setup lang="ts">
const props = defineProps<{
  title: string
  subtitle: string
  content: string[]
  /** Stack separada por vírgula, vira uma lista de tags */
  infos?: string
}>()

const stack = computed(() =>
  (props.infos ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean),
)
</script>

<template>
  <li class="py-8 first:pt-0 last:pb-0">
    <div
      class="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
    >
      <BaseTitle as="h3" size="xs" :label="props.title" />
      <p class="shrink-0 text-sm text-text-muted">{{ props.subtitle }}</p>
    </div>

    <ul v-if="props.content.length" class="mt-4 space-y-2">
      <li
        v-for="exp in props.content"
        :key="exp"
        class="flex gap-3 text-sm text-text-muted"
      >
        <span
          class="mt-2 size-1 shrink-0 rounded-full bg-accent"
          aria-hidden="true"
        />
        <span>{{ exp }}</span>
      </li>
    </ul>

    <ul v-if="stack.length" class="mt-5 flex flex-wrap gap-1.5">
      <BaseTag v-for="tech in stack" :key="tech" as="li">{{ tech }}</BaseTag>
    </ul>
  </li>
</template>
