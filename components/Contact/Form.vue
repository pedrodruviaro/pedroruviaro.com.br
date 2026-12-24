<script setup lang="ts">
import { contactEmail } from "~/constants/social"

type Status = "idle" | "sending" | "success" | "error"

const status = ref<Status>("idle")

type Field = "nome" | "email" | "assunto"

// `?email=` vem do hero/footer; `?assunto=`, dos botões de serviço da home
const route = useRoute()
const fromQuery = (key: string, max: number) => {
  const value = route.query[key]
  return typeof value === "string" ? value.trim().slice(0, max) : ""
}

const form = reactive<Record<Field, string>>({
  nome: "",
  email: fromQuery("email", 160),
  assunto: fromQuery("assunto", 3000),
})

const errors = reactive<Record<Field, string>>({
  nome: "",
  email: "",
  assunto: "",
})

const successTitle = ref<{ $el: HTMLElement } | null>(null)

// O formulário some no sucesso: o foco vai para a confirmação (acessibilidade)
watch(status, async (value) => {
  if (value !== "success") return
  await nextTick()
  successTitle.value?.$el.focus()
})

// Só com mouse/trackpad: no celular o autofoco abriria o teclado
const nomeInput = ref<HTMLInputElement | null>(null)

onMounted(() => {
  if (!window.matchMedia("(pointer: fine)").matches) return
  nomeInput.value?.focus({ preventScroll: true })
})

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
    // Genérica de propósito: o motivo real fica só no log do servidor
    status.value = "error"
  }
}

// Sem o anel de foco padrão: a borda que escurece já sinaliza
const fieldClasses =
  "w-full border-0 border-b bg-transparent px-0 py-3 text-lg text-text placeholder:text-text-muted transition-colors duration-200 focus:border-text focus:shadow-[0_1px_0_rgb(var(--text))] focus:outline-none focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0"

// No foco a borda continua vermelha, para o erro não sumir enquanto se corrige
function borderClass(field: Field) {
  return errors[field]
    ? "border-danger focus:border-danger focus:shadow-[0_1px_0_rgb(var(--danger))]"
    : "border-border"
}
</script>

<template>
  <div v-if="status === 'success'">
    <LogoMark size="lg" />

    <BaseTitle
      ref="successTitle"
      as="p"
      size="md"
      caps
      tabindex="-1"
      class="mt-6 focus:outline-none"
      label="Mensagem enviada!"
    />

    <p class="mt-3 max-w-[38ch] text-text-muted">
      Obrigado pelo contato, {{ form.nome.trim() }}. Vou responder no
      {{ form.email.trim() }} o quanto antes.
    </p>

    <BaseButton variant="secondary" class="mt-8" @click="reset">
      Enviar outra mensagem
    </BaseButton>
  </div>

  <form v-else novalidate class="space-y-8" @submit.prevent="handleSubmit">
    <div>
      <label for="contato-nome" class="microcopy block text-text-muted">
        Nome
      </label>

      <input
        id="contato-nome"
        ref="nomeInput"
        v-model="form.nome"
        type="text"
        name="nome"
        autocomplete="name"
        maxlength="120"
        placeholder="Como posso te chamar?"
        :aria-invalid="Boolean(errors.nome)"
        :aria-describedby="errors.nome ? 'contato-nome-erro' : undefined"
        :class="[fieldClasses, borderClass('nome')]"
      />

      <p
        v-if="errors.nome"
        id="contato-nome-erro"
        class="mt-2 text-sm font-medium text-danger"
      >
        {{ errors.nome }}
      </p>
    </div>

    <div>
      <label for="contato-email" class="microcopy block text-text-muted">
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
        :class="[fieldClasses, borderClass('email')]"
      />

      <p
        v-if="errors.email"
        id="contato-email-erro"
        class="mt-2 text-sm font-medium text-danger"
      >
        {{ errors.email }}
      </p>
    </div>

    <div>
      <label for="contato-assunto" class="microcopy block text-text-muted">
        Mensagem
      </label>

      <textarea
        id="contato-assunto"
        v-model="form.assunto"
        name="assunto"
        rows="4"
        maxlength="3000"
        placeholder="Conte um pouco sobre o que você tem em mente."
        :aria-invalid="Boolean(errors.assunto)"
        :aria-describedby="errors.assunto ? 'contato-assunto-erro' : undefined"
        :class="[fieldClasses, borderClass('assunto'), 'resize-y']"
      />

      <p
        v-if="errors.assunto"
        id="contato-assunto-erro"
        class="mt-2 text-sm font-medium text-danger"
      >
        {{ errors.assunto }}
      </p>
    </div>

    <p
      v-if="status === 'error'"
      role="alert"
      class="border-l-2 border-danger bg-surface px-4 py-3 text-sm text-text"
    >
      Não foi possível enviar a sua mensagem agora. Tente de novo em instantes ou
      me escreva direto em
      <a
        :href="`mailto:${contactEmail}`"
        class="font-medium text-accent underline underline-offset-4"
      >
        {{ contactEmail }}
      </a>
      .
    </p>

    <BaseButton
      type="submit"
      block
      :arrow="status !== 'sending'"
      :disabled="status === 'sending'"
    >
      {{ status === "sending" ? "Enviando..." : "Enviar mensagem" }}
    </BaseButton>

    <p class="text-xs text-text-muted">
      Ao enviar, você concorda com a
      <NuxtLink
        to="/politica-de-privacidade"
        class="text-text underline underline-offset-4 hover:text-accent"
        >política de privacidade</NuxtLink
      >.
    </p>
  </form>
</template>
