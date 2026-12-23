import type { Directive } from "vue"
import { introSettled } from "~/utils/landingIntro"
import { prefersReducedMotion } from "~/utils/motion"

/**
 * `v-inview` (landing /consultoria-seo): marca o elemento com
 * `data-inview="out"` e troca para `"in"` quando ele entra na tela (uma vez).
 * O CSS de cada seção define os dois estados.
 *
 * O valor é o threshold (padrão 0.25) ou `{ threshold, rootMargin, pending }`:
 * em seções que podem ser mais altas que a tela, use um rootMargin (um
 * threshold alto nunca seria atingido).
 *
 * Sem `pending`, o HTML do servidor sai sem o atributo, que é o estado final:
 * sem JS, com menos movimento ou em qualquer falha, o conteúdo aparece
 * completo, e o que já está na tela ao montar fica parado, sem piscar.
 *
 * Com `pending: true` (o que pode aparecer logo abaixo do hero, no celular), o
 * servidor marca `"pending"`: o CSS da seção dá a ele o mesmo visual de
 * `"out"`, só com `html.js`, e um failsafe (animação CSS no próprio elemento,
 * ver Problems.vue) mostra tudo se o JS não chegar. Ao montar, o JS troca para
 * `"out"` (sem failsafe, senão ele completaria o estado antes da rolagem). Se
 * o elemento estiver na tela, entra como o último passo da entrada do hero
 * (`introSettled`), em vez de ficar parado.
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
      // Já na tela: o pendente entra depois do hero; o resto fica como veio
      // do servidor
      if (pending) {
        introSettled().then(() => {
          el.dataset.inview = "in"
        })
      }
      return
    }

    // Abaixo da tela. O estado inicial entra sem transição (senão o conteúdo
    // "sairia" com fade); o atributo de init desliga as transições por um
    // quadro. O pendente já está em "out" desde o servidor.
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
