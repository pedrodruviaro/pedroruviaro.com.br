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

    <!-- Sem título de display: a apresentação é o próprio texto corrido -->
    <h1 class="mt-7 max-w-[55ch] text-lg leading-relaxed text-text lg:text-xl">
      Olá, eu sou o <strong class="font-semibold">Pedro</strong>, desenvolvedor
      front-end. Construo algumas coisas por aí e escrevo sobre o processo.
    </h1>

    <p class="mt-4 max-w-[58ch] text-text-muted leading-relaxed lg:text-lg">
      Por aqui compartilho o que aprendo, erro e descubro no caminho: código,
      carreira e algumas reflexões sobre tecnologia.
    </p>
  </section>
</template>
