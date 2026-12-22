<script setup lang="ts">
// Ícone de cada serviço (LandingServices). Parado, já na pose final; no
// hover do card (`.lp-card:hover`) toca uma pequena animação própria, só com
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
/* Sem scoped: as regras dependem do hover do card pai (.lp-card) */
.lp-icon {
  color: rgb(var(--text-muted));
  transition: color 0.3s ease;
}
.lp-icon * {
  transform-box: fill-box;
  transform-origin: center;
}
.lp-card:hover .lp-icon {
  color: rgb(var(--accent));
}

/* Poses de repouso */
.lp-line {
  transform-origin: left center;
}
.lp-needle {
  transform-origin: center bottom;
  transform: rotate(40deg);
}

@media (prefers-reduced-motion: no-preference) {
  /* SEO técnico: as ligações se redesenham e os nós pulsam */
  .lp-card:hover .lp-draw {
    stroke-dasharray: 1;
    animation: lp-icon-draw 0.9s cubic-bezier(0.65, 0, 0.35, 1) both;
  }
  .lp-card:hover .lp-node {
    animation: lp-icon-pulse 0.6s ease both;
  }
  .lp-card:hover .lp-node:nth-of-type(2) {
    animation-delay: 0.15s;
  }
  .lp-card:hover .lp-node:nth-of-type(3) {
    animation-delay: 0.3s;
  }

  /* Conteúdo: as linhas se escrevem */
  .lp-card:hover .lp-line {
    animation: lp-icon-write 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
  }
  .lp-card:hover .lp-line:nth-of-type(2) {
    animation-delay: 0.12s;
  }
  .lp-card:hover .lp-line:nth-of-type(3) {
    animation-delay: 0.24s;
  }

  /* Performance: o ponteiro varre o mostrador */
  .lp-card:hover .lp-needle {
    animation: lp-icon-needle 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  /* IAs: o brilho gira */
  .lp-card:hover .lp-spark {
    animation: lp-icon-spin 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
  }
  .lp-card:hover .lp-spark-small {
    animation: lp-icon-pulse 0.6s ease 0.25s both;
  }

  /* Páginas que convertem: o cursor chega e clica */
  .lp-card:hover .lp-cursor {
    animation: lp-icon-cursor 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
  }
  .lp-card:hover .lp-target {
    animation: lp-icon-press 0.3s ease 0.6s both;
  }
}

@keyframes lp-icon-draw {
  from {
    stroke-dashoffset: 1;
  }
  to {
    stroke-dashoffset: 0;
  }
}
@keyframes lp-icon-pulse {
  50% {
    transform: scale(1.3);
  }
}
@keyframes lp-icon-write {
  from {
    transform: scaleX(0.2);
  }
}
@keyframes lp-icon-needle {
  from {
    transform: rotate(-60deg);
  }
  70% {
    transform: rotate(55deg);
  }
  to {
    transform: rotate(40deg);
  }
}
@keyframes lp-icon-spin {
  to {
    transform: rotate(180deg);
  }
}
@keyframes lp-icon-cursor {
  from {
    transform: translate(6px, 10px);
    opacity: 0;
  }
}
@keyframes lp-icon-press {
  50% {
    transform: scale(0.92);
  }
}
</style>
