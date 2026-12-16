<script setup lang="ts">
/**
 * Marca do site: círculo no accent com `/>` no centro. Usada no header, no
 * footer e no campo de email do hero. O `/>` é desenhado em traços (não é
 * texto) para ficar idêntico em qualquer tamanho e sem depender da fonte; o
 * favicon (public/favicon.svg) usa exatamente o mesmo desenho.
 */
const props = withDefaults(
  defineProps<{
    size?: "sm" | "md" | "lg"
  }>(),
  { size: "md" },
)

const sizeClasses = {
  sm: "size-8",
  md: "size-9",
  lg: "size-12",
}
</script>

<template>
  <svg
    viewBox="0 0 50 50"
    aria-hidden="true"
    focusable="false"
    class="block shrink-0 select-none"
    :class="sizeClasses[props.size]"
  >
    <circle cx="25" cy="25" r="25" class="fill-accent" />
    <path
      d="M14 33L21 17M28 18L36 25L28 32"
      fill="none"
      class="stroke-accent-fg"
      stroke-width="3"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
</template>
