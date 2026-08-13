/**
 * Envio do formulário de contato (rodapé) através do EmailJS.
 *
 * O disparo acontece aqui, no servidor, para as chaves não irem no bundle do
 * navegador. Configure no .env local e nas variáveis de ambiente do deploy:
 *
 *   NUXT_EMAILJS_SERVICE_ID    Email Services, no painel do EmailJS
 *   NUXT_EMAILJS_TEMPLATE_ID   Email Templates
 *   NUXT_EMAILJS_PUBLIC_KEY    Account > API Keys
 *   NUXT_EMAILJS_PRIVATE_KEY   Account > API Keys (obrigatório fora do browser)
 *
 * O destinatário fica no campo "To email" do template. O template recebe as
 * variáveis `nome`, `email`, `assunto`, `reply_to` e `to_email`.
 */
const EMAILJS_ENDPOINT = "https://api.emailjs.com/api/v1.0/email/send"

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

function readField(value: unknown) {
  return typeof value === "string" ? value.trim() : ""
}

export default defineEventHandler(async (event) => {
  const { emailjs } = useRuntimeConfig(event)

  if (
    !emailjs.serviceId ||
    !emailjs.templateId ||
    !emailjs.publicKey ||
    !emailjs.privateKey
  ) {
    console.error(
      "[contato] Credenciais do EmailJS ausentes: confira as variáveis NUXT_EMAILJS_*",
    )

    throw createError({
      statusCode: 500,
      statusMessage: "EmailJS is not configured",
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
    await $fetch(EMAILJS_ENDPOINT, {
      method: "POST",
      // A API responde com o texto "OK", não com JSON
      responseType: "text",
      body: {
        service_id: emailjs.serviceId,
        template_id: emailjs.templateId,
        user_id: emailjs.publicKey,
        accessToken: emailjs.privateKey,
        template_params: {
          nome,
          email,
          assunto,
          // Responder no cliente de email já vai para quem escreveu
          reply_to: email,
          to_email: emailjs.toEmail,
        },
      },
    })
  } catch (error) {
    // O EmailJS explica a recusa em texto puro no corpo da resposta, e é esse
    // texto que diz o que corrigir no painel. Sem isso o log fica só com o
    // status HTTP, que não diferencia chave errada de API bloqueada.
    const failure = error as { status?: number; data?: unknown; message?: string }

    const detail =
      typeof failure.data === "string" && failure.data
        ? failure.data
        : (failure.message ?? "motivo não informado")

    console.error(
      `[contato] Falha no envio pelo EmailJS (HTTP ${failure.status ?? "?"}): ${detail}`,
    )

    throw createError({
      statusCode: 502,
      statusMessage: "EmailJS request failed",
      message: import.meta.dev
        ? `EmailJS recusou o envio: ${detail}`
        : "Não foi possível enviar a sua mensagem agora.",
    })
  }

  return { ok: true }
})
