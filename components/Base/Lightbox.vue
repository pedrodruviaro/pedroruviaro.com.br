<script setup lang="ts">
/**
 * Visualizador de imagem em tela cheia, controlado pelo `useLightbox()`.
 *
 * Fica montado uma única vez por página; qualquer bloco abre chamando
 * `open()` do composable. A imagem não ocupa a largura toda da tela: ela é
 * limitada a uma coluna central e a rolagem vertical mostra a página inteira,
 * que é o caso das landing pages.
 */
const { image, isOpen, close } = useLightbox()

const closeButton = ref<HTMLButtonElement | null>(null)
const scrollArea = ref<HTMLElement | null>(null)

onKeyStroke("Escape", () => {
  if (isOpen.value) close()
})

// Trava a rolagem do fundo enquanto o visualizador está aberto.
const locked = useScrollLock(import.meta.client ? document.body : null)

watch(isOpen, async (open) => {
  locked.value = open
  if (!open) return

  await nextTick()
  scrollArea.value?.scrollTo({ top: 0 })
  closeButton.value?.focus()
})

onBeforeUnmount(() => {
  locked.value = false
})
</script>

<template>
  <Teleport to="body">
    <Transition name="lightbox">
      <div
        v-if="isOpen && image"
        ref="scrollArea"
        class="fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-bg/95"
        role="dialog"
        aria-modal="true"
        :aria-label="image.title || image.alt"
        @click.self="close"
      >
        <div
          class="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-border/60 bg-bg/90 px-4 py-3 backdrop-blur dark:border-border/15 lg:px-6"
        >
          <p class="min-w-0 truncate text-sm font-medium text-text">
            {{ image.title }}
          </p>

          <button
            ref="closeButton"
            type="button"
            class="inline-flex shrink-0 items-center gap-2 rounded-full border border-border/60 bg-surface/60 px-4 py-2 text-sm font-medium text-text-muted transition-colors duration-200 hover:border-brand/40 hover:text-text dark:border-border/10"
            @click="close"
          >
            Fechar
            <span aria-hidden="true">✕</span>
          </button>
        </div>

        <!-- O clique na área ao redor da imagem também fecha. -->
        <div class="px-4 py-6 lg:py-10" @click.self="close">
          <img
            :src="image.src"
            :alt="image.alt"
            class="mx-auto block w-full max-w-5xl rounded-xl border border-border/60 dark:border-border/15"
          />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.lightbox-enter-active,
.lightbox-leave-active {
  transition: opacity 0.2s ease;
}

.lightbox-enter-from,
.lightbox-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .lightbox-enter-active,
  .lightbox-leave-active {
    transition: none;
  }
}
</style>
