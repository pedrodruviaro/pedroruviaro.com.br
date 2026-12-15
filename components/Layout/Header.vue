<script setup lang="ts">
import { navLinks } from "~/constants/navigation"

// "Contato" já aparece como botão no fim do header: fora da lista de links.
const headerLinks = navLinks.filter((link) => link.to !== "/contato")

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

// A borda inferior só aparece depois que a página começa a rolar.
const { y: scrollY } = useWindowScroll()
const isScrolled = computed(() => scrollY.value > 0)

const isDesktop = useMediaQuery("(min-width: 768px)")
watch(isDesktop, (desktop) => {
  if (desktop) close()
})

// O link ativo ganha colchetes, como na referência: `[ Início ]`. As rotas
// internas (/insights/..., /portfolio/...) não são filhas no roteador, então
// o match por prefixo é feito aqui, e não pelo `router-link-active`.
const isActive = (to: string) =>
  to === "/" ? route.path === "/" : route.path.startsWith(to)
</script>

<template>
  <header
    class="sticky top-0 z-20 border-b bg-bg transition-colors duration-200"
    :class="isScrolled ? 'border-border/40' : 'border-transparent'"
  >
    <BaseContainer class="flex h-16 items-center justify-between gap-6">
      <NuxtLink
        to="/"
        aria-label="Pedro Ruviaro, início"
        class="flex items-center gap-2.5"
        @click="close"
      >
        <LogoMark size="sm" />
        <span class="font-medium uppercase tracking-tight text-text"
          >Pedro Ruviaro</span
        >
      </NuxtLink>

      <!-- Desktop: links em linha + CTA, à direita -->
      <div class="hidden items-center gap-8 md:flex">
        <nav aria-label="Principal">
          <ul class="flex items-center gap-5 lg:gap-7">
            <li v-for="link in headerLinks" :key="link.to">
              <NuxtLink
                :to="link.to"
                class="text-sm text-text underline-offset-4 hover:underline"
                :aria-current="isActive(link.to) ? 'page' : undefined"
              >
                <span v-if="isActive(link.to)" aria-hidden="true">[ </span
                >{{ link.label
                }}<span v-if="isActive(link.to)" aria-hidden="true"> ]</span>
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <BaseButton to="/contato">Contato</BaseButton>
      </div>

      <!-- Mobile: botão de hambúrguer, vira um X quando o menu está aberto -->
      <button
        type="button"
        class="grid h-10 w-10 place-items-center rounded bg-surface text-text transition-colors duration-200 hover:bg-text hover:text-bg md:hidden"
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
        class="border-t border-border/40 bg-bg md:hidden"
      >
        <BaseContainer as="ul" class="py-2">
          <li v-for="link in headerLinks" :key="link.to">
            <NuxtLink
              :to="link.to"
              class="block py-3 text-text underline-offset-4 hover:underline"
              :aria-current="isActive(link.to) ? 'page' : undefined"
              @click="close"
            >
              <span v-if="isActive(link.to)" aria-hidden="true">[ </span
              >{{ link.label
              }}<span v-if="isActive(link.to)" aria-hidden="true"> ]</span>
            </NuxtLink>
          </li>
          <li class="pb-3 pt-2">
            <BaseButton to="/contato" block arrow @click="close">
              Contato
            </BaseButton>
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
