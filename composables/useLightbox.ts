/** Estado compartilhado do lightbox; quem renderiza é o `<BaseLightbox />`, um por página. */
export type LightboxImage = {
  src: string
  alt: string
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
