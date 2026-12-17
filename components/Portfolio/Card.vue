<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    path: string
    title: string
    /** Texto secundário à direita do título (categoria ou origem) */
    meta: string
    cover: { src: string; alt: string }
    /** Título do card como h2 (listagem) ou h3 (dentro de uma seção) */
    headingAs?: "h2" | "h3"
  }>(),
  { headingAs: "h3" },
)
</script>

<template>
  <NuxtLink :to="props.path" class="group block">
    <div class="aspect-[4/3] overflow-hidden bg-surface">
      <img
        :src="props.cover.src"
        :alt="props.cover.alt"
        width="1200"
        height="900"
        loading="lazy"
        class="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
    </div>

    <div class="mt-3 flex items-baseline justify-between gap-4">
      <Component
        :is="props.headingAs"
        class="font-medium tracking-tight text-text underline-offset-4 group-hover:underline"
      >
        {{ props.title }}
      </Component>

      <p class="shrink-0 text-sm text-text-muted">{{ props.meta }}</p>
    </div>
  </NuxtLink>
</template>
