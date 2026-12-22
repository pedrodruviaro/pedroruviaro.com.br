<script setup lang="ts">
import { vInview } from "~/utils/inview"

// Experiência: nomes em tipografia gigante, um por linha. No desktop (mouse)
// a imagem do projeto aparece ao passar o mouse ou focar a linha; no celular
// cada imagem fica abaixo do nome e abre conforme a rolagem. As imagens são
// as mesmas do portfólio (com os mesmos alt).
interface Company {
  name: string
  detail: string
  image?: { src: string; alt: string; width: number; height: number }
}

const companies: Company[] = [
  {
    name: "Migrate",
    detail: "Site institucional, performance e SEO",
    image: {
      src: "/images/portfolio/migrate/01-home.webp",
      alt: "Página inicial do site da Migrate, com o banner de emissão e gestão de documentos fiscais eletrônicos",
      width: 1440,
      height: 900,
    },
  },
  {
    name: "Bowe",
    detail: "Sites, landing pages e SEO on-page e off-page",
    image: {
      src: "/images/portfolio/landing-pages/bowe-revops-card.webp",
      alt: "Landing page de RevOps da Bowe, com formulário de contato e diagrama de Revenue Operations",
      width: 1200,
      height: 900,
    },
  },
  {
    name: "Lenovo",
    detail: "Catálogo e hub de conteúdo, em projetos pela Bowe",
    image: {
      src: "/images/portfolio/catalogo-lenovo/01-home.webp",
      alt: "Página inicial do Catálogo Comercial Lenovo, com os cards de categoria de produto",
      width: 1440,
      height: 1080,
    },
  },
  {
    name: "Adobe",
    detail: "Landing pages do Document Cloud, em projetos pela Bowe",
    image: {
      src: "/images/portfolio/landing-pages/adobe-document-cloud-v1-card.webp",
      alt: "Landing page do Adobe Document Cloud, com formulário no topo e blocos sobre o Acrobat Sign",
      width: 1200,
      height: 900,
    },
  },
  { name: "Semantix", detail: "Projeto pela Bowe" },
]
</script>

<template>
  <section class="py-24 lg:py-40">
    <BaseContainer size="lg">
      <div class="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <LandingHeading
          class="lp-display text-balance text-4xl font-medium leading-[1] tracking-[-0.035em] text-text md:text-6xl lg:col-span-7"
        >
          Aprendi SEO dentro de agência, com projeto real e prazo apertado.
        </LandingHeading>
        <p class="max-w-xl text-lg text-text-muted lg:col-span-4 lg:col-start-9 lg:self-end">
          Foram quase três anos na Bowe, criando sites, landing pages e
          otimizações de SEO. Hoje trabalho na Migrate, lado a lado com o time
          de marketing.
        </p>
      </div>

      <ul class="mt-16 border-b border-border/40 lg:mt-24">
        <li
          v-for="company in companies"
          :key="company.name"
          :tabindex="company.image ? 0 : undefined"
          class="lp-exp relative border-t border-border/40 py-5 md:py-6"
        >
          <div class="flex flex-col gap-2 lg:flex-row lg:items-baseline lg:justify-between lg:gap-10">
            <span
              class="lp-exp-name lp-display block text-[3.25rem] font-medium leading-[0.95] tracking-[-0.05em] text-text sm:text-7xl lg:text-[8.5rem]"
            >
              {{ company.name }}
            </span>
            <span class="text-text-muted lg:max-w-xs lg:text-right">
              {{ company.detail }}
            </span>
          </div>

          <!-- A moldura é observada; o quadro dentro dela é que recorta (um
               elemento recortado por clip-path não dispara o observer) -->
          <div v-if="company.image" v-inview="0.2" class="lp-exp-media mt-5">
            <div class="lp-exp-frame aspect-[16/10] overflow-hidden border border-border/50 bg-surface">
              <LandingImg
                v-bind="company.image"
                class="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </li>
      </ul>
    </BaseContainer>
  </section>
</template>

<style scoped>
/* Celular e tablet: a imagem abre de cima para baixo ao entrar na tela */
@media (prefers-reduced-motion: no-preference) {
  .lp-exp-frame {
    transition: clip-path 1s cubic-bezier(0.65, 0, 0.35, 1);
  }
  .lp-exp-media[data-inview="out"] .lp-exp-frame {
    clip-path: inset(0 0 100% 0);
  }
}

/* Desktop com mouse: a imagem flutua sobre a lista e só aparece no hover ou
   no foco da linha (sem empurrar o layout) */
@media (min-width: 1024px) and (hover: hover) {
  .lp-exp-media {
    position: absolute;
    top: 50%;
    left: 42%;
    z-index: 20;
    width: min(28rem, 32%);
    margin: 0;
    pointer-events: none;
    transform: translateY(-50%) rotate(-2deg);
  }
  .lp-exp-frame,
  .lp-exp-media[data-inview] .lp-exp-frame {
    clip-path: inset(50% 0 50% 0);
    transition: clip-path 0.5s cubic-bezier(0.65, 0, 0.35, 1);
  }
  .lp-exp:is(:hover, :focus-visible) .lp-exp-frame {
    clip-path: inset(0);
  }

  .lp-exp-name {
    transition:
      transform 0.5s cubic-bezier(0.22, 1, 0.36, 1),
      color 0.3s ease;
  }
  .lp-exp:is(:hover, :focus-visible) .lp-exp-name {
    transform: translateX(1.5rem);
    color: rgb(var(--accent));
  }
}

.lp-exp:focus-visible {
  outline: none;
  box-shadow: inset 0 0 0 2px rgb(var(--accent));
}

@media (prefers-reduced-motion: reduce) {
  .lp-exp-frame,
  .lp-exp-name {
    transition: none !important;
  }
}
</style>
