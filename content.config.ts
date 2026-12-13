import { defineCollection, defineContentConfig } from "@nuxt/content"
import { defineSitemapSchema } from "@nuxtjs/sitemap/content"
import { z } from "zod"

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
  },
})
