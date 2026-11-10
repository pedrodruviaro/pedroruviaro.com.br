import type { SocialLink } from "~/types"

/**
 * Email pessoal, usado na página /contato, no link do rodapé e como alternativa exibida quando
 * o formulário de contato falha (ver components/Contact/Form.vue).
 */
export const contactEmail = "pedrodruviaro@gmail.com"

/** Redes exibidas no rodapé do site */
export const socialLinks: SocialLink[] = [
  {
    label: "Github",
    icon: "github-logo.svg",
    href: "https://github.com/pedrodruviaro",
    target: "_blank",
    rel: "nofollow",
  },
  {
    label: "Linkedin",
    icon: "linkedin-logo.svg",
    href: "https://www.linkedin.com/in/pedroruviaro/",
    target: "_blank",
    rel: "nofollow",
  },
  {
    label: "Email",
    icon: "email-logo.svg",
    href: `mailto:${contactEmail}`,
    target: "_self",
    rel: "nofollow",
  },
]
