<script setup lang="ts">
import type { NuxtError } from "#app"

const props = defineProps({
  error: Object as () => NuxtError,
})

const handleError = () => clearError({ redirect: "/" })
</script>

<template>
  <div>
    <LayoutBackground />
    <main
      class="container mx-auto grid min-h-screen place-items-center px-4 text-center"
    >
      <div>
        <h2
          class="font-display text-8xl leading-none text-gradient sm:text-9xl"
        >
          {{ props.error?.statusCode || 404 }}
        </h2>
        <p class="mb-10 mt-5 text-lg text-text-muted lg:text-xl">
          Parece que você se perdeu
        </p>
        <button
          @click="handleError"
          class="group inline-flex items-center gap-1.5 rounded-full border border-border/60 dark:border-border/10 bg-surface/60 px-5 py-2.5 text-sm font-medium text-text transition-all duration-200 hover:border-brand/40 hover:shadow-glow"
        >
          <span
            class="transition-transform duration-200 group-hover:-translate-x-1"
            aria-hidden="true"
            >←</span
          >
          Voltar para o início
        </button>
      </div>
    </main>
  </div>
</template>
