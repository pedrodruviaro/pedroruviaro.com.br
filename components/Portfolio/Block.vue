<script setup lang="ts">
import type { PortfolioItem } from "~/types"

const props = withDefaults(
  defineProps<{
    item: PortfolioItem
    /** Inverte as colunas: carrossel à esquerda e texto à direita */
    reversed?: boolean
  }>(),
  { reversed: false },
)
</script>

<template>
  <article class="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
    <div class="min-w-0" :class="props.reversed ? 'lg:order-2' : 'lg:order-1'">
      <BaseTitle as="h2" size="lg" :label="props.item.title" class="mb-4" />

      <p class="leading-relaxed text-text-muted">
        {{ props.item.description }}
      </p>

      <ul class="mt-6 flex flex-wrap gap-1.5">
        <li
          v-for="tech in props.item.stack"
          :key="tech"
          class="rounded-full border border-border/60 bg-surface/50 px-3 py-1 text-xs font-medium text-text-muted dark:border-border/10"
        >
          {{ tech }}
        </li>
      </ul>

      <div
        v-if="props.item.liveUrl || props.item.repoUrl"
        class="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3"
      >
        <NuxtLink
          v-if="props.item.liveUrl"
          :href="props.item.liveUrl"
          target="_blank"
          rel="noopener"
          class="group inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-surface/60 px-5 py-2.5 text-sm font-medium text-text transition-colors duration-200 hover:border-brand/40 dark:border-border/10"
        >
          Ver o projeto
          <span
            aria-hidden="true"
            class="transition-transform duration-200 group-hover:translate-x-1"
          >
            →
          </span>
        </NuxtLink>

        <NuxtLink
          v-if="props.item.repoUrl"
          :href="props.item.repoUrl"
          target="_blank"
          rel="noopener"
          class="text-sm font-medium text-text-muted underline-offset-4 transition-colors duration-200 hover:text-text hover:underline"
        >
          Código no GitHub
        </NuxtLink>
      </div>
    </div>

    <!-- `min-w-0` é obrigatório: o Swiper roda com `overflow: visible` (senão o
         baralho é cortado) e, sem isso, o `min-width: auto` do grid deixa a
         coluna crescer até a soma da largura de todos os slides. -->
    <div class="min-w-0" :class="props.reversed ? 'lg:order-1' : 'lg:order-2'">
      <PortfolioCarousel
        :images="props.item.images"
        :label="props.item.title"
        :expandable="props.item.expandable"
      />
    </div>
  </article>
</template>
