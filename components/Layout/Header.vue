<script setup lang="ts">
const links = [
  {
    label: "Início",
    to: "/",
  },
  {
    label: "Sobre",
    to: "/sobre",
  },
  {
    label: "Insights",
    to: "/insights",
  },
  {
    label: "Contato",
    to: "/contato",
  },
]

// Menu mobile: abre pelo botão de hambúrguer e fecha ao navegar, no Esc ou
// quando a tela cresce até o breakpoint em que os links ficam visíveis.
const isOpen = ref(false)

const close = () => {
  isOpen.value = false
}

const route = useRoute()
watch(() => route.fullPath, close)

onKeyStroke("Escape", () => {
  if (isOpen.value) close()
})

const isDesktop = useMediaQuery("(min-width: 768px)")
watch(isDesktop, (desktop) => {
  if (desktop) close()
})
</script>

<template>
  <header class="sticky top-0 z-20 border-b border-border/20 bg-bg">
    <BaseContainer class="flex h-16 items-center justify-between gap-6">
      <NuxtLink to="/" aria-label="Início" @click="close">
        <Logo />
      </NuxtLink>

      <!-- Desktop: links em linha, à direita -->
      <nav aria-label="Principal" class="hidden md:block">
        <ul class="flex items-center gap-8">
          <li v-for="link in links" :key="link.to">
            <NuxtLink
              :to="link.to"
              class="microcopy text-text underline-offset-4 hover:underline"
            >
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <!-- Mobile: botão de hambúrguer, vira um X quando o menu está aberto -->
      <button
        type="button"
        class="grid h-10 w-10 place-items-center rounded border border-border/20 text-text transition-colors duration-200 hover:border-brand hover:bg-accent md:hidden"
        :aria-expanded="isOpen"
        aria-controls="menu-mobile"
        :aria-label="isOpen ? 'Fechar menu' : 'Abrir menu'"
        @click="isOpen = !isOpen"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.75"
          stroke-linecap="round"
          aria-hidden="true"
        >
          <template v-if="isOpen">
            <path d="M6 6l12 12M18 6L6 18" />
          </template>
          <template v-else>
            <path d="M4 7h16M4 12h16M4 17h16" />
          </template>
        </svg>
      </button>
    </BaseContainer>

    <Transition name="menu">
      <nav
        v-if="isOpen"
        id="menu-mobile"
        aria-label="Principal"
        class="border-t border-border/20 bg-bg md:hidden"
      >
        <BaseContainer as="ul" class="py-2">
          <li v-for="link in links" :key="link.to">
            <NuxtLink
              :to="link.to"
              class="microcopy block py-3 text-text underline-offset-4 hover:underline"
              @click="close"
            >
              {{ link.label }}
            </NuxtLink>
          </li>
        </BaseContainer>
      </nav>
    </Transition>
  </header>
</template>

<style scoped>
.menu-enter-active,
.menu-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-0.5rem);
}

@media (prefers-reduced-motion: reduce) {
  .menu-enter-active,
  .menu-leave-active {
    transition: none;
  }
}
</style>
