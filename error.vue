<script setup lang="ts">
import type { NuxtError } from "#app"

const props = defineProps({
  error: Object as () => NuxtError,
})

const handleError = () => clearError({ redirect: "/" })
</script>

<template>
  <div>
    <main
      class="container mx-auto grid min-h-screen place-items-center px-4 text-center"
    >
      <div>
        <h2
          class="font-display text-8xl font-normal leading-[1.1] text-text sm:text-9xl"
        >
          {{ props.error?.statusCode || 404 }}
        </h2>
        <p
          class="mb-12 mt-6 font-display text-xl italic text-text-muted lg:text-2xl"
        >
          Parece que você se perdeu
        </p>
        <button
          @click="handleError"
          class="microcopy group inline-flex items-center gap-1.5 rounded border border-brand px-6 py-3 text-text transition-colors duration-200 hover:bg-accent"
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
