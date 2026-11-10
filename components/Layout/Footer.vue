<script setup lang="ts">
const currentYear = computed(() => new Date().getFullYear())
</script>

<template>
  <!-- Faixa creme: o rodapé é a única seção com fundo secundário, separada
       do corpo da página por um filete fino. O contato vive em /contato. -->
  <footer class="mt-20 lg:mt-32 border-t border-border/20 bg-surface">
    <BaseContainer>
      <div
        class="flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between"
      >
        <NuxtLink
          to="/"
          class="microcopy text-text underline-offset-4 transition-all duration-200 hover:underline"
        >
          pedroruviaro.com.br
        </NuxtLink>

        <LayoutSocialLinks />

        <p class="microcopy text-text-muted">
          &copy; {{ currentYear }} - Todos os direitos reservados.
        </p>
      </div>
    </BaseContainer>
  </footer>
</template>
