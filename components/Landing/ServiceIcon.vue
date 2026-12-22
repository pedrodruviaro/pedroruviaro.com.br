<script setup lang="ts">
// Ícone de cada serviço (LandingServices). Parado no estado fechado; quando o
// item abre (`.lp-svc.is-open`), faz uma pequena animação própria, só com
// transform/opacity e o traço do SVG. Decorativo.
defineProps<{
  name: "tecnico" | "conteudo" | "performance" | "ia" | "conversao"
}>()
</script>

<template>
  <svg
    viewBox="0 0 40 40"
    aria-hidden="true"
    focusable="false"
    fill="none"
    stroke="currentColor"
    stroke-width="1.6"
    stroke-linecap="round"
    stroke-linejoin="round"
    class="lp-icon"
    :class="`lp-icon--${name}`"
  >
    <!-- SEO técnico: páginas ligadas, como um rastreador as percorre -->
    <template v-if="name === 'tecnico'">
      <path class="lp-draw" pathLength="1" d="M10 11 30 11M10 11 20 30M30 11 20 30" />
      <circle class="lp-node" cx="10" cy="11" r="3.5" />
      <circle class="lp-node" cx="30" cy="11" r="3.5" />
      <circle class="lp-node" cx="20" cy="30" r="3.5" />
    </template>

    <!-- Conteúdo: linhas de texto que se completam -->
    <template v-else-if="name === 'conteudo'">
      <rect x="7" y="6" width="26" height="28" rx="1.5" />
      <path class="lp-line" d="M12 14h16" />
      <path class="lp-line" d="M12 20h12" />
      <path class="lp-line" d="M12 26h14" />
    </template>

    <!-- Performance: velocímetro, o ponteiro vai ao máximo -->
    <template v-else-if="name === 'performance'">
      <path d="M7 28a13 13 0 1 1 26 0" />
      <path class="lp-needle" d="M20 28 20 15" />
      <circle cx="20" cy="28" r="1.8" />
    </template>

    <!-- IAs: brilho que gira -->
    <template v-else-if="name === 'ia'">
      <path class="lp-spark" d="M20 6c1 7 3 9 10 10-7 1-9 3-10 10-1-7-3-9-10-10 7-1 9-3 10-10Z" />
      <path class="lp-spark-small" d="M31 27c.4 2.5 1 3.1 3.5 3.5-2.5.4-3.1 1-3.5 3.5-.4-2.5-1-3.1-3.5-3.5 2.5-.4 3.1-1 3.5-3.5Z" />
    </template>

    <!-- Páginas que convertem: o cursor vai até o botão -->
    <template v-else>
      <rect class="lp-target" x="6" y="9" width="22" height="10" rx="1.5" />
      <path class="lp-cursor" d="M22 17l10 3.5-4.2 1.6 3.4 4.4-2.2 1.7-3.4-4.4-2.2 3.8Z" />
    </template>
  </svg>
</template>

<style>
/* Sem scoped: as regras dependem do estado do item pai (.lp-svc.is-open) */
.lp-icon {
  color: rgb(var(--text-muted));
  transition: color 0.3s ease;
}
.lp-icon * {
  transform-box: fill-box;
  transform-origin: center;
}
.lp-svc.is-open .lp-icon {
  color: rgb(var(--accent));
}

@media (prefers-reduced-motion: no-preference) {
  .lp-icon * {
    transition:
      transform 0.7s cubic-bezier(0.22, 1, 0.36, 1),
      stroke-dashoffset 0.8s cubic-bezier(0.65, 0, 0.35, 1),
      opacity 0.4s ease;
  }

  /* SEO técnico */
  .lp-draw {
    stroke-dasharray: 1;
    stroke-dashoffset: 0;
  }
  .lp-svc:not(.is-open) .lp-draw {
    stroke-dashoffset: 1;
  }
  .lp-svc:not(.is-open) .lp-node {
    transform: scale(0.6);
  }

  /* Conteúdo */
  .lp-line {
    transform-origin: left center;
  }
  .lp-line:nth-of-type(2) {
    transition-delay: 0.1s;
  }
  .lp-line:nth-of-type(3) {
    transition-delay: 0.2s;
  }
  .lp-svc:not(.is-open) .lp-line {
    transform: scaleX(0.25);
  }

  /* Performance */
  .lp-needle {
    transform-origin: center bottom;
    transform: rotate(60deg);
  }
  .lp-svc:not(.is-open) .lp-needle {
    transform: rotate(-60deg);
  }

  /* IAs */
  .lp-svc.is-open .lp-spark {
    transform: rotate(90deg) scale(1.08);
  }
  .lp-svc:not(.is-open) .lp-spark-small {
    opacity: 0;
    transform: scale(0.3);
  }

  /* Páginas que convertem */
  .lp-svc:not(.is-open) .lp-cursor {
    transform: translate(4px, 8px);
  }
  .lp-target {
    transition-delay: 0.35s;
  }
  .lp-svc.is-open .lp-target {
    transform: scale(0.94);
  }
}
</style>
