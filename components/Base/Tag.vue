<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    as?: string
  }>(),
  { as: "span" },
)
</script>

<template>
  <Component
    :is="props.as"
    class="microcopy block max-w-max rounded-sm border border-border px-2 py-1 leading-none text-text"
  >
    <slot />
  </Component>
</template>
