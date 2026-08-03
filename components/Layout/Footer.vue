<script setup lang="ts">
const currentYear = computed(() => new Date().getFullYear())
</script>

<template>
  <BaseContainer
    as="footer"
    class="mt-16 py-8 border-t border-border/60 dark:border-border/10"
  >
    <div class="flex flex-wrap items-center justify-between gap-3 text-sm">
      <NuxtLink
        to="/"
        class="font-medium text-text hover:text-brand transition-colors"
      >
        pedroruviaro.com.br
      </NuxtLink>

      <p class="text-text-muted">
        &copy; {{ currentYear }} - Todos os direitos reservados.
      </p>
    </div>
  </BaseContainer>
</template>
