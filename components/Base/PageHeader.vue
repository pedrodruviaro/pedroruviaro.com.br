<script setup lang="ts">
/** O slot `title` substitui a prop quando o título precisa de marcação. */
const props = defineProps<{
  title?: string
}>()
</script>

<template>
  <header v-reveal="{ group: true }" class="mb-14 lg:mb-20">
    <BaseTitle as="h1" size="2xl" caps>
      <slot name="title">{{ props.title }}</slot>
    </BaseTitle>

    <div
      v-if="$slots.default"
      class="mt-8 max-w-2xl text-text-muted lg:mt-10 lg:text-lg"
    >
      <slot />
    </div>
  </header>
</template>
