#!/usr/bin/env node
/**
 * Guard for the brand contract: src/styles/tokens.css is the ONLY place
 * with raw colours and font-family lists. Everything else uses var(--token).
 *
 * Checks: every .css file under src/ (except tokens.css), every <style> block
 * in .astro files, and quoted colour literals in .ts/.tsx/.astro/.mdx files.
 * Exit code 1 with a list of offending lines when the contract is broken.
 */
import { readdir, readFile } from 'node:fs/promises';
import { extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const SRC = fileURLToPath(new URL('../src/', import.meta.url));
const TOKENS = join(SRC, 'styles', 'tokens.css');

const COLOR_FUNCTION = /\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix)\(/i;
const HEX = /#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b/i;
const NAMED = /\b(?:black|white|red|green|blue|gray|grey|silver|yellow|orange|purple|pink|navy|teal|maroon|olive|lime|aqua|fuchsia|gold|brown)\b/i;
const QUOTED_COLOR = /['"`](?:#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})|(?:rgba?|hsla?|oklch)\([^'"`]*\))['"`]/i;
const DECLARATION = /(^|[;{\s])(--[\w-]+|[a-z-]+)\s*:\s*([^;{}]+)/gi;

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((entry) => (entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)])),
  );
  return files.flat();
}

function lineOf(text, index) {
  return text.slice(0, index).split('\n').length;
}

function checkCss(css, file, offset, problems, source) {
  for (const match of css.matchAll(DECLARATION)) {
    const property = match[2].toLowerCase();
    const value = match[3].trim();
    const line = lineOf(source, offset + match.index);
    const where = `${relative(SRC, file)}:${line}`;
    if (HEX.test(value) || COLOR_FUNCTION.test(value)) {
      problems.push(`${where}  raw colour in "${property}: ${value}"`);
    } else if (!property.startsWith('--') && NAMED.test(value) && !/^(white-space|content|grid-template-areas)$/.test(property)) {
      problems.push(`${where}  named colour in "${property}: ${value}"`);
    }
    if ((property === 'font-family' || property === 'font') && !/^(var\(|inherit|initial|unset)/.test(value)) {
      problems.push(`${where}  font family must be a token: "${property}: ${value}"`);
    }
  }
}

const problems = [];
for (const file of await walk(SRC)) {
  if (file === TOKENS) continue;
  const extension = extname(file);
  if (!['.css', '.astro', '.ts', '.tsx', '.mdx'].includes(extension)) continue;
  const text = await readFile(file, 'utf8');
  if (extension === '.css') {
    checkCss(text.replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, ' ')), file, 0, problems, text);
    continue;
  }
  if (extension === '.astro') {
    for (const block of text.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)) {
      checkCss(block[1], file, block.index + block[0].indexOf(block[1]), problems, text);
    }
  }
  text.split('\n').forEach((content, index) => {
    if (QUOTED_COLOR.test(content)) problems.push(`${relative(SRC, file)}:${index + 1}  colour literal outside tokens.css`);
  });
}

if (problems.length > 0) {
  console.error('Token contract broken: use var(--token) from src/styles/tokens.css instead of raw values.\n');
  for (const problem of problems) console.error(`  src/${problem}`);
  process.exit(1);
}
console.log('Token contract OK: raw colours and font families appear only in src/styles/tokens.css.');
