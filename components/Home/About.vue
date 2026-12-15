<template>
  <section
    aria-labelledby="home-sobre"
    class="grid gap-10 md:grid-cols-[1fr_18rem] md:items-start md:gap-16 lg:grid-cols-[1fr_22rem]"
  >
    <div>
      <BaseTitle id="home-sobre" size="xl" caps>Sobre mim</BaseTitle>

      <p
        class="mt-8 text-balance text-2xl font-normal leading-[1.25] tracking-[-0.02em] text-text md:mt-12 md:text-[1.75rem]"
      >
        Construo produtos web e escrevo sobre o processo. Do levantamento de
        requisitos ao deploy, gosto de entender o problema antes de escrever a
        primeira linha de código.
      </p>

      <p class="mt-8 max-w-lg text-sm text-text-muted">
        São mais de 5 anos desenvolvendo aplicações web com React, TypeScript e,
        mais recentemente, C#/.NET, além de sites e landing pages com foco em
        performance, SEO e conversão. Cheguei à tecnologia em 2021, vindo da
        Química, e em 2024 co-fundei a wire, onde unimos desenvolvimento, design
        e marketing.
      </p>

      <div class="mt-8">
        <BaseButton to="/sobre" arrow>Mais sobre mim</BaseButton>
      </div>
    </div>

    <img
      src="/images/pedro-ruviaro.webp"
      alt="Retrato de Pedro Ruviaro sorrindo, de camiseta verde, sentado em um café"
      width="607"
      height="607"
      loading="lazy"
      decoding="async"
      class="aspect-[4/5] w-full max-w-xs bg-surface object-cover md:max-w-none"
    />
  </section>
</template>
