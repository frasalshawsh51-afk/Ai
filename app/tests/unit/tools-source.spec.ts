import { cp, mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { expect, test } from '@playwright/test';
import { normalize, readToolRecords } from '../../src/lib/tools/source';

const appRoot = pathToFileURL(`${process.cwd()}/`);
let sandbox = '';

test.beforeEach(async () => {
  sandbox = await mkdtemp(join(tmpdir(), 'ai-school-tools-'));
});

test.afterEach(async () => {
  await rm(sandbox, { recursive: true, force: true });
});

/** A fake checkout: <sandbox>/app (with the real fixture) and optionally <sandbox>/research/tools/tools.json. */
async function fakeCheckout(researchContent?: string) {
  const app = join(sandbox, 'app');
  await mkdir(join(app, 'src/data/tools'), { recursive: true });
  await cp(new URL('src/data/tools/fixture.json', appRoot), join(app, 'src/data/tools/fixture.json'));
  if (researchContent !== undefined) {
    await mkdir(join(sandbox, 'research/tools'), { recursive: true });
    await writeFile(join(sandbox, 'research/tools/tools.json'), researchContent);
  }
  return pathToFileURL(`${app}/`);
}

test('uses the fixture when the research file does not exist', async () => {
  const result = await readToolRecords({ root: await fakeCheckout() });
  expect(result.source).toBe('fixture');
  expect(result.records.map((tool) => tool.id)).toEqual(['fixture-tool-a', 'fixture-tool-b']);
});

test('prefers ../research/tools/tools.json and keeps every field', async () => {
  const root = await fakeCheckout(JSON.stringify({ tools: [{ id: 'some-tool', name: 'Some Tool', extra: { a: 1 } }] }));
  const result = await readToolRecords({ root });
  expect(result.source).toBe('research');
  expect(result.records).toEqual([{ id: 'some-tool', name: 'Some Tool', extra: { a: 1 } }]);
});

test('TOOLS_JSON=fixture forces the fixture even when research data exists', async () => {
  const root = await fakeCheckout(JSON.stringify([{ id: 'some-tool', name: 'Some Tool' }]));
  expect((await readToolRecords({ root, override: 'fixture' })).source).toBe('fixture');
});

test('a broken research file fails loudly instead of falling back', async () => {
  await expect(readToolRecords({ root: await fakeCheckout('{ not json') })).rejects.toThrow(/not valid JSON/);
});

test('the contract: kebab-case unique ids and non-empty names', () => {
  expect(() => normalize({ nope: [] }, 'x.json')).toThrow(/expected an array/);
  expect(() => normalize([{ id: 'Bad Id', name: 'A' }], 'x.json')).toThrow(/kebab-case/);
  expect(() => normalize([{ id: 'a', name: '' }], 'x.json')).toThrow(/non-empty "name"/);
  expect(() => normalize([{ id: 'a', name: 'A' }, { id: 'a', name: 'B' }], 'x.json')).toThrow(/duplicate/);
});

test('the real research file, when present, satisfies the contract', async () => {
  const result = await readToolRecords({ root: appRoot });
  expect(result.records.length).toBeGreaterThan(0);
});
