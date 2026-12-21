import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    order: z.number(),
    featured: z.boolean().default(false),
    kind: z.string(),
    award: z.string().optional(),
    period: z.coerce.string(),
    team: z.string().optional(),
    role: z.string().optional(),
    shows: z.string().optional(),
    summary: z.string(),
    stack: z.array(z.string()),
    tags: z.array(z.string()).default([]),
    metrics: z
      .array(z.object({ value: z.string(), label: z.string(), note: z.string().optional() }))
      .default([]),
    links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    code: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    diagram: z.enum(['rebom', 'clothes-query', 'pandok']).optional(),
  }),
});

export const collections = { projects };
