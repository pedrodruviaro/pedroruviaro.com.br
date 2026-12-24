/** Formato do wa.me: DDI + DDD + número, só dígitos. Vazio, abre sem destinatário. */
export const WHATSAPP_NUMBER = "5555991033930"

/** Onde o botão está na página: vai no evento `whatsapp_click` como `cta_location` */
export type WhatsappLocation =
  | "header"
  | "hero"
  | "sticky"
  | "final"

const DIAGNOSTICO =
  "Oi, Pedro! Vi sua página de consultoria SEO e quero o diagnóstico gratuito. O site do meu negócio é:"

export const whatsappMessages: Record<WhatsappLocation, string> = {
  header: DIAGNOSTICO,
  hero: DIAGNOSTICO,
  sticky: DIAGNOSTICO,
  final: DIAGNOSTICO,
}

export const whatsappUrl = (location: WhatsappLocation) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessages[location])}`
