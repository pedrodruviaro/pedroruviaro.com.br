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

export type PortfolioImage = {
  src: string
  alt: string
  /** Legenda curta mostrada abaixo do carrossel */
  caption?: string
  /**
   * Versão inteira da imagem, aberta no lightbox. Serve para os prints de
   * página cheia, em que o carrossel mostra só o topo. Sem isso, o lightbox
   * abre a própria `src`.
   */
  full?: string
}

export type CredentialStatus = "concluido" | "andamento"

export type Credential = {
  title: string
  institution: string
  period: string
  status: CredentialStatus
  description?: string
}

export type PortfolioItem = {
  title: string
  description: string
  stack: string[]
  liveUrl?: string
  repoUrl?: string
  images: PortfolioImage[]
  /** Permite abrir as imagens do carrossel em tamanho maior */
  expandable?: boolean
}
