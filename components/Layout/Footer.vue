<script setup lang="ts">
import { navLinks } from "~/constants/navigation"

const currentYear = new Date().getFullYear()
</script>

<template>
  <!-- Faixa escura: o fundo é a própria tinta (#1C1C1C) e o texto secundário
       é o cinza #AEAEAE, que só tem contraste suficiente aqui. -->
  <footer id="rodape" class="mt-24 bg-text text-bg lg:mt-36">
    <BaseContainer>
      <div
        class="grid gap-12 py-16 md:grid-cols-[1.5fr_1fr] lg:py-20"
      >
        <div class="space-y-5">
          <NuxtLink to="/" class="flex max-w-max items-center gap-2.5">
            <LogoMark size="sm" />
            <span class="font-medium tracking-tight">Pedro Ruviaro</span>
          </NuxtLink>

          <ContactEmailCta variant="dark" />

          <LayoutSocialLinks />
        </div>

        <nav aria-label="Rodapé" class="md:justify-self-end md:text-right">
          <ul class="space-y-2.5 text-sm">
            <li v-for="link in navLinks" :key="link.to">
              <NuxtLink :to="link.to" class="underline-offset-4 hover:underline">
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </nav>
      </div>

      <div
        class="flex flex-col gap-3 border-t border-bg/15 py-6 text-xs text-border sm:flex-row sm:items-center sm:justify-between"
      >
        <p>&copy; {{ currentYear }} Pedro Ruviaro. Todos os direitos reservados.</p>

        <NuxtLink
          to="/politica-de-privacidade"
          class="underline-offset-4 hover:text-bg hover:underline"
        >
          Política de privacidade
        </NuxtLink>
      </div>
    </BaseContainer>
  </footer>
</template>
