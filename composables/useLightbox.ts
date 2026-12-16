/**
 * Estado compartilhado do visualizador de imagem em tela cheia.
 *
 * Qualquer bloco da página pode chamar `open()` com uma imagem; quem renderiza
 * é o `<BaseLightbox />`, montado uma única vez na página. Hoje quem usa é o
 * bento grid da página de cada projeto (`<PortfolioBento />`).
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
