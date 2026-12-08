/**
 * Content model. Every collection is validated at build time:
 * a broken lesson, path, template or tool record fails `npm run build`.
 * How to add each kind of content: ../ARCHITECTURE.md ("Adding content").
 */
import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { readToolRecords } from './lib/tools/source';

/** Lessons: one MDX file per lesson. The file name is the URL: /learn/<file-name>/ */
const lessons = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/lessons' }),
  schema: z.object({
    title: z.string().min(1),
    summary: z.string().min(1).optional(),
    /** Learning level from directive §23 (not a barrier). */
    level: z.union([z.literal(1), z.literal(2), z.literal(3)]).default(1),
    minutes: z.number().int().positive().optional(),
    /** Downloadable project templates shown under the lesson. */
    templates: z.array(reference('templates')).default([]),
    draft: z.boolean().default(false),
  }),
});

/** Paths: one JSON file per learning path. The file name is the URL: /paths/<file-name>/ */
const paths = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/paths' }),
  schema: z.object({
    /** Destination label shown on the home page and as the path heading. */
    title: z.string().min(1),
    /** Order on the home page. */
    order: z.number().int(),
    /** Ordered lesson ids (MDX file names without extension). */
    lessons: z.array(reference('lessons')).default([]),
  }),
});

/** Project templates: metadata here, the raw file in src/content/templates/files/. */
const templates = defineCollection({
  loader: file('./src/content/templates/templates.json'),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1).optional(),
    /** File name inside src/content/templates/files/, served at /templates/<file>. */
    file: z.string().regex(/^[A-Za-z0-9][A-Za-z0-9._-]*\.(md|txt|json)$/),
  }),
});

/**
 * Tools: read from ../research/tools/tools.json (authoritative) or the fixture.
 * Only the fields the app uses are typed; everything else passes through.
 */
const tools = defineCollection({
  loader: {
    name: 'research-tools',
    load: async ({ store, parseData, generateDigest, logger, config }) => {
      const result = await readToolRecords({ root: config.root, override: process.env.TOOLS_JSON });
      store.clear();
      for (const record of result.records) {
        const data = await parseData({ id: record.id, data: { ...record, source: result.source } });
        store.set({ id: record.id, data, digest: generateDigest(data) });
      }
      logger.info(`${result.records.length} tools from ${result.source}: ${result.file}`);
    },
  },
  schema: z.looseObject({
    id: z.string(),
    name: z.string().min(1),
    source: z.enum(['research', 'fixture']),
    vendor: z.string().nullish(),
    category: z.string().nullish(),
    what_ar: z.string().nullish(),
    verified_on: z.string().nullish(),
    official_docs_url: z.string().nullish(),
    access: z.looseObject({ official_url: z.string().nullish() }).nullish(),
    related_paths: z.array(z.string()).nullish(),
  }),
});

export const collections = { lessons, paths, templates, tools };
