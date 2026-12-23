<script setup lang="ts">
import { vInview } from "~/utils/inview"

// Experiência: a prova de que sei fazer (Bowe, Migrate e os projetos de marcas
// maiores), ligada ao negócio do leitor, com a nota de que quem conversa com
// ele é quem faz o trabalho. As marcas são empresas em que
// trabalhei ou de cujos projetos participei, nunca "clientes", e a legenda
// diz isso. Texto à esquerda, com as empresas citadas em texto, e as
// imagens dos projetos à direita, empilhadas como cards. No desktop, passar
// o mouse no monte abre o leque; o card (ou o nome na lista) sob o mouse vem
// para a frente. No toque, cada toque traz o próximo card. No celular o leque
// abre quando o monte entra na tela. As imagens e os alt são os do portfólio.
interface Company {
  name: string
  /** Nome curto no card, quando a linha cita mais de uma empresa */
  label?: string
  detail: string
  image?: { src: string; alt: string; width: number; height: number }
}

const companies: Company[] = [
  {
    name: "Migrate",
    detail: "Site da empresa: velocidade e SEO",
    image: {
      src: "/images/portfolio/migrate/01-home.webp",
      alt: "Página inicial do site da Migrate, com o banner de emissão e gestão de documentos fiscais eletrônicos",
      width: 1440,
      height: 900,
    },
  },
  {
    name: "Bowe",
    detail: "Sites, páginas para gerar contatos e SEO",
    image: {
      src: "/images/portfolio/landing-pages/bowe-revops-card.webp",
      alt: "Landing page de RevOps da Bowe, com formulário de contato e diagrama de Revenue Operations",
      width: 1200,
      height: 900,
    },
  },
  {
    name: "Lenovo",
    detail: "Catálogo de produtos e área de conteúdo, em projetos pela Bowe",
    image: {
      src: "/images/portfolio/catalogo-lenovo/01-home.webp",
      alt: "Página inicial do Catálogo Comercial Lenovo, com os cards de categoria de produto",
      width: 1440,
      height: 1080,
    },
  },
  {
    // Adobe e Semantix dividem a linha: os dois foram landing pages
    name: "Adobe e Semantix",
    label: "Adobe",
    detail: "Páginas para gerar contatos, em projetos pela Bowe",
    image: {
      src: "/images/portfolio/landing-pages/adobe-document-cloud-v1-card.webp",
      alt: "Landing page do Adobe Document Cloud, com formulário no topo e blocos sobre o Acrobat Sign",
      width: 1200,
      height: 900,
    },
  },
]

const cards = companies.filter((company) => company.image)

// Posição de cada card no monte (repouso) e no leque aberto (hover)
const positions = [
  { x: "0%", y: "16%", r: "-3deg", sx: "-6%", sy: "30%", sr: "-7deg" },
  { x: "5%", y: "5%", r: "2deg", sx: "12%", sy: "9%", sr: "4deg" },
  { x: "-4%", y: "-6%", r: "-5deg", sx: "-12%", sy: "-10%", sr: "-9deg" },
  { x: "7%", y: "-16%", r: "4deg", sx: "15%", sy: "-28%", sr: "8deg" },
]

const cardStyle = (index: number) => {
  const p = positions[index] ?? positions[0]!
  return {
    "--x": p.x,
    "--y": p.y,
    "--r": p.r,
    "--sx": p.sx,
    "--sy": p.sy,
    "--sr": p.sr,
    "--i": index,
    zIndex: cards.length - index,
  }
}

// Card em destaque: o do mouse (card ou nome na lista) ou o do último toque
const active = ref<number | null>(null)
const cardIndex = (name: string) => cards.findIndex((card) => card.name === name)

const onHover = (name: string, event: PointerEvent) => {
  if (event.pointerType === "mouse") active.value = cardIndex(name)
}
const onLeave = (event: PointerEvent) => {
  if (event.pointerType === "mouse") active.value = null
}
const onTap = (event: PointerEvent) => {
  if (event.pointerType === "mouse") return
  active.value = ((active.value ?? -1) + 1) % cards.length
}

// Entrada da coluna de texto (título, parágrafo, cada empresa e a legenda).
// O monte de cards não entra aqui: o transform deles é do CSS (repouso,
// leque e destaque) e o v-inview abre o leque no celular.
const root = ref<HTMLElement>()
useLandingMotion(root, ({ q, revealUp }) => {
  revealUp(q(".lp-exp-text > h2, .lp-exp-text > p, .lp-exp-text li"), {
    stagger: 0.06,
    start: "top 80%",
  })
})
</script>

