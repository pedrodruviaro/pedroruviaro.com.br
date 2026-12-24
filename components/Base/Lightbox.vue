<script setup lang="ts">
/** Montado uma vez por página e aberto pelo `open()` do `useLightbox()`. */
const { image, isOpen, close } = useLightbox()

const closeButton = ref<HTMLButtonElement | null>(null)
const scrollArea = ref<HTMLElement | null>(null)

onKeyStroke("Escape", () => {
  if (isOpen.value) close()
})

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
          class="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-border/20 bg-bg/90 px-4 py-3 backdrop-blur lg:px-6"
        >
          <p class="microcopy min-w-0 truncate text-text">
            {{ image.title }}
          </p>

          <button
            ref="closeButton"
            type="button"
            class="microcopy inline-flex shrink-0 items-center gap-2 rounded bg-text px-4 py-2 text-bg transition-colors duration-200 hover:bg-accent"
            @click="close"
          >
            Fechar
            <span aria-hidden="true">✕</span>
          </button>
        </div>

        <div class="px-4 py-6 lg:py-10" @click.self="close">
          <img
            :src="image.src"
            :alt="image.alt"
            class="mx-auto block w-full max-w-5xl border border-border/50"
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
