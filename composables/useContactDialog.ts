/**
 * Estado compartilhado do formulário de contato.
 *
 * Quem renderiza é o `<ContactDialog />`, montado uma única vez no rodapé.
 * Qualquer bloco da página pode abrir o formulário chamando `open()`:
 *
 * ```ts
 * const { open } = useContactDialog()
 * open()
 * ```
 */
export const useContactDialog = () => {
  const isOpen = useState<boolean>("contact-dialog", () => false)

  const open = () => {
    isOpen.value = true
  }

  const close = () => {
    isOpen.value = false
  }

  return { isOpen, open, close }
}
