<script setup lang="ts">
/**
 * Botão retangular da referência: escuro (primário) ou cinza claro
 * (secundário), com a seta ↗ opcional alinhada à direita. Vira `NuxtLink`
 * quando recebe `to`, e `button` nos demais casos.
 */
const props = withDefaults(
  defineProps<{
    to?: string | Record<string, unknown>
    variant?: "primary" | "secondary" | "inverse" | "accent"
    /** Seta ↗ no fim do botão */
    arrow?: boolean
    /** Ocupa a largura toda, com o rótulo à esquerda e a seta à direita */
    block?: boolean
    type?: "button" | "submit"
    disabled?: boolean
    external?: boolean
  }>(),
  {
    variant: "primary",
    arrow: false,
    block: false,
    type: "button",
    disabled: false,
    external: false,
  },
)

const variantClasses = {
  primary: "bg-text text-bg hover:bg-accent",
  secondary: "bg-surface text-text hover:bg-text hover:text-bg",
  // Para fundos escuros (footer)
  inverse: "bg-bg text-text hover:bg-accent hover:text-accent-fg",
  // Verde da marca como fundo do botão. Usa o tom escuro (accent-dark): o branco
  // sobre o accent normal dá só 3,6:1, abaixo do AA (4,5:1) para texto pequeno;
  // sobre o accent-dark dá 5,25:1
  accent: "bg-accent-dark text-accent-fg hover:bg-text",
}

const tag = computed(() => (props.to ? resolveComponent("NuxtLink") : "button"))
</script>

<template>
  <Component
    :is="tag"
    v-magnetic="!props.block && !props.disabled"
    :to="props.to"
    :external="props.to ? props.external : undefined"
    :target="props.external ? '_blank' : undefined"
    :rel="props.external ? 'noopener' : undefined"
    :type="props.to ? undefined : props.type"
    :disabled="props.to ? undefined : props.disabled"
    class="microcopy group inline-flex min-h-11 items-center gap-6 rounded px-5 py-3 transition-colors duration-200 disabled:cursor-not-allowed disabled:bg-surface disabled:text-text-muted"
    :class="[
      variantClasses[props.variant],
      props.block ? 'flex w-full justify-between' : 'justify-center',
    ]"
  >
    <span><slot /></span>

    <span
      v-if="props.arrow"
      aria-hidden="true"
      class="text-sm leading-none transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
    >
      ↗
    </span>
  </Component>
</template>
