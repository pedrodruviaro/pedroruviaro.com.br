<script setup lang="ts">
/**
 * Etiqueta do modo robô: mostra o elemento HTML real ao lado do conteúdo. Só
 * é renderizada no modo robô (fora dele não existe nem no HTML) e é invisível
 * para leitores de tela.
 */
defineProps<{ label: string }>()

const { robot } = useRobotView()
</script>

<template>
  <span v-if="robot" class="lp-tag" aria-hidden="true">&lt;{{ label }}&gt;</span>
</template>
