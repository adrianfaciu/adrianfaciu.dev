import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ base: './content/posts', pattern: '*.md' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    // Drafts are built and reachable by URL, but never listed or indexed
    draft: z.boolean().default(false),
    // Shows a notice above the post
    outdated: z.boolean().default(false),
    slug: z.string().regex(/^\/posts\/[^/]+\/$/),
    category: z.string(),
    tags: z.array(z.string()),
    description: z.string(),
    canonical: z.url().optional(),
  }),
});

const pages = defineCollection({
  loader: glob({ base: './content/pages', pattern: '*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
  }),
});

export const collections = { posts, pages };
