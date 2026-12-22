import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { OWNER } from './lib/config';

const posts = defineCollection({
  // The file name is the URL: src/content/posts/my-title.md -> /evidence/my-title/
  loader: glob({ base: './src/content/posts', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string().min(5).max(110),
        // Google shows roughly 155-160 characters. Write for that, hard stop at 180.
        description: z.string().min(50).max(180),
        date: z.coerce.date(),
        updated: z.coerce.date().optional(),
        author: z.string().default(OWNER.name),
        authorRole: z.string().optional(),
        category: z.string(),
        tags: z.array(z.string()).min(1).max(8),
        featured: z.boolean().default(false),
        // Cover image is optional. Without one, the site default is used for social cards.
        image: image().optional(),
        imageAlt: z.string().optional(),
        imageCaption: z.string().optional(),
        imageCredit: z.string().optional(),
        // Calculated from the word count unless you set it by hand.
        readingMinutes: z.number().int().positive().optional(),
        // Set when the piece was first published elsewhere, so Google credits that URL.
        canonical: z.url().optional(),
        draft: z.boolean().default(false),
      })
      .refine((data) => !data.image || Boolean(data.imageAlt?.trim()), {
        message: 'imageAlt is required whenever image is set (accessibility and image SEO).',
        path: ['imageAlt'],
      }),
});

export const collections = { posts };
