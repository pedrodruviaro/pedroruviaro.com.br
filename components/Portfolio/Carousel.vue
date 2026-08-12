<script setup lang="ts">
import { Swiper, SwiperSlide } from "swiper/vue"
import { A11y, EffectCreative, Keyboard } from "swiper/modules"
import type { Swiper as SwiperInstance } from "swiper"
import "swiper/css"
import "swiper/css/effect-creative"
import type { PortfolioImage } from "~/types"

const props = withDefaults(
  defineProps<{
    images: PortfolioImage[]
    /** Nome do projeto, usado nos rótulos de acessibilidade dos controles */
    label: string
    /**
     * Deixa as imagens clicáveis, abrindo a versão inteira no lightbox. Usado
     * pelas landing pages, em que o slide mostra só o topo da página.
     */
    expandable?: boolean
  }>(),
  { expandable: false },
)

const { open } = useLightbox()

function handleExpand(image: PortfolioImage) {
  open({
    src: image.full || image.src,
    alt: image.alt,
    title: image.caption || props.label,
  })
}

const modules = [A11y, EffectCreative, Keyboard]

// Efeito "baralho": o slide ativo fica por cima e os próximos aparecem atrás
// dele, menores e levemente girados, como fotos empilhadas sobre a mesa. Quem
// já passou sai pela esquerda, girando. Depende de `overflow: visible` no
// container do Swiper, senão a pilha é cortada.
const creativeEffect = {
  limitProgress: 3,
  perspective: true,
  prev: {
    translate: ["-16%", "-7%", -260],
    rotate: [0, 0, -7],
    opacity: 0,
  },
  next: {
    translate: ["7%", "6%", -170],
    rotate: [0, 0, 4],
    opacity: 1,
  },
}

const a11y = {
  prevSlideMessage: "Imagem anterior",
  nextSlideMessage: "Próxima imagem",
  slideLabelMessage: "Imagem {{index}} de {{slidesLength}}",
}

const swiper = shallowRef<SwiperInstance | null>(null)
const activeIndex = ref(0)

const total = computed(() => props.images.length)
const hasControls = computed(() => total.value > 1)
const caption = computed(() => props.images[activeIndex.value]?.caption)

function pad(value: number) {
  return String(value).padStart(2, "0")
}

function onSwiper(instance: SwiperInstance) {
  swiper.value = instance
  activeIndex.value = instance.activeIndex
}

function onSlideChange(instance: SwiperInstance) {
  activeIndex.value = instance.activeIndex
}

function goTo(index: number) {
  swiper.value?.slideTo(index)
}
</script>

<template>
  <div class="min-w-0">
    <!-- O padding reserva o espaço em que o baralho se abre para baixo. -->
    <div class="min-w-0 pb-[8%]">
      <ClientOnly>
        <Swiper
          class="!overflow-visible aspect-[4/3] w-full max-w-full"
          :modules="modules"
          :slides-per-view="1"
          :space-between="0"
          :speed="550"
          :rewind="true"
          :grab-cursor="true"
          :watch-slides-progress="true"
          :keyboard="{ enabled: true, onlyInViewport: true }"
          :a11y="a11y"
          effect="creative"
          :creative-effect="creativeEffect"
          @swiper="onSwiper"
          @slide-change="onSlideChange"
        >
          <SwiperSlide
            v-for="(image, index) in props.images"
            :key="`${image.src}-${index}`"
            class="relative overflow-hidden rounded-2xl border border-border/60 bg-surface-2 dark:border-border/15"
          >
            <img
              :src="image.src"
              :alt="image.alt"
              width="1200"
              height="900"
              draggable="false"
              loading="lazy"
              class="h-full w-full select-none object-cover"
            />

            <!-- Botão transparente por cima da imagem, para não duplicar o
                 markup do `img` só por causa do clique. -->
            <button
              v-if="props.expandable"
              type="button"
              class="absolute inset-0 h-full w-full cursor-zoom-in"
              :aria-label="`Ver ${image.caption || props.label} em tamanho maior`"
              @click="handleExpand(image)"
            />
          </SwiperSlide>
        </Swiper>

        <!-- Sem JS (ou antes da hidratação) mostramos só a primeira imagem,
             no mesmo enquadramento, para não haver salto de layout. -->
        <template #fallback>
          <div
            class="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border/60 bg-surface-2 dark:border-border/15"
          >
            <img
              :src="props.images[0]?.src"
              :alt="props.images[0]?.alt"
              width="1200"
              height="900"
              class="h-full w-full object-cover"
            />
          </div>
        </template>
      </ClientOnly>
    </div>

    <div v-if="hasControls" class="mt-6">
      <div class="flex flex-wrap items-center gap-x-4 gap-y-3">
        <div class="flex shrink-0 items-center gap-2">
          <button
            type="button"
            :aria-label="`Imagem anterior de ${props.label}`"
            class="grid h-10 w-10 place-items-center rounded-full border border-border/60 bg-surface/50 text-text-muted transition-colors duration-200 hover:border-brand/40 hover:text-text dark:border-border/10"
            @click="swiper?.slidePrev()"
          >
            <span aria-hidden="true">←</span>
          </button>

          <button
            type="button"
            :aria-label="`Próxima imagem de ${props.label}`"
            class="grid h-10 w-10 place-items-center rounded-full border border-border/60 bg-surface/50 text-text-muted transition-colors duration-200 hover:border-brand/40 hover:text-text dark:border-border/10"
            @click="swiper?.slideNext()"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <!-- Barrinhas de progresso: uma por imagem, clicáveis -->
        <ul class="flex min-w-[5rem] flex-1 items-center gap-1.5">
          <li v-for="(image, index) in props.images" :key="image.src" class="flex-1">
            <button
              type="button"
              :aria-label="`Ver a imagem ${index + 1} de ${props.label}`"
              :aria-current="index === activeIndex"
              class="group block w-full py-2"
              @click="goTo(index)"
            >
              <span
                class="block h-[3px] w-full rounded-full transition-colors duration-300"
                :class="
                  index === activeIndex
                    ? 'bg-accent-2'
                    : 'bg-border/50 group-hover:bg-brand/40 dark:bg-border/20'
                "
              />
            </button>
          </li>
        </ul>

        <p class="shrink-0 text-xs tabular-nums text-text-muted">
          <span class="font-semibold text-text">{{ pad(activeIndex + 1) }}</span>
          / {{ pad(total) }}
        </p>
      </div>

      <p v-if="caption" class="mt-1 text-sm text-text-muted">
        {{ caption }}
      </p>
    </div>

    <p
      v-if="props.expandable"
      class="mt-2 flex items-center gap-2 text-sm text-text-muted"
    >
      <span aria-hidden="true" class="text-accent">⤢</span>
      Clique na imagem para ver a página completa.
    </p>
  </div>
</template>
