<script setup lang="ts">
/**
 * Paginação das listagens de insights (geral e por tag). Só troca o
 * `?page=` da URL; quem reage é o `useAsyncData` com `watch` de cada página.
 */
const props = defineProps<{
  current: number
  total: number
}>()

const router = useRouter()
</script>

<template>
  <nav
    v-if="props.total > 1"
    aria-label="Paginação"
    class="mt-12 flex flex-wrap items-center justify-end gap-2"
  >
    <button
      v-for="index in props.total"
      :key="index"
      type="button"
      :aria-current="props.current === index ? 'page' : undefined"
      :aria-label="`Página ${index}`"
      class="grid h-10 min-w-10 place-items-center rounded px-2 text-sm tabular-nums transition-colors duration-200"
      :class="
        props.current === index
          ? 'bg-text text-bg'
          : 'bg-surface text-text hover:bg-text hover:text-bg'
      "
      @click="() => router.push({ query: { page: index } })"
    >
      {{ index }}
    </button>
  </nav>
</template>
