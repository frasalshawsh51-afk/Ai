/**
 * Every internal URL is built here, so a deploy under a sub-path
 * (astro.config `base`) or a route rename is a one-file change.
 */
const base = import.meta.env.BASE_URL.replace(/\/+$/, '');

export function url(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}`;
}

export const routes = {
  home: () => url('/'),
  path: (id: string) => url(`/paths/${id}/`),
  lesson: (id: string) => url(`/learn/${id}/`),
  tools: () => url('/tools/'),
  studio: () => url('/studio/'),
  template: (file: string) => url(`/templates/${file}`),
} as const;

/** Only http(s) links from data files become clickable. */
export function isSafeExternalUrl(value: unknown): value is string {
  return typeof value === 'string' && /^https?:\/\/[^\s]+$/i.test(value);
}
