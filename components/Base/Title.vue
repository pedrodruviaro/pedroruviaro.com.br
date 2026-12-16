<script setup lang="ts">
type Sizes = "xs" | "sm" | "md" | "lg" | "xl" | "2xl"

const props = withDefaults(
  defineProps<{
    as?: string
    size?: Sizes
    center?: boolean
    label?: string
    /** Caixa alta, usada nos títulos de seção e de página */
    caps?: boolean
  }>(),
  {
    as: "h2",
    size: "md",
    center: false,
    caps: false,
  },
)

// Inter em peso regular/medium: a hierarquia vem da escala e do tracking
// apertado, não do negrito. Quanto maior o título, mais fechado o tracking.
const sizeClasses: Record<Sizes, string> = {
  xs: "text-lg md:text-xl font-medium tracking-tight leading-[1.2]",
  sm: "text-xl md:text-2xl font-medium tracking-tight leading-[1.15]",
  md: "text-2xl md:text-3xl font-medium tracking-[-0.02em] leading-[1.1]",
  lg: "text-3xl md:text-5xl font-medium tracking-[-0.03em] leading-[1]",
  xl: "text-4xl md:text-6xl font-medium tracking-[-0.04em] leading-[0.95]",
  "2xl":
    "text-[3.25rem] sm:text-7xl md:text-8xl lg:text-[8.5rem] font-medium tracking-[-0.05em] leading-[0.88]",
}
</script>

<template>
  <Component
    :is="props.as"
    class="text-balance font-sans text-text"
    :class="[
      sizeClasses[props.size],
      { uppercase: props.caps, 'mx-auto text-center': props.center },
    ]"
  >
    <template v-if="props.label">
      {{ props.label }}
    </template>

    <slot v-else />
  </Component>
</template>
