import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    status: z.enum(['In progress', 'Complete']),
    order: z.number(),
    repo: z.url().optional(),
    demo: z.url().optional(),
    context: z.string().optional(),
    tools: z.string().optional(),
    figure: z.enum(['failure-rate', 'literature-pipeline']).optional(),
    /** Shown in place of the figure on the home page. */
    showcase: z.enum(['knowledge-graph']).optional(),
  }),
});

export const collections = { projects };
