<script setup lang="ts">
/**
 * Modal do formulário de contato, controlado pelo `useContactDialog()`.
 *
 * Fica montado uma única vez, dentro do rodapé, e qualquer bloco pode abrir
 * chamando `open()` do composable. Segue o mesmo padrão do `<BaseLightbox />`:
 * Teleport para o body, trava a rolagem do fundo, fecha no Esc e no clique
 * fora do cartão.
 */
const { isOpen, close, status } = useContactDialog()

onKeyStroke("Escape", () => {
  if (isOpen.value) close()
})

const locked = useScrollLock(import.meta.client ? document.body : null)

watch(isOpen, (open) => {
  locked.value = open
})

onBeforeUnmount(() => {
  locked.value = false
})
</script>

<template>
  <Teleport to="body">
    <Transition name="contact">
      <div
        v-if="isOpen"
        class="fixed inset-0 z-50 flex items-end justify-center overflow-y-auto overscroll-contain bg-bg/80 p-4 backdrop-blur-sm sm:items-center"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contato-titulo"
        @click.self="close"
      >
        <div class="w-full max-w-lg rounded-lg border border-brand bg-surface p-6 shadow-lg lg:p-10">
          <div class="flex items-start justify-between gap-4">
            <div v-if="status !== 'success'">
              <BaseTitle
                id="contato-titulo"
                as="h2"
                size="md"
                label="Vamos conversar"
              />

              <p class="mt-2 text-sm text-text-muted">
                Preencha os campos abaixo e eu respondo por email.
              </p>
            </div>

            <button
              type="button"
              aria-label="Fechar"
              class="grid h-9 w-9 shrink-0 place-items-center rounded border border-border/20 text-text-muted transition-colors duration-200 hover:border-brand hover:text-text"
              @click="close"
            >
              <span aria-hidden="true">✕</span>
            </button>
          </div>

          <ContactForm class="mt-7" />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.contact-enter-active,
.contact-leave-active {
  transition: opacity 0.2s ease;
}

.contact-enter-from,
.contact-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .contact-enter-active,
  .contact-leave-active {
    transition: none;
  }
}
</style>
