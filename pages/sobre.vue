<script setup lang="ts">
import { socialLinks } from "~/constants/social"

const description =
  "Desenvolvedor full stack com foco em React, TypeScript e C#/.NET. Saiba mais sobre minha experiência, habilidades e projetos."

const title = "Sobre mim: desenvolvedor full stack"

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
})
</script>

<template>
  <BaseContainer>
    <div
      class="grid gap-10 pb-16 pt-10 md:grid-cols-[16rem_1fr] md:items-start md:gap-14 md:pt-16 lg:grid-cols-[20rem_1fr] lg:gap-20 lg:pb-24"
    >
      <!-- Perfil fixo no scroll a partir de md (o header tem h-16) -->
      <aside class="md:sticky md:top-24">
        <!-- Crachá: o nome dele é o h1 da página -->
        <CrachaBadge
          name="Pedro Ruviaro"
          role="Desenvolvedor full stack"
          extra="React · TypeScript · .NET"
          photo="/images/pedro-ruviaro.webp"
          alt="Retrato de Pedro Ruviaro sorrindo, de camiseta verde, sentado em um café"
          name-tag="h1"
          class="w-full max-w-[17rem]"
        />

        <ul class="mt-6 space-y-2 border-t border-border/40 pt-6 text-sm">
          <li v-for="link in socialLinks" :key="link.href">
            <NuxtLink
              :href="link.href"
              :target="link.target"
              :rel="link.rel"
              class="font-medium text-text underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
            >
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>
      </aside>

      <div>
        <AboutMe />
        <AboutExperiences />
        <AboutVolunteer />
      </div>
    </div>
  </BaseContainer>
</template>
