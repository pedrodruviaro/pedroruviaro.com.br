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
    class="text-[11px] block max-w-max text-center px-2.5 py-1 leading-none tracking-wide uppercase text-zinc-300 border border-zinc-700/80 bg-zinc-900/60 rounded-full"
  >
    <slot />
  </Component>
</template>
