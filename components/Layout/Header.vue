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
    class="py-6 fixed top-0 mx-auto max-w-max left-[50%] translate-x-[-50%] z-10"
  >
    <div
      class="flex gap-3 items-center border rounded-full shadow-sm border-neutral-700 mx-auto py-1.5 px-4 max-w-max bg-neutral-200 dark:bg-neutral-900"
    >
      <NuxtLink
        v-for="link in links"
        :to="link.to"
        class="hover:opacity-75 focus:opacity-75"
      >
        {{ link.label }}
      </NuxtLink>

      <ClientOnly>
        <template #fallback>
          <div
            class="h-6 w-12 relative rounded-full bg-neutral-800 dark:bg-neutral-300 flex items-center px-1 transition-colors"
          ></div>
        </template>
        <DarkModeToggler class="ml-3" />
      </ClientOnly>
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
