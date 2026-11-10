<script setup lang="ts">
/**
 * Campos do formulário de contato, renderizado na página /contato. O envio
 * passa por `/api/contato`, que é quem fala com o Apps Script da planilha
 * (o segredo fica no servidor).
 *
 * Não há autofoco: numa página inteira ele abriria o teclado no celular e
 * faria o leitor de tela pular a introdução.
 */
import { contactEmail } from "~/constants/social"

type Status = "idle" | "sending" | "success" | "error"

const status = ref<Status>("idle")

type Field = "nome" | "email" | "assunto"

const form = reactive<Record<Field, string>>({
  nome: "",
  email: "",
  assunto: "",
})

const errors = reactive<Record<Field, string>>({
  nome: "",
  email: "",
  assunto: "",
})

const successTitle = ref<{ $el: HTMLElement } | null>(null)

// O formulário some quando o envio dá certo, então o foco vai para a
// confirmação: quem navega por teclado ou leitor de tela não fica perdido.
watch(status, async (value) => {
  if (value !== "success") return
  await nextTick()
  successTitle.value?.$el.focus()
})

// Volta ao formulário vazio para uma nova mensagem
function reset() {
  form.nome = ""
  form.email = ""
  form.assunto = ""
  status.value = "idle"
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate() {
  errors.nome = form.nome.trim() ? "" : "Informe o seu nome."

  if (!form.email.trim()) {
    errors.email = "Informe o seu email."
  } else if (!EMAIL_PATTERN.test(form.email.trim())) {
    errors.email = "Esse email não parece válido."
  } else {
    errors.email = ""
  }

  errors.assunto = form.assunto.trim() ? "" : "Escreva a sua mensagem."

  return !errors.nome && !errors.email && !errors.assunto
}

async function handleSubmit() {
  if (status.value === "sending") return
  if (!validate()) return

  status.value = "sending"

  try {
    await $fetch("/api/contato", {
      method: "POST",
      body: {
        nome: form.nome.trim(),
        email: form.email.trim(),
        assunto: form.assunto.trim(),
      },
    })

    status.value = "success"
  } catch {
    // Mensagem genérica de propósito: o motivo real (validação, planilha
    // fora do ar, etc.) fica só no log do servidor, nunca no cliente.
    status.value = "error"
  }
}

const fieldClasses =
  "w-full rounded border bg-bg px-4 py-3 text-base text-text placeholder:text-text-muted transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2 focus:ring-offset-surface"

// O campo inválido ganha a borda cheia na tinta; a cor não é o único sinal,
// o `aria-invalid` e a mensagem abaixo do campo carregam o erro.
function borderClass(field: Field) {
  return errors[field] ? "border-brand" : "border-border/20"
}
</script>

<template>
  <!-- Confirmação: substitui o formulário para não dar margem a envio duplo -->
  <div v-if="status === 'success'" class="text-center">
    <p
      class="mx-auto grid h-11 w-11 place-items-center rounded border border-brand bg-accent text-accent-fg"
      aria-hidden="true"
    >
      ✓
    </p>

    <BaseTitle
      ref="successTitle"
      as="p"
      size="md"
      tabindex="-1"
      class="mt-5 focus:outline-none"
      label="Mensagem enviada!"
    />

    <p class="mx-auto mt-3 max-w-[38ch] text-sm text-text-muted">
      Obrigado pelo contato, {{ form.nome.trim() }}. Vou responder no
      {{ form.email.trim() }} o quanto antes.
    </p>

    <button
      type="button"
      class="microcopy mt-8 rounded border border-brand px-7 py-3 text-text transition-colors duration-200 hover:bg-accent"
      @click="reset"
    >
      Enviar outra mensagem
    </button>
  </div>

  <form v-else novalidate class="space-y-5" @submit.prevent="handleSubmit">
    <div>
      <label for="contato-nome" class="microcopy block text-text">
        Nome
      </label>

      <input
        id="contato-nome"
        v-model="form.nome"
        type="text"
        name="nome"
        autocomplete="name"
        maxlength="120"
        placeholder="Como posso te chamar?"
        :aria-invalid="Boolean(errors.nome)"
        :aria-describedby="errors.nome ? 'contato-nome-erro' : undefined"
        :class="[fieldClasses, borderClass('nome'), 'mt-2']"
      />

      <p v-if="errors.nome" id="contato-nome-erro" class="mt-2 text-sm font-medium text-brand">
        {{ errors.nome }}
      </p>
    </div>

    <div>
      <label for="contato-email" class="microcopy block text-text">
        Email
      </label>

      <input
        id="contato-email"
        v-model="form.email"
        type="email"
        name="email"
        autocomplete="email"
        maxlength="160"
        placeholder="seu@email.com"
        :aria-invalid="Boolean(errors.email)"
        :aria-describedby="errors.email ? 'contato-email-erro' : undefined"
        :class="[fieldClasses, borderClass('email'), 'mt-2']"
      />

      <p v-if="errors.email" id="contato-email-erro" class="mt-2 text-sm font-medium text-brand">
        {{ errors.email }}
      </p>
    </div>

    <div>
      <label for="contato-assunto" class="microcopy block text-text">
        Assunto
      </label>

      <textarea
        id="contato-assunto"
        v-model="form.assunto"
        name="assunto"
        rows="5"
        maxlength="3000"
        placeholder="Conte um pouco sobre o que você tem em mente."
        :aria-invalid="Boolean(errors.assunto)"
        :aria-describedby="errors.assunto ? 'contato-assunto-erro' : undefined"
        :class="[fieldClasses, borderClass('assunto'), 'mt-2 resize-y']"
      />

      <p
        v-if="errors.assunto"
        id="contato-assunto-erro"
        class="mt-2 text-sm font-medium text-brand"
      >
        {{ errors.assunto }}
      </p>
    </div>

    <!-- Falha no envio: o email direto fica como saída alternativa -->
    <p
      v-if="status === 'error'"
      role="alert"
      class="rounded-r border-l-2 border-brand bg-accent/40 px-4 py-3 text-sm text-text"
    >
      Não foi possível enviar a sua mensagem agora. Tente de novo em instantes ou
      me escreva direto em
      <a
        :href="`mailto:${contactEmail}`"
        class="font-medium text-brand underline underline-offset-4"
      >
        {{ contactEmail }}
      </a>
      .
    </p>

    <button
      type="submit"
      :disabled="status === 'sending'"
      class="microcopy group flex w-full items-center justify-center gap-2 rounded border border-brand px-6 py-4 text-text transition-colors duration-200 hover:bg-accent disabled:cursor-not-allowed disabled:border-border/20 disabled:text-text-muted"
    >
      {{ status === "sending" ? "Enviando..." : "Enviar mensagem" }}

      <span
        v-if="status !== 'sending'"
        aria-hidden="true"
        class="transition-transform duration-200 group-hover:translate-x-1"
      >
        →
      </span>
    </button>
  </form>
</template>
