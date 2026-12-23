import type { SplitText as SplitTextInstance } from "gsap/SplitText"
import { fontsReady, loadMotion, prefersReducedMotion } from "~/utils/motion"

/**
 * Entrada da primeira dobra das landing pages (header + hero), numa única
 * timeline do GSAP, para as peças se encaixarem umas nas outras.
 *
 * Cada peça é marcada no template com `data-intro="<papel>"`:
 *   - `drop`: itens do header, descem de cima e aparecem.
 *   - `field`: o campo de busca com o H1. Abre por `clip-path` da esquerda
 *     para a direita (a barra "se desenha") e as linhas do H1 sobem de dentro
 *     de uma máscara, uma a uma; o cursor vem junto com a última. Custo: o H1
 *     é o LCP e passa a ser pintado só quando o GSAP chega (ver CLAUDE.md).
 *   - `wipe`: o quadro da foto. Abre por `clip-path` de cima para baixo
 *     (como a foto da home) enquanto a imagem dentro dele desfaz um zoom.
 *     Espera a imagem decodificar, para o wipe não revelar a caixa vazia.
 *   - `rise`: textos de apoio e CTA, sobem e aparecem, na ordem visual.
 *
 * O estado inicial vem do CSS do layout (só com `html.js` e movimento
 * permitido, com failsafe de 3s), então nada pisca antes do JS. Aqui o GSAP
 * assume esse mesmo estado e remove o atributo na mesma tarefa.
 *
 * No celular a timeline roda mais rápido (`MOBILE_SPEED`). Quem precisa entrar
 * depois do hero (o que já está na tela abaixo dele, via `v-inview`) espera
 * `introSettled()`.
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

/**
 * Resolve quando a entrada do hero chega ao fim dos textos de apoio (ou
 * quando ela não vai rodar). Com teto, para nada ficar preso esperando.
 */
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
  // Sem entrada animada: mostra tudo e libera quem espera por ela
  const release = () => {
    unmark()
    markSettled()
  }
  if (prefersReducedMotion() || !pieces.length) return release()

  try {
    const { gsap, SplitText } = await loadMotion()
    // Fonte final antes de medir e animar (o texto não muda de largura no meio)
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
      // Linhas do H1 em máscaras (com a fonte final já medida). A folga
      // embaixo da máscara não corta as descendentes (g, ç) do leading 0.95.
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

      // A foto entra na sua vez, mas só depois de decodificada.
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

    // As linhas do H1 continuam divididas depois da entrada (o SplitText põe
    // `aria-label` no H1, então leitores de tela leem a frase inteira).
    // Desfazer a divisão no fim criaria texto novo e o navegador mediria o
    // LCP de novo, no fim da animação. Só desfaz se a largura mudar, porque
    // aí as linhas precisam quebrar de novo.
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
    // Qualquer falha no GSAP não pode deixar o conteúdo escondido.
    release()
  }
}
