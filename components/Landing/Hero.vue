<script setup lang="ts">
// Hero: o H1 é o próprio texto digitado num campo de busca, com o cursor
// piscando. Nada aqui espera animação: o texto está visível no primeiro paint
// (é o LCP). A foto fica atrás do campo, parcialmente coberta por ele.
</script>

<template>
  <section data-lp-hero class="overflow-hidden">
    <BaseContainer size="lg" class="pb-16 pt-4 md:pt-8 lg:pb-24">
      <p class="microcopy flex items-center gap-2 text-text-muted">
        <span data-decor class="size-1.5 rounded-full bg-accent" />
        Consultoria SEO para Google e IAs
      </p>

      <!-- O espaço acima do campo é padding (margem colapsaria com o wrapper) -->
      <div class="relative mt-6 pt-24 sm:pt-32 md:mt-8 lg:pt-24">
        <!-- Foto recortada: atrás do campo de busca, que a cobre em parte. No
             celular só aparece acima do campo; do md em diante desce até perto
             do fim dele, coberta à esquerda. -->
        <div
          class="absolute right-0 top-0 h-36 w-[36%] max-w-[25rem] overflow-hidden border border-border/50 bg-surface sm:h-48 md:bottom-10 md:h-auto md:w-[30%] lg:w-[27%]"
        >
          <LandingImg
            src="/images/pedro-ruviaro.webp"
            alt="Retrato de Pedro Ruviaro sorrindo, de camiseta verde, sentado em um café"
            :width="607"
            :height="607"
            loading="eager"
            class="h-full w-full object-cover object-[42%_30%]"
          />
        </div>

        <!-- Campo de busca com o H1 -->
        <div
          class="relative z-10 rounded border border-text bg-bg p-5 md:mr-[12%] md:p-8 lg:mr-[20%] lg:p-10"
        >
          <div
            data-decor
            aria-hidden="true"
            class="mb-5 flex items-center justify-between text-text-muted md:mb-7"
          >
            <svg
              viewBox="0 0 24 24"
              class="size-5 md:size-6"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
            >
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m15.5 15.5 5 5" />
            </svg>
            <span class="microcopy">↵ Enter</span>
          </div>

          <LandingHeading
            as="h1"
            class="lp-display text-balance text-[2.5rem] font-medium leading-[0.95] tracking-[-0.045em] text-text sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.25rem]"
          >
            Seu cliente está pesquisando. Faça ele encontrar você.<span
              class="lp-caret"
              aria-hidden="true"
            />
          </LandingHeading>
        </div>
      </div>

      <div class="mt-10 grid gap-8 md:mt-12 lg:grid-cols-12 lg:gap-10">
        <p class="max-w-xl text-lg text-text-muted md:text-xl lg:col-span-6">
          Eu encontro o que está travando seu site nas buscas e coloco a mão no
          código para corrigir. Para o Google e para as IAs que hoje também
          respondem ao seu cliente.
        </p>

        <div class="lg:col-span-5 lg:col-start-8">
          <LandingWhatsapp location="hero">
            Quero meu diagnóstico gratuito
          </LandingWhatsapp>
          <p class="mt-4 max-w-sm text-sm text-text-muted">
            Você me manda o site no WhatsApp e eu respondo com 3 pontos de
            melhoria.
          </p>
        </div>
      </div>
    </BaseContainer>
  </section>
</template>

<style>
/* Cursor de texto do campo de busca (hero e final) */
.lp-caret {
  display: inline-block;
  width: 0.06em;
  min-width: 2px;
  height: 0.82em;
  margin-left: 0.08em;
  vertical-align: -0.06em;
  background-color: rgb(var(--accent));
}

@media (prefers-reduced-motion: no-preference) {
  .lp-caret {
    animation: lp-blink 1.1s steps(1) infinite;
  }
}

@keyframes lp-blink {
  50% {
    opacity: 0;
  }
}
</style>
