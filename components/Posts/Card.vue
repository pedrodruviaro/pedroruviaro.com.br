<script setup lang="ts">
import { formatDate } from "~/utils/post/formatDate"

const props = defineProps<{
  path: string
  title: string
  date: string
  tag: string
  description?: string
}>()
</script>

<template>
  <!-- O card inteiro é clicável pelo link do título (`after:absolute
       after:inset-0` estica a área), e a tag é um segundo link por cima dele
       (`z-10`): dois <a> não podem ficar um dentro do outro. -->
  <li
    class="group relative grid items-center gap-x-8 gap-y-4 border-b border-border/40 py-6 md:grid-cols-[1fr_auto] lg:py-7"
  >
    <div>
      <p class="mb-2 text-sm text-text-muted">{{ formatDate(props.date) }}</p>

      <h3
        class="text-lg font-medium tracking-tight text-text md:text-xl"
      >
        <NuxtLink
          :to="props.path"
          class="underline-offset-4 after:absolute after:inset-0 group-hover:underline"
        >
          {{ props.title }}
        </NuxtLink>
      </h3>

      <p v-if="props.description" class="mt-2 text-sm text-text-muted">
        {{ props.description }}
      </p>
    </div>

    <div class="flex items-center gap-4">
      <NuxtLink
        v-if="props.tag"
        :to="`/insights/tag/${encodeURIComponent(props.tag)}`"
        :aria-label="`Ver posts sobre ${props.tag}`"
        class="relative z-10"
      >
        <BaseTag class="transition-colors duration-200 hover:border-text">
          {{ props.tag }}
        </BaseTag>
      </NuxtLink>

      <span
        aria-hidden="true"
        class="hidden text-accent transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 md:inline"
        >↗</span
      >
    </div>
  </li>
</template>
