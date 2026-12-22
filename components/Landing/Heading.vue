<script setup lang="ts">
/**
 * Título da landing. A tag renderizada e a etiqueta do modo robô vêm da mesma
 * prop `as`, então a etiqueta sempre corresponde ao HTML real. A etiqueta fica
 * fora do título para não entrar no texto dele.
 */
defineOptions({ inheritAttrs: false })

withDefaults(defineProps<{ as?: "h1" | "h2" | "h3" }>(), { as: "h2" })
</script>

<template>
  <LandingTag :label="as" />
  <Component :is="as" v-bind="$attrs"><slot /></Component>
</template>
