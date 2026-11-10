import type { Credential } from "~/types"

/** Cursos e certificações da jornada de estudos em gestão, exibidos em /gestao */
export const credentials: Credential[] = [
  {
    title: "Nome do curso em andamento",
    institution: "Nome da instituição",
    period: "2025 - momento",
    status: "andamento",
    description: "Breve descrição do curso e dos principais tópicos abordados.",
  },
  {
    title: "Nome do curso concluído",
    institution: "Nome da instituição",
    period: "2025",
    status: "concluido",
    description: "Breve descrição do curso e dos principais tópicos abordados.",
  },
]
