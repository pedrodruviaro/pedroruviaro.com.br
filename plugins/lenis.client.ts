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

  // Reposiciona o scroll a cada navegação (o Lenis controla a posição,
  // então o reset nativo do Nuxt não basta).
  const router = useRouter()
  router.afterEach((to) => {
    nextTick(() => {
      if (to.hash) {
        lenis.scrollTo(to.hash, { offset: -100 })
      } else {
        lenis.scrollTo(0, { immediate: true })
      }
    })
  })

  nuxtApp.hook("app:unmounted", () => {
    cancelAnimationFrame(rafId)
    lenis.destroy()
  })

  return {
    provide: { lenis },
  }
})
