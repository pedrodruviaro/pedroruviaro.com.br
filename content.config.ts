import { defineCollection, defineContentConfig } from "@nuxt/content"
import { defineSitemapSchema } from "@nuxtjs/sitemap/content"
import { z } from "zod"

const image = z.object({
  src: z.string(),
  alt: z.string(),
  /** Etiqueta curta mostrada sobre a imagem no bento grid */
  caption: z.string().optional(),
  /**
   * Versão inteira da imagem, aberta no lightbox. Serve para os prints de
   * página cheia, em que o bento mostra só o topo. Sem isso, abre a `src`.
   */
  full: z.string().optional(),
})

export default defineContentConfig({
  collections: {
    // Posts do blog: content/insights/<arquivo>.md -> /insights/<arquivo>.
    // O título vem do `# h1` do corpo; o frontmatter só tem `date` e `tag`.
    insights: defineCollection({
      type: "page",
      source: "insights/**/*.md",
      schema: z.object({
        date: z.string(),
        tag: z.string(),
        // Sem isso a coleção não entra no sitemap (name = chave da coleção).
        sitemap: defineSitemapSchema({ name: "insights" }),
      }),
    }),

    // Projetos: content/portfolio/<arquivo>.md -> /portfolio/<arquivo>.
    // O título fica no frontmatter (o corpo pode estar vazio enquanto o texto
    // não é escrito); o corpo é o texto do projeto e `images` alimenta o
    // bento grid da página interna.
    portfolio: defineCollection({
      type: "page",
      source: "portfolio/**/*.md",
      schema: z.object({
        title: z.string(),
        category: z.string(),
        /** Ordem nas listagens (crescente) */
        order: z.number(),
        /** Aparece nos destaques da home e no footer (os 4 primeiros) */
        featured: z.boolean().default(false),
        cover: z.object({ src: z.string(), alt: z.string() }),
        stack: z.array(z.string()).default([]),
        liveUrl: z.string().optional(),
        repoUrl: z.string().optional(),
        images: z.array(image).default([]),
        sitemap: defineSitemapSchema({ name: "portfolio" }),
      }),
    }),
  },
})
