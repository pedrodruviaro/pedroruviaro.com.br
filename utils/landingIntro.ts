import type { SplitText as SplitTextInstance } from "gsap/SplitText"
import { fontsReady, loadMotion, prefersReducedMotion } from "~/utils/motion"

/**
 * Entrada da primeira dobra das landings (header + hero). Papéis do `data-intro`:
 *   - `drop`: itens do header, descem.
 *   - `field`: campo com o H1, abre por `clip-path` e as linhas sobem de máscaras.
 *     Custo: o H1 é o LCP e passa a esperar o GSAP (ver CLAUDE.md).
 *   - `wipe`: foto, abre por `clip-path` depois de decodificada.
 *   - `rise`: textos de apoio e CTA, sobem.
 *
 * O estado inicial vem do CSS de layouts/landing.vue, com failsafe de 3s.
 */
const CLIP_CLOSED = "polygon(0 0, 100% 0, 100% 0, 0 0)"
const CLIP_OPEN = "polygon(0 0, 100% 0, 100% 100%, 0 100%)"
const FIELD_CLOSED = "inset(0% 100% 0% 0%)"
const FIELD_OPEN = "inset(0% 0% 0% 0%)"
/** Velocidade da entrada abaixo do `md` (a tela é menor, a espera pesa mais) */
const MOBILE_SPEED = 1.5
/** Ponto da timeline (antes da velocidade) em que o resto da tela pode entrar */
const SETTLE_AT = 1.2

let markSettled: () => void = () => {}
const settled = new Promise<void>((resolve) => {
  markSettled = resolve
})

/** Resolve no fim da entrada do hero (ou se ela não rodar), com teto de tempo. */
export const introSettled = (): Promise<unknown> =>
  Promise.race([settled, new Promise((resolve) => setTimeout(resolve, 4000))])

/** Decodificação da imagem com teto: uma foto lenta não segura a entrada. */
const imageReady = (img: HTMLImageElement | null): Promise<unknown> => {
  if (!img || (img.complete && img.naturalWidth > 0)) return Promise.resolve()
  return Promise.race([
    img.decode().catch(() => {}),
    new Promise((resolve) => setTimeout(resolve, 1500)),
  ])
}

/** Ordem de leitura na tela (no celular o grid inverte a ordem do DOM). */
const byVisualOrder = (a: HTMLElement, b: HTMLElement) => {
  const ra = a.getBoundingClientRect()
  const rb = b.getBoundingClientRect()
  return Math.abs(ra.top - rb.top) > 8 ? ra.top - rb.top : ra.left - rb.left
}

export async function playLandingIntro(
  root: HTMLElement,
): Promise<(() => void) | undefined> {
  const pieces = Array.from(root.querySelectorAll<HTMLElement>("[data-intro]"))
  const unmark = () => pieces.forEach((el) => el.removeAttribute("data-intro"))
  const release = () => {
    unmark()
    markSettled()
  }
  if (prefersReducedMotion() || !pieces.length) return release()

  try {
    const { gsap, SplitText } = await loadMotion()
    await fontsReady()
    if (!root.isConnected) return release()

    // Se o failsafe do CSS já mostrou tudo (JS muito lento), não esconde de novo.
    const hidden = pieces.find((el) => /drop|rise/.test(el.dataset.intro ?? ""))
    if (hidden && getComputedStyle(hidden).opacity !== "0") return release()

    const role = (name: string) =>
      pieces.filter((el) => el.dataset.intro === name)
    const drop = role("drop")
    const field = role("field")
    const headings = field
      .map((el) => el.querySelector<HTMLElement>("h1"))
      .filter((h): h is HTMLElement => Boolean(h))
    const rise = role("rise").sort(byVisualOrder)
    const wipe = role("wipe")
    const media = wipe
      .map((el) => el.querySelector<HTMLImageElement>("img"))
      .filter((img): img is HTMLImageElement => Boolean(img))
    const photosReady = Promise.all(media.map(imageReady))

    let splits: SplitTextInstance[] = []
    const ctx = gsap.context(() => {
      // Mesmo estado inicial do CSS (os valores precisam bater com o layout)
      gsap.set(drop, { opacity: 0, y: -24 })
      gsap.set(field, { clipPath: FIELD_CLOSED })
      // A folga embaixo da máscara não corta as descendentes (g, ç)
      splits = headings.map((h) =>
        SplitText.create(h, { type: "lines", mask: "lines" }),
      )
      const lines = splits.flatMap((split) => split.lines)
      gsap.set(splits.flatMap((split) => split.masks), {
        paddingBottom: "0.14em",
        marginBottom: "-0.14em",
      })
      gsap.set(lines, { yPercent: 110 })
      gsap.set(rise, { opacity: 0, y: 28 })
      gsap.set(wipe, { clipPath: CLIP_CLOSED })
      gsap.set(media, { scale: 1.3, transformOrigin: "50% 30%" })
      unmark()

      const speed = window.matchMedia("(max-width: 767px)").matches
        ? MOBILE_SPEED
        : 1
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } })
      tl.timeScale(speed)
      tl.call(markSettled, [], SETTLE_AT)

      tl.to(drop, {
        opacity: 1,
        y: 0,
        duration: 1.1,
        stagger: 0.08,
        clearProps: "opacity,transform",
      })
        .to(
          field,
          {
            clipPath: FIELD_OPEN,
            duration: 1.1,
            ease: "power4.inOut",
            clearProps: "clipPath",
          },
          0.05,
        )
        .to(
          lines,
          {
            yPercent: 0,
            duration: 1.2,
            stagger: 0.1,
            clearProps: "transform",
          },
          0.35,
        )
        .to(
          rise,
          {
            opacity: 1,
            y: 0,
            duration: 1.1,
            stagger: 0.12,
            clearProps: "opacity,transform",
          },
          1,
        )

      tl.add(() => {
        photosReady.then(() => {
          if (!root.isConnected) return
          ctx.add(() => {
            gsap.to(wipe, {
              clipPath: CLIP_OPEN,
              duration: 1.3 / speed,
              ease: "power3.inOut",
              clearProps: "clipPath",
            })
            gsap.to(media, {
              scale: 1,
              duration: 1.8 / speed,
              ease: "expo.out",
              clearProps: "transform",
            })
          })
        })
      }, 0.7)
    })

    // As linhas continuam divididas: desfazer o SplitText criaria texto novo e o LCP
    // seria medido de novo. Só desfaz se a largura mudar.
    const startWidth = window.innerWidth
    const onResize = () => {
      if (window.innerWidth === startWidth) return
      window.removeEventListener("resize", onResize)
      splits.forEach((split) => split.revert())
    }
    window.addEventListener("resize", onResize)

    return () => {
      window.removeEventListener("resize", onResize)
      ctx.revert()
    }
  } catch {
    release()
  }
}
