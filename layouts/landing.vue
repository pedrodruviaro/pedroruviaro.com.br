<script setup lang="ts">
/**
 * Layout exclusivo das landing pages (hoje só /consultoria-seo): sem o menu,
 * o campo de email e o rodapé do site. O nome no header não é link, para a
 * visita não sair da página; o rodapé só tem links discretos em nova aba.
 */
const year = new Date().getFullYear()

const footerLinks = [
  { label: "Portfólio", to: "/portfolio" },
  { label: "Sobre", to: "/sobre" },
  { label: "Política de privacidade", to: "/politica-de-privacidade" },
]

// CTA fixo no celular: aparece depois do hero e some quando a seção final
// entra na tela. Só existe com JS (sem ele não teria como aparecer e sumir).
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
  <div>
    <header>
      <BaseContainer size="lg" class="flex h-16 items-center justify-between gap-4 md:h-20">
        <div class="flex items-center gap-2.5">
          <!-- No celular só o nome: o botão ao lado precisa caber na mesma linha -->
          <LogoMark size="sm" class="max-sm:hidden" />
          <span class="whitespace-nowrap text-sm font-medium uppercase tracking-tight text-text sm:text-base">Pedro Ruviaro</span>
        </div>
        <LandingWhatsapp location="header" class="max-sm:gap-3 max-sm:px-3.5">
          Pedir diagnóstico
        </LandingWhatsapp>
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

    <!-- CTA fixo (só no celular) -->
    <div
      v-if="mounted"
      class="fixed inset-x-0 bottom-0 z-30 border-t border-border/40 bg-bg px-4 pt-3 transition-[transform,visibility] duration-300 ease-out motion-reduce:transition-none md:hidden"
      style="padding-bottom: max(0.75rem, env(safe-area-inset-bottom))"
      :class="showSticky ? 'visible translate-y-0' : 'invisible translate-y-full'"
    >
      <LandingWhatsapp location="sticky" block>
        Quero meu diagnóstico gratuito
      </LandingWhatsapp>
    </div>
  </div>
</template>

<style>
/* v-inview (utils/inview.ts): o estado inicial é aplicado sem transição */
[data-inview-init],
[data-inview-init] * {
  transition: none !important;
}
</style>
