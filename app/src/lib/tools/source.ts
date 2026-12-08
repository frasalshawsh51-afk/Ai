/**
 * Tool records for the directory, read at BUILD time (Node), never in the browser.
 *
 * Source order:
 *   1. ../research/tools/tools.json (owned by the tools-research track; authoritative)
 *   2. src/data/tools/fixture.json (test data, used only when 1 does not exist)
 *
 * TOOLS_JSON=<path> reads another file; TOOLS_JSON=fixture forces the fixture.
 * A research file that exists but breaks the contract FAILS the build on purpose:
 * the directory must never silently fall back to test data.
 *
 * Contract (minimum): an array of records, or { "tools": [...] }; every record
 * has a unique kebab-case "id" and a non-empty "name". All other fields pass
 * through unchanged (see the tools schema in src/content.config.ts).
 */
import { readFile, stat } from 'node:fs/promises';
import { isAbsolute, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export type ToolsSource = 'research' | 'fixture';

export type ToolRecord = Record<string, unknown> & { id: string; name: string };

export interface ToolRecordsResult {
  source: ToolsSource;
  file: string;
  records: ToolRecord[];
}

export interface ReadToolRecordsOptions {
  /** App root (the folder holding astro.config.mjs), as a file: URL ending with "/". */
  root: URL;
  /** Usually process.env.TOOLS_JSON. */
  override?: string | undefined;
}

const ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function researchToolsFile(root: URL): string {
  return fileURLToPath(new URL('../research/tools/tools.json', root));
}

export function fixtureToolsFile(root: URL): string {
  return fileURLToPath(new URL('src/data/tools/fixture.json', root));
}

async function isFile(path: string): Promise<boolean> {
  try {
    return (await stat(path)).isFile();
  } catch {
    return false;
  }
}

export async function readToolRecords({ root, override }: ReadToolRecordsOptions): Promise<ToolRecordsResult> {
  const forceFixture = override === 'fixture';
  const rootDir = fileURLToPath(root);
  const researchFile = override && !forceFixture
    ? (isAbsolute(override) ? override : resolve(rootDir, override))
    : researchToolsFile(root);

  if (!forceFixture && (await isFile(researchFile))) {
    return { source: 'research', file: researchFile, records: normalize(await readJson(researchFile), researchFile) };
  }
  if (override && !forceFixture) {
    throw new Error(`TOOLS_JSON points to a missing file: ${researchFile}`);
  }
  const fixtureFile = fixtureToolsFile(root);
  return { source: 'fixture', file: fixtureFile, records: normalize(await readJson(fixtureFile), fixtureFile) };
}

async function readJson(file: string): Promise<unknown> {
  const text = await readFile(file, 'utf8');
  try {
    return JSON.parse(text) as unknown;
  } catch (error) {
    throw new Error(`${file} is not valid JSON: ${(error as Error).message}`, { cause: error });
  }
}

export function normalize(parsed: unknown, file: string): ToolRecord[] {
  const list = Array.isArray(parsed)
    ? parsed
    : typeof parsed === 'object' && parsed !== null && Array.isArray((parsed as { tools?: unknown }).tools)
      ? (parsed as { tools: unknown[] }).tools
      : null;
  if (!list) {
    throw new Error(`${file}: expected an array of tools or an object with a "tools" array.`);
  }
  const seen = new Set<string>();
  return list.map((item, index) => {
    if (typeof item !== 'object' || item === null || Array.isArray(item)) {
      throw new Error(`${file}: tool #${index + 1} is not an object.`);
    }
    const record = item as Record<string, unknown>;
    const { id, name } = record;
    if (typeof id !== 'string' || !ID_PATTERN.test(id)) {
      throw new Error(`${file}: tool #${index + 1} needs a kebab-case "id" (got ${JSON.stringify(id)}).`);
    }
    if (typeof name !== 'string' || name.trim() === '') {
      throw new Error(`${file}: tool "${id}" needs a non-empty "name".`);
    }
    if (seen.has(id)) {
      throw new Error(`${file}: duplicate tool id "${id}".`);
    }
    seen.add(id);
    return { ...record, id, name };
  });
}
