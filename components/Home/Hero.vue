<script setup lang="ts">
const { scrolled } = useHeaderScroll()
</script>

<template>
  <section class="max-w-3xl">
    <div
      class="relative w-20 h-20 lg:w-32 lg:h-32 rounded-full overflow-hidden transition-opacity duration-500"
      :class="scrolled ? 'opacity-0' : 'opacity-100'"
      :aria-hidden="scrolled"
    >
      <img
        src="/images/profile.png"
        alt="Pedro, visto de frente"
        width="80"
        height="80"
        class="h-full w-full object-cover"
      />
    </div>

    <BaseTitle as="h1" size="xl" class="mt-7">
      Olá, eu sou o Pedro. <br />
      <span class="text-gradient">Desenvolvedor Front End</span>
    </BaseTitle>

    <p class="mt-6 max-w-[58ch] text-text-muted leading-relaxed lg:text-lg">
      <strong>Construo coisas e escrevo sobre o processo.</strong>
      Trabalho com produtos digitais e compartilho por aqui o que aprendo, erro
      e descubro no caminho.
    </p>
  </section>
</template>
