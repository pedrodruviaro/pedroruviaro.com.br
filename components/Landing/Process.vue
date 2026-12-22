<script setup lang="ts">
import { vInview } from "~/utils/inview"

// Como funciona: os passos contados como uma conversa, com visual próprio
// (transcrição tipográfica, cantos secos). Cada mensagem surge ao entrar na
// tela; no desktop, quando entram juntas, saem em sequência.
const messages = [
  { from: "voce", text: "Oi, Pedro! Esse é o meu site." },
  { from: "pedro", text: "Vou analisar e te mando 3 pontos de melhoria." },
  { from: "voce", text: "Faz sentido. E agora?" },
  {
    from: "pedro",
    text: "A gente define as prioridades e eu começo pelas que mais importam.",
  },
] as const
</script>

<template>
  <section class="border-t border-border/40 py-24 lg:py-40">
    <BaseContainer size="lg" class="grid gap-14 lg:grid-cols-12 lg:gap-10">
      <div class="lg:col-span-4">
        <div class="lg:sticky lg:top-12">
          <LandingHeading
            class="lp-display text-balance text-4xl font-medium leading-[1] tracking-[-0.035em] text-text md:text-6xl"
          >
            Começa com uma mensagem.
          </LandingHeading>
          <div class="mt-10 max-lg:hidden">
            <LandingWhatsapp location="processo">Mandar meu site</LandingWhatsapp>
          </div>
        </div>
      </div>

      <div class="lg:col-span-7 lg:col-start-6">
        <ol class="space-y-5 md:space-y-6">
          <li
            v-for="(message, index) in messages"
            :key="message.text"
            v-inview="0.8"
            class="lp-msg max-w-[88%] md:max-w-[75%]"
            :class="
              message.from === 'pedro'
                ? 'ml-auto border-l-2 border-accent bg-surface p-5 md:p-6'
                : 'border border-border/60 p-5 md:p-6'
            "
            :style="{ '--i': index }"
          >
            <p class="microcopy flex items-center gap-2 text-text-muted">
              <span
                v-if="message.from === 'pedro'"
                data-decor
                aria-hidden="true"
                class="size-1.5 rounded-full bg-accent"
              />
              {{ message.from === "pedro" ? "Pedro" : "Você" }}
            </p>
            <p class="mt-2 text-xl leading-snug text-text md:text-3xl md:tracking-[-0.02em]">
              {{ message.text }}
            </p>
          </li>
        </ol>

        <div class="mt-10 lg:hidden">
          <LandingWhatsapp location="processo">Mandar meu site</LandingWhatsapp>
        </div>
      </div>
    </BaseContainer>
  </section>
</template>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .lp-msg {
    transition:
      opacity 0.6s ease,
      transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .lp-msg[data-inview="out"] {
    opacity: 0;
    transform: translateY(1.5rem);
  }
}

@media (prefers-reduced-motion: no-preference) and (min-width: 1024px) {
  .lp-msg {
    transition-delay: calc(var(--i) * 0.35s);
  }
}
</style>
