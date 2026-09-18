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
]

const { scrolled, headerHeight } = useHeaderScroll()

const route = useRoute()
const isHome = computed(() => route.path === "/")

// Na home o avatar entra/sai com a rolagem (animação). Nas demais páginas
// ele fica sempre visível.
const showAvatar = computed(() => !isHome.value || scrolled.value)

const header = ref<{ $el: HTMLElement } | null>(null)

onMounted(() => {
  const measure = () => {
    // Mede a altura base do header (sem a foto, que só aparece ao rolar),
    // por isso só atualizamos enquanto não estamos no estado "scrolled".
    const el = header.value?.$el
    if (el && !scrolled.value) headerHeight.value = el.offsetHeight
  }
  measure()
  useEventListener(window, "resize", measure)
})
</script>

<template>
  <BaseContainer
    ref="header"
    as="header"
    class="py-5 fixed top-0 left-1/2 -translate-x-1/2 z-20 max-w-max"
  >
    <nav
      class="flex gap-1 items-center p-1 rounded-lg border border-border/20 bg-accent/90 shadow backdrop-blur-xl"
    >
      <Transition name="header-avatar">
        <NuxtLink
          v-if="showAvatar"
          to="/"
          aria-label="Início"
          class="header-avatar relative shrink-0 h-9 w-9 overflow-hidden rounded-[0.875rem]"
        >
          <img
            src="/images/profile.png"
            alt="Pedro, visto de frente"
            width="36"
            height="36"
            class="h-full w-full object-cover"
          />
        </NuxtLink>
      </Transition>

      <NuxtLink
        v-for="link in links"
        :key="link.to"
        :to="link.to"
        class="nav-link microcopy rounded px-4 py-2.5 text-accent-fg underline-offset-4 transition-colors duration-200 hover:underline"
      >
        {{ link.label }}
      </NuxtLink>
    </nav>
  </BaseContainer>
</template>

<style scoped>
/* Página atual: a tinta cheia sobre o lavado de terracota, com um filete embaixo. */
.nav-link.router-link-active {
  @apply text-text underline;
}

/* Foto entra/sai com zoom enquanto a pílula cresce/encolhe suavemente. */
.header-avatar-enter-active,
.header-avatar-leave-active {
  transition:
    opacity 0.3s ease,
    transform 0.3s ease,
    width 0.3s ease;
}

.header-avatar-enter-from,
.header-avatar-leave-to {
  width: 0;
  opacity: 0;
  transform: scale(0);
}
</style>
