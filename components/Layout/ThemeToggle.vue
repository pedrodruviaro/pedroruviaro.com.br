<script setup lang="ts">
const { theme, init, toggle } = useTheme()

onMounted(() => {
  init()
})

const isDark = computed(() => theme.value === "dark")
</script>

<template>
  <button
    type="button"
    @click="toggle"
    :aria-label="isDark ? 'Ativar modo claro' : 'Ativar modo escuro'"
    :title="isDark ? 'Modo claro' : 'Modo escuro'"
    class="relative h-9 w-9 grid place-items-center rounded-full text-text-muted hover:text-text hover:bg-surface-2/80 transition-colors duration-200"
  >
    <ClientOnly>
      <Transition name="theme-icon" mode="out-in">
        <!-- Lua (modo escuro ativo) -->
        <svg
          v-if="isDark"
          key="moon"
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>

        <!-- Sol (modo claro ativo) -->
        <svg
          v-else
          key="sun"
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <path
            d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"
          />
        </svg>
      </Transition>

      <template #fallback>
        <span class="block h-[18px] w-[18px]" />
      </template>
    </ClientOnly>
  </button>
</template>

<style scoped>
.theme-icon-enter-active,
.theme-icon-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.theme-icon-enter-from {
  opacity: 0;
  transform: rotate(-90deg) scale(0.6);
}
.theme-icon-leave-to {
  opacity: 0;
  transform: rotate(90deg) scale(0.6);
}
</style>
