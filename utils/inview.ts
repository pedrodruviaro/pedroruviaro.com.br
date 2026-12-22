import type { Directive } from "vue"
import { prefersReducedMotion } from "~/utils/motion"

/**
 * `v-inview` (landing /consultoria-seo): marca o elemento com
 * `data-inview="out"` e troca para `"in"` quando ele entra na tela (uma vez).
 * O CSS de cada seção define os dois estados.
 *
 * O HTML do servidor sai sem o atributo, que é o estado final: sem JS, com
 * menos movimento ou em qualquer falha, o conteúdo aparece completo. O que já
 * está na tela ao montar também fica no estado final, sem piscar.
 */
const observers = new WeakMap<HTMLElement, IntersectionObserver>()

export const vInview: Directive<HTMLElement, number | undefined> = {
  mounted(el, binding) {
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) return

    // Só anima o que ainda está abaixo da tela (o que está nela ou acima, por
    // uma rolagem restaurada, fica como veio do servidor)
    if (el.getBoundingClientRect().top < window.innerHeight) return

    // O estado inicial entra sem transição (senão o conteúdo "sairia" com
    // fade); o atributo de init desliga as transições por um quadro.
    el.dataset.inviewInit = ""
    el.dataset.inview = "out"
    void el.offsetWidth
    requestAnimationFrame(() => delete el.dataset.inviewInit)
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        el.dataset.inview = "in"
        observer.disconnect()
      },
      // Por padrão dispara com o elemento 25% dentro da tela
      { threshold: binding.value ?? 0.25 },
    )
    observer.observe(el)
    observers.set(el, observer)
  },

  unmounted(el) {
    observers.get(el)?.disconnect()
    observers.delete(el)
  },
}
