<script setup lang="ts">
// IAs: complemento do SEO, numa faixa escura só com a altura do conteúdo
// (logo depois dos serviços e longe da seção final, que também é escura).
// Quando o painel entra na tela, uma timeline (useLandingMotion) digita a
// pergunta e destaca os trechos de uma página fictícia um a um enquanto
// formam a resposta. É um
// exemplo ilustrativo com marcadores genéricos ([Sua empresa]): não imita a
// interface de nenhuma IA, ninguém real é recomendado e o parágrafo avisa que
// não há garantia de citação. O HTML do servidor já traz o estado final.
const snippets = [
  {
    label: "Serviço",
    text: "[Seu serviço], explicado em uma frase.",
    answer: "Uma opção é a [Sua empresa], que faz [seu serviço]",
  },
  {
    label: "Região",
    text: "Atendimento em [sua cidade] e região.",
    answer: "e atende [sua cidade] e região.",
  },
]

const root = ref<HTMLElement>()
useLandingMotion(root, ({ gsap, q, below, revealUp }) => {
  revealUp(q(".lp-ai-text > *"), { stagger: 0.1, start: "top 80%" })

  const figure = q("figure")[0]
  if (!figure || !below(figure)) return

  const question = q(".lp-ai-question")
  const snippetEls = q(".lp-ai-snippet")
  const parts = q(".lp-ai-part")

  // Trechos ainda não citados: o CSS cuida da cor da borda (token, sem hex
  // aqui) e da transição; a timeline só decide o momento.
  snippetEls.forEach((el) => el.setAttribute("data-pending", ""))
  gsap.set(parts, { opacity: 0 })

  const tl = gsap.timeline({
    scrollTrigger: { trigger: figure, start: "top 70%", once: true },
  })

  // ① A pergunta é digitada (degraus, como caracteres surgindo)
  tl.fromTo(
    question,
    { clipPath: "inset(0% 100% 0% 0%)" },
    { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "steps(36)", clearProps: "clipPath" },
  )

  // ② Cada trecho é citado e ③ a parte da resposta que vem dele aparece
  snippetEls.forEach((el, i) => {
    const at = 1.6 + i * 0.6
    tl.call(() => el.removeAttribute("data-pending"), undefined, at)
    if (parts[i]) tl.to(parts[i], { opacity: 1, duration: 0.6, ease: "power1.out" }, at + 0.2)
  })
  tl.set(parts, { clearProps: "opacity" })

  return () => snippetEls.forEach((el) => el.removeAttribute("data-pending"))
})
</script>

<template>
  <section ref="root" class="bg-text py-24 text-bg lg:py-32">
    <BaseContainer size="lg" class="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-10">
      <div class="lp-ai-text lg:col-span-5">
        <h2
          class="text-balance text-4xl font-medium leading-[1] tracking-[-0.035em] text-bg md:text-6xl"
        >
          Seu cliente também pergunta para o ChatGPT.
        </h2>
        <p class="mt-8 max-w-md text-lg text-border">
          Eu deixo seu site claro e organizado para o ChatGPT e o Gemini
          entenderem o que você vende. Faz parte do mesmo trabalho. Ninguém
          controla o que eles respondem, então não prometo que citem você.
        </p>
      </div>

      <figure class="lg:col-span-6 lg:col-start-7">
        <!-- Pergunta -->
        <div class="rounded border border-bg/20 p-4 md:p-5">
          <p class="microcopy text-border">Pergunta</p>
          <p class="mt-2 text-xl text-bg md:text-2xl">
            <span class="lp-ai-question">Quem faz [seu serviço] em [sua cidade]?<span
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
              >{{ snippet.answer }}<sup class="ml-0.5 text-xs text-border">[{{ index + 1 }}]</sup>{{ " " }}
            </span>
          </p>
        </div>

        <figcaption class="microcopy mt-5 text-border">
          Exemplo fictício, só para ilustrar.
        </figcaption>
      </figure>
    </BaseContainer>
  </section>
</template>

<style scoped>
.lp-ai-ref {
  color: rgb(var(--accent));
}

/* Trecho citado: o estado final, que é também o do servidor e o sem JS */
.lp-ai-snippet {
  border-color: rgb(var(--accent));
  transform: translateY(-2px);
}

/* Ainda não citado: só existe enquanto a timeline não chega nele */
.lp-ai-snippet[data-pending] {
  border-color: rgb(var(--bg) / 0.15);
  transform: none;
}

@media (prefers-reduced-motion: no-preference) {
  /* O recorte da digitação precisa de uma caixa */
  .lp-ai-question {
    display: inline-block;
  }
  .lp-ai-snippet {
    transition:
      border-color 0.4s ease,
      transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
  }
}
</style>
