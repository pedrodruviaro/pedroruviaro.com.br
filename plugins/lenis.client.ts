import Lenis from "lenis"
import "lenis/dist/lenis.css"

export default defineNuxtPlugin((nuxtApp) => {
  // Respeita usuários que preferem menos movimento — não ativa o smooth scroll.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

  const lenis = new Lenis({
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    // Intercepta cliques em links âncora (#id) e rola suavemente até eles.
    anchors: { offset: -100 },
  })

  let rafId = requestAnimationFrame(function raf(time) {
    lenis.raf(time)
    rafId = requestAnimationFrame(raf)
  })

  // O reset de scroll a cada navegação é feito no `onBeforeEnter` da page
  // transition (app.vue): com `mode: "out-in"` esse momento ocorre depois que
  // a página antiga já saiu e enquanto a nova ainda está invisível, evitando
  // o "salto" do conteúdo que estava saindo.

  nuxtApp.hook("app:unmounted", () => {
    cancelAnimationFrame(rafId)
    lenis.destroy()
  })

  return {
    provide: { lenis },
  }
})
