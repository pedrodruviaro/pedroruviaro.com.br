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
    class="py-6 fixed top-0 left-1/2 -translate-x-1/2 z-10 max-w-max"
  >
    <div
      class="flex gap-4 items-center px-6 py-2 rounded-full border border-neutral-700/40 bg-neutral-900/40 backdrop-blur-md transition-all"
    >
      <NuxtLink
        v-for="link in links"
        :key="link.to"
        :to="link.to"
        class="text-sm text-neutral-300 hover:text-white transition-colors"
      >
        {{ link.label }}
      </NuxtLink>
    </div>
  </BaseContainer>
</template>

<style scoped>
.router-link-active {
  @apply font-bold;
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
