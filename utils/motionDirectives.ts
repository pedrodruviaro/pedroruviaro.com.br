import type { Directive } from "vue"
import { fontsReady, loadMotion, prefersReducedMotion } from "~/utils/motion"

const cleanups = new WeakMap<HTMLElement, () => void>()
const teardown = (el: HTMLElement) => {
  cleanups.get(el)?.()
  cleanups.delete(el)
}

export interface RevealOptions {
  /** Anima os filhos diretos, um por um conforme entram na tela */
  group?: boolean
  y?: number
  delay?: number
  stagger?: number
}

const revealAttr = (options?: RevealOptions) =>
  options?.group ? "data-reveal-group" : "data-reveal"

/** O servidor marca `pending` e o CSS esconde; a diretiva assume e libera o atributo. */
export const vReveal: Directive<HTMLElement, RevealOptions | undefined> = {
  getSSRProps: (binding) => ({ [revealAttr(binding.value)]: "pending" }),

  created(el, binding) {
    // Navegação no cliente: não passou pelo SSR, então marca aqui.
    if (!el.hasAttribute(revealAttr(binding.value)) && !prefersReducedMotion()) {
      el.setAttribute(revealAttr(binding.value), "pending")
    }
  },

  async mounted(el, binding) {
    const attr = revealAttr(binding.value)
    if (prefersReducedMotion()) return el.removeAttribute(attr)

    try {
      const { gsap, ScrollTrigger } = await loadMotion()
      if (!el.isConnected) return

      const { group = false, y = 32, delay = 0, stagger = 0.09 } =
        binding.value ?? {}
      const targets = group ? (Array.from(el.children) as HTMLElement[]) : [el]
      if (!targets.length) return el.removeAttribute(attr)

      gsap.set(targets, { opacity: 0, y })
      el.removeAttribute(attr)

      // Espera a fonte, como o hero, para começarem juntos na ordem dos delays
      await fontsReady()
      if (!el.isConnected) return

      // O `delay` só vale para quem já está na tela ao montar
      const createdAt = performance.now()
      const triggers = ScrollTrigger.batch(targets, {
        start: "top 90%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.9,
            delay: performance.now() - createdAt < 600 ? delay : 0,
            stagger,
            ease: "power3.out",
            overwrite: true,
            clearProps: "opacity,transform",
          }),
      })

      cleanups.set(el, () => {
        triggers.forEach((trigger) => trigger.kill())
        gsap.killTweensOf(targets)
        gsap.set(targets, { clearProps: "opacity,transform" })
      })
    } catch {
      el.removeAttribute(attr)
    }
  },

  unmounted: teardown,
}

/** Mesmo esquema do `v-reveal`. Os dois polígonos têm 4 pontos para interpolar. */
const CLIP_CLOSED = "polygon(0 0, 100% 0, 100% 0, 0 0)"
const CLIP_OPEN = "polygon(0 0, 100% 0, 100% 100%, 0 100%)"

export const vClip: Directive<HTMLElement> = {
  getSSRProps: () => ({ "data-clip": "pending" }),

  created(el) {
    if (!el.hasAttribute("data-clip") && !prefersReducedMotion()) {
      el.setAttribute("data-clip", "pending")
    }
  },

  async mounted(el) {
    if (prefersReducedMotion()) return el.removeAttribute("data-clip")

    try {
      const { gsap } = await loadMotion()
      if (!el.isConnected) return

      gsap.set(el, { clipPath: CLIP_CLOSED })
      el.removeAttribute("data-clip")

      const tween = gsap.to(el, {
        clipPath: CLIP_OPEN,
        duration: 1.2,
        ease: "power3.inOut",
        // O padrão `top bottom` disparava assim que a foto encostava na borda
        scrollTrigger: { trigger: el, start: "top 75%" },
        clearProps: "clipPath",
      })
      cleanups.set(el, () => {
        tween.scrollTrigger?.kill()
        tween.kill()
        gsap.set(el, { clearProps: "clipPath" })
      })
    } catch {
      el.removeAttribute("data-clip")
    }
  },

  unmounted: teardown,
}

/** O pai precisa ter `overflow-hidden`. */
export const vParallax: Directive<HTMLElement, number | undefined> = {
  async mounted(el, binding) {
    if (prefersReducedMotion()) return

    try {
      const { gsap } = await loadMotion()
      if (!el.isConnected) return

      const amount = binding.value ?? 8
      const scale = 1 + amount / 40
      const tween = gsap.fromTo(
        el,
        { yPercent: -amount, scale },
        {
          yPercent: amount,
          scale,
          ease: "none",
          scrollTrigger: {
            trigger: el.parentElement ?? el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      )
      cleanups.set(el, () => {
        tween.scrollTrigger?.kill()
        tween.kill()
        gsap.set(el, { clearProps: "transform" })
      })
    } catch {
      // sem parallax, a imagem fica parada: tudo bem
    }
  },

  unmounted: teardown,
}

/** Só com mouse; `v-magnetic="false"` desliga. */
export const vMagnetic: Directive<HTMLElement, boolean | undefined> = {
  async mounted(el, binding) {
    if (binding.value === false || prefersReducedMotion()) return
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return

    try {
      const { gsap } = await loadMotion()
      if (!el.isConnected) return

      const options = { duration: 0.7, ease: "elastic.out(1, 0.45)" }
      const moveX = gsap.quickTo(el, "x", options)
      const moveY = gsap.quickTo(el, "y", options)

      const onMove = (event: PointerEvent) => {
        const rect = el.getBoundingClientRect()
        moveX((event.clientX - (rect.left + rect.width / 2)) * 0.22)
        moveY((event.clientY - (rect.top + rect.height / 2)) * 0.3)
      }
      const onLeave = () => {
        moveX(0)
        moveY(0)
      }

      el.addEventListener("pointermove", onMove)
      el.addEventListener("pointerleave", onLeave)
      cleanups.set(el, () => {
        el.removeEventListener("pointermove", onMove)
        el.removeEventListener("pointerleave", onLeave)
        gsap.set(el, { clearProps: "transform" })
      })
    } catch {
      // sem efeito magnético: tudo bem
    }
  },

  unmounted: teardown,
}