<template>
  <section ref="root" class="py-24 lg:py-40">
    <BaseContainer size="lg" class="grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
      <div class="lp-exp-text lg:col-span-5">
        <h2
          class="text-balance text-4xl font-medium leading-[1] tracking-[-0.035em] text-text md:text-6xl"
        >
          Já trabalhei com sites e SEO de empresas como estas.
        </h2>
        <p class="mt-8 max-w-xl text-lg text-text-muted">
          Aprendi SEO em quase três anos na Bowe, uma agência de marketing, e
          hoje trabalho na Migrate. Os problemas costumam ser os mesmos em
          qualquer tamanho: site lento, texto que o Google não entende, página
          que não gera contato. Quem conversa com você é quem faz o trabalho.
        </p>

        <ul class="mt-10 border-t border-border/40" @pointerleave="onLeave">
          <li
            v-for="company in companies"
            :key="company.name"
            class="flex flex-col gap-0.5 border-b border-border/40 py-3.5 sm:flex-row sm:items-baseline sm:gap-4"
            @pointerenter="company.image && onHover(company.name, $event)"
          >
            <span
              class="flex shrink-0 items-center gap-2 font-medium text-text sm:w-40"
            >
              <span
                aria-hidden="true"
                class="size-1.5 rounded-full transition-colors duration-300"
                :class="
                  active !== null && cards[active]?.name === company.name
                    ? 'bg-accent'
                    : 'bg-border'
                "
              />
              {{ company.name }}
            </span>
            <span class="pl-3.5 text-text-muted sm:pl-0">{{ company.detail }}</span>
          </li>
        </ul>
        <p class="mt-4 text-sm text-text-muted">
          Empresas em que trabalhei ou de cujos projetos participei.
        </p>
      </div>

      <div class="lg:col-span-6 lg:col-start-7">
        <div
          v-inview="0.4"
          class="lp-deck relative mx-auto aspect-[5/4] w-full max-w-xl"
          :class="{ 'has-active': active !== null }"
          @pointerleave="onLeave"
          @pointerup="onTap"
        >
          <figure
            v-for="(card, index) in cards"
            :key="card.name"
            class="lp-deck-card absolute left-[9%] top-[20%] w-[82%] overflow-hidden border border-border/50 bg-bg shadow-md"
            :class="{ 'is-active': active === index }"
            :style="cardStyle(index)"
            @pointerenter="onHover(card.name, $event)"
          >
            <div class="aspect-[16/10] overflow-hidden bg-surface">
              <img
                v-bind="card.image"
                loading="lazy"
                decoding="async"
                class="h-full w-full object-cover object-top"
              />
            </div>
            <figcaption
              class="microcopy absolute bottom-3 left-3 bg-bg px-2 py-1 text-text"
            >
              {{ card.label ?? card.name }}
            </figcaption>
          </figure>
        </div>
      </div>
    </BaseContainer>
  </section>
</template>

<style scoped>
/* Monte: cada card na sua posição de repouso */
.lp-deck-card {
  transform: translate(var(--x), var(--y)) rotate(var(--r));
}

@media (prefers-reduced-motion: no-preference) {
  .lp-deck-card {
    transition:
      transform 0.7s cubic-bezier(0.22, 1, 0.36, 1),
      box-shadow 0.3s ease;
    transition-delay: calc(var(--i) * 0.06s);
  }

  /* Celular: o monte entra fechado e abre ao aparecer na tela */
  .lp-deck[data-inview="out"] .lp-deck-card {
    transform: translate(0, 0) rotate(0deg);
  }

  /* Mouse sobre o monte: o leque abre */
  @media (hover: hover) {
    .lp-deck:hover .lp-deck-card {
      transform: translate(var(--sx), var(--sy)) rotate(var(--sr));
      transition-delay: 0s;
    }
  }
}

/* Card em destaque: vem para a frente, endireita e cresce um pouco */
.lp-deck .lp-deck-card.is-active {
  z-index: 10 !important;
  transform: translate(var(--sx), calc(var(--sy) - 3%)) rotate(0deg) scale(1.04);
  box-shadow:
    0 2px 4px rgb(var(--text) / 0.06),
    0 24px 48px rgb(var(--text) / 0.16);
  transition-delay: 0s;
}
</style>
