import type { PortfolioItem } from "~/types"
import { landingPages } from "./landingPages"

// A ordem deste array é a ordem dos blocos na página.
// `description` e `stack` estão vazios de propósito: os prints e os títulos já
// são os reais, o texto de cada projeto ainda vai ser escrito.
export const portfolio: PortfolioItem[] = [
  {
    title: "ERP BMS Core",
    description: "",
    stack: [],
    images: [
      {
        src: "/images/portfolio/bms-core/01-consumo.webp",
        alt: "Tela de consumo do ERP BMS Core, com busca, filtros e tabela paginada de registros",
        caption: "Consumo",
      },
      {
        src: "/images/portfolio/bms-core/02-faturas.webp",
        alt: "Tela de faturas do ERP BMS Core, com os status paga, em cálculo, em atraso, cancelada e contestada",
        caption: "Faturas",
      },
      {
        src: "/images/portfolio/bms-core/03-assinaturas.webp",
        alt: "Formulário de cadastro de assinatura, com plano, critério de fechamento da fatura e configuração de cobrança",
        caption: "Cadastro de assinatura",
      },
      {
        src: "/images/portfolio/bms-core/04-assistente-ia.webp",
        alt: "Assistente de inteligência artificial do BMS Core, em versão beta, com campo de comando",
        caption: "Assistente de IA, em beta",
      },
    ],
  },
  {
    title: "Site Migrate",
    description: "",
    stack: [],
    liveUrl: "https://migrate.info",
    images: [
      {
        src: "/images/portfolio/migrate/01-home.webp",
        alt: "Página inicial do site da Migrate, com o banner de emissão e gestão de documentos fiscais",
        caption: "Página inicial",
      },
      {
        src: "/images/portfolio/migrate/02-blog-brasil.webp",
        alt: "Home do blog da Migrate, com leitura em destaque, filtros por categoria e publicações recentes",
        caption: "Blog",
      },
      {
        src: "/images/portfolio/migrate/03-post-blog.webp",
        alt: "Artigo do blog com resumo executivo, índice lateral, narração em áudio e resumo por IA",
        caption: "Artigo",
      },
      {
        src: "/images/portfolio/migrate/04-conteudos.webp",
        alt: "Hub de conteúdos da Migrate, com filtros por tipo de material e cards de vídeo, PDF e página online",
        caption: "Hub de conteúdos",
      },
    ],
  },
  {
    title: "Catálogo Comercial Lenovo",
    description: "",
    stack: [],
    liveUrl: "https://catalogolenovo.com.br",
    images: [
      {
        src: "/images/portfolio/catalogo-lenovo/01-home.webp",
        alt: "Página inicial do Catálogo Comercial Lenovo, com os cards de categoria de produto",
        caption: "Página inicial",
      },
      {
        src: "/images/portfolio/catalogo-lenovo/02-produtos-notebook.webp",
        alt: "Página da categoria notebook, com as linhas ThinkPad, ThinkBook e Lenovo",
        caption: "Categoria de produto",
      },
      {
        src: "/images/portfolio/catalogo-lenovo/03-produto-thinkpad-e14.webp",
        alt: "Página do ThinkPad E14 AMD Geração 5, com galeria de imagens e download do datasheet",
        caption: "Página de produto",
      },
      {
        src: "/images/portfolio/catalogo-lenovo/04-busca.webp",
        alt: "Resultados da busca pelo termo think, agrupados por categoria",
        caption: "Busca",
      },
      {
        src: "/images/portfolio/catalogo-lenovo/05-institucional.webp",
        alt: "Página institucional do catálogo",
        caption: "Institucional",
      },
      {
        src: "/images/portfolio/catalogo-lenovo/06-listagem-thinkpad.webp",
        alt: "Listagem dos modelos da linha ThinkPad",
        caption: "Listagem por linha",
      },
      {
        src: "/images/portfolio/catalogo-lenovo/07-servicos-truscale.webp",
        alt: "Página do serviço Lenovo TruScale",
        caption: "Serviços",
      },
    ],
  },
  landingPages,
  {
    title: "Gerador de Nomenclaturas",
    description: "",
    stack: [],
    images: [
      {
        src: "/images/portfolio/gerador-nomenclaturas/01-formulario.webp",
        alt: "Formulário do gerador com os campos de cliente, funil, produto, tipo e URL final",
        caption: "Gerador por plataforma",
      },
      {
        src: "/images/portfolio/gerador-nomenclaturas/02-campos-gerados.webp",
        alt: "Cards com as nomenclaturas geradas e botão de copiar em cada campo",
        caption: "Campos gerados",
      },
      {
        src: "/images/portfolio/gerador-nomenclaturas/03-historico.webp",
        alt: "Tabela com o histórico de UTMs salvas, ordenável por funil, produto e tipo",
        caption: "Histórico de UTMs",
      },
    ],
  },
  {
    title: "Lenovo Content Hub",
    description: "",
    stack: [],
    liveUrl: "https://www.lenovocontenthub.com/br/",
    images: [
      {
        src: "/images/portfolio/lenovo-content-hub/01-home.webp",
        alt: "Página inicial do Lenovo Content Hub, com carrossel de destaque e formulário de newsletter",
        caption: "Página inicial",
      },
      {
        src: "/images/portfolio/lenovo-content-hub/02-infografico-fifa.webp",
        alt: "Página do infográfico sobre Lenovo 360 e DWS na Copa do Mundo da FIFA",
        caption: "Infográfico FIFA",
      },
      {
        src: "/images/portfolio/lenovo-content-hub/03-contato.webp",
        alt: "Página de contato do Lenovo Content Hub com formulário de qualificação",
        caption: "Contato",
      },
      {
        src: "/images/portfolio/lenovo-content-hub/04-categoria-ebook.webp",
        alt: "Listagem de conteúdos filtrada pela categoria e-book",
        caption: "Listagem por categoria",
      },
      {
        src: "/images/portfolio/lenovo-content-hub/05-material-ebook.webp",
        alt: "Página de um e-book sobre inteligência artificial híbrida",
        caption: "Página de material",
      },
      {
        src: "/images/portfolio/lenovo-content-hub/06-listagem-paginada.webp",
        alt: "Segunda página da listagem de conteúdos",
        caption: "Listagem paginada",
      },
    ],
  },
]
