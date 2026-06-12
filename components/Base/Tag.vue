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
    class="text-[11px] block max-w-max text-center px-2.5 py-1 leading-none tracking-wide uppercase font-medium text-brand border border-brand/25 bg-brand/10 rounded-full"
  >
    <slot />
  </Component>
</template>
