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
    <nav
      class="flex gap-1 items-center p-1 rounded-full border border-border/60 dark:border-border/10 bg-surface/70 backdrop-blur-xl shadow-soft"
    >
      <NuxtLink
        v-for="link in links"
        :key="link.to"
        :to="link.to"
        class="nav-link text-sm font-medium px-4 py-2 rounded-full text-text-muted hover:text-text hover:bg-surface-2/80 transition-colors duration-200"
      >
        {{ link.label }}
      </NuxtLink>

      <span class="mx-0.5 h-5 w-px bg-border/60 dark:bg-border/15" />

      <LayoutThemeToggle />
    </nav>
  </BaseContainer>
</template>

<style scoped>
.nav-link.router-link-active {
  @apply font-semibold text-text bg-surface-2;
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
