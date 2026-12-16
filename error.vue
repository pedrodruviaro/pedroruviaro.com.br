<script setup lang="ts">
import type { NuxtError } from "#app"

const props = defineProps({
  error: Object as () => NuxtError,
})

const handleError = () => clearError({ redirect: "/" })
</script>

<template>
  <main
    class="mx-auto grid min-h-screen max-w-6xl place-items-center px-4 text-center"
  >
    <div>
      <LogoMark size="lg" class="mx-auto" />

      <p
        class="mt-8 text-[7rem] font-medium leading-[0.85] tracking-[-0.06em] text-text sm:text-[10rem]"
      >
        {{ props.error?.statusCode || 404 }}
      </p>

      <h1 class="mt-6 text-lg text-text-muted lg:text-xl">
        Parece que você se perdeu.
      </h1>

      <BaseButton class="mt-10" arrow @click="handleError">
        Voltar para o início
      </BaseButton>
    </div>
  </main>
</template>
