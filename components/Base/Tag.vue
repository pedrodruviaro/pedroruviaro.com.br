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
    class="text-[11px] block max-w-max text-center px-2.5 py-1 leading-none tracking-wide uppercase font-semibold text-brand border border-brand/40 bg-brand/15 dark:font-medium dark:border-brand/25 dark:bg-brand/10 rounded-full"
  >
    <slot />
  </Component>
</template>
