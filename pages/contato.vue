<script setup lang="ts">
import { contactEmail } from "~/constants/social"

useSeoMeta({
  title: "Contato",
  description:
    "Projeto novo, parceria ou qualquer tipo de dúvida? Fale comigo, eu leio e respondo pessoalmente todas as mensagens.",
  ogTitle: "Contato",
  ogDescription:
    "Projeto novo, parceria ou qualquer tipo de dúvida? Fale comigo, eu leio e respondo pessoalmente todas as mensagens.",
})
</script>

<template>
  <BaseContainer as="section">
    <div class="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
      <!-- Introdução + canal alternativo -->
      <div class="max-w-xl">
        <p class="microcopy mb-4 text-text-muted">Contato</p>

        <BaseTitle as="h1" size="xl" label="Vamos conversar?" class="mb-6" />

        <div class="space-y-4 text-text-muted lg:text-lg">
          <p>Projeto novo, parceria ou qualquer tipo de dúvida?</p>

          <p>
            Fale comigo, eu leio e respondo pessoalmente todas as mensagens.
          </p>
        </div>

        <p class="microcopy mt-10 text-text-muted">Prefere email?</p>

        <a
          :href="`mailto:${contactEmail}`"
          class="mt-2 inline-block font-medium text-brand underline-offset-4 transition-all duration-200 hover:underline"
        >
          {{ contactEmail }}
        </a>
      </div>

      <!-- Formulário: superfície plana, a profundidade vem da cor -->
      <div class="rounded-lg border border-border/20 bg-surface p-6 lg:p-10">
        <ContactForm />
      </div>
    </div>
  </BaseContainer>
</template>
