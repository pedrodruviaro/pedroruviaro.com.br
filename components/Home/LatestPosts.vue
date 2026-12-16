<script setup lang="ts">
import { formatDate } from "~/utils/post/formatDate"

const { data: posts } = await useAsyncData("home-posts", () =>
  queryCollection("insights")
    .select("id", "path", "title", "tag", "date")
    .order("date", "DESC")
    .limit(4)
    .all(),
)
</script>

<template>
  <!-- Seção sobre o fundo branco padrão que encosta no footer (o -mb anula o
       mt do footer); os cards ficam em cinza para se destacar do branco. -->
  <section
    aria-labelledby="home-insights"
    class="-mb-24 py-20 lg:-mb-36 lg:py-32"
  >
    <BaseContainer>
      <div
        v-reveal="{ group: true }"
        class="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:mb-14"
      >
        <BaseTitle id="home-insights" size="xl" caps>
          O que eu ando<br />
          escrevendo
        </BaseTitle>

        <div class="w-full sm:w-64">
          <BaseButton to="/insights" block arrow>Todos os insights</BaseButton>
        </div>
      </div>

      <ul v-reveal="{ group: true }" class="grid gap-4 md:grid-cols-2">
        <li v-for="post in posts" :key="post.id">
          <NuxtLink
            :to="post.path"
            class="group flex h-full min-h-52 flex-col justify-between gap-10 bg-surface p-6 lg:p-8"
          >
            <div class="flex items-center justify-between gap-4">
              <BaseTag>{{ post.tag }}</BaseTag>
              <span
                aria-hidden="true"
                class="text-accent transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                >↗</span
              >
            </div>

            <div>
              <h3
                class="text-xl font-medium tracking-tight text-text underline-offset-4 group-hover:underline"
              >
                {{ post.title }}
              </h3>
              <p class="mt-3 text-xs text-text-muted">
                {{ formatDate(post.date) }}
              </p>
            </div>
          </NuxtLink>
        </li>
      </ul>
    </BaseContainer>
  </section>
</template>
