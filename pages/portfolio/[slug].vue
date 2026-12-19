<script setup lang="ts">
import { portfolioOrigins } from "~/constants/portfolio"

const route = useRoute()

const { data: project } = await useAsyncData(`project-${route.path}`, () =>
  queryCollection("portfolio").path(route.path).first(),
)

// Projeto inexistente: mostra a mensagem amigável, mas responde 404 (SEO).
if (!project.value) setResponseStatus(404)

useSeoMeta({
  title: () =>
    project.value
      ? `${project.value.title}: ${project.value.category.toLowerCase()}`
      : "Projeto não encontrado",
  description: () =>
    project.value
      ? (project.value.summary ??
        `${project.value.title}: ${project.value.category.toLowerCase()} desenvolvido por Pedro Ruviaro.`)
      : undefined,
  ogTitle: () => project.value?.title,
  ogImage: () => project.value?.cover.src,
})
</script>

<template>
  <BaseContainer as="article">
    <template v-if="project">
      <NuxtLink
        to="/portfolio"
        class="group mb-10 inline-flex items-center gap-1.5 text-sm text-text-muted underline-offset-4 hover:text-text hover:underline"
      >
        <span
          aria-hidden="true"
          class="transition-transform duration-200 group-hover:-translate-x-1"
          >←</span
        >
        Todos os projetos
      </NuxtLink>

      <BasePageHeader :title="project.title">
        <p v-if="project.summary">{{ project.summary }}</p>
      </BasePageHeader>

      <div class="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <!-- Ficha do projeto: fixa no scroll a partir de lg (duas colunas) -->
        <aside class="space-y-8 lg:sticky lg:top-24 lg:self-start">
          <dl class="grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-1">
            <div>
              <dt class="microcopy mb-1 text-text-muted">Tipo</dt>
              <dd>{{ project.category }}</dd>
            </div>
            <div>
              <dt class="microcopy mb-1 text-text-muted">Contexto</dt>
              <dd>{{ portfolioOrigins[project.origin] }}</dd>
            </div>
          </dl>

          <div v-if="project.stack.length">
            <p class="microcopy mb-3 text-text-muted">Stack</p>
            <ul class="flex flex-wrap gap-1.5">
              <BaseTag v-for="tech in project.stack" :key="tech" as="li">
                {{ tech }}
              </BaseTag>
            </ul>
          </div>

          <div
            v-if="project.liveUrl || project.repoUrl"
            class="flex flex-col items-start gap-3"
          >
            <BaseButton
              v-if="project.liveUrl"
              :to="project.liveUrl"
              external
              arrow
            >
              Ver o projeto
            </BaseButton>

            <BaseButton
              v-if="project.repoUrl"
              :to="project.repoUrl"
              external
              arrow
              variant="secondary"
            >
              Código no GitHub
            </BaseButton>
          </div>
        </aside>

        <div class="prose prose-lg">
          <ContentRenderer :value="project" />
        </div>
      </div>

      <PortfolioBento
        v-if="project.images.length"
        :images="project.images"
        :label="project.title"
        class="mt-16 lg:mt-24"
      />

      <BaseLightbox />
    </template>

    <div v-else class="grid min-h-[50vh] place-items-center text-center">
      <div>
        <BaseTitle as="h1" size="lg" caps label="Projeto não encontrado" />
        <BaseButton to="/portfolio" class="mt-8">Ver todos os projetos</BaseButton>
      </div>
    </div>
  </BaseContainer>
</template>
