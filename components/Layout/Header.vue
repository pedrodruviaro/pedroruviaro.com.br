<script setup lang="ts">
const links = [
  {
    label: "Início",
    to: "/",
  },
  {
    label: "Sobre",
    to: "/about",
  },
  {
    label: "Notas",
    to: "/notes",
  },
]
</script>

<template>
  <BaseContainer
    as="header"
    class="py-5 fixed top-0 left-1/2 -translate-x-1/2 z-20 max-w-max"
  >
    <div
      class="flex gap-1 items-center px-1 py-1 rounded-full border border-zinc-800 bg-black/90 backdrop-blur-md transition-all shadow-[0_0_0_1px_rgba(255,255,255,0.02)]"
    >
      <NuxtLink
        v-for="link in links"
        :key="link.to"
        :to="link.to"
        class="text-sm px-4 py-2 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors"
      >
        {{ link.label }}
      </NuxtLink>
    </div>
  </BaseContainer>
</template>

<style scoped>
.router-link-active {
  @apply font-semibold text-white bg-zinc-900;
}

.v-enter-active,
.v-leave-active {
  transition: all 0.25s ease;
}

.v-enter-from,
.v-leave-to {
  transform: translateX(25%);
  opacity: 0;
}
</style>
