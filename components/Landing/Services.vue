<script setup lang="ts">
// O que eu faço: lista tipográfica em largura total. Cada item é um botão
// com `aria-expanded`; abre no hover (mouse), no foco por teclado e no toque.
// No desktop a descrição ocupa a coluna da direita, num espaço já reservado
// (abrir não empurra a página); no celular ela expande abaixo do título.
// Sem JS, todos ficam abertos (CSS com html:not(.js)).
const services = [
  {
    id: "tecnico",
    title: "SEO técnico",
    text: "Rastreamento, indexação, estrutura, dados estruturados e correção de erros.",
  },
  {
    id: "conteudo",
    title: "Conteúdo e palavras-chave",
    text: "O que seu cliente pesquisa e qual página deve responder.",
  },
  {
    id: "performance",
    title: "Performance",
    text: "Velocidade, estabilidade e uma boa experiência no celular.",
  },
  {
    id: "ia",
    title: "Otimização para IAs",
    text: "Conteúdo claro, organizado e fácil de interpretar e citar.",
  },
  {
    id: "conversao",
    title: "Páginas que convertem",
    text: "Landing pages e ajustes para transformar visita em conversa.",
  },
] as const

const open = ref<number | null>(0)
// Item aberto pelo hover: o clique logo em seguida não deve fechá-lo
let openedByHover: number | null = null

const onEnter = (index: number, event: PointerEvent) => {
  if (event.pointerType !== "mouse") return
  open.value = index
  openedByHover = index
}

const onLeave = () => {
  openedByHover = null
}

const onFocus = (index: number, event: FocusEvent) => {
  if ((event.target as HTMLElement).matches(":focus-visible")) open.value = index
}

const onClick = (index: number) => {
  if (openedByHover === index) {
    openedByHover = null
    return
  }
  open.value = open.value === index ? null : index
}
</script>

<template>
  <section class="py-24 lg:py-40">
    <BaseContainer size="lg">
      <div class="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <LandingHeading
          class="lp-display text-balance text-4xl font-medium leading-[1] tracking-[-0.035em] text-text md:text-6xl lg:col-span-6"
        >
          Do diagnóstico ao código no ar.
        </LandingHeading>
        <p class="max-w-md text-lg text-text-muted lg:col-span-4 lg:col-start-9 lg:self-end">
          Muita consultoria termina em um PDF. A minha continua até a correção
          estar publicada.
        </p>
      </div>

      <ul class="mt-16 border-b border-border/40 lg:mt-24">
        <li
          v-for="(service, index) in services"
          :key="service.id"
          class="lp-svc relative grid border-t border-border/40 lg:grid-cols-12 lg:items-center lg:gap-10"
          :class="{ 'is-open': open === index }"
          @pointerenter="onEnter(index, $event)"
          @pointerleave="onLeave"
        >
          <h3 class="lg:col-span-8">
            <button
              :id="`servico-${service.id}`"
              type="button"
              :aria-expanded="open === index"
              :aria-controls="`servico-${service.id}-texto`"
              class="flex w-full items-center gap-4 py-6 text-left md:gap-6 lg:py-8"
              @focus="onFocus(index, $event)"
              @click="onClick(index)"
            >
              <!-- Etiqueta do robô (só existe no modo robô) -->
              <LandingTag label="h3" />
              <span class="lp-svc-num microcopy w-6 shrink-0 text-text-muted">
                0{{ index + 1 }}
              </span>
              <span
                class="lp-svc-title lp-display flex-1 text-balance text-[1.75rem] font-medium leading-[1.05] tracking-[-0.03em] text-text md:text-5xl lg:text-6xl"
              >
                {{ service.title }}
              </span>
              <LandingServiceIcon
                :name="service.id"
                class="size-9 shrink-0 md:size-11"
              />
            </button>
          </h3>

          <div
            :id="`servico-${service.id}-texto`"
            role="region"
            :aria-labelledby="`servico-${service.id}`"
            class="lp-svc-desc lg:col-span-4"
          >
            <div class="min-h-0 overflow-hidden">
              <p class="pb-6 pl-10 text-lg text-text-muted md:pl-12 lg:pb-0 lg:pl-0">
                {{ service.text }}
              </p>
            </div>
          </div>

          <!-- Filete que corre sob o item aberto -->
          <span data-decor aria-hidden="true" class="lp-svc-line absolute inset-x-0 bottom-0 h-0.5 bg-accent" />
        </li>
      </ul>

      <p class="mt-10 max-w-md text-text-muted">
        Pode ser um projeto com começo e fim ou um acompanhamento mensal.
      </p>
    </BaseContainer>
  </section>
</template>

<style scoped>
.lp-svc-line {
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.6s cubic-bezier(0.65, 0, 0.35, 1);
}
.lp-svc.is-open .lp-svc-line {
  transform: scaleX(1);
}

.lp-svc-title {
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}
.lp-svc.is-open .lp-svc-title {
  transform: translateX(0.5rem);
}

/* Celular e tablet: a descrição expande abaixo do título */
.lp-svc-desc {
  display: grid;
  grid-template-rows: 0fr;
  visibility: hidden;
  transition:
    grid-template-rows 0.45s cubic-bezier(0.65, 0, 0.35, 1),
    visibility 0.45s;
}
.lp-svc.is-open .lp-svc-desc {
  grid-template-rows: 1fr;
  visibility: visible;
}

/* Desktop: a descrição aparece na coluna da direita, sem mudar a altura */
@media (min-width: 1024px) {
  .lp-svc-desc {
    grid-template-rows: 1fr;
    opacity: 0;
    transform: translateX(1rem);
    transition:
      opacity 0.4s ease,
      transform 0.5s cubic-bezier(0.22, 1, 0.36, 1),
      visibility 0.4s;
  }
  .lp-svc.is-open .lp-svc-desc {
    opacity: 1;
    transform: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .lp-svc-line,
  .lp-svc-title,
  .lp-svc-desc {
    transition: none;
  }
}
</style>

<style>
/* Sem JS ou no modo robô: tudo aberto (fora do scoped, que não alcança o <html>) */
html:not(.js) .lp-svc .lp-svc-desc,
.lp.is-robot .lp-svc .lp-svc-desc {
  grid-template-rows: 1fr !important;
  visibility: visible !important;
  opacity: 1 !important;
  transform: none !important;
}
</style>
