import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    number: z.number(),
    summary: z.string(),
    date: z.coerce.date(),
    facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
    links: z.array(z.object({ label: z.string(), href: z.string().url() })).default([]),
    // A screenshot under /public, or a short code snippet for work without a screen.
    image: z.string().optional(),
    imageSize: z.tuple([z.number(), z.number()]).optional(), // width, height: keeps the page still while it loads
    imageAlt: z.string().optional(),
    snippet: z.string().optional(),
    caption: z.string().optional(),
    detailImage: z.string().optional(),
    detailImageAlt: z.string().optional(),
    detailCaption: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects };
