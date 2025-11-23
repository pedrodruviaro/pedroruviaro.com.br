<script setup lang="ts">
const currentYear = computed(() => new Date().getFullYear())
</script>

<template>
  <BaseContainer as="footer" class="mt-10 py-8 border-t border-neutral-800/60">
    <div class="flex flex-wrap items-center justify-between gap-3 text-sm">
      <NuxtLink
        to="/"
        class="font-medium text-neutral-300 hover:text-white transition-colors"
      >
        pedroruviaro.com.br
      </NuxtLink>

      <p class="text-neutral-500">
        &copy; {{ currentYear }} — Todos os direitos reservados.
      </p>
    </div>
  </BaseContainer>
</template>
