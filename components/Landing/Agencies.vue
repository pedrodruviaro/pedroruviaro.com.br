<template>
  <!-- Faixa curta e com menos destaque que o CTA principal -->
  <section class="bg-surface py-12 lg:py-16">
    <BaseContainer
      size="lg"
      class="grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-10"
    >
      <LandingHeading
        class="text-balance text-2xl font-medium leading-[1.1] tracking-[-0.02em] text-text md:text-4xl lg:col-span-4"
      >
        Tem uma agência? Eu entro no time.
      </LandingHeading>
      <p class="max-w-xl text-text-muted lg:col-span-5">
        Seu cliente precisa de SEO e você não tem um especialista na equipe?
        Podemos fechar uma parceria: você cuida da relação e eu cuido do SEO e da
        implementação.
      </p>
      <div class="lg:col-span-3 lg:justify-self-end">
        <LandingWhatsapp location="agencia" variant="outline">
          Conversar sobre parceria
        </LandingWhatsapp>
      </div>
    </BaseContainer>
  </section>
</template>
