<script setup lang="ts">
import { vInview } from "~/utils/inview"

// Final: bloco escuro que entra do tamanho do container (max-w-6xl) e se
// expande até as bordas quando o topo passa do meio da tela; em seguida o
// título, o texto e o CTA sobem. No fundo, duas faixas de buscas passam em
// sentidos opostos (o "seu cliente pesquisando" do título). As buscas são
// exemplos genéricos, decorativos (aria-hidden), e ficam dentro da mesma
// camada recortada do fundo, então nunca vazam para fora do bloco.
// Sem JS ou com menos movimento: tudo já no estado final e as faixas paradas.
const queries = [
  "consultoria seo perto de mim",
  "dentista que atende sábado",
  "melhor software de gestão para pequenas empresas",
  "escritório de contabilidade na minha cidade",
  "quanto custa um site profissional",
  "advogado trabalhista online",
  "clínica de fisioterapia com estacionamento",
  "empresa de energia solar confiável",
  "curso de inglês para empresas",
  "eletricista residencial perto de mim",
]
const rows = [queries.slice(0, 5), queries.slice(5)]

// As faixas só correm com a seção na tela
const root = ref<HTMLElement>()
const playing = ref(false)
let observer: IntersectionObserver | undefined

onMounted(() => {
  if (!root.value || !("IntersectionObserver" in window)) return
  observer = new IntersectionObserver(([entry]) => {
    playing.value = !!entry?.isIntersecting
  })
  observer.observe(root.value)
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <section
    ref="root"
    v-inview="{ rootMargin: '0px 0px -45% 0px' }"
    class="lp-final relative isolate flex min-h-[100svh] items-center py-40 text-bg"
    :class="{ 'is-playing': playing }"
  >
    <!-- Camada recortada: fundo + faixas de busca -->
    <div
      aria-hidden="true"
      class="lp-final-clip absolute inset-0 -z-10 overflow-hidden bg-text"
    >
      <div
        v-for="(row, r) in rows"
        :key="r"
        class="lp-final-row absolute inset-x-0"
        :class="r === 0 ? 'top-16 md:top-20' : 'bottom-16 md:bottom-20'"
      >
        <!-- Duas cópias: o trilho anda metade da largura e recomeça sem salto -->
        <div
          class="lp-final-track flex w-max"
          :class="{ 'lp-final-track--reverse': r === 1 }"
        >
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
        Me manda seu site. O diagnóstico inicial é gratuito.
      </p>

      <div class="lp-final-item mt-10 md:mt-12">
        <LandingWhatsapp
          location="final"
          variant="inverse"
          class="max-md:hidden"
        >
          Quero meu diagnóstico gratuito
        </LandingWhatsapp>
      </div>
    </BaseContainer>
  </section>
</template>

<style scoped>
/* Bordas das faixas somem no fundo (a máscara usa só o alpha) */
.lp-final-row {
  mask-image: linear-gradient(
    to right,
    transparent,
    black 12%,
    black 88%,
    transparent
  );
}

@media (prefers-reduced-motion: no-preference) {
  /* O estado final é um inset zerado, não `none`: entre `inset()` e `none`
     o navegador não interpola e o bloco pularia direto para a tela cheia */
  .lp-final-clip {
    clip-path: inset(0px 0px 0px 0px round 0px);
    transition: clip-path 1.1s cubic-bezier(0.65, 0, 0.35, 1);
  }
  .lp-final[data-inview="out"] .lp-final-clip {
    clip-path: inset(1.5rem max(0.75rem, calc((100% - 72rem) / 2)) round 6px);
  }

  /* Textos sobem depois que a expansão começa */
  .lp-final-item {
    transition:
      opacity 0.8s ease,
      transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .lp-final-item:nth-child(1) {
    transition-delay: 0.45s;
  }
  .lp-final-item:nth-child(2) {
    transition-delay: 0.6s;
  }
  .lp-final-item:nth-child(3) {
    transition-delay: 0.75s;
  }
  .lp-final[data-inview="out"] .lp-final-item {
    opacity: 0;
    transform: translateY(1.5rem);
  }

  /* Faixas: correm só com a seção na tela */
  .lp-final-track {
    animation: lp-final-marquee 60s linear infinite;
    animation-play-state: paused;
  }
  .lp-final-track--reverse {
    animation-direction: reverse;
    animation-duration: 70s;
  }
  .lp-final.is-playing .lp-final-track {
    animation-play-state: running;
  }
}

@keyframes lp-final-marquee {
  to {
    transform: translateX(-50%);
  }
}
</style>
