<script setup lang="ts">
/**
 * Seção da página /sobre: título na coluna estreita da esquerda e o conteúdo
 * na coluna larga. A partir de `md` o título fica fixo (sticky) enquanto o
 * conteúdo da seção rola. Sem `label`, a coluna da esquerda fica vazia.
 */
const props = defineProps<{
  label?: string
}>()
</script>

<template>
  <section
    class="grid gap-6 border-t border-border/40 py-14 md:grid-cols-[1fr_2fr] md:items-start md:gap-16 lg:py-20"
  >
    <BaseTitle
      v-if="props.label"
      as="h2"
      size="md"
      caps
      class="md:sticky md:top-28"
    >
      {{ props.label }}
    </BaseTitle>

    <div
      class="space-y-5 text-text-muted md:col-start-2 [&_a]:font-medium [&_a]:text-text [&_a]:underline [&_a]:decoration-accent [&_a]:underline-offset-4 hover:[&_a]:text-accent [&_strong]:font-medium [&_strong]:text-text"
    >
      <slot />
    </div>
  </section>
</template>
