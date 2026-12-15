declare global {
  interface Window {
    cronitor?: any
  }
}

export type SocialLink = {
  label: string
  /** Nome do arquivo do ícone dentro de /public/images */
  icon: string
  href: string
  target: "_blank" | "_self"
  rel?: string
}

export type Project = {
  title: string
  description: string
  image: string
  tags: string[]
  githubUrl?: string
  liveUrl: string
}

export type CredentialStatus = "concluido" | "andamento"

export type Credential = {
  title: string
  institution: string
  period: string
  status: CredentialStatus
  description?: string
}
