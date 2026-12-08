#!/usr/bin/env node
/**
 * Zero-dependency static file server for the built site.
 * Behaves like a plain static host (no app server, no rewrites):
 *   /x/  -> /x/index.html
 *   /x   -> 301 to /x/ when /x is a folder
 *   miss -> 404.html with status 404
 * Binds to 127.0.0.1 only. Used by Playwright and `npm run preview`.
 *
 * Usage: node scripts/serve-static.mjs [--dir dist] [--port 4321] [--host 127.0.0.1]
 */
import { createReadStream, existsSync } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve, sep } from 'node:path';

const args = Object.fromEntries(
  process.argv
    .slice(2)
    .map((arg, index, all) => (arg.startsWith('--') ? [arg.slice(2), all[index + 1]] : null))
    .filter(Boolean),
);

const root = resolve(args.dir ?? 'dist');
const port = Number(args.port ?? process.env.PORT ?? 4321);
const host = args.host ?? '127.0.0.1';

if (!existsSync(join(root, 'index.html'))) {
  console.error(`No build found in ${root}. Run "npm run build" first.`);
  process.exit(1);
}

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.webmanifest': 'application/manifest+json',
};

async function fileInfo(path) {
  try {
    return await stat(path);
  } catch {
    return null;
  }
}

async function resolveRequest(rawPath) {
  let pathname;
  try {
    pathname = decodeURIComponent(rawPath);
  } catch {
    return { status: 400 };
  }
  const target = normalize(join(root, pathname));
  if (target !== root && !target.startsWith(root + sep)) return { status: 403 };
  const info = await fileInfo(target);
  if (info?.isDirectory()) {
    if (!rawPath.endsWith('/')) return { status: 301, location: `${rawPath}/` };
    const index = join(target, 'index.html');
    return (await fileInfo(index))?.isFile() ? { status: 200, file: index } : { status: 404 };
  }
  if (info?.isFile()) return { status: 200, file: target };
  return { status: 404 };
}

function send(request, response, status, file) {
  response.writeHead(status, {
    'Content-Type': TYPES[extname(file).toLowerCase()] ?? 'application/octet-stream',
    'Cache-Control': 'no-cache',
    'X-Content-Type-Options': 'nosniff',
  });
  if (request.method === 'HEAD') {
    response.end();
    return;
  }
  createReadStream(file).pipe(response);
}

const server = createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }
  const url = new URL(request.url ?? '/', 'http://localhost');
  const result = await resolveRequest(url.pathname);
  if (result.status === 301) {
    response.writeHead(301, { Location: `${result.location}${url.search}` }).end();
    return;
  }
  if (result.status === 200) {
    send(request, response, 200, result.file);
    return;
  }
  const notFound = join(root, '404.html');
  if (result.status === 404 && (await fileInfo(notFound))?.isFile()) {
    send(request, response, 404, notFound);
    return;
  }
  response.writeHead(result.status, { 'Content-Type': 'text/plain; charset=utf-8' }).end(String(result.status));
});

server.listen(port, host, () => {
  console.log(`Serving ${root} at http://${host}:${port}/ (Ctrl+C to stop)`);
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => server.close(() => process.exit(0)));
}
