<script setup lang="ts">
const props = defineProps<{
  text: string
}>()
</script>

<template>
  <div tabindex="0" class="tooltip relative inline-flex">
    <slot />
    <span
      class="tooltiptext microcopy pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 whitespace-nowrap rounded border border-border/20 bg-surface text-text text-center px-2 py-1 shadow opacity-0 transition-opacity duration-200"
      >{{ props.text }}</span
    >
  </div>
</template>

<style scoped>
.tooltip:hover .tooltiptext,
.tooltip:focus .tooltiptext,
.tooltip:focus-within .tooltiptext {
  opacity: 1;
}
</style>
