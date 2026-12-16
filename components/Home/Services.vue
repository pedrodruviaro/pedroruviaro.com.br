<script setup lang="ts">
// Os serviços são só texto: troque à vontade. O `assunto` vai pré-preenchido
// na mensagem do formulário de /contato.
const services = [
  {
    title: "Sites e landing pages",
    description:
      "Páginas rápidas, acessíveis e pensadas para converter, do layout ao deploy.",
  },
  {
    title: "Sistemas e aplicações web",
    description:
      "Painéis, ERPs e ferramentas internas que organizam os processos e os dados do negócio.",
  },
  {
    title: "SEO técnico e performance",
    description:
      "Auditoria e correções para o seu site carregar rápido e ser encontrado no Google e nas IAs.",
  },
]

const contactLink = (title: string) => ({
  path: "/contato",
  query: { assunto: `Olá! Tenho interesse em: ${title.toLowerCase()}.` },
})
</script>

<template>
  <section aria-labelledby="home-servicos">
    <BaseTitle
      id="home-servicos"
      v-reveal
      size="xl"
      caps
      class="mb-12 lg:mb-16"
    >
      Serviços que<br />
      eu ofereço
    </BaseTitle>

    <ul v-reveal="{ group: true }" class="grid gap-12 md:grid-cols-3 md:gap-4">
      <li
        v-for="service in services"
        :key="service.title"
        class="flex flex-col"
      >
        <BaseTitle as="h3" size="sm" :label="service.title" class="max-w-[14ch]" />

        <p class="mb-8 mt-4 max-w-xs flex-1 text-sm text-text-muted">
          {{ service.description }}
        </p>

        <BaseButton
          :to="contactLink(service.title)"
          variant="secondary"
          block
          arrow
        >
          Solicitar
        </BaseButton>
      </li>
    </ul>
  </section>
</template>
