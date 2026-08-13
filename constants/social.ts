import type { SocialLink } from "~/types"

/**
 * Email pessoal. Também é o destino do formulário de contato, mas lá o
 * endereço fica no template do EmailJS (ver server/api/contato.post.ts).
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
