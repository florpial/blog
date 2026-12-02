// src/content/yazilar/ altındaki tüm klasörleri otomatik tarar ve yeni eklediğin her .md dosyasını sisteme dahil eder

import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const yazilar = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/yazilar' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    author: z.string().optional(),
    description: z.string().optional(),
  }),
});

export const collections = { yazilar };
