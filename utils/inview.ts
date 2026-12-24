import type { Directive } from "vue"
import { introSettled } from "~/utils/landingIntro"
import { prefersReducedMotion } from "~/utils/motion"

/**
 * `v-inview`: troca `data-inview` de `"out"` para `"in"` ao entrar na tela (uma vez).
 * O valor é o threshold (padrão 0.25) ou `{ threshold, rootMargin, pending }`; em
 * seções mais altas que a tela use rootMargin, pois um threshold alto nunca é atingido.
 *
 * Sem `pending`, o servidor não marca nada: sem JS o conteúdo aparece completo. Com
 * `pending` (o que pode estar logo abaixo do hero), ele já sai escondido, com failsafe
 * em CSS, e entra depois do hero (`introSettled`).
 */
const observers = new WeakMap<HTMLElement, IntersectionObserver>()

type InviewOptions =
  | number
  | { threshold?: number; rootMargin?: string; pending?: boolean }

const isPending = (value: InviewOptions | undefined) =>
  typeof value === "object" && !!value.pending

export const vInview: Directive<HTMLElement, InviewOptions | undefined> = {
  getSSRProps: (binding) =>
    isPending(binding.value) ? { "data-inview": "pending" } : {},

  created(el, binding) {
    // Navegação no cliente: não passou pelo SSR, então marca aqui.
    if (
      isPending(binding.value) &&
      !el.hasAttribute("data-inview") &&
      !prefersReducedMotion()
    ) {
      el.dataset.inview = "out"
    }
  },

  mounted(el, binding) {
    const pending = isPending(binding.value)
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      if (pending) el.dataset.inview = "in"
      return
    }

    if (el.dataset.inview === "pending") {
      // JS chegou depois do failsafe: o elemento já está completo na tela e
      // não pode voltar a se esconder.
      if (el.getAnimations().some((a) => a.playState === "finished")) {
        el.dataset.inview = "in"
        return
      }
      el.dataset.inview = "out"
    }

    if (el.getBoundingClientRect().top < window.innerHeight) {
      if (pending) {
        introSettled().then(() => {
          el.dataset.inview = "in"
        })
      }
      return
    }

    // Estado inicial sem transição, senão o conteúdo "sairia" com fade
    if (!pending) {
      el.dataset.inviewInit = ""
      el.dataset.inview = "out"
      void el.offsetWidth
      requestAnimationFrame(() => delete el.dataset.inviewInit)
    }

    const { pending: _, ...options } =
      typeof binding.value === "object" ? binding.value : {}
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        el.dataset.inview = "in"
        observer.disconnect()
      },
      typeof binding.value === "object"
        ? { threshold: 0, ...options }
        : { threshold: binding.value ?? 0.25 },
    )
    observer.observe(el)
    observers.set(el, observer)
  },

  unmounted(el) {
    observers.get(el)?.disconnect()
    observers.delete(el)
  },
}
