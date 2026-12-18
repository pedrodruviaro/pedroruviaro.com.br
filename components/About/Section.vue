<script setup lang="ts">
/**
 * Seção da página /sobre: título (opcional) acima do conteúdo, empilhados,
 * dentro da coluna da direita.
 */
const props = defineProps<{
  label?: string
}>()
</script>

<template>
  <section class="border-t border-border/40 py-10 first:border-t-0 first:pt-0">
    <BaseTitle v-if="props.label" as="h2" size="md" caps class="mb-6">
      {{ props.label }}
    </BaseTitle>

    <div
      class="space-y-5 text-text-muted [&_a]:font-medium [&_a]:text-text [&_a]:underline [&_a]:decoration-accent [&_a]:underline-offset-4 hover:[&_a]:text-accent [&_strong]:font-medium [&_strong]:text-text"
    >
      <slot />
    </div>
  </section>
</template>
