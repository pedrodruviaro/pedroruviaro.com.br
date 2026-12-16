<script setup lang="ts">
/**
 * Campo de email + seta, do hero e do footer. Não envia nada: leva para
 * /contato com o email já preenchido no formulário (`?email=`). A validação
 * de verdade continua no `ContactForm`.
 */
const props = withDefaults(
  defineProps<{
    variant?: "light" | "dark"
  }>(),
  { variant: "light" },
)

const email = ref("")
const inputId = `email-cta-${useId()}`

function handleSubmit() {
  const value = email.value.trim()
  navigateTo({ path: "/contato", query: value ? { email: value } : {} })
}
</script>

<template>
  <form
    class="flex items-stretch"
    :class="props.variant === 'light' ? 'gap-2' : 'max-w-xs'"
    @submit.prevent="handleSubmit"
  >
    <!-- Bloco accent com a marca, como o quadrado à esquerda da referência -->
    <span
      v-if="props.variant === 'light'"
      aria-hidden="true"
      class="hidden w-24 shrink-0 place-items-center rounded bg-accent sm:grid"
    >
      <!-- O mesmo `/>` da LogoMark, sem o círculo -->
      <svg viewBox="12 15 26 20" class="h-6 w-auto stroke-accent-fg" fill="none">
        <path
          d="M14 33L21 17M28 18L36 25L28 32"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </span>

    <label :for="inputId" class="sr-only">Seu email</label>

    <div
      class="flex flex-1 items-center rounded transition-colors duration-200"
      :class="
        props.variant === 'light'
          ? 'h-14 border border-border bg-bg focus-within:border-text'
          : 'h-10 bg-bg'
      "
    >
      <input
        :id="inputId"
        v-model="email"
        type="email"
        name="email"
        autocomplete="email"
        maxlength="160"
        :placeholder="
          props.variant === 'light'
            ? 'Seu email para conversarmos'
            : 'Seu email'
        "
        class="h-full min-w-0 flex-1 bg-transparent text-text placeholder:text-text-muted focus:outline-none focus-visible:ring-0 focus-visible:ring-offset-0"
        :class="props.variant === 'light' ? 'px-5' : 'px-3 text-sm'"
      />

      <button
        type="submit"
        aria-label="Ir para o formulário de contato"
        class="grid h-full shrink-0 place-items-center text-text transition-colors duration-200 hover:text-accent"
        :class="props.variant === 'light' ? 'w-14' : 'w-10'"
      >
        <span aria-hidden="true" class="text-lg leading-none">↗</span>
      </button>
    </div>
  </form>
</template>
