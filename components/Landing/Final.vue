<script setup lang="ts">
// O bloco expande com a rolagem (scrub); título, texto e CTA entram sem scrub,
// para o CTA nunca ficar preso meio transparente.
const queries = [
  "conserto de ar-condicionado perto de mim",
  "dentista que atende sábado",
  "melhor software de gestão para pequenas empresas",
  "escritório de contabilidade na minha cidade",
  "buquê de flores com entrega no mesmo dia",
  "advogado trabalhista online",
  "clínica de fisioterapia com estacionamento",
  "empresa de energia solar confiável",
  "curso de inglês para empresas",
  "eletricista residencial perto de mim",
]
const rows = [queries.slice(0, 5), queries.slice(5)]

// Margem antes de expandir: a do container max-w-6xl (72rem)
const CONTAINER = 1152

const root = ref<HTMLElement>()
useLandingMotion(root, ({ gsap, ScrollTrigger, root: section, q, revealUp }) => {
  // Inset em px, refeito a cada refresh: o GSAP não interpola `calc()`
  const clip = q(".lp-final-clip")[0]
  if (clip) {
    const side = () => Math.max(12, (section.clientWidth - CONTAINER) / 2)
    gsap.fromTo(
      clip,
      { clipPath: () => `inset(24px ${side()}px 24px ${side()}px round 6px)` },
      {
        clipPath: "inset(0px 0px 0px 0px round 0px)",
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "top 25%",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      },
    )
  }

  revealUp(q(".lp-final-item"), { trigger: section, start: "top 45%", stagger: 0.12 })

  // Duas cópias por trilho: andar 50% fecha o laço sem pulo
  const loops = q(".lp-final-track").map((track, i) =>
    i % 2
      ? gsap.fromTo(track, { xPercent: -50 }, { xPercent: 0, duration: 70, ease: "none", repeat: -1, paused: true })
      : gsap.to(track, { xPercent: -50, duration: 60, ease: "none", repeat: -1, paused: true }),
  )
  if (!loops.length) return

  ScrollTrigger.create({
    trigger: section,
    start: "top bottom",
    end: "bottom top",
    onToggle: (self) => loops.forEach((loop) => (self.isActive ? loop.play() : loop.pause())),
    // A rolagem acelera as faixas até 3×, sem inverter o sentido
    onUpdate: (self) => {
      const boost = Math.min(Math.abs(self.getVelocity()) / 400, 2)
      loops.forEach((loop) =>
        gsap.to(loop, {
          timeScale: 1 + boost,
          duration: 0.25,
          overwrite: true,
          onComplete: () => {
            gsap.to(loop, { timeScale: 1, duration: 1.4, ease: "power2.out" })
          },
        }),
      )
    },
  })
})
</script>

<template>
  <section
    ref="root"
    class="relative isolate flex items-center py-28 text-bg md:min-h-[100svh] md:py-40"
  >
    <div
      aria-hidden="true"
      class="lp-final-clip absolute inset-0 -z-10 overflow-hidden bg-text"
    >
      <div
        v-for="(row, r) in rows"
        :key="r"
        class="lp-final-row absolute inset-x-0"
        :class="r === 0 ? 'top-10 md:top-20' : 'bottom-10 md:bottom-20'"
      >
        <div class="lp-final-track flex w-max">
          <div
            v-for="copy in 2"
            :key="copy"
            class="flex shrink-0 gap-3 pr-3 md:gap-4 md:pr-4"
          >
            <span
              v-for="query in row"
              :key="query"
              class="inline-flex items-center gap-2.5 whitespace-nowrap rounded border border-border/25 px-4 py-2.5 text-sm text-border md:text-base"
            >
              <svg
                viewBox="0 0 16 16"
                class="size-3.5 shrink-0 text-accent"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
              >
                <circle cx="7" cy="7" r="4.5" />
                <path d="m10.5 10.5 3 3" />
              </svg>
              {{ query }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <BaseContainer class="px-4 text-center sm:px-8 md:px-12">
      <h2
        class="lp-final-item mx-auto max-w-[16ch] text-balance text-[2.5rem] font-medium leading-[0.95] tracking-[-0.045em] text-bg sm:text-6xl lg:text-7xl xl:text-[5rem]"
      >
        Seu próximo cliente já está pesquisando.<span
          class="lp-caret"
          aria-hidden="true"
        />
      </h2>

      <p
        class="lp-final-item mx-auto mt-6 text-lg text-border md:mt-8 md:whitespace-nowrap md:text-xl"
      >
        Me manda seu site. O diagnóstico é gratuito e você só continua se quiser.
      </p>

      <!-- No celular o botão é o flutuante -->
      <div class="lp-final-item mt-12 max-md:hidden">
        <LandingWhatsapp
          location="final"
          variant="inverse"
        >
          Quero meu diagnóstico gratuito
        </LandingWhatsapp>
      </div>
    </BaseContainer>
  </section>
</template>

<style scoped>
.lp-final-row {
  mask-image: linear-gradient(
    to right,
    transparent,
    black 12%,
    black 88%,
    transparent
  );
}
</style>
