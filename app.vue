<script setup lang="ts">
useHead({
  htmlAttrs: {
    lang: "pt-BR",
  },
  titleTemplate: (chunk) => {
    return chunk ? `${chunk} - pedroruviaro` : "pedroruviaro"
  },
})
</script>

<template>
  <div>
    <NuxtLayout>
      <NuxtLoadingIndicator :height="3" color="#ffffff80" />
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<style>
html,
body {
  @apply font-['Lato'] scroll-smooth overflow-x-hidden bg-black text-zinc-100 antialiased transition-colors duration-200;
}

a {
  @apply border-zinc-200;
}

::selection {
  @apply bg-zinc-200 text-black;
}

.page-enter-active,
.page-leave-active {
  transition: all 0.225s;
}
.page-enter-from,
.page-leave-to {
  opacity: 0;
  filter: blur(0.5rem);
}

/* remove underline form h2 titles inside `prose` */
h2 a {
  text-decoration: none !important;
}
</style>
