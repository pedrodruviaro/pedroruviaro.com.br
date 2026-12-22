<script setup lang="ts">
import { vInview } from "~/utils/inview"

// Otimização para IAs: seção escura em tela cheia. Quando o painel entra na
// tela, a pergunta é digitada e os trechos de uma página fictícia se
// destacam um a um enquanto formam a resposta. É um exemplo ilustrativo com
// marcadores genéricos ([Sua empresa]): não imita a interface de nenhuma IA
// e ninguém real é recomendado. O HTML do servidor já traz o estado final.
const snippets = [
  {
    label: "Serviço",
    text: "[Seu serviço] para pequenas empresas, explicado em uma frase.",
    answer: "Uma opção é a [Sua empresa], que faz [seu serviço] para pequenas empresas",
  },
  {
    label: "Região",
    text: "Atendimento em [sua cidade] e região.",
    answer: "e atende [sua cidade] e região.",
  },
  {
    label: "Dúvidas respondidas",
    text: "Quanto tempo leva? Como funciona o orçamento?",
    answer: "A página explica o prazo e como funciona o orçamento",
  },
  {
    label: "Dados da empresa",
    text: "Endereço, telefone e horário de atendimento.",
    answer: "e mostra endereço, telefone e horário de atendimento.",
  },
]
</script>

<template>
  <section class="flex min-h-[100svh] items-center bg-text py-24 text-bg lg:py-32">
    <BaseContainer size="lg" class="grid gap-14 lg:grid-cols-12 lg:gap-10">
      <div class="lg:col-span-5">
        <LandingHeading
          class="lp-display text-balance text-4xl font-medium leading-[1] tracking-[-0.035em] text-bg md:text-6xl"
        >
          Agora também perguntam para a IA.
        </LandingHeading>
        <p class="mt-8 max-w-md text-lg text-border">
          ChatGPT, Gemini e Perplexity já fazem parte da pesquisa de muita
          gente. Para ser considerado nessas respostas, seu site precisa ser
          acessível, claro e confiável. Eu trabalho com essa otimização hoje,
          junto com o SEO tradicional.
        </p>
      </div>

      <figure v-inview="0.35" class="lp-ai lg:col-span-6 lg:col-start-7">
        <!-- Pergunta -->
        <div class="rounded border border-bg/20 p-4 md:p-5">
          <p class="microcopy text-border">Pergunta</p>
          <p class="mt-2 text-xl text-bg md:text-2xl">
            <span class="lp-ai-question">Qual empresa pode me ajudar com isso?<span
                class="lp-caret"
                aria-hidden="true"
              /></span>
          </p>
        </div>

        <!-- Página fictícia, com os trechos que a resposta usa -->
        <div class="mt-4 rounded border border-dashed border-bg/25 p-4 md:p-5">
          <p class="microcopy text-border">Página de [Sua empresa]</p>
          <ol class="mt-4 grid gap-3 sm:grid-cols-2">
            <li
              v-for="(snippet, index) in snippets"
              :key="snippet.label"
              class="lp-ai-snippet rounded border border-bg/15 p-3"
              :style="{ '--i': index }"
            >
              <span class="microcopy flex items-center gap-2 text-border">
                <span class="lp-ai-ref">[{{ index + 1 }}]</span>
                {{ snippet.label }}
              </span>
              <span class="mt-1.5 block text-sm leading-snug text-bg">{{ snippet.text }}</span>
            </li>
          </ol>
        </div>

        <!-- Resposta montada com os trechos -->
        <div class="mt-4 border-l-2 border-accent py-1 pl-4 md:pl-5">
          <p class="microcopy text-border">Resposta</p>
          <p class="mt-2 text-lg leading-snug text-bg md:text-xl">
            <span
              v-for="(snippet, index) in snippets"
              :key="snippet.label"
              class="lp-ai-part"
              :style="{ '--i': index }"
              >{{ snippet.answer }}<sup class="ml-0.5 text-xs text-border">[{{ index + 1 }}]</sup>
            </span>
          </p>
        </div>

        <figcaption class="microcopy mt-5 text-border">Exemplo ilustrativo</figcaption>
      </figure>
    </BaseContainer>
  </section>
</template>

<style scoped>
.lp-ai-ref {
  color: rgb(var(--accent));
}

.lp-ai-snippet {
  border-color: rgb(var(--accent));
  transform: translateY(-2px);
}

@media (prefers-reduced-motion: no-preference) {
  .lp-ai-question {
    display: inline-block;
    clip-path: inset(0);
    transition: clip-path 1.6s steps(36, end);
  }
  .lp-ai-snippet {
    transition:
      border-color 0.4s ease,
      transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
    transition-delay: calc(1.9s + var(--i) * 0.7s);
  }
  .lp-ai-part {
    transition: opacity 0.6s ease;
    transition-delay: calc(2.1s + var(--i) * 0.7s);
  }

  .lp-ai[data-inview="out"] .lp-ai-question {
    clip-path: inset(0 100% 0 0);
  }
  .lp-ai[data-inview="out"] .lp-ai-snippet {
    border-color: rgb(var(--bg) / 0.15);
    transform: none;
  }
  .lp-ai[data-inview="out"] .lp-ai-part {
    opacity: 0;
  }
}
</style>
