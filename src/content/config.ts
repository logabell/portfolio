import { defineCollection, z } from 'astro:content';

const posts = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    pubDatetime: z.date(),
    description: z.string(),
    heroImage: z.string().optional(),
    tags: z.array(z.string()),
  }),
});

export const collections = { posts };