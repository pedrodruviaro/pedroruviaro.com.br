<script setup lang="ts"></script>

<template>
  <section class="max-w-2xl">
    <div
      class="relative w-20 h-20 rounded-full overflow-hidden ring-1 ring-border/60 dark:ring-border/15 shadow-glow"
    >
      <img
        src="https://avatars.githubusercontent.com/u/82953655"
        srcset="/images/avatar-160.webp 2x, /images/avatar-240.webp 3x"
        alt="Pedro, visto de frente"
        width="80"
        height="80"
        class="h-full w-full object-cover"
      />
    </div>

    <BaseTitle as="h1" size="lg" class="mt-7">
      Olá, eu sou o Pedro. <br />
      <span class="text-gradient">Desenvolvedor Front End</span>
    </BaseTitle>

    <p class="mt-6 text-text-muted leading-relaxed lg:text-lg">
      Desenvolvedor web com mais de três anos de experiência focado em
      front-end, especialmente na stack
      <strong class="font-semibold text-text">Vue</strong>,
      <strong class="font-semibold text-text">Nuxt</strong> e
      <strong class="font-semibold text-text">TypeScript</strong>. Atualmente,
      também navego no universo
      <strong class="font-semibold text-text">PHP/Laravel</strong> e
      <strong class="font-semibold text-text">Node.js</strong>, expandindo
      minhas habilidades para o back-end e projetos fullstack.
    </p>
  </section>
</template>
