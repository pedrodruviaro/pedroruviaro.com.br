/**
 * WhatsApp da landing /consultoria-seo: único lugar do número e das mensagens.
 *
 * TODO: preencher com o número real, com DDI e DDD e só dígitos (ex.: 55 + DDD
 * + número). Enquanto estiver vazio, os links abrem o WhatsApp sem destinatário
 * e a página avisa no console em desenvolvimento.
 */
export const WHATSAPP_NUMBER = ""

/** Onde o botão está na página: vai no evento `whatsapp_click` como `cta_location` */
export type WhatsappLocation =
  | "header"
  | "hero"
  | "sticky"
  | "processo"
  | "agencia"
  | "final"

const DIAGNOSTICO = "Oi, Pedro! Quero o diagnóstico gratuito do meu site:"

export const whatsappMessages: Record<WhatsappLocation, string> = {
  header: DIAGNOSTICO,
  hero: DIAGNOSTICO,
  sticky: DIAGNOSTICO,
  processo: "Oi, Pedro! Esse é o meu site:",
  agencia:
    "Oi, Pedro! Tenho uma agência e quero conversar sobre parceria em SEO.",
  final:
    "Oi, Pedro! Vi sua página de consultoria SEO e quero o diagnóstico gratuito. Meu site é:",
}

export const whatsappUrl = (location: WhatsappLocation) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessages[location])}`
