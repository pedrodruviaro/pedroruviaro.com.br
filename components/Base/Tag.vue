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
    class="microcopy block max-w-max rounded-full text-center px-2.5 py-1.5 leading-none text-accent-fg bg-accent"
  >
    <slot />
  </Component>
</template>
