/**
 * Tool facts for lesson pages, resolved at BUILD time from the tools collection
 * (../research/tools/tools.json). This is how a lesson script's placeholder
 * `[[tool:<id>.<field>]]` becomes text (CONTENT_GUIDELINES.md §7):
 *
 *   export const facts = await toolFacts({ claudeAge: 'claude.min_age' });
 *   …{facts.claudeAge.text}
 *
 * Missing-field rule: a missing value never shows the raw placeholder. The fact
 * falls back to «راجع الصفحة الرسمية» and `href` points to the official page.
 * Lesson files under this folder are not lessons (the collection loads *.mdx only).
 */
import { getEntry } from 'astro:content';
import { url } from '@/lib/urls';

type UnknownRecord = Record<string, unknown>;

export interface ToolFact {
  /** Text to show (Arabic note when the record has one). */
  text: string;
  /** True when the value came from the record, false for the fallback line. */
  found: boolean;
  /** Official page of the tool (for the fallback and for «البطاقة كاملة»). */
  href: string | null;
}

export const FALLBACK = 'راجع الصفحة الرسمية';

const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** «2026-12-08» → «8 ديسمبر 2026» (CONTENT_GUIDELINES.md §9). Other strings pass through. */
export function arabicDate(value: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return value;
  const [, year, month, day] = match;
  return `${Number(day)} ${MONTHS[Number(month) - 1] ?? month} ${year}`;
}

/** First sentence of an Arabic note, for short UI lines. */
function firstSentence(text: string): string {
  const cut = text.split(/[.؟]\s/)[0] ?? text;
  return cut.replace(/\.$/, '');
}

function pick(value: unknown, short: boolean): string | null {
  if (typeof value === 'string') return value;
  if (typeof value === 'boolean') return null;
  if (isRecord(value)) {
    for (const key of ['note_ar', 'value_ar', 'summary_ar']) {
      const note = value[key];
      if (typeof note === 'string' && note.trim()) return short ? firstSentence(note) : note;
    }
    if (typeof value.value === 'string') return value.value;
  }
  return null;
}

/**
 * One fact: `<tool-id>.<field>[.<sub-field>]`, for example `claude-code.ui.manual_mode.start_command`.
 * `short` keeps only the first sentence of an Arabic note.
 */
export async function toolFact(path: string, short = false): Promise<ToolFact> {
  const [id = '', ...fields] = path.split('.');
  const entry = await getEntry('tools', id);
  const data: UnknownRecord | undefined = entry?.data as UnknownRecord | undefined;
  const access = data && isRecord(data.access) ? data.access : undefined;
  const official = typeof access?.official_url === 'string' ? access.official_url : typeof data?.official_docs_url === 'string' ? data.official_docs_url : null;
  let value: unknown = data;
  for (const field of fields) {
    value = isRecord(value) ? value[field] : undefined;
  }
  let text = pick(value, short);
  if (text && fields.at(-1) === 'verified_on') text = arabicDate(text);
  // Markdown code marks in notes are not rendered inside JSX text.
  if (text) text = text.replace(/`/g, '');
  return text ? { text, found: true, href: official } : { text: FALLBACK, found: false, href: official };
}

/** Several facts at once: `{ name: 'tool.field' }` (append `!short` to keep the first sentence). */
export async function toolFacts<K extends string>(wanted: Record<K, string>): Promise<Record<K, ToolFact>> {
  const out = {} as Record<K, ToolFact>;
  for (const [key, spec] of Object.entries(wanted) as Array<[K, string]>) {
    const short = spec.endsWith('!short');
    out[key] = await toolFact(short ? spec.slice(0, -'!short'.length) : spec, short);
  }
  return out;
}

/** Card of a tool in the directory (`/tools/<id>/`). */
export function toolHref(id: string): string {
  return url(`/tools/${id}/`);
}

/** A file under public/media/ (works under a deploy sub-path). */
export function media(path: string): string {
  return url(`/media/${path.replace(/^\/+/, '')}`);
}

/** Another lesson. */
export function lessonHref(id: string): string {
  return url(`/learn/${id}/`);
}

/** A downloadable template (src/content/templates/files/). */
export function templateHref(file: string): string {
  return url(`/templates/${file}`);
}
