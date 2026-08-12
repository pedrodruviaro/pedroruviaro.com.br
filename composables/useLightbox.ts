/**
 * Estado compartilhado do visualizador de imagem em tela cheia.
 *
 * Qualquer bloco da página pode chamar `open()` com uma imagem; quem renderiza
 * é o `<BaseLightbox />`, montado uma única vez na página. Hoje só a grade de
 * landing pages usa, mas a ideia é reaproveitar nos outros blocos.
 *
 * ```ts
 * const { open } = useLightbox()
 * open({ src: "/images/foo.webp", alt: "…", title: "Foo" })
 * ```
 */
export type LightboxImage = {
  src: string
  alt: string
  /** Rótulo mostrado no topo do visualizador */
  title?: string
}

export const useLightbox = () => {
  const image = useState<LightboxImage | null>("lightbox-image", () => null)

  const isOpen = computed(() => image.value !== null)

  const open = (next: LightboxImage) => {
    image.value = next
  }

  const close = () => {
    image.value = null
  }

  return { image, isOpen, open, close }
}
