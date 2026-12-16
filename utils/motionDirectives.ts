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
  /** Deslocamento vertical inicial, em px */
  y?: number
  delay?: number
  stagger?: number
}

const revealAttr = (options?: RevealOptions) =>
  options?.group ? "data-reveal-group" : "data-reveal"

/**
 * `v-reveal`: o elemento (ou, com `group`, cada filho) sobe e aparece ao
 * entrar na viewport. O servidor marca o elemento como `pending`; o CSS o
 * esconde só quando o JS está ativo e o usuário não pediu menos movimento, e
 * esta diretiva assume o estado inicial e libera o atributo.
 */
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

      // Na carga, tudo que já está na tela espera a fonte final: assim o hero
      // (que também espera) e os reveals começam juntos, na ordem dos delays,
      // e nada aparece antes do título.
      await fontsReady()
      if (!el.isConnected) return

      // `batch` agrupa o que entra junto (uma linha de cards, por exemplo)
      // e escalona só esse grupo; listas longas animam aos poucos ao rolar.
      // O `delay` vale só para quem já está na tela ao montar (é o que
      // sequencia a entrada); quem aparece ao rolar anima sem atraso.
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
      // Qualquer falha no GSAP não pode deixar o conteúdo escondido.
      el.removeAttribute(attr)
    }
  },

  unmounted: teardown,
}

/**
 * `v-clip`: o elemento é revelado por um `clip-path` que se abre de cima para
 * baixo ao entrar na tela (uma vez). Mesmo esquema do `v-reveal`: o servidor
 * marca `data-clip="pending"` e o CSS só recorta com JS ativo e movimento
 * permitido (main.css). Os dois polígonos têm 4 pontos para interpolar.
 */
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
        // Espera a foto estar bem dentro da tela (topo a 75% da viewport);
        // o padrão `top bottom` disparava assim que ela encostava na borda.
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

/**
 * `v-parallax`: a imagem desliza devagar dentro do próprio quadro enquanto
 * a página rola. O pai precisa ter `overflow-hidden`.
 */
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

/**
 * `v-magnetic`: o botão é levemente atraído pelo ponteiro. Só em dispositivos
 * com mouse e sem preferência por menos movimento. `v-magnetic="false"`
 * desliga (ex.: botões de largura total).
 */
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
