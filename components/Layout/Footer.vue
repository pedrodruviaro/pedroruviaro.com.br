<script setup lang="ts">
const { open } = useContactDialog()

const currentYear = computed(() => new Date().getFullYear())
</script>

<template>
  <footer
    class="mt-16 lg:mt-24 border-t border-border/60 dark:border-border/10"
  >
    <BaseContainer>
      <!-- Chamada para contato: o único bloco "grande" do rodapé -->
      <section class="py-14 lg:py-20">
        <div
          class="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-16"
        >
          <div class="max-w-xl">
            <BaseTitle as="h2" size="lg" label="Vamos conversar?" />

            <p class="mt-4 leading-relaxed text-text-muted">
              Projeto novo, parceria ou qualquer tipo de dúvida?
            </p>

            <p class="leading-relaxed text-text-muted">
              Fale comigo, eu leio e respondo pessoalmente todas as mensagens.
            </p>

            <button
              type="button"
              class="mt-8 group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-transparent bg-brand px-6 py-3 text-sm font-medium text-brand-fg transition-colors duration-200 hover:bg-brand-2 lg:self-auto"
              @click="open"
            >
              Enviar uma mensagem

              <span
                aria-hidden="true"
                class="transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </button>
          </div>
        </div>
      </section>

      <div
        class="border-t border-border/60 flex flex-col gap-6 py-8 dark:border-border/10 sm:flex-row sm:items-center sm:justify-between"
      >
        <NuxtLink
          to="/"
          class="text-sm font-medium text-text underline-offset-4 transition-colors duration-200 hover:text-brand hover:underline"
        >
          pedroruviaro.com.br
        </NuxtLink>

        <LayoutSocialLinks />

        <p class="text-sm text-text-muted">
          &copy; {{ currentYear }} - Todos os direitos reservados.
        </p>
      </div>
    </BaseContainer>

    <ContactDialog />
  </footer>
</template>
