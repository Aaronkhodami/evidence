import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string().max(180),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: z.string(),
    authorRole: z.string().optional(),
    category: z.string(),
    tags: z.array(z.string()).min(1),
    featured: z.boolean().default(false),
    image: image(),
    imageAlt: z.string(),
    imageCaption: z.string().optional(),
    readingMinutes: z.number().int().positive(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
