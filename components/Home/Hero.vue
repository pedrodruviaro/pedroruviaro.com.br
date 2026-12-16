<script setup lang="ts">
import type { ComponentPublicInstance } from "vue"
import { loadMotion, prefersReducedMotion } from "~/utils/motion"

// Entrada do hero: as letras do nome sobem de dentro de uma máscara e o selo
// gira até a posição. O servidor já marca os dois com `data-reveal="pending"`
// (escondidos pelo CSS enquanto o JS não chega); aqui o atributo é liberado
// no instante em que o GSAP assume o estado inicial, ou em qualquer falha.
const title = ref<ComponentPublicInstance | null>(null)
const badge = ref<ComponentPublicInstance | null>(null)

let context: { revert: () => void } | undefined

onMounted(async () => {
  const elements = [title.value?.$el, badge.value?.$el].filter(
    Boolean,
  ) as HTMLElement[]
  const release = () =>
    elements.forEach((element) => element.removeAttribute("data-reveal"))

  if (prefersReducedMotion()) return release()

  try {
    const { gsap, SplitText } = await loadMotion()
    // Com a fonte final carregada, as letras já nascem no lugar certo.
    await document.fonts.ready

    context = gsap.context(() => {
      const [titleEl, badgeEl] = elements
      const split = SplitText.create(titleEl, {
        type: "lines,chars",
        mask: "lines",
      })

      gsap.set(split.chars, { yPercent: 120 })
      gsap.set(badgeEl, { opacity: 0, scale: 0.6, rotate: -90 })
      release()

      gsap.to(split.chars, {
        yPercent: 0,
        duration: 1.2,
        ease: "expo.out",
        stagger: 0.04,
        delay: 0.1,
      })
      gsap.to(badgeEl, {
        opacity: 1,
        scale: 1,
        rotate: 0,
        duration: 1.6,
        ease: "expo.out",
        delay: 0.35,
        clearProps: "transform,opacity",
      })
    })
  } catch {
    release()
  }
})

onBeforeUnmount(() => context?.revert())
</script>

<template>
  <section>
    <div class="flex items-end justify-between gap-6">
      <BaseTitle ref="title" as="h1" size="2xl" caps data-reveal="pending">
        Pedro<br />
        Ruviaro
      </BaseTitle>

      <LogoBadge
        ref="badge"
        class="w-20 shrink-0 sm:w-32 lg:w-44"
        data-reveal="pending"
      />
    </div>

    <p
      v-reveal="{ delay: 0.5 }"
      class="mt-10 max-w-md text-text-muted lg:mt-14"
    >
      Desenvolvedor full stack. Construo produtos web e escrevo sobre o
      processo: código, carreira e algumas reflexões sobre tecnologia.
    </p>

    <ContactEmailCta v-reveal="{ delay: 0.65 }" class="mt-12 lg:mt-16" />
  </section>
</template>
