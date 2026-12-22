/**
 * WhatsApp da landing /consultoria-seo: único lugar do número e das mensagens.
 *
 * O número vai como o wa.me pede: DDI + DDD + número, só dígitos. Aqui é
 * 55 (Brasil) + 55 (DDD) + 991033930, ou seja, (55) 99103-3930. Se ficar
 * vazio, os links abrem o WhatsApp sem destinatário e a página avisa no
 * console em desenvolvimento.
 */
export const WHATSAPP_NUMBER = "5555991033930"

/** Onde o botão está na página: vai no evento `whatsapp_click` como `cta_location` */
export type WhatsappLocation =
  | "header"
  | "hero"
  | "sticky"
  | "processo"
  | "final"

const DIAGNOSTICO = "Oi, Pedro! Quero o diagnóstico gratuito do meu site:"

export const whatsappMessages: Record<WhatsappLocation, string> = {
  header: DIAGNOSTICO,
  hero: DIAGNOSTICO,
  sticky: DIAGNOSTICO,
  processo: "Oi, Pedro! Esse é o meu site:",
  final:
    "Oi, Pedro! Vi sua página de consultoria SEO e quero o diagnóstico gratuito. Meu site é:",
}

export const whatsappUrl = (location: WhatsappLocation) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessages[location])}`
