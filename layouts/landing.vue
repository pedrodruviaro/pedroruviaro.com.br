<script setup lang="ts">
/**
 * Layout exclusivo das landing pages (hoje só /consultoria-seo): sem o menu,
 * o campo de email e o rodapé do site. O nome no header não é link, para a
 * visita não sair da página; o rodapé só tem links discretos em nova aba.
 */
const { robot, scanning } = useRobotView()

const year = new Date().getFullYear()

const footerLinks = [
  { label: "Portfólio", to: "/portfolio" },
  { label: "Sobre", to: "/sobre" },
  { label: "Política de privacidade", to: "/politica-de-privacidade" },
]

// CTA fixo no celular: aparece depois do hero e some quando a seção final
// entra na tela. Os elementos de controle (CTA fixo e botão de modo) só
// existem com JS: sem ele não fariam sentido.
const mounted = ref(false)
const heroVisible = ref(true)
const finalVisible = ref(false)
const showSticky = computed(
  () => mounted.value && !heroVisible.value && !finalVisible.value,
)

let observer: IntersectionObserver | undefined

onMounted(async () => {
  mounted.value = true
  await nextTick()
  const hero = document.querySelector("[data-lp-hero]")
  const final = document.querySelector("[data-lp-final]")
  if (!hero || !final || !("IntersectionObserver" in window)) return

  observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.target === hero) heroVisible.value = entry.isIntersecting
      if (entry.target === final) finalVisible.value = entry.isIntersecting
    }
  })
  observer.observe(hero)
  observer.observe(final)
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div class="lp" :class="{ 'is-robot': robot }">
    <header>
      <BaseContainer size="lg" class="flex h-16 items-center justify-between gap-4 md:h-20">
        <div class="flex items-center gap-2.5">
          <!-- No celular só o nome: o botão ao lado precisa caber na mesma linha -->
          <LogoMark size="sm" class="max-sm:hidden" />
          <span class="whitespace-nowrap text-sm font-medium uppercase tracking-tight text-text sm:text-base">Pedro Ruviaro</span>
        </div>
        <!-- Wrapper: no modo robô a etiqueta do link fica colada ao botão -->
        <div class="flex items-center">
          <LandingWhatsapp location="header" class="max-sm:gap-3 max-sm:px-3.5">
            Pedir diagnóstico
          </LandingWhatsapp>
        </div>
      </BaseContainer>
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

    <template v-if="mounted">
      <!-- CTA fixo (só no celular) -->
      <div
        class="fixed inset-x-0 bottom-0 z-30 border-t border-border/40 bg-bg px-4 pt-3 transition-[transform,visibility] duration-300 ease-out motion-reduce:transition-none md:hidden"
        style="padding-bottom: max(0.75rem, env(safe-area-inset-bottom))"
        :class="showSticky ? 'visible translate-y-0' : 'invisible translate-y-full'"
      >
        <LandingWhatsapp location="sticky" block>
          Quero meu diagnóstico gratuito
        </LandingWhatsapp>
      </div>

      <LandingRobotToggle :lifted="showSticky" />
    </template>

    <!-- Linha da varredura na troca de modo (tem nome próprio na transição) -->
    <div v-if="scanning" class="lp-scanline" aria-hidden="true" />
  </div>
</template>

<style>
/* v-inview (utils/inview.ts): o estado inicial é aplicado sem transição */
[data-inview-init],
[data-inview-init] * {
  transition: none !important;
}

/* ------------------------------------------------------------------
   Modo robô: a mesma página como um buscador a lê. Fundo escuro, fonte
   monoespaçada do sistema (sem download), cores e decoração removidas,
   imagens trocadas pelo alt e etiquetas com o HTML real (LandingTag).
   ------------------------------------------------------------------ */
.lp.is-robot {
  background-color: rgb(var(--text));
}

.lp.is-robot,
.lp.is-robot * {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono",
    monospace !important;
  letter-spacing: 0 !important;
  text-transform: none !important;
}

.lp.is-robot * {
  background-color: transparent !important;
  background-image: none !important;
  border-color: rgb(var(--bg) / 0.25) !important;
  color: rgb(var(--bg)) !important;
  text-decoration-color: rgb(var(--accent)) !important;
}

