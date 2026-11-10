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
    /** Lora itálico, para subtítulos e citações */
    italic?: boolean
  }>(),
  {
    as: "h2",
    size: "md",
    center: false,
    bold: false,
    italic: false,
  },
)

// Todos os títulos usam a serif de display (Lora), em peso regular ou
// medium: o contraste vem da escala, não do peso.
const fontClasses = computed(() => {
  const weight = props.bold ? "font-medium" : "font-normal"
  const style = props.italic ? "italic" : ""
  return `font-display ${weight} ${style} tracking-tight leading-[1.15]`
})

const sizeClasses: SizeClasses = {
  xs: "text-lg md:text-xl",
  sm: "text-xl md:text-2xl",
  md: "text-2xl md:text-3xl",
  lg: "text-3xl md:text-4xl",
  xl: "text-4xl md:text-6xl",
}
</script>

<template>
  <Component
    class="text-balance text-text leading-normal"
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
