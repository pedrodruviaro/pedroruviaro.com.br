/** Só no navegador, em chunk separado: o servidor nunca importa o GSAP. */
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

export interface SvgMotion {
  DrawSVGPlugin: typeof import("gsap/DrawSVGPlugin").DrawSVGPlugin
  MorphSVGPlugin: typeof import("gsap/MorphSVGPlugin").MorphSVGPlugin
}

let svgMotion: Promise<SvgMotion> | null = null

/** Chunk à parte: só a landing usa DrawSVG e MorphSVG. */
export function loadSvgMotion(): Promise<SvgMotion> {
  svgMotion ??= (async () => {
    const [{ gsap }, { DrawSVGPlugin }, { MorphSVGPlugin }] = await Promise.all([
      loadMotion(),
      import("gsap/DrawSVGPlugin"),
      import("gsap/MorphSVGPlugin"),
    ])
    gsap.registerPlugin(DrawSVGPlugin, MorphSVGPlugin)
    return { DrawSVGPlugin, MorphSVGPlugin }
  })()
  return svgMotion
}

/** Com teto: uma fonte lenta não pode segurar a entrada da página. */
export const fontsReady = (): Promise<unknown> =>
  Promise.race([
    document.fonts.ready,
    new Promise((resolve) => setTimeout(resolve, 1500)),
  ])

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches
