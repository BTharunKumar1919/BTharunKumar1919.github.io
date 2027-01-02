import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string(),
    type: z.enum(['Story', 'Explainer', 'Project', 'Notes']).default('Notes'),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    intro: z.boolean().default(false), // intro: true = shown above the type tiles on the Blog page
    draft: z.boolean().default(false), // draft: true = not published
  }),
});

export const collections = { blog };
