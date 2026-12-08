import type { APIRoute } from 'astro';
import { indexable } from '@/lib/site';

/** Private until publication: disallow all crawlers unless PUBLIC_INDEXABLE=true. */
export const GET: APIRoute = () =>
  new Response(`User-agent: *\n${indexable ? 'Allow: /' : 'Disallow: /'}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
