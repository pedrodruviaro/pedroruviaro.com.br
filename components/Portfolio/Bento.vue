<script setup lang="ts">
/**
 * Imagens de um projeto em bento grid. No desktop a grade tem 6 colunas e o
 * padrão de tamanhos se repete a cada 5 imagens (uma grande 4x2, duas 2x1,
 * duas 3x1). Quando sobra um grupo incompleto no fim, os tamanhos mudam para
 * fechar a última linha sem buracos. No mobile as imagens empilham.
 *
 * Cada imagem abre o `<BaseLightbox />` (que precisa estar na página) com a
 * versão `full`, quando existir.
 */
type BentoImage = {
  src: string
  alt: string
  caption?: string
  full?: string
}

const props = defineProps<{
  images: BentoImage[]
  /** Nome do projeto, para o título do lightbox */
  label: string
}>()

const BIG = "md:col-span-4 md:row-span-2"
const SMALL = "md:col-span-2"
const HALF = "md:col-span-3"
const FULL = "md:col-span-6 md:row-span-2"

// Grupo completo e o fechamento de cada resto possível (1 a 4 imagens).
const FULL_GROUP = [BIG, SMALL, SMALL, HALF, HALF]
const TAILS: Record<number, string[]> = {
  1: [FULL],
  2: [HALF, HALF],
  3: [BIG, SMALL, SMALL],
  4: [BIG, SMALL, SMALL, FULL],
}

const spans = computed(() => {
  const total = props.images.length
  const lastGroupStart = total - (total % 5 || 5)
  const tail = TAILS[total - lastGroupStart] ?? FULL_GROUP

  return props.images.map((_, index) =>
    index < lastGroupStart
      ? FULL_GROUP[index % 5]
      : tail[index - lastGroupStart],
  )
})

const { open } = useLightbox()

function expand(image: BentoImage) {
  open({
    src: image.full || image.src,
    alt: image.alt,
    title: image.caption ? `${props.label}: ${image.caption}` : props.label,
  })
}
</script>

<template>
  <ul class="grid gap-3 md:auto-rows-[240px] md:grid-cols-6">
    <li
      v-for="(image, index) in props.images"
      :key="`${image.src}-${index}`"
      class="relative aspect-[4/3] overflow-hidden bg-surface md:aspect-auto"
      :class="spans[index]"
    >
      <button
        type="button"
        class="group block h-full w-full cursor-zoom-in"
        :aria-label="`Ampliar: ${image.caption || image.alt}`"
        @click="expand(image)"
      >
        <img
          :src="image.src"
          :alt="image.alt"
          width="1200"
          height="900"
          loading="lazy"
          class="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />

        <span
          v-if="image.caption"
          class="absolute left-0 top-0 bg-text px-2.5 py-1 text-xs text-bg"
        >
          {{ image.caption }}
        </span>
      </button>
    </li>
  </ul>
</template>
