<script setup lang="ts">
import { navLinks } from "~/constants/navigation"
import { contactEmail } from "~/constants/social"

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

// Com o menu aberto a página por baixo não rola.
watch(isOpen, (open) => {
  document.documentElement.style.overflow = open ? "hidden" : ""
})
onBeforeUnmount(() => {
  document.documentElement.style.overflow = ""
})

// A borda inferior só aparece depois que a página começa a rolar, e a barra
// some ao rolar para baixo e volta ao rolar para cima (ou com o menu aberto
// e quando um link dela recebe foco).
const { y: scrollY } = useWindowScroll()
const isScrolled = computed(() => scrollY.value > 0)

const isHidden = ref(false)
watch(scrollY, (current, previous) => {
  const delta = current - previous
  if (Math.abs(delta) < 6) return
  isHidden.value = delta > 0 && current > 240
})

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
    class="sticky top-0 z-20 border-b transition-[transform,border-color,background-color] duration-300 ease-out focus-within:translate-y-0 motion-reduce:transition-none"
    :class="[
      // Com o menu aberto a barra acompanha o fundo escuro dele
      isOpen ? 'border-transparent bg-text' : 'bg-bg',
      !isOpen && (isScrolled ? 'border-border/40' : 'border-transparent'),
      isHidden && !isOpen ? '-translate-y-full' : 'translate-y-0',
    ]"
  >
    <!-- Entrada: logo, navegação e hambúrguer descem em sequência (anima os
         filhos, não o <header>, que já usa transform para esconder ao rolar). -->
    <BaseContainer
      v-reveal="{ group: true, y: -20 }"
      class="flex h-16 items-center justify-between gap-6"
    >
      <NuxtLink
        to="/"
        aria-label="Pedro Ruviaro, início"
        class="flex items-center gap-2.5"
        @click="close"
      >
        <LogoMark size="sm" />
        <span
          class="font-medium uppercase tracking-tight transition-colors duration-300 motion-reduce:transition-none"
          :class="isOpen ? 'text-bg' : 'text-text'"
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

      <!-- Mobile: duas barras que viram um X quando o menu está aberto -->
      <button
        type="button"
        class="grid h-10 w-10 place-items-center rounded transition-colors duration-200 md:hidden"
        :class="
          isOpen
            ? 'bg-bg text-text'
            : 'bg-surface text-text hover:bg-text hover:text-bg'
        "
        :aria-expanded="isOpen"
        aria-controls="menu-mobile"
        :aria-label="isOpen ? 'Fechar menu' : 'Abrir menu'"
        @click="isOpen = !isOpen"
      >
        <span class="relative block h-3 w-5" aria-hidden="true">
          <span
            class="absolute left-0 top-0 h-0.5 w-full bg-current transition-transform duration-300 ease-out motion-reduce:transition-none"
            :class="isOpen ? 'translate-y-[5px] rotate-45' : ''"
          />
          <span
            class="absolute bottom-0 left-0 h-0.5 w-full bg-current transition-transform duration-300 ease-out motion-reduce:transition-none"
            :class="isOpen ? '-translate-y-[5px] -rotate-45' : ''"
          />
        </span>
      </button>
    </BaseContainer>
  </header>

  <!-- Menu mobile: tela cheia escura que se abre de cima para baixo, com os
       links grandes, o CTA e os contatos no rodapé. Fica fora do
       <header> porque ele tem `transform`, que prenderia o `fixed`. -->
  <Transition name="menu">
    <div
      v-if="isOpen"
      id="menu-mobile"
      class="fixed inset-0 z-10 overflow-y-auto bg-text pt-16 text-bg md:hidden"
    >
      <BaseContainer class="flex min-h-full flex-col justify-between gap-10 pb-8 pt-6">
        <nav aria-label="Principal">
          <ul class="divide-y divide-border/25 border-y border-border/25">
            <li
              v-for="(link, index) in headerLinks"
              :key="link.to"
              class="menu-item"
              :style="{ '--i': index }"
            >
              <NuxtLink
                :to="link.to"
                class="group flex items-center gap-4 py-4"
                :aria-current="isActive(link.to) ? 'page' : undefined"
                @click="close"
              >
                <span
                  class="text-4xl font-medium uppercase leading-none tracking-tighter transition-colors duration-200 group-hover:text-accent"
                  :class="isActive(link.to) ? 'text-accent' : 'text-bg'"
                >
                  {{ link.label }}
                </span>
                <span
                  v-if="isActive(link.to)"
                  aria-hidden="true"
                  class="ml-auto size-2 rounded-full bg-accent"
                />
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <div
          class="menu-item space-y-6"
          :style="{ '--i': headerLinks.length }"
        >
          <BaseButton to="/contato" variant="inverse" block arrow @click="close">
            Vamos conversar
          </BaseButton>

          <div class="flex items-center justify-between gap-4">
            <a
              :href="`mailto:${contactEmail}`"
              class="min-w-0 truncate text-sm text-border underline-offset-4 hover:text-bg hover:underline"
            >
              {{ contactEmail }}
            </a>
            <LayoutSocialLinks />
          </div>
        </div>
      </BaseContainer>
    </div>
  </Transition>
</template>

<style scoped>
/* A tela abre de cima para baixo (clip-path) e os itens sobem em sequência
   (--i define o atraso de cada um). Ao fechar, some rápido e sem escalonar. */
.menu-enter-active,
.menu-leave-active {
  transition: clip-path 0.55s cubic-bezier(0.76, 0, 0.24, 1);
}

.menu-leave-active {
  transition-duration: 0.35s;
}

.menu-enter-from,
.menu-leave-to {
  clip-path: inset(0 0 100% 0);
}

.menu-enter-active .menu-item {
  transition:
    opacity 0.5s ease,
    transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
  transition-delay: calc(var(--i) * 70ms + 220ms);
}

.menu-enter-from .menu-item {
  opacity: 0;
  transform: translateY(1.5rem);
}

.menu-leave-active .menu-item {
  transition: opacity 0.2s ease;
}

.menu-leave-to .menu-item {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .menu-enter-active,
  .menu-leave-active,
  .menu-enter-active .menu-item,
  .menu-leave-active .menu-item {
    transition: none;
    transition-delay: 0s;
  }
}
</style>
