<script setup lang="ts">
/**
 * Selo circular do hero: a marca (`/>` no accent) com um anel de texto
 * girando devagar em volta. Decorativo, então fica fora da árvore de
 * acessibilidade. A rotação para em `prefers-reduced-motion`.
 */
// Id único por instância: o <textPath> referencia o caminho pelo id.
const pathId = `badge-ring-${useId()}`
</script>

<template>
  <svg
    viewBox="0 0 200 200"
    aria-hidden="true"
    focusable="false"
    class="block h-auto select-none"
  >
    <circle cx="100" cy="100" r="100" class="fill-accent" />

    <g class="badge-ring">
      <path
        :id="pathId"
        d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0"
        fill="none"
      />
      <text
        class="fill-accent-fg font-sans text-[12.5px] font-medium uppercase"
      >
        <textPath :href="`#${pathId}`" textLength="474" lengthAdjust="spacing">
          Pedro Ruviaro • Desenvolvedor Full Stack •
        </textPath>
      </text>
    </g>

    <circle
      cx="100"
      cy="100"
      r="56"
      fill="none"
      class="stroke-accent-fg"
      stroke-width="1"
      stroke-opacity="0.6"
    />

    <!-- O mesmo `/>` da LogoMark (viewBox 50), ampliado para o miolo do selo -->
    <path
      transform="translate(45 45) scale(2.2)"
      d="M14 33L21 17M28 18L36 25L28 32"
      fill="none"
      class="stroke-accent-fg"
      stroke-width="3"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
</template>

<style scoped>
.badge-ring {
  transform-origin: 100px 100px;
  animation: badge-spin 24s linear infinite;
}

@keyframes badge-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .badge-ring {
    animation: none;
  }
}
</style>
