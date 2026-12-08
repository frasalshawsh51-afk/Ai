/**
 * Site-wide switches read at build time.
 * The project is private: pages carry `noindex` and robots.txt disallows all
 * until a publication build sets PUBLIC_INDEXABLE=true.
 */
export const indexable = import.meta.env.PUBLIC_INDEXABLE === 'true';
