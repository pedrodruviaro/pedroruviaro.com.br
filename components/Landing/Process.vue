<script setup lang="ts">
// Como funciona: o que acontece depois do clique, contado como uma conversa,
// com visual próprio (transcrição tipográfica, cantos secos). Cada mensagem
// sobe ao entrar na tela (useLandingMotion); as que entram juntas saem em
// sequência, como uma conversa. Só movimento vertical: as duas vozes não
// "chegam" de lados opostos. Vem logo depois da faixa escura de IAs, por isso
// sem filete no topo.
// Sem botão aqui: o CTA fica no header fixo (md+) ou no botão flutuante (celular).
// A coluna do título é sticky abaixo do header fixo (top-28).
const messages = [
  { from: "voce", text: "Oi, Pedro! Quero o diagnóstico gratuito. O site do meu negócio é:" },
  { from: "pedro", text: "Analiso e respondo aqui com 3 pontos de melhoria." },
  { from: "voce", text: "E se eu quiser seguir?" },
  {
    from: "pedro",
    text: "Eu explico o que faria no seu site e como seria o trabalho. Não prometo posição no Google. Se preferir parar, sem problema.",
  },
] as const

const root = ref<HTMLElement>()
useLandingMotion(root, ({ q, revealUp }) => {
  revealUp(q("h2"))
  revealUp(q(".lp-msg"), { stagger: 0.25, duration: 0.7 })
})
</script>

<template>
  <section ref="root" class="py-24 lg:py-40">
    <BaseContainer size="lg" class="grid gap-14 lg:grid-cols-12 lg:gap-10">
      <div class="lg:col-span-4">
        <div class="lg:sticky lg:top-28">
          <h2
            class="text-balance text-4xl font-medium leading-[1] tracking-[-0.035em] text-text md:text-6xl"
          >
            O que acontece depois que você me chama
          </h2>
        </div>
      </div>

      <div class="lg:col-span-7 lg:col-start-6">
        <ol class="space-y-5 md:space-y-6">
          <li
            v-for="message in messages"
            :key="message.text"
            class="lp-msg max-w-[88%] md:max-w-[75%]"
            :class="
              message.from === 'pedro'
                ? 'ml-auto border-l-2 border-accent bg-surface p-5 md:p-6'
                : 'border border-border/60 p-5 md:p-6'
            "
          >
            <p class="microcopy flex items-center gap-2 text-text-muted">
              <span
                v-if="message.from === 'pedro'"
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
      </div>
    </BaseContainer>
  </section>
</template>
