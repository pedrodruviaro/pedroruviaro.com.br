import { loadMotion } from "~/utils/motion"
import { vClip, vMagnetic, vParallax, vReveal } from "~/utils/motionDirectives"

// Universal de propósito: as diretivas precisam existir também no servidor
// (para o `getSSRProps` do `v-reveal` marcar o HTML). O GSAP em si só é
// carregado no cliente, por `loadMotion()`.
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive("reveal", vReveal)
  nuxtApp.vueApp.directive("clip", vClip)
  nuxtApp.vueApp.directive("parallax", vParallax)
  nuxtApp.vueApp.directive("magnetic", vMagnetic)

  if (import.meta.client) {
    // Começa a baixar o GSAP junto com a hidratação.
    loadMotion()

    // Depois de cada troca de página as alturas mudaram (imagens, fontes):
    // recalcula as posições dos gatilhos de scroll.
    nuxtApp.hook("page:finish", () => {
      loadMotion().then(({ ScrollTrigger }) => ScrollTrigger.refresh())
    })

    // A troca da fonte de fallback pela Inter muda a altura dos blocos de
    // texto: recalcula uma vez quando ela chega.
    document.fonts?.ready.then(() =>
      loadMotion().then(({ ScrollTrigger }) => ScrollTrigger.refresh()),
    )
  }
})
