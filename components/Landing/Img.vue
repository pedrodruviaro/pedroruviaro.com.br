<script setup lang="ts">
/**
 * Imagem da landing. No modo robô a imagem some e o texto do `alt` (o mesmo
 * da tag) aparece no lugar, como um buscador a lê.
 */
defineOptions({ inheritAttrs: false })

withDefaults(
  defineProps<{
    src: string
    alt: string
    width: number
    height: number
    loading?: "lazy" | "eager"
  }>(),
  { loading: "lazy" },
)

const { robot } = useRobotView()
</script>

<template>
  <img
    v-bind="$attrs"
    :src="src"
    :alt="alt"
    :width="width"
    :height="height"
    :loading="loading"
    decoding="async"
    draggable="false"
  />
  <span v-if="robot" class="lp-alt" aria-hidden="true">
    <span class="lp-tag">&lt;img alt&gt;</span> "{{ alt }}"
  </span>
</template>
