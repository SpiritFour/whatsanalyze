import { defineCollection, defineContentConfig, z } from "@nuxt/content";

export default defineContentConfig({
  collections: {
    pages: defineCollection({
      type: "page",
      source: "**/*.md",
      schema: z.object({
        analyzerTitle: z.string().optional(),
        analyzerDescription: z.string().optional(),
      }),
    }),
  },
});
