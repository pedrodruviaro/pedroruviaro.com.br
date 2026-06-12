<template>
  <NuxtLink :href="props.href" target="_blank" rel="noopener noreferrer">
    <slot />
  </NuxtLink>
</template>

<script setup lang="ts">
const props = defineProps({
  href: {
    type: String,
    default: "",
  },
})
</script>