/* Sem sombras, mas o anel de foco (box-shadow) continua visível */
.lp.is-robot *:not(:focus-visible) {
  box-shadow: none !important;
}

/* O risco da frase "antes" (fundo) some: o <s> volta a riscar o texto */
.lp.is-robot s {
  text-decoration: line-through !important;
}

/* As imagens da experiência (flutuantes no desktop) entram no fluxo */
.lp.is-robot .lp-exp-media {
  position: static !important;
  width: auto !important;
  margin-top: 1rem !important;
  transform: none !important;
}
.lp.is-robot .lp-exp-frame {
  aspect-ratio: auto !important;
  clip-path: none !important;
}

/* Imagens viram o texto do alt; ilustrações e ícones decorativos somem */
.lp.is-robot img,
.lp.is-robot svg,
.lp.is-robot [data-decor] {
  display: none !important;
}

/* Tipografia gigante vira texto legível */
.lp.is-robot :is(h1, h2, h3, .lp-display) {
  font-size: clamp(1.25rem, 0.9rem + 1.8vw, 2.5rem) !important;
  line-height: 1.2 !important;
  font-weight: 500 !important;
}

/* Os CTAs continuam visíveis e clicáveis */
.lp.is-robot [data-cta] {
  background-color: rgb(var(--accent)) !important;
  border-color: rgb(var(--accent)) !important;
}
.lp.is-robot [data-cta],
.lp.is-robot [data-cta] * {
  color: rgb(var(--text)) !important;
}

.lp.is-robot .lp-toggle {
  background-color: rgb(var(--bg)) !important;
  border-color: rgb(var(--bg)) !important;
}
.lp.is-robot .lp-toggle,
.lp.is-robot .lp-toggle * {
  color: rgb(var(--text)) !important;
}
.lp.is-robot .lp-toggle svg {
  display: block !important;
}

/* Mais específico que o reset acima (.lp.is-robot *) */
.lp.is-robot .lp-tag {
  display: inline-block;
  margin: 0 0.5rem 0.35rem 0;
  border: 1px solid rgb(var(--accent)) !important;
  padding: 0.1rem 0.4rem;
  font-size: 0.75rem !important;
  line-height: 1.4 !important;
  font-weight: 400 !important;
  color: rgb(var(--accent)) !important;
  vertical-align: middle;
  white-space: nowrap;
}

.lp.is-robot .lp-alt {
  display: block;
  border: 1px dashed rgb(var(--bg) / 0.4) !important;
  padding: 0.75rem;
  font-size: 0.875rem !important;
  line-height: 1.5;
}

/* ------------------------------------------------------------------
   Troca de modo: o estado novo entra por uma varredura de cima para baixo,
   com uma linha no accent acompanhando a borda. Só nesta landing
   (html[data-lp-scan] é marcado em composables/useRobotView.ts).
   ------------------------------------------------------------------ */
html[data-lp-scan]::view-transition-old(root),
html[data-lp-scan]::view-transition-new(root) {
  animation: none;
  mix-blend-mode: normal;
}

html[data-lp-scan]::view-transition-new(root) {
  animation: lp-scan 0.8s cubic-bezier(0.65, 0, 0.35, 1) both;
}

.lp-scanline {
  position: fixed;
  inset: 0 0 auto;
  z-index: 60;
  height: 2px;
  background-color: rgb(var(--accent));
  view-transition-name: lp-scanline;
}

html[data-lp-scan]::view-transition-group(lp-scanline) {
  animation: lp-scanline 0.8s cubic-bezier(0.65, 0, 0.35, 1) both;
}

html[data-lp-scan]::view-transition-old(lp-scanline),
html[data-lp-scan]::view-transition-new(lp-scanline) {
  animation: none;
}

@keyframes lp-scan {
  from {
    clip-path: inset(0 0 100% 0);
  }
  to {
    clip-path: inset(0);
  }
}

@keyframes lp-scanline {
  from {
    transform: translateY(0);
  }
  to {
    transform: translateY(100vh);
  }
}
</style>
