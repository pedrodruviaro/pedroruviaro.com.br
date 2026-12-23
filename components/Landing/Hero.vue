<script setup lang="ts">
// Hero: o H1 é o próprio texto digitado num campo de busca (só a borda e o
// cursor piscando, sem ícones). A foto fica atrás do campo, parcialmente
// coberta por ele.
// Entrada só em CSS (classes lp-enter-* do layout), a partir do primeiro
// paint, sem esperar o JS: o campo sobe sem mexer na opacidade (o H1 é o
// LCP e já é pintado no primeiro quadro), a foto se revela de baixo para
// cima e os textos de apoio sobem logo depois.
</script>

<template>
  <section class="overflow-hidden">
    <BaseContainer size="lg" class="pb-16 pt-4 md:pt-8 lg:pb-24">
      <!-- O espaço acima do campo é padding (margem colapsaria com o wrapper) -->
      <div class="relative pt-24 sm:pt-32 lg:pt-24">
        <!-- Foto recortada: atrás do campo de busca, que a cobre em parte. No
             celular só aparece acima do campo; do md em diante desce até perto
             do fim dele, coberta à esquerda. -->
        <div
          class="lp-enter-wipe absolute right-0 top-0 h-36 w-[36%] max-w-[25rem] overflow-hidden border border-border/50 bg-surface sm:h-48 md:bottom-10 md:h-auto md:w-[30%] lg:w-[27%]"
          style="--lp-delay: 0.1s"
        >
          <img
            src="/images/pedro-ruviaro.webp"
            alt="Retrato de Pedro Ruviaro sorrindo, de camiseta verde, sentado em um café"
            :width="607"
            :height="607"
            loading="eager"
            decoding="async"
            class="h-full w-full object-cover object-[42%_30%]"
          />
        </div>

        <!-- Campo de busca com o H1 -->
        <div
          class="lp-enter-lift relative z-10 rounded border border-text bg-bg px-5 py-6 md:mr-[12%] md:px-8 md:py-9 lg:mr-[20%] lg:px-10 lg:py-12"
        >
          <h1
            class="text-balance text-[2.5rem] font-medium leading-[0.95] tracking-[-0.045em] text-text sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.25rem]"
          >
            Consultoria SEO para o seu negócio ser encontrado no Google<span
              class="lp-caret"
              aria-hidden="true"
            />
          </h1>
        </div>
      </div>

      <div class="mt-10 grid gap-8 md:mt-12 lg:grid-cols-12 lg:gap-10">
        <p
          class="lp-enter-rise max-w-xl text-lg text-text-muted max-lg:order-2 md:text-xl lg:col-span-6"
          style="--lp-delay: 0.2s"
        >
          Quando alguém procura no Google o que você vende, seu site precisa
          aparecer. Eu analiso o seu e aponto o que melhorar. Se quiser, eu
          mesmo faço as mudanças.
        </p>

        <div
          class="lp-enter-rise max-lg:order-1 lg:col-span-5 lg:col-start-8"
          style="--lp-delay: 0.1s"
        >
          <!-- No celular o botão é o que flutua embaixo; aqui fica só a explicação -->
          <LandingWhatsapp location="hero" class="max-md:hidden">
            Quero meu diagnóstico gratuito
          </LandingWhatsapp>
          <p class="mt-4 max-w-sm text-sm text-text-muted max-md:mt-0 max-md:text-base">
            Grátis, pelo WhatsApp e direto comigo. Você manda o site e eu
            respondo com 3 pontos de melhoria.
          </p>
        </div>
      </div>
    </BaseContainer>
  </section>
</template>

<style>
/* Cursor de texto do campo de busca (hero e título da seção final) */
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
