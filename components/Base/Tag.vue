<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    as?: string
  }>(),
  { as: "span" }
)
</script>

<template>
  <Component
    :is="props.as"
    class="text-[11px] block max-w-max text-center px-2.5 py-1 leading-none tracking-wide uppercase font-semibold text-accent border border-accent/40 bg-accent/10 dark:font-medium dark:border-accent/30 dark:bg-accent/10 rounded-full"
  >
    <slot />
  </Component>
</template>
