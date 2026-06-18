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
      class="flex gap-1 items-center p-1 rounded-full border border-border/60 dark:border-border/10 bg-surface/70 backdrop-blur-xl shadow-soft"
    >
      <Transition name="header-avatar">
        <NuxtLink
          v-if="showAvatar"
          to="/"
          aria-label="Início"
          class="header-avatar relative shrink-0 h-9 w-9 rounded-full overflow-hidden ring-1 ring-border/60 dark:ring-border/15"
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

/* Foto entra/sai com zoom enquanto a pílula cresce/encolhe suavemente. */
.header-avatar-enter-active,
.header-avatar-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease, width 0.3s ease;
}

.header-avatar-enter-from,
.header-avatar-leave-to {
  width: 0;
  opacity: 0;
  transform: scale(0);
}
</style>
