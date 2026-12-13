<script setup lang="ts">
import { credentials } from "~/constants/management"

useSeoMeta({
  title: "Gestão",
  description:
    "Minha jornada de estudos em gestão de pessoas, negócios e TI, complementando minha atuação técnica como desenvolvedor.",
})

const TAG = "gestao"
const POSTS_LIMIT = 6

const { data: posts } = await useAsyncData("gestao-posts", () =>
  queryCollection("insights")
    .where("tag", "=", TAG)
    .select("id", "path", "title", "tag", "date")
    .order("date", "DESC")
    .limit(POSTS_LIMIT)
    .all(),
)

const inProgress = computed(() =>
  credentials.filter((item) => item.status === "andamento"),
)
const completed = computed(() =>
  credentials.filter((item) => item.status === "concluido"),
)
</script>

<template>
  <BaseContainer
    as="section"
    class="[&>div]:py-12 [&>div:first-child]:pt-0 lg:[&>div]:py-20"
  >
    <!-- 1. Introdução -->
    <div class="max-w-2xl">
      <p class="microcopy mb-4 text-text-muted">Gestão</p>

      <BaseTitle
        as="h1"
        size="xl"
        label="Uma nova fase de estudos"
        class="mb-6"
      />

      <div class="space-y-4 text-text-muted lg:text-lg">
        <p>
          Sempre gostei da parte de gestão dentro dos meus cargos técnicos:
          acompanhar entregas, alinhar escopo com times de marketing e design, e
          servir de ponte entre cliente e desenvolvimento. Com o tempo, percebi
          que queria aprofundar esse lado de forma mais estruturada, não só
          aprender na prática.
        </p>

        <p>
          Por isso decidi investir formalmente em estudos de gestão de pessoas,
          negócios e TI, complementando a bagagem técnica que já tenho em
          desenvolvimento web. A ideia é registrar aqui essa jornada:
          cursos, certificações e reflexões, conforme forem acontecendo.
        </p>

        <p>
          Comecei com um curso focado em gestão de pessoas e já estou fazendo
          outro, sempre buscando conectar o que aprendo com situações reais que
          vivi em projetos e times.
        </p>
      </div>
    </div>

    <!-- 2. Posts sobre o assunto -->
    <div>
      <div class="mb-8 flex items-end justify-between gap-4 lg:mb-10">
        <BaseTitle as="h2" size="md" label="O que venho escrevendo" />

        <NuxtLink
          to="/insights/tag/gestao"
          class="microcopy shrink-0 text-text-muted underline-offset-4 transition-all hover:text-text hover:underline"
        >
          Ver todos
        </NuxtLink>
      </div>

      <PostsList v-if="posts && posts.length > 0">
        <PostsCard
          v-for="post in posts"
          :key="post.id"
          :path="post.path"
          :title="post.title"
          :tag="post.tag"
          :date="post.date"
        />
      </PostsList>

      <p v-else class="text-text-muted">
        Em breve, os primeiros posts por aqui.
      </p>
    </div>

    <!-- 3. Certificações e cursos -->
    <div>
      <BaseTitle
        as="h2"
        size="md"
        label="Certificações e cursos"
        class="mb-8 lg:mb-10"
      />

      <div class="space-y-10">
        <div v-if="inProgress.length">
          <p class="microcopy mb-4 text-text-muted">Em andamento</p>

          <ul class="divide-y divide-border/20">
            <li
              v-for="item in inProgress"
              :key="item.title"
              class="grid gap-x-10 gap-y-2 py-6 first:pt-0 md:grid-cols-[9.5rem_1fr]"
            >
              <p class="microcopy text-text-muted md:pt-1">
                {{ item.period }}
              </p>

              <div>
                <BaseTitle as="h3" size="xs" :label="item.title" />
                <p class="mt-1 text-sm text-text-muted">
                  {{ item.institution }}
                </p>
                <p v-if="item.description" class="mt-2 text-sm text-text-muted">
                  {{ item.description }}
                </p>
              </div>
            </li>
          </ul>
        </div>

        <div v-if="completed.length">
          <p class="microcopy mb-4 text-text-muted">Concluídos</p>

          <ul class="divide-y divide-border/20">
            <li
              v-for="item in completed"
              :key="item.title"
              class="grid gap-x-10 gap-y-2 py-6 first:pt-0 md:grid-cols-[9.5rem_1fr]"
            >
              <p class="microcopy text-text-muted md:pt-1">
                {{ item.period }}
              </p>

              <div>
                <BaseTitle as="h3" size="xs" :label="item.title" />
                <p class="mt-1 text-sm text-text-muted">
                  {{ item.institution }}
                </p>
                <p v-if="item.description" class="mt-2 text-sm text-text-muted">
                  {{ item.description }}
                </p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </BaseContainer>
</template>
