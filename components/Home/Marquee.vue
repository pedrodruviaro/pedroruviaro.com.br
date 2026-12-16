<script setup lang="ts">
import { loadMotion, prefersReducedMotion } from "~/utils/motion"

// Faixa de tecnologias que corre sozinha e reage ao scroll: rolando, ela
// acelera; rolando para cima, inverte o sentido e volta à calma. Sem JS ou
// com menos movimento, fica parada.
const items = ["React", "TypeScript", "C#/.NET", "Nuxt", "Vue", "Tailwind CSS", "SEO"]

const root = ref<HTMLElement | null>(null)
const track = ref<HTMLElement | null>(null)

let context: { revert: () => void } | undefined

onMounted(async () => {
  if (prefersReducedMotion() || !root.value || !track.value) return

  try {
    const { gsap, ScrollTrigger } = await loadMotion()
    if (!root.value || !track.value) return

    context = gsap.context(() => {
      // Duas cópias idênticas lado a lado: andar -50% fecha o laço sem pulo.
      const loop = gsap.to(track.value, {
        xPercent: -50,
        duration: 45,
        ease: "none",
        repeat: -1,
      })

      // Só gasta frame enquanto a faixa está na tela.
      ScrollTrigger.create({
        trigger: root.value,
        onToggle: (self) => (self.isActive ? loop.play() : loop.pause()),
      })

      // A velocidade do scroll vira velocidade da faixa e decai suavemente.
      ScrollTrigger.create({
        onUpdate: (self) => {
          const boost = Math.min(Math.abs(self.getVelocity()) / 250, 6)
          gsap.to(loop, {
            timeScale: self.direction * (1 + boost),
            duration: 0.25,
            overwrite: true,
            onComplete: () => {
              gsap.to(loop, { timeScale: 1, duration: 1.4, ease: "power2.out" })
            },
          })
        },
      })
    }, root.value)
  } catch {
    // a faixa simplesmente fica parada
  }
})

onBeforeUnmount(() => context?.revert())
</script>

<template>
  <div ref="root" class="overflow-hidden" aria-label="Tecnologias com as quais trabalho" role="group">
    <div ref="track" class="flex w-max">
      <ul
        v-for="copy in 2"
        :key="copy"
        class="flex shrink-0 items-center"
        :aria-hidden="copy === 2 ? 'true' : undefined"
      >
        <li
          v-for="item in items"
          :key="item"
          class="flex items-center gap-4 pr-4 text-xl font-medium uppercase tracking-[-0.02em] text-text md:gap-6 md:pr-6 md:text-3xl"
        >
          {{ item }}
          <span class="text-accent" aria-hidden="true">/&gt;</span>
        </li>
      </ul>
    </div>
  </div>
</template>
