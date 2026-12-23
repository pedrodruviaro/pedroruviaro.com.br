<script setup lang="ts">
import { playLandingIntro } from "~/utils/landingIntro"

/**
 * Layout exclusivo das landing pages (hoje só /consultoria-seo): sem o menu,
 * o campo de email e o rodapé do site. O nome no header não é link, para a
 * visita não sair da página; o rodapé só tem links discretos em nova aba.
 *
 * CTA por tamanho de tela:
 *   - md+: o botão está no header, que fica fixo no topo. Ao rolar, a barra
 *     encolhe, ganha fundo sólido, borda e sombra (ver o <style> abaixo).
 *   - celular: o único botão da página é o que flutua na parte de baixo (os
 *     outros ficam ocultos), com margem lateral e de baixo.
 */
const year = new Date().getFullYear()

const footerLinks = [
  { label: "Portfólio", to: "/portfolio" },
  { label: "Sobre", to: "/sobre" },
  { label: "Política de privacidade", to: "/politica-de-privacidade" },
]

// Header fixo (md+): um sentinela perto do topo avisa quando a página já rolou
// (IntersectionObserver, sem listener de scroll). Sem JS o header fica como no
// topo da página, que é um estado completo.
const sentinel = ref<HTMLElement>()
const stuck = ref(false)

let observer: IntersectionObserver | undefined

// Entrada da primeira dobra (header + hero) numa timeline só do GSAP; as
// peças são marcadas com `data-intro` (ver utils/landingIntro.ts). O layout
// monta depois da página, então o hero já está no DOM aqui.
const root = ref<HTMLElement>()
let stopIntro: (() => void) | undefined

onMounted(async () => {
  if (root.value) stopIntro = await playLandingIntro(root.value)
})

