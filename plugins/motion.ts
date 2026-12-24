import { loadMotion } from "~/utils/motion"
import { vClip, vMagnetic, vParallax, vReveal } from "~/utils/motionDirectives"

// Universal de propósito: o `getSSRProps` das diretivas roda no servidor
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive("reveal", vReveal)
  nuxtApp.vueApp.directive("clip", vClip)
  nuxtApp.vueApp.directive("parallax", vParallax)
  nuxtApp.vueApp.directive("magnetic", vMagnetic)

  if (import.meta.client) {
    loadMotion()

    // As alturas mudam a cada troca de página
    nuxtApp.hook("page:finish", () => {
      loadMotion().then(({ ScrollTrigger }) => ScrollTrigger.refresh())
    })

    // A chegada da Inter muda a altura dos textos
    document.fonts?.ready.then(() =>
      loadMotion().then(({ ScrollTrigger }) => ScrollTrigger.refresh()),
    )
  }
})
