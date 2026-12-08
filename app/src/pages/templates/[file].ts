/**
 * Downloadable project templates, written to dist/templates/<file> at build time.
 * Metadata: src/content/templates/templates.json. Raw files: src/content/templates/files/.
 */
import type { APIRoute, GetStaticPaths, InferGetStaticPropsType } from 'astro';
import { getCollection } from 'astro:content';

const files = import.meta.glob<string>('/src/content/templates/files/*', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const CONTENT_TYPES: Record<string, string> = {
  md: 'text/markdown; charset=utf-8',
  txt: 'text/plain; charset=utf-8',
  json: 'application/json; charset=utf-8',
};

export const getStaticPaths = (async () => {
  const templates = await getCollection('templates');
  return templates.map((template) => {
    const body = files[`/src/content/templates/files/${template.data.file}`];
    if (body === undefined) {
      throw new Error(`Template "${template.id}": missing file src/content/templates/files/${template.data.file}`);
    }
    return { params: { file: template.data.file }, props: { body } };
  });
}) satisfies GetStaticPaths;

type Props = InferGetStaticPropsType<typeof getStaticPaths>;

export const GET: APIRoute<Props> = ({ params, props }) => {
  const extension = String(params.file).split('.').pop() ?? '';
  return new Response(props.body, {
    headers: { 'Content-Type': CONTENT_TYPES[extension] ?? 'text/plain; charset=utf-8' },
  });
};
