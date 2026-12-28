import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const articles = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/content/articles",
    // id artikel = slug di frontmatter, supaya URL tidak bergantung pada lokasi file
    generateId: ({ entry, data }) => {
      if (!data.slug) throw new Error(`slug belum diisi di ${entry}`);
      return String(data.slug);
    },
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(),
    categorySlug: z.string(),
    coverImage: z.string(),
    coverAlt: z.string(),
    publishDate: z.string().transform((str) => new Date(str)),
    author: z.string(),
    readingTime: z.number().optional(),
    tags: z.array(z.string()).optional(),
    lang: z.enum(["id", "en"]).default("id"),
    // huruf kecil, angka, dan tanda hubung saja (tanpa "/")
    slug: z
      .string()
      .regex(
        /^[a-z0-9-]+$/,
        "slug hanya boleh huruf kecil, angka, dan tanda hubung",
      ),
  }),
});

export const collections = { articles };
