<script setup lang="ts">
import { portfolioGroups, portfolioOrigins } from "~/constants/portfolio"

const description =
  "Uma seleção de projetos em que eu atuei do primeiro rascunho até o deploy."

const title = "Portfólio: projetos web de ponta a ponta"

const { data: projects } = await useAsyncData("portfolio-list", () =>
  queryCollection("portfolio")
    .select(
      "id",
      "path",
      "title",
      "category",
      "summary",
      "stack",
      "group",
      "origin",
      "cover",
      "order",
    )
    .order("order", "ASC")
    .all(),
)

// A query já vem ordenada por `order`; o filter preserva a ordem em cada bloco.
const sections = computed(() =>
  portfolioGroups
    .map((group) => ({
      ...group,
      projects: (projects.value ?? []).filter((p) => p.group === group.key),
    }))
    .filter((group) => group.projects.length),
)

const route = useRoute()
const router = useRouter()

// Bloco pedido na URL (?secao=sites). Valor que não existe é ignorado.
const activeSection = computed(() =>
  sections.value.find((section) => section.key === route.query.secao),
)

// Cada bloco tem URL própria (/portfolio?secao=...), com título, descrição e
// canonical próprios, para poder ser encontrada e indexada.
const siteUrl = useSiteConfig().url.replace(/\/$/, "")

useSeoMeta({
  title: () =>
    activeSection.value
      ? `${activeSection.value.title}: portfólio de projetos web`
      : title,
  description: () =>
    activeSection.value
      ? `${activeSection.value.description} Projetos de Pedro Ruviaro.`
      : description,
  ogTitle: () => activeSection.value?.title ?? title,
  ogDescription: () => activeSection.value?.description ?? description,
})

useHead({
  link: [
    {
      rel: "canonical",
      href: () =>
        `${siteUrl}/portfolio${activeSection.value ? `?secao=${activeSection.value.key}` : ""}`,
    },
  ],
})

// Rola até o bloco respeitando o `scroll-padding-top` do header.
function scrollToSection(key: string, smooth: boolean) {
  const target = document.getElementById(key)
  if (!target) return

  target.scrollIntoView({
    behavior: smooth && !prefersReducedMotion() ? "smooth" : "auto",
    block: "start",
  })
  // Leitores de tela e teclado seguem para o bloco.
  target.focus({ preventScroll: true })
}

// O `href` é a URL de verdade (o link é rastreável e funciona sem JS); com JS
// a página rola e a URL ganha o parâmetro sem recarregar nem empilhar histórico.
function goTo(event: MouseEvent, key: string) {
  event.preventDefault()
  scrollToSection(key, true)
  router.replace({ query: { ...route.query, secao: key } })
}

// Acesso direto a /portfolio?secao=...: espera o layout assentar e rola.
onMounted(() => {
  const key = activeSection.value?.key
  if (!key) return
  requestAnimationFrame(() => requestAnimationFrame(() => scrollToSection(key, false)))
})
</script>

<template>
  <BaseContainer as="section">
    <BasePageHeader title="Projetos" />

    <nav aria-label="Blocos do portfólio" class="mb-16 lg:mb-24">
      <ul v-reveal="{ group: true }" class="grid gap-3 md:grid-cols-3">
        <li v-for="(section, index) in sections" :key="section.key">
          <a
            :href="`/portfolio?secao=${section.key}`"
            class="group flex min-h-24 flex-col justify-between gap-4 bg-accent-dark p-4 text-accent-fg transition-colors duration-200 hover:bg-text hover:text-bg"
            @click="goTo($event, section.key)"
          >
            <span
              class="microcopy transition-colors duration-200 group-hover:text-border"
            >
              {{ String(index + 1).padStart(2, "0") }} ·
              {{ section.projects.length }}
              {{ section.projects.length === 1 ? "projeto" : "projetos" }}
            </span>

            <span class="flex items-end justify-between gap-4">
              <span class="text-lg font-medium leading-tight tracking-tight">
                {{ section.title }}
              </span>
              <span
                aria-hidden="true"
                class="text-xl leading-none transition-transform duration-200 group-hover:translate-y-1"
              >
                ↓
              </span>
            </span>
          </a>
        </li>
      </ul>
    </nav>

    <div class="space-y-20 lg:space-y-28">
      <section
        v-for="section in sections"
        :id="section.key"
        :key="section.key"
        tabindex="-1"
        class="outline-none"
        :aria-labelledby="`grupo-${section.key}`"
      >
        <div v-reveal="{ group: true }" class="mb-8 max-w-2xl lg:mb-10">
          <BaseTitle :id="`grupo-${section.key}`" size="sm" caps>
            {{ section.title }}
          </BaseTitle>
          <p class="mt-3 text-text-muted">{{ section.description }}</p>
        </div>

        <ul class="border-b border-border/40">
          <li v-for="project in section.projects" :key="project.id">
            <PortfolioRow
              :path="project.path"
              :title="project.title"
              :category="project.category"
              :origin="portfolioOrigins[project.origin]"
              :summary="project.summary"
              :stack="project.stack"
              :cover="project.cover"
              heading-as="h3"
            />
          </li>
        </ul>
      </section>
    </div>
  </BaseContainer>
</template>
