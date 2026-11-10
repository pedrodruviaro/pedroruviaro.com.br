/**
 * Envio do formulário de contato (página /contato) para uma planilha do Google Sheets.
 *
 * A gravação acontece aqui, no servidor, para o segredo não ir no bundle do
 * navegador. Configure no .env local e nas variáveis de ambiente do deploy:
 *
 *   NUXT_SHEETS_WEBHOOK_URL   URL do Apps Script publicado como Web App
 *   NUXT_SHEETS_SECRET        Segredo definido no próprio Apps Script
 *
 * Ver docs/google-sheets.md para o passo a passo de publicação do script.
 */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** Mesmos limites dos `maxlength` do formulário */
const MAX_LENGTH = {
  nome: 120,
  email: 160,
  assunto: 3000,
} as const

type ContactBody = {
  nome?: unknown
  email?: unknown
  assunto?: unknown
}

type SheetsResponse = {
  ok?: boolean
}

function readField(value: unknown) {
  return typeof value === "string" ? value.trim() : ""
}

export default defineEventHandler(async (event) => {
  const { sheets } = useRuntimeConfig(event)

  if (!sheets.webhookUrl || !sheets.secret) {
    console.error(
      "[contato] Credenciais da planilha ausentes: confira as variáveis NUXT_SHEETS_*",
    )

    throw createError({
      statusCode: 500,
      statusMessage: "Sheets webhook is not configured",
      message: "O envio de mensagens está indisponível no momento.",
    })
  }

  const body = await readBody<ContactBody>(event)

  const nome = readField(body?.nome)
  const email = readField(body?.email)
  const assunto = readField(body?.assunto)

  if (!nome || !email || !assunto) {
    throw createError({
      statusCode: 400,
      statusMessage: "Missing fields",
      message: "Preencha o nome, o email e o assunto.",
    })
  }

  if (!EMAIL_PATTERN.test(email)) {
    throw createError({
      statusCode: 400,
      statusMessage: "Invalid email",
      message: "Esse email não parece válido.",
    })
  }

  if (
    nome.length > MAX_LENGTH.nome ||
    email.length > MAX_LENGTH.email ||
    assunto.length > MAX_LENGTH.assunto
  ) {
    throw createError({
      statusCode: 400,
      statusMessage: "Field too long",
      message: "A mensagem passou do tamanho permitido.",
    })
  }

  try {
    const response = await $fetch<SheetsResponse>(sheets.webhookUrl, {
      method: "POST",
      body: {
        secret: sheets.secret,
        nome,
        email,
        assunto,
      },
    })

    if (!response?.ok) {
      throw new Error("resposta sem ok: true (segredo incorreto?)")
    }
  } catch (error) {
    const failure = error as { status?: number; data?: unknown; message?: string }

    const detail =
      typeof failure.data === "string" && failure.data
        ? failure.data
        : (failure.message ?? "motivo não informado")

    console.error(`[contato] Falha ao gravar na planilha (HTTP ${failure.status ?? "?"}): ${detail}`)

    throw createError({
      statusCode: 502,
      statusMessage: "Sheets webhook request failed",
      message: import.meta.dev
        ? `A planilha recusou o envio: ${detail}`
        : "Não foi possível enviar a sua mensagem agora.",
    })
  }

  return { ok: true }
})
