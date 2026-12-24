import type { SocialLink } from "~/types"

export const contactEmail = "pedrodruviaro@gmail.com"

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
