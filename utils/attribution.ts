import type { WhatsappLocation } from "~/constants/whatsapp"

/**
 * Atribuição da landing /consultoria-seo: guarda as UTMs e os IDs de clique
 * da visita (só durante a sessão, em `sessionStorage`) e dispara o evento
 * `whatsapp_click`.
 *
 * O site ainda não tem ferramenta de analytics nem banner de consentimento:
 * o evento só sai se a página tiver `gtag` ou `dataLayer` (Google Tag/GTM, que
 * cuidam do próprio consentimento). Sem eles, a função não faz nada. Ela nunca
 * espera nem cancela o clique: o link abre o WhatsApp normalmente.
 */
const KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "fbclid",
] as const

type Attribution = Partial<Record<(typeof KEYS)[number], string>>

const STORAGE_KEY = "consultoria-seo:attribution"

const readAttribution = (): Attribution => {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "{}")
  } catch {
    return {}
  }
}

/** Lê os parâmetros da URL; uma visita nova com parâmetros substitui a anterior */
export function captureAttribution() {
  try {
    const params = new URLSearchParams(window.location.search)
    const found: Attribution = {}
    for (const key of KEYS) {
      const value = params.get(key)
      if (value) found[key] = value.slice(0, 200)
    }
    if (Object.keys(found).length) {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(found))
    }
  } catch {
    // sessionStorage bloqueado (modo privado restrito): segue sem atribuição
  }
}

type Tracker = {
  gtag?: (...args: unknown[]) => void
  dataLayer?: unknown[]
}

export function trackWhatsappClick(location: WhatsappLocation) {
  try {
    const payload = { cta_location: location, ...readAttribution() }
    const tracker = window as unknown as Tracker
    if (typeof tracker.gtag === "function") {
      tracker.gtag("event", "whatsapp_click", payload)
    } else if (Array.isArray(tracker.dataLayer)) {
      tracker.dataLayer.push({ event: "whatsapp_click", ...payload })
    }
  } catch {
    // A medição nunca pode impedir a abertura do WhatsApp
  }
}
