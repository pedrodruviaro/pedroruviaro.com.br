<script setup lang="ts">
const props = defineProps<{
  text: string
}>()
</script>

<template>
  <div tabindex="0" class="tooltip relative inline-block">
    <slot />
    <span
      class="tooltiptext bg-zinc-900 border border-zinc-700 invisible text-zinc-100 text-center text-xs p-1 px-2 rounded-md absolute z-[1]"
      >{{ props.text }}</span
    >
  </div>
</template>

<style scoped>
.tooltip:hover .tooltiptext,
.tooltip:focus .tooltiptext {
  visibility: visible;
}
</style>
