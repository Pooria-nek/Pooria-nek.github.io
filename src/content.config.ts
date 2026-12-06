import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const language = z.enum(['en', 'fa']);

const commonSchema = z.object({
  title: z.string(),
  description: z.string(),
  language,
  translationKey: z.string().optional(),
  draft: z.boolean().default(false),
  tags: z.array(z.string()).default([]),
  cover: z.string().optional(),
  updatedDate: z.coerce.date().optional(),
});

const blog = defineCollection({
  loader: glob({
    base: './src/content/blog',
    pattern: '**/*.{md,mdx}',
  }),
  schema: commonSchema.extend({
    pubDate: z.coerce.date(),
    category: z.string(),
    featured: z.boolean().default(false),
    series: z.object({
      name: z.string(),
      part: z.number().int().positive(),
      total: z.number().int().positive().optional(),
    }).optional(),
  }),
});

const projects = defineCollection({
  loader: glob({
    base: './src/content/projects',
    pattern: '**/*.{md,mdx}',
  }),
  schema: commonSchema.extend({
    status: z.enum(['active', 'completed', 'archived']),
    technologies: z.array(z.string()).default([]),
    repository: z.string().url().optional(),
    demo: z.string().url().optional(),
    startDate: z.coerce.date().optional(),
    endDate: z.coerce.date().optional(),
  }),
});

const docs = defineCollection({
  loader: glob({
    base: './src/content/docs',
    pattern: '**/*.{md,mdx}',
  }),
  schema: commonSchema.extend({
    section: z.string(),
    order: z.number().int().default(0),
  }),
});

const firmware = defineCollection({
  loader: glob({
    base: './src/content/firmware',
    pattern: '**/*.{md,mdx}',
  }),
  schema: commonSchema.extend({
    device: z.string(),
    version: z.string(),
    releaseDate: z.coerce.date(),
    downloadUrl: z.string().url(),
    fileName: z.string(),
    checksum: z.string(),
    fileSize: z.number().positive().optional(),
    changelog: z.array(z.string()).default([]),
  }),
});

export const collections = {
  blog,
  projects,
  docs,
  firmware,
};
