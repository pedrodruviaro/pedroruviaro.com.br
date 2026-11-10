<script setup lang="ts">
const { scrolled } = useHeaderScroll()
</script>

<template>
  <section
    class="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16"
  >
    <!-- Retrato: no topo no mobile, na coluna da direita no desktop. Some ao
         rolar, quando o header assume a foto (ver `useHeaderScroll`). -->
    <div
      class="transition-opacity duration-500 lg:order-2 lg:pt-2"
      :class="scrolled ? 'opacity-0' : 'opacity-100'"
      :aria-hidden="scrolled"
    >
      <!-- Moldura impressa: um bloco de terracota deslocado atrás da foto,
           no lugar de sombra. A imagem tem 200x203 de origem, então 192px é
           o limite antes de perder nitidez. -->
      <div class="relative w-40 lg:w-48">
        <span
          aria-hidden="true"
          class="absolute inset-0 translate-x-3 translate-y-3 rounded-lg bg-accent"
        />

        <img
          src="/images/profile.png"
          alt="Pedro, visto de frente"
          width="192"
          height="195"
          class="relative block w-full rounded-lg border border-border/20 bg-surface object-cover"
        />
      </div>
    </div>

    <!-- A apresentação é o próprio texto corrido, em Lora, no lugar de um
         título curto seguido de parágrafo. -->
    <div class="lg:order-1">
      <h1
        class="max-w-[24ch] font-display text-3xl font-normal leading-[1.15] tracking-tight text-text lg:text-5xl"
      >
        Olá, eu sou o Pedro, desenvolvedor full stack.
      </h1>

      <p
        class="mt-6 max-w-[58ch] font-display text-lg italic leading-snug text-text lg:text-xl"
      >
        Construo algumas coisas por aí e escrevo sobre o processo.
      </p>

      <p class="mt-6 max-w-[58ch] text-text-muted lg:text-lg">
        Por aqui compartilho o que aprendo, erro e descubro no caminho: código,
        carreira e algumas reflexões sobre tecnologia.
      </p>
    </div>
  </section>
</template>
