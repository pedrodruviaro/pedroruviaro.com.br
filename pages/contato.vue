<script setup lang="ts">
import { contactEmail } from "~/constants/social"

const description =
  "Projeto novo, parceria ou qualquer tipo de dúvida? Fale comigo, eu leio e respondo pessoalmente todas as mensagens."

const title = "Contato: vamos conversar sobre seu projeto"

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
})
</script>

<template>
  <BaseContainer as="section">
    <BasePageHeader>
      <template #title>Vamos<br />conversar?</template>
    </BasePageHeader>

    <div class="grid gap-14 md:grid-cols-[1fr_2fr] md:gap-16">
      <!-- Introdução + canal alternativo -->
      <div class="space-y-10">
        <div class="space-y-4 text-text-muted">
          <p>Projeto novo, parceria ou qualquer tipo de dúvida?</p>
          <p>Fale comigo, eu leio e respondo pessoalmente todas as mensagens.</p>
        </div>

        <div>
          <p class="microcopy mb-2 text-text-muted">Prefere email?</p>
          <a
            :href="`mailto:${contactEmail}`"
            class="break-all font-medium text-text underline decoration-accent underline-offset-4 hover:text-accent"
          >
            {{ contactEmail }}
          </a>
        </div>

        <div>
          <p class="microcopy mb-3 text-text-muted">Redes</p>
          <LayoutSocialLinks class="[&_a]:bg-surface" />
        </div>
      </div>

      <ContactForm />
    </div>
  </BaseContainer>
</template>
