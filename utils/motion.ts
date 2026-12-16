/**
 * Base do sistema de animação (GSAP).
 *
 * O GSAP só é carregado no navegador e em um chunk separado: o servidor
 * nunca o importa, e o HTML renderizado já traz todo o conteúdo visível (as
 * diretivas só o escondem via CSS enquanto o JS não chega; ver main.css).
 * Tudo que anima deve passar por `loadMotion()` e respeitar
 * `prefersReducedMotion()`.
 */
import type { gsap as Gsap } from "gsap"
import type { ScrollTrigger as ScrollTriggerType } from "gsap/ScrollTrigger"
import type { SplitText as SplitTextType } from "gsap/SplitText"

export interface Motion {
  gsap: typeof Gsap
  ScrollTrigger: typeof ScrollTriggerType
  SplitText: typeof SplitTextType
}

let motion: Promise<Motion> | null = null

export function loadMotion(): Promise<Motion> {
  motion ??= (async () => {
    const [{ gsap }, { ScrollTrigger }, { SplitText }] = await Promise.all([
      import("gsap"),
      import("gsap/ScrollTrigger"),
      import("gsap/SplitText"),
    ])
    gsap.registerPlugin(ScrollTrigger, SplitText)
    // A barra de endereço do mobile muda a altura da viewport ao rolar: sem
    // isso o ScrollTrigger recalcularia tudo a cada gesto.
    ScrollTrigger.config({ ignoreMobileResize: true })
    return { gsap, ScrollTrigger, SplitText }
  })()
  return motion
}

/**
 * Espera a fonte final (para o texto não mudar de largura no meio da
 * animação), com teto: uma fonte lenta não pode segurar a entrada da página.
 */
export const fontsReady = (): Promise<unknown> =>
  Promise.race([
    document.fonts.ready,
    new Promise((resolve) => setTimeout(resolve, 1500)),
  ])

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches
