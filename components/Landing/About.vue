<template>
  <section class="py-24 lg:py-40">
    <BaseContainer size="lg" class="grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
      <div class="lg:col-span-6">
        <LandingHeading
          class="lp-display text-balance text-4xl font-medium leading-[1] tracking-[-0.035em] text-text md:text-6xl"
        >
          Você fala direto com quem faz.
        </LandingHeading>
        <p class="mt-8 max-w-xl text-lg text-text-muted md:text-xl">
          Sou o Pedro, desenvolvedor full stack. Trabalho com web desde 2021 e
          já criei muitos sites e landing pages, dentro de agência e em projetos
          próprios. Por isso, olho para o SEO por inteiro: o código, o conteúdo e
          o que faz alguém entrar em contato.
        </p>
      </div>

      <div class="flex justify-center lg:col-span-4 lg:col-start-9">
        <CrachaBadge
          name="Pedro Ruviaro"
          role="Consultor SEO"
          extra="SEO · Performance · IA"
          photo="/images/pedro-ruviaro.webp"
          alt="Retrato de Pedro Ruviaro sorrindo, de camiseta verde, sentado em um café"
          class="w-full max-w-[17rem]"
        >
          <!-- A foto passa pela LandingImg para virar o alt no modo robô -->
          <template #photo="{ attrs }">
            <LandingImg v-bind="attrs" />
          </template>
        </CrachaBadge>
      </div>
    </BaseContainer>
  </section>
</template>
