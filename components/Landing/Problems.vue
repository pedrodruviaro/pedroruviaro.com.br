<script setup lang="ts">
import { vInview } from "~/utils/inview"

// Problemas: a frase "antes" é riscada em verde, como uma correção à caneta,
// e a frase "depois" aparece no lugar. As duas estão sempre no HTML; sem JS
// ou com menos movimento, o par já aparece corrigido.
const pairs = [
  {
    before: "Demoro para abrir.",
    after: "Carrego rápido, inclusive no celular.",
  },
  {
    before: "Não sei explicar o que a empresa faz.",
    after: "Cada página responde a uma busca.",
  },
  {
    before: "Tenho páginas que ninguém encontra.",
    after: "Tudo o que importa pode ser rastreado e indexado.",
  },
  {
    before: "Recebo visita, mas ninguém chama.",
    after: "O próximo passo está claro.",
  },
]
</script>

<template>
  <section class="pb-24 lg:pb-40">
    <!-- Abertura quase vazia: só a frase, enorme -->
    <BaseContainer size="lg" class="flex min-h-[70svh] items-center py-16 lg:min-h-[85svh]">
      <LandingHeading
        class="lp-display max-w-[14ch] text-balance text-[2.75rem] font-medium leading-[0.95] tracking-[-0.045em] text-text sm:text-7xl lg:text-[7.5rem]"
      >
        Talvez seu site esteja dizendo isto ao Google:
      </LandingHeading>
    </BaseContainer>

    <BaseContainer size="lg">
      <ol class="space-y-16 md:space-y-24">
        <li
          v-for="(pair, index) in pairs"
          :key="pair.before"
          v-inview="0.6"
          class="lp-pair grid gap-4 md:gap-6 lg:grid-cols-12 lg:gap-10"
        >
          <p
            class="lp-before lp-display text-balance text-3xl font-medium leading-[1.05] tracking-[-0.03em] md:text-5xl lg:col-span-7 lg:text-6xl"
            :class="index % 2 ? 'lg:col-start-6' : ''"
          >
            <s class="lp-strike no-underline">“{{ pair.before }}”</s>
          </p>
          <p
            class="lp-after flex gap-3 text-xl leading-snug text-text md:text-2xl lg:col-span-5 lg:pt-3"
            :class="index % 2 ? 'lg:col-start-1 lg:row-start-1' : 'lg:col-start-8'"
          >
            <svg
              data-decor
              aria-hidden="true"
              viewBox="0 0 24 24"
              class="mt-[0.2em] size-[1em] shrink-0 text-accent"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M4 12h15M13 6l6 6-6 6" />
            </svg>
            <span>{{ pair.after }}</span>
          </p>
        </li>
      </ol>
    </BaseContainer>
  </section>
</template>

<style scoped>
/* Risco de caneta: um traço no accent que cresce da esquerda para a direita
   e, em frases de várias linhas, corre linha a linha (box-decoration slice) */
.lp-strike {
  text-decoration: none;
  background-image: linear-gradient(rgb(var(--accent)), rgb(var(--accent)));
  background-repeat: no-repeat;
  background-position: 0 56%;
  background-size: 100% 0.09em;
}

.lp-before {
  color: rgb(var(--text-muted));
}

@media (prefers-reduced-motion: no-preference) {
  .lp-strike {
    transition: background-size 0.9s cubic-bezier(0.65, 0, 0.35, 1) 0.15s;
  }
  .lp-before {
    transition: color 0.6s ease 0.6s;
  }
  .lp-after {
    transition:
      opacity 0.7s ease 0.85s,
      transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.85s;
  }

  .lp-pair[data-inview="out"] .lp-strike {
    background-size: 0% 0.09em;
  }
  .lp-pair[data-inview="out"] .lp-before {
    color: rgb(var(--text));
  }
  .lp-pair[data-inview="out"] .lp-after {
    opacity: 0;
    transform: translateY(1rem);
  }
}
</style>
