import type { Ref } from "vue"
import { loadMotion, prefersReducedMotion, type Motion } from "~/utils/motion"

/**
 * Animações GSAP da landing /consultoria-seo. Cada seção chama
 * `useLandingMotion(root, setup)` e cria seus tweens dentro de `setup`.
 *
 * Diferente do `v-reveal` do resto do site, nada sai escondido do servidor:
 * o HTML é o estado final e só o que está abaixo da dobra no momento da
 * montagem recebe o estado inicial (`below`). Assim o hero e um reload no
 * meio da página nunca piscam, e no 3G nada depende do JS para aparecer.
 *
 * Tudo roda dentro de um `gsap.matchMedia()` com escopo na seção: com menos
 * movimento nada é criado, e trocar a preferência (ou cruzar o `lg`) com a
 * página aberta reverte tudo e roda `setup` de novo. No unmount, `revert()`
 * mata tweens e ScrollTriggers e limpa os estilos inline.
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
  /**
   * Um gatilho só para todos os alvos (entram juntos, escalonados). Sem ele,
   * `ScrollTrigger.batch`: cada um entra quando chega na tela, e os que
   * chegam juntos (uma linha de cards) se escalonam entre si.
   */
  trigger?: Element
}

export interface LandingMotion extends Motion {
  root: HTMLElement
  isDesktop: boolean
  /** Elementos do escopo da seção, em ordem de documento */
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
            // Falha no meio da montagem: reverte o que já foi criado (fora
            // desta chamada) e o conteúdo fica no estado final do servidor.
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
