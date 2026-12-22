<script setup lang="ts">
/**
 * Botão fixo "Ver como robô / Ver como pessoa". No celular ele sobe quando o
 * CTA fixo aparece (`lifted`), para nunca cobri-lo.
 */
defineProps<{ lifted?: boolean }>()

const { robot, toggle } = useRobotView()
</script>

<template>
  <button
    type="button"
    :aria-pressed="robot"
    class="lp-toggle microcopy fixed bottom-3 right-3 z-40 inline-flex min-h-11 items-center gap-2.5 rounded border border-text bg-bg px-3.5 text-text shadow transition-[transform,background-color,color] duration-300 ease-out hover:bg-text hover:text-bg motion-reduce:transition-none md:bottom-6 md:left-6 md:right-auto"
    :class="{ 'max-md:-translate-y-[4.75rem]': lifted }"
    @click="toggle"
  >
    <!-- Ícone: colchetes de código (robô) ou um olho (pessoa) -->
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      focusable="false"
      class="size-4 shrink-0"
      fill="none"
      stroke="currentColor"
      stroke-width="1.6"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <template v-if="robot">
        <path d="M1.5 10s3-5.5 8.5-5.5 8.5 5.5 8.5 5.5-3 5.5-8.5 5.5S1.5 10 1.5 10Z" />
        <circle cx="10" cy="10" r="2.5" />
      </template>
      <template v-else>
        <path d="M6.5 4.5 2 10l4.5 5.5M13.5 4.5 18 10l-4.5 5.5" />
      </template>
    </svg>
    <span>{{ robot ? "Ver como pessoa" : "Ver como robô" }}</span>
  </button>
</template>
