<script setup lang="ts"></script>

<template>
  <section class="max-w-2xl space-y-6">
    <div
      class="w-20 h-20 rounded-full overflow-hidden ring-1 ring-neutral-800/60"
    >
      <img
        src="https://avatars.githubusercontent.com/u/82953655"
        srcset="/images/avatar-160.webp 2x, /images/avatar-240.webp 3x"
        alt="Pedro, visto de frente"
        width="80"
        height="80"
        class="object-cover grayscale"
      />
    </div>

    <BaseTitle
      as="h1"
      size="xl"
      class="font-medium leading-tight text-neutral-100"
    >
      Olá, eu sou o Pedro. <br />
      <strong class="font-extrabold text-white">Desenvolvedor Front End</strong>
    </BaseTitle>

    <p class="text-neutral-300 leading-relaxed lg:text-lg">
      Desenvolvedor web com mais de três anos de experiência focado em
      front-end, especialmente na stack
      <strong class="font-semibold text-white">Vue</strong>,
      <strong class="font-semibold text-white">Nuxt</strong> e
      <strong class="font-semibold text-white">TypeScript</strong>. Atualmente,
      também navego no universo
      <strong class="font-semibold text-white">PHP/Laravel</strong> e
      <strong class="font-semibold text-white">Node.js</strong>, expandindo
      minhas habilidades para o back-end e projetos fullstack.
    </p>
  </section>
</template>
