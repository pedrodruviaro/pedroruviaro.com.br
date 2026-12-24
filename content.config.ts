import { defineCollection, defineContentConfig } from "@nuxt/content"
import { defineSitemapSchema } from "@nuxtjs/sitemap/content"
import { z } from "zod"

const image = z.object({
  src: z.string(),
  alt: z.string(),
  caption: z.string().optional(),
  /** Versão inteira, aberta no lightbox; sem ela, abre a `src` */
  full: z.string().optional(),
})

export default defineContentConfig({
  collections: {
    // O título vem do `# h1` do corpo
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

    // O título fica no frontmatter: o corpo pode estar vazio
    portfolio: defineCollection({
      type: "page",
      source: "portfolio/**/*.md",
      schema: z.object({
        title: z.string(),
        category: z.string(),
        group: z.enum(["sistemas", "sites", "ferramentas"]),
        origin: z.enum(["migrate", "bowe", "freelance", "pessoal"]),
        /** Uma frase: abre a página do projeto e serve de meta description */
        summary: z.string().optional(),
        order: z.number(),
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
