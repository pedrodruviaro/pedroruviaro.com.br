<script setup lang="ts">
import { whatsappUrl } from "~/constants/whatsapp"
import { trackWhatsappClick } from "~/utils/attribution"
import { vInview } from "~/utils/inview"

// Final: tela cheia com a maior tipografia da página. O campo de busca do
// hero volta e, ao entrar na tela, se transforma no botão do WhatsApp. O
// botão é um <a> funcional desde o servidor (o campo é só decoração).
const href = whatsappUrl("final")
const track = () => trackWhatsappClick("final")
</script>

<template>
  <section data-lp-final class="flex min-h-[100svh] items-center py-24">
    <BaseContainer size="lg">
      <LandingHeading
        class="lp-display max-w-[13ch] text-balance text-[3.25rem] font-medium leading-[0.9] tracking-[-0.05em] text-text sm:text-7xl md:text-8xl lg:text-[9rem] xl:text-[10rem]"
      >
        Seu próximo cliente já está pesquisando.
      </LandingHeading>

      <div class="mt-10 grid gap-8 md:mt-14 lg:grid-cols-12 lg:items-end lg:gap-10">
        <p class="text-xl text-text-muted md:text-2xl lg:col-span-4">
          Me manda seu site. O diagnóstico inicial é gratuito.
        </p>

        <div class="lg:col-span-7 lg:col-start-6">
          <LandingTag label="a href=&quot;wa.me/…&quot;" />
          <a
            v-inview="0.7"
            :href="href"
            target="_blank"
            rel="noopener"
            data-cta
            data-cta-location="final"
            class="lp-morph group grid w-full overflow-hidden rounded border border-text"
            @click="track"
          >
            <!-- Campo de busca (decorativo) -->
            <span
              data-decor
              aria-hidden="true"
              class="lp-morph-field col-start-1 row-start-1 flex items-center gap-4 px-5 py-5 md:px-7 md:py-6"
            >
              <svg
                viewBox="0 0 24 24"
                class="size-6 shrink-0 text-text-muted"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
              >
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="m15.5 15.5 5 5" />
              </svg>
              <span class="text-2xl text-text-muted md:text-3xl">
                <span class="lp-morph-query">seusite.com.br</span><span class="lp-caret" />
              </span>
            </span>

            <!-- Botão: cobre o campo, entrando da esquerda -->
            <span
              class="lp-morph-button col-start-1 row-start-1 flex items-center justify-between gap-4 bg-accent px-5 py-5 text-accent-fg transition-colors duration-200 group-hover:bg-accent-dark md:px-7 md:py-6"
            >
              <span class="text-2xl font-medium leading-tight tracking-[-0.02em] md:text-3xl">
                Chamar o Pedro no WhatsApp
              </span>
              <span
                aria-hidden="true"
                class="text-2xl leading-none transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                >↗</span
              >
            </span>
          </a>
        </div>
      </div>
    </BaseContainer>
  </section>
</template>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .lp-morph-query {
    display: inline-block;
    clip-path: inset(0);
    transition: clip-path 0.9s steps(14, end);
  }
  .lp-morph-button {
    clip-path: inset(0);
    transition:
      clip-path 0.8s cubic-bezier(0.65, 0, 0.35, 1) 1.2s,
      background-color 0.2s ease;
  }

  .lp-morph[data-inview="out"] .lp-morph-query {
    clip-path: inset(0 100% 0 0);
  }
  .lp-morph[data-inview="out"] .lp-morph-button {
    clip-path: inset(0 100% 0 0);
  }
}
</style>
