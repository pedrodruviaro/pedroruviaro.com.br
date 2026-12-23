<script setup lang="ts">
// O que eu faço: cinco cards, três em cima e dois embaixo no desktop. No
// hover o card se enche de baixo para cima com a tinta (texto claro) e o
// ícone faz a sua animação. Todo o texto fica sempre visível.
// Cada item abre pelo efeito no negócio; o último é o que me diferencia: além
// de apontar, eu implemento. IA tem seção própria logo abaixo.
const services = [
  {
    id: "tecnico",
    title: "O Google entende suas páginas",
    text: "Corrijo o que impede a leitura do seu site.",
  },
  {
    id: "conteudo",
    title: "Seu site fala o que seu cliente procura",
    text: "Descubro o que ele digita no Google.",
  },
  {
    id: "performance",
    title: "Seu site abre rápido no celular",
    text: "Corrijo o que deixa o site lento.",
  },
  {
    id: "conversao",
    title: "A visita sabe como chamar você",
    text: "Ajusto páginas e crio outras feitas para gerar contato.",
  },
  {
    id: "implementacao",
    title: "Eu mesmo faço as mudanças",
    text: "Sou desenvolvedor: coloco as correções no ar.",
  },
] as const

// 3 + 2 no desktop (grade de 6 colunas); no tablet, 2 por linha com o último
// ocupando a linha inteira
const span = (index: number) =>
  index < 3 ? "lg:col-span-2" : "lg:col-span-3"

// Entrada: o título sobe e os cards entram por linha (os que chegam juntos se
// escalonam). Só o <li> se move: o preenchimento do hover é outro transform.
const root = ref<HTMLElement>()
useLandingMotion(root, ({ q, revealUp }) => {
  revealUp(q("h2"))
  revealUp(q(".lp-card"), { start: "top 88%" })
})
</script>

<template>
  <section ref="root" class="py-24 lg:py-40">
    <BaseContainer size="lg">
      <h2
        class="max-w-3xl text-balance text-4xl font-medium leading-[1] tracking-[-0.035em] text-text md:text-6xl"
      >
        Eu aponto o que mudar e faço a mudança.
      </h2>

      <ul class="mt-14 grid gap-4 md:grid-cols-2 lg:mt-20 lg:grid-cols-6">
        <li
          v-for="(service, index) in services"
          :key="service.id"
          class="lp-card group relative isolate flex min-h-60 flex-col justify-between overflow-hidden border border-border/50 p-6 md:p-7 lg:min-h-72 lg:p-8"
          :class="[span(index), index === 4 ? 'md:col-span-2' : '']"
        >
          <!-- Preenchimento do hover: sobe de baixo, só transform -->
          <span
            aria-hidden="true"
            class="lp-card-fill absolute inset-0 -z-10 bg-text"
          />

          <LandingServiceIcon :name="service.id" class="size-10 shrink-0 md:size-11" />

          <div class="mt-10">
            <h3
              class="text-balance text-2xl font-medium leading-[1.1] tracking-[-0.025em] text-text transition-colors duration-300 group-hover:text-bg md:text-3xl"
            >
              {{ service.title }}
            </h3>
            <p
              class="mt-3 max-w-sm text-text-muted transition-colors duration-300 group-hover:text-border"
            >
              {{ service.text }}
            </p>
          </div>
        </li>
      </ul>

    </BaseContainer>
  </section>
</template>

<style scoped>
.lp-card-fill {
  transform: scaleY(0);
  transform-origin: bottom;
}

/* Sem restringir a (hover: hover): o group-hover do texto também vale no
   toque, e os dois precisam andar juntos (texto claro só sobre o fundo escuro) */
.lp-card:hover .lp-card-fill {
  transform: scaleY(1);
}

@media (prefers-reduced-motion: no-preference) {
  .lp-card-fill {
    transition: transform 0.55s cubic-bezier(0.65, 0, 0.35, 1);
  }
}
</style>
