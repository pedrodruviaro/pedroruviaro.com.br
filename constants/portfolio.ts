/** Blocos de /portfolio, na ordem. A chave é o `group` do frontmatter. */
export const portfolioGroups = [
  {
    key: "sistemas",
    title: "Sistemas e ferramentas internas",
    description:
      "Aplicações de uso diário, com regras de negócio, login e dados de verdade.",
  },
  {
    key: "sites",
    title: "Sites, portais e landing pages",
    description:
      "Páginas feitas para serem encontradas, lidas e converter em contato.",
  },
  {
    key: "ferramentas",
    title: "Ferramentas gratuitas",
    description:
      "Projetos próprios, sem cadastro e sem fins lucrativos, que resolvem uma dúvida específica.",
  },
] as const

export const portfolioOrigins = {
  migrate: "Migrate",
  bowe: "Bowe",
  freelance: "Freelance",
  pessoal: "Projeto pessoal",
} as const