onMounted(() => {
  if (!sentinel.value || !("IntersectionObserver" in window)) return
  observer = new IntersectionObserver(([entry]) => {
    stuck.value = !entry?.isIntersecting
  })
  observer.observe(sentinel.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  stopIntro?.()
})
</script>

<template>
  <div ref="root" class="relative">
    <!-- Sentinela do header fixo: sai da tela depois de ~24px de rolagem -->
    <div
      ref="sentinel"
      aria-hidden="true"
      class="pointer-events-none absolute left-0 top-6 size-px"
    />

    <header class="lp-header" :data-stuck="stuck || undefined">
      <div
        class="lp-header-bar mx-auto flex h-16 w-full max-w-[100rem] items-center justify-between gap-4 rounded-lg px-4 md:h-20 md:px-6 lg:px-8"
      >
        <div data-intro="drop" class="flex items-center gap-2.5">
          <LogoMark size="sm" />
          <span
            class="whitespace-nowrap text-sm font-medium uppercase tracking-tight text-text sm:text-base"
            >Pedro Ruviaro</span
          >
        </div>
        <!-- Só do md em diante: no celular o botão é o que flutua embaixo.
             Sempre visível, inclusive junto do botão da seção final -->
        <LandingWhatsapp
          location="header"
          data-intro="drop"
          class="max-md:hidden"
        >
          Quero meu diagnóstico gratuito
        </LandingWhatsapp>
      </div>
    </header>

    <main>
      <slot />
    </main>

    <footer class="border-t border-border/40">
      <BaseContainer
        size="lg"
        class="flex flex-col gap-4 py-8 pb-28 text-sm text-text-muted md:flex-row md:items-center md:justify-between md:pb-8"
      >
        <p>© {{ year }} Pedro Ruviaro</p>
        <ul class="flex flex-wrap gap-x-6 gap-y-2">
          <li v-for="link in footerLinks" :key="link.to">
            <a
              :href="link.to"
              target="_blank"
              rel="noopener"
              class="underline decoration-border underline-offset-4 transition-colors hover:text-text hover:decoration-accent"
            >
              {{ link.label }}
            </a>
          </li>
        </ul>
      </BaseContainer>
    </footer>

    <!-- CTA do celular: o único botão da página nessa largura. Flutua sobre a
         página com margem lateral e de baixo, sem fundo atrás: o verde escuro
         se destaca tanto no fundo claro quanto nas faixas escuras (IAs e final).
         Vem no HTML do servidor, então existe mesmo antes do JS. -->
    <div
      class="fixed inset-x-4 z-30 md:hidden"
      style="bottom: max(1rem, env(safe-area-inset-bottom))"
    >
      <LandingWhatsapp location="sticky" block variant="accent" class="lp-dock">
        Quero meu diagnóstico gratuito
      </LandingWhatsapp>
    </div>
  </div>
</template>

<style>
/* Entrada da primeira dobra (header e hero): estado inicial da timeline do
   GSAP (utils/landingIntro.ts). Só com JS ativo (`html.js`) e movimento
   permitido; o GSAP assume os mesmos valores e remove o atributo. Se o JS
   demorar ou falhar, o failsafe mostra tudo depois de 3s. `field` é o campo
   do H1, fechado por clip-path até o GSAP abrir. */
@media (prefers-reduced-motion: no-preference) {
  html.js [data-intro="drop"],
  html.js [data-intro="rise"] {
    opacity: 0;
    animation: motion-failsafe 0.01s 3s forwards;
  }
  html.js [data-intro="field"] {
    clip-path: inset(0% 100% 0% 0%);
    animation: lp-intro-failsafe-field 0.01s 3s forwards;
  }
  html.js [data-intro="wipe"] {
    clip-path: polygon(0 0, 100% 0, 100% 0, 0 0);
    animation: motion-failsafe-clip 0.01s 3s forwards;
  }
}

@keyframes lp-intro-failsafe-field {
  to {
    clip-path: inset(0% 0% 0% 0%);
  }
}

/* v-inview (utils/inview.ts): o estado inicial é aplicado sem transição */
[data-inview-init],
[data-inview-init] * {
  transition: none !important;
}

/* Botão flutuante do celular: sombra de superfície flutuante (no próprio botão) */
.lp-dock {
  box-shadow:
    0 2px 4px rgb(var(--text) / 0.06),
    0 12px 32px rgb(var(--text) / 0.12);
}

/* Header fixo (md+). O <header> fica no fluxo com altura fixa (h-20), então nada
   na página se mexe quando a barra encolhe; ele não captura cliques, só a barra. Parado no topo, a barra é transparente e do tamanho do container; ao
   rolar, encolhe para a largura de max-w-6xl e ganha fundo sólido, borda (como
   anel interno, sem mexer no layout) e sombra. Sem vidro: o fundo da página
   alterna entre claro e escuro. */
@media (min-width: 768px) {
  .lp-header {
    position: sticky;
    top: 0;
    z-index: 30;
    /* Altura fixa (= a barra parada, md:h-20): é ela que segura o lugar no
       fluxo, senão a página se mexeria quando a barra encolhe. O flow-root
       impede que a margin-top da barra escape do header (colapso de margem) */
    display: flow-root;
    height: 5rem;
    pointer-events: none;
  }
  .lp-header-bar {
    pointer-events: auto;
    background-color: rgb(var(--bg) / 0);
    box-shadow:
      inset 0 0 0 1px rgb(var(--border) / 0),
      0 2px 4px rgb(var(--text) / 0),
      0 12px 32px rgb(var(--text) / 0);
  }
  .lp-header[data-stuck] {
    padding-inline: 0.75rem;
  }
  .lp-header[data-stuck] .lp-header-bar {
    max-width: 72rem;
    /* Respiro em cima e embaixo do botão = o padding do próprio botão (py-3,
       0.75rem): altura do botão (min-h-11, 2.75rem) + 2 × 0.75rem = 4.25rem */
    height: calc(2.75rem + 2 * 0.75rem);
    margin-top: 0.75rem;
    background-color: rgb(var(--bg));
    box-shadow:
      inset 0 0 0 1px rgb(var(--border) / 0.4),
      0 2px 4px rgb(var(--text) / 0.06),
      0 12px 32px rgb(var(--text) / 0.1);
  }
}

@media (min-width: 768px) and (prefers-reduced-motion: no-preference) {
  .lp-header {
    transition: padding-inline 0.45s cubic-bezier(0.65, 0, 0.35, 1);
  }
  .lp-header-bar {
    transition:
      max-width 0.45s cubic-bezier(0.65, 0, 0.35, 1),
      height 0.45s cubic-bezier(0.65, 0, 0.35, 1),
      margin-top 0.45s cubic-bezier(0.65, 0, 0.35, 1),
      background-color 0.3s ease,
      box-shadow 0.3s ease;
  }
}
</style>
