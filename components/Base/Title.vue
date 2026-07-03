<script setup lang="ts">
type Sizes = "xs" | "sm" | "md" | "lg" | "xl"

type SizeClasses = {
  [key in Sizes]: string
}

const props = withDefaults(
  defineProps<{
    as?: string
    size?: Sizes
    center?: boolean
    label?: string
    bold?: boolean
  }>(),
  {
    as: "h2",
    size: "md",
    center: false,
    bold: true,
  },
)

// Tamanhos grandes usam a serif de display (Lora).
// Tamanhos menores usam Inter, com peso controlado pela prop `bold`.
const isDisplay = computed(() => props.size === "lg" || props.size === "xl")

const fontClasses = computed(() => {
  if (isDisplay.value) {
    const weight = props.bold ? "font-semibold" : "font-medium"
    return `font-display ${weight} tracking-tight leading-[1.12]`
  }
  return props.bold ? "font-bold" : "font-semibold"
})

const sizeClasses: SizeClasses = {
  xs: "text-base md:text-lg",
  sm: "text-lg md:text-xl",
  md: "text-xl md:text-2xl",
  lg: "text-3xl md:text-4xl lg:text-5xl",
  xl: "text-4xl md:text-5xl lg:text-6xl",
}
</script>

<template>
  <Component
    class="text-balance text-text leading-relaxed"
    :is="props.as"
    :class="[
      { 'mx-auto text-center': props.center },
      sizeClasses[props.size],
      fontClasses,
    ]"
  >
    <template v-if="props.label">
      {{ props.label }}
    </template>

    <slot v-else />
  </Component>
</template>
