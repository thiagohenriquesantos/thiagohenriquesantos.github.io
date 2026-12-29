import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const journal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/journal' }),
  schema: z.object({
    routeSlug: z.string().regex(/^[a-z0-9-]+$/),
    locale: z.enum(['en', 'pt']),
    title: z.string().min(10),
    description: z.string().min(30),
    category: z.string().min(2),
    tags: z.array(z.string().min(1)).min(1),
    status: z.enum(['draft', 'published']).default('draft'),
    publishedAt: z.coerce.date().optional(),
  }).refine((article) => article.status !== 'published' || article.publishedAt, {
    message: 'Published articles require a publication date.',
    path: ['publishedAt'],
  }),
});

export const collections = { journal };
