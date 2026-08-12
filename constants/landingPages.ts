import type { PortfolioItem } from "~/types"

// Mesmo formato dos outros blocos do portfólio. A diferença é o `expandable`:
// as landing pages são prints de página inteira, então o carrossel mostra só o
// topo (`src`) e o clique abre a página completa (`full`) no lightbox.
export const landingPages: PortfolioItem = {
  title: "Landing Pages",
  description: "",
  stack: [],
  expandable: true,
  images: [
    {
      src: "/images/portfolio/landing-pages/adobe-document-cloud-v1-card.webp",
      full: "/images/portfolio/landing-pages/adobe-document-cloud-v1.webp",
      alt: "Landing page do Adobe Document Cloud, com formulário no topo e blocos sobre o Acrobat Sign",
      caption: "Adobe Document Cloud",
    },
    {
      src: "/images/portfolio/landing-pages/adobe-document-cloud-v2-card.webp",
      full: "/images/portfolio/landing-pages/adobe-document-cloud-v2.webp",
      alt: "Segunda versão da landing page do Adobe Document Cloud",
      caption: "Adobe Document Cloud, segunda versão",
    },
    {
      src: "/images/portfolio/landing-pages/adobe-acrobat-form-card.webp",
      full: "/images/portfolio/landing-pages/adobe-acrobat-form.webp",
      alt: "Landing page do Adobe Acrobat Pro DC em parceria com a PARS, com formulário e comparativo entre Acrobat Pro e Reader",
      caption: "Adobe Acrobat Pro DC e PARS",
    },
    {
      src: "/images/portfolio/landing-pages/bowe-revops-card.webp",
      full: "/images/portfolio/landing-pages/bowe-revops.webp",
      alt: "Landing page de RevOps da Bowe, com formulário de contato e diagrama de Revenue Operations",
      caption: "Bowe RevOps",
    },
    {
      src: "/images/portfolio/landing-pages/bowe-consultoria-seidor-card.webp",
      full: "/images/portfolio/landing-pages/bowe-consultoria-seidor.webp",
      alt: "Landing page de consultoria gratuita em SAP Business One da Seidor",
      caption: "Seidor e SAP Business One",
    },
    {
      src: "/images/portfolio/landing-pages/lenovo-isg-card.webp",
      full: "/images/portfolio/landing-pages/lenovo-isg.webp",
      alt: "Landing page de soluções de infraestrutura Lenovo TruScale, em espanhol, com formulário de contato",
      caption: "Lenovo ISG",
    },
    {
      src: "/images/portfolio/landing-pages/studio-celula-card.webp",
      full: "/images/portfolio/landing-pages/studio-celula.webp",
      alt: "Landing page do Studio Célula, de marketing para profissionais da saúde",
      caption: "Studio Célula",
    },
  ],
}
