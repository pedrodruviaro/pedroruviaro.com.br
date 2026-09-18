<script setup lang="ts">
const { open } = useContactDialog()

const currentYear = computed(() => new Date().getFullYear())
</script>

<template>
  <!-- Faixa creme: o rodapé é a única seção com fundo secundário, separada
       do corpo da página por um filete fino. -->
  <footer class="mt-20 lg:mt-32 border-t border-border/20 bg-surface">
    <BaseContainer>
      <!-- Chamada para contato: o único bloco "grande" do rodapé -->
      <section class="py-16 lg:py-24">
        <div
          class="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-16"
        >
          <div class="max-w-xl">
            <BaseTitle as="h2" size="lg" italic label="Vamos conversar?" />

            <p class="mt-5 text-text-muted">
              Projeto novo, parceria ou qualquer tipo de dúvida?
            </p>

            <p class="text-text-muted">
              Fale comigo, eu leio e respondo pessoalmente todas as mensagens.
            </p>

            <button
              type="button"
              class="microcopy mt-10 group inline-flex shrink-0 items-center gap-2 self-start rounded border border-brand px-7 py-3.5 text-text transition-colors duration-200 hover:bg-accent lg:self-auto"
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
        class="border-t border-border/20 flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between"
      >
        <NuxtLink
          to="/"
          class="microcopy text-text underline-offset-4 transition-all duration-200 hover:underline"
        >
          pedroruviaro.com.br
        </NuxtLink>

        <LayoutSocialLinks />

        <p class="microcopy text-text-muted">
          &copy; {{ currentYear }} - Todos os direitos reservados.
        </p>
      </div>
    </BaseContainer>

    <ContactDialog />
  </footer>
</template>
