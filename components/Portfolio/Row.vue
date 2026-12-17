<script setup lang="ts">
/**
 * Linha da listagem de /portfolio: imagem à esquerda (16:10, a proporção dos
 * prints, sem cortar as laterais) e, à direita, o resumo do projeto e o CTA.
 * A linha inteira é clicável: o CTA é um link "esticado" (`after:inset-0`),
 * por isso o `BaseButton` usa `block`, que não ganha o `transform` magnético
 * que quebraria o posicionamento do pseudo-elemento.
 */
const props = withDefaults(
  defineProps<{
    path: string
    title: string
    /** Tipo do projeto ("Sistema interno") */
    category: string
    /** Contexto em que foi feito ("Migrate", "Projeto pessoal") */
    origin: string
    summary?: string
    stack?: string[]
    cover: { src: string; alt: string }
    headingAs?: "h2" | "h3"
  }>(),
  { summary: undefined, stack: () => [], headingAs: "h3" },
)

// Mais que isso quebra em várias linhas e briga com o resumo.
const MAX_TAGS = 5
const tags = computed(() => props.stack.slice(0, MAX_TAGS))
</script>

<template>
  <article
    class="group relative grid gap-6 border-t border-border/40 py-8 md:grid-cols-[1.3fr_1fr] md:gap-10 lg:grid-cols-[1.6fr_1fr] lg:py-10"
  >
    <div class="aspect-[16/10] overflow-hidden bg-surface">
      <img
        :src="props.cover.src"
        :alt="props.cover.alt"
        width="1440"
        height="900"
        loading="lazy"
        class="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
    </div>

    <div class="flex flex-col gap-5">
      <p class="microcopy text-text-muted">
        {{ props.category }} · {{ props.origin }}
      </p>

      <BaseTitle
        :as="props.headingAs"
        size="md"
        class="underline-offset-4 group-hover:underline"
      >
        {{ props.title }}
      </BaseTitle>

      <p v-if="props.summary" class="text-text-muted">{{ props.summary }}</p>

      <ul v-if="tags.length" class="flex flex-wrap gap-1.5">
        <BaseTag v-for="tech in tags" :key="tech" as="li">{{ tech }}</BaseTag>
      </ul>

      <div class="mt-auto w-full pt-2 sm:w-56">
        <BaseButton
          :to="props.path"
          block
          arrow
          :aria-label="`Ver o projeto ${props.title}`"
          class="after:absolute after:inset-0"
        >
          Ver projeto
        </BaseButton>
      </div>
    </div>
  </article>
</template>
