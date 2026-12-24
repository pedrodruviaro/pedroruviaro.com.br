import type { Ref } from "vue"
import { loadMotion, prefersReducedMotion, type Motion } from "~/utils/motion"

/**
 * O HTML do servidor é o estado final: só o que está abaixo da dobra na montagem
 * recebe estado inicial, para nada piscar nem depender do JS. Trocar a preferência
 * de movimento (ou cruzar o `lg`) reverte tudo e roda `setup` de novo.
 */

/** Mesmas curvas das transições CSS da landing */
export const EASE_OUT = "power4.out" // cubic-bezier(0.22, 1, 0.36, 1)
export const EASE_IN_OUT = "power2.inOut" // cubic-bezier(0.65, 0, 0.35, 1)
export const DURATION = 0.8
export const RISE = 24
export const STAGGER = 0.08

type Targets = Element | Element[] | NodeListOf<Element> | null | undefined

export interface RevealUpOptions {
  stagger?: number
  /** `start` do ScrollTrigger (padrão `top 85%`) */
  start?: string
  duration?: number
  /** Um gatilho para todos os alvos. Sem ele, cada um entra ao chegar na tela (`batch`). */
  trigger?: Element
}

export interface LandingMotion extends Motion {
  root: HTMLElement
  isDesktop: boolean
  q: <T extends Element = HTMLElement>(selector: string) => T[]
  /** Está abaixo da tela agora? Só esses recebem estado inicial. */
  below: (el: Element) => boolean
  /** Sobe e aparece ao entrar na tela (uma vez). Ignora o que não está abaixo da dobra. */
  revealUp: (targets: Targets, options?: RevealUpOptions) => void
}

export function useLandingMotion(
  root: Ref<HTMLElement | undefined>,
  setup: (motion: LandingMotion) => void | (() => void),
) {
  let mm: ReturnType<Motion["gsap"]["matchMedia"]> | undefined
  let disposed = false

  onMounted(async () => {
    if (prefersReducedMotion()) return

    try {
      const motion = await loadMotion()
      const el = root.value
      if (disposed || !el?.isConnected) return

      const { gsap, ScrollTrigger } = motion
      mm = gsap.matchMedia(el)

      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          desktop: "(min-width: 1024px)",
        },
        (context) => {
          const conditions = context.conditions as Record<string, boolean>
          if (!conditions.motion) return

          const tracked: Element[] = []
          const below = (target: Element) =>
            target.getBoundingClientRect().top >= window.innerHeight

          const revealUp: LandingMotion["revealUp"] = (targets, options = {}) => {
            const {
              stagger = STAGGER,
              start = "top 85%",
              duration = DURATION,
              trigger,
            } = options
            const list = (
              targets instanceof Element ? [targets] : Array.from(targets ?? [])
            ).filter(below)
            if (!list.length) return
            tracked.push(...list)

            gsap.set(list, { opacity: 0, y: RISE })
            const vars = {
              opacity: 1,
              y: 0,
              duration,
              stagger,
              ease: EASE_OUT,
              overwrite: true,
              clearProps: "opacity,transform",
            }

            if (trigger) {
              gsap.to(list, { ...vars, scrollTrigger: { trigger, start, once: true } })
            } else {
              ScrollTrigger.batch(list, {
                start,
                once: true,
                onEnter: (batch) => gsap.to(batch, vars),
              })
            }
          }

          let cleanup: void | (() => void)
          try {
            cleanup = setup({
              ...motion,
              root: el,
              isDesktop: !!conditions.desktop,
              q: (selector) => Array.from(el.querySelectorAll(selector)),
              below,
              revealUp,
            })
          } catch {
            // Falha na montagem: reverte o que já foi criado
            queueMicrotask(() => mm?.revert())
          }

          // Matar um tween ainda não iniciado (gatilho único) impede o revert de
          // desfazer o `set` inicial: limpa à mão para nada ficar escondido.
          // Sem alvos (seção que não usa revealUp), não chama: o GSAP avisa
          // "target not found" com uma lista vazia.
          return () => {
            if (tracked.length) {
              gsap.killTweensOf(tracked)
              gsap.set(tracked, { clearProps: "opacity,transform" })
            }
            cleanup?.()
          }
        },
      )
    } catch {
      mm?.revert()
    }
  })

  onBeforeUnmount(() => {
    disposed = true
    mm?.revert()
  })
}
