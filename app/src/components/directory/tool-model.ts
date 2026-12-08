/**
 * Tool records (research/tools/tools.json, read at build time) → what the
 * directory, the tool pages and the tool sheet show.
 *
 * Rules (research/tools/tools.json `status_legend`, CONTENT_GUIDELINES.md §7):
 * - every fact keeps its sources; a fact without a source is never shown;
 * - `needs-verification` → the value is hidden and the page says «يُؤكَّد»;
 * - `partial` → shown, marked «يُؤكَّد»;
 * - prices only when `plan_or_cost.status` is `verified`, otherwise «راجع الصفحة الرسمية»;
 * - the filters «بدون حساب» and «مجاني للبدء» use verified facts only.
 *
 * Pure functions: no Astro, no DOM. Safe to import in islands (types) and tests.
 */
import { tasksFor, type TaskId } from './tasks';

export type Status = 'verified' | 'partial' | 'needs-verification' | 'unknown';

type Loose = Record<string, unknown>;

export interface SourceRef {
  /** http(s) URL, or null for a non-link source such as «claude --help (v2.1.337)». */
  url: string | null;
  /** Page title from the record's source list, else the short address. */
  label: string;
  /** YYYY-MM-DD when the record lists it. */
  checkedOn: string | null;
}

export interface Fact {
  /** Text to show. Null when the fact is hidden (needs verification, or no source). */
  text: string | null;
  status: Status;
  sources: SourceRef[];
}

export interface ListFact extends Fact {
  text: string;
}

export interface Plan {
  name: string;
  price: string;
  currency: string;
  billing: string;
  note: string;
}

export interface AccessRow {
  key: string;
  value: string;
}

export interface InstallStep {
  kind: 'command' | 'text' | 'link';
  text: string;
  /** Short English note from the record, shown as written. */
  note?: string;
  /** Alternative command given in the record («or: …»). */
  alt?: string;
}

export interface InstallEntry {
  key: string;
  steps: InstallStep[];
}

export type OsId = 'mac' | 'windows' | 'linux' | 'phone' | 'web';

export interface InstallView {
  /** Entries per operating system (only systems the record mentions). */
  os: Array<{ id: OsId; entries: InstallEntry[] }>;
  /** Entries for every system: check, start, requirements, alternatives. */
  shared: InstallEntry[];
  status: Status;
  sources: SourceRef[];
}

export interface ToolView {
  id: string;
  name: string;
  vendor: string;
  category: string;
  tasks: TaskId[];
  what: string;
  when: string;
  who: string;
  pick: string[];
  officialUrl: string | null;
  docsUrl: string | null;
  verifiedOn: string | null;
  access: { rows: AccessRow[]; status: Status; sources: SourceRef[] };
  install: InstallView;
  account: Fact;
  /** Short account line for cards and the sheet (first sentence). */
  accountShort: Fact;
  age: Fact;
  ageShort: Fact;
  plan: Fact & { plans: Plan[]; checkedOn: string | null };
  saudi: Fact;
  licensing: Fact;
  capabilities: ListFact[];
  limitations: ListFact[];
  /** Count of list items hidden because they still need verification. */
  hiddenCount: number;
  instructionFiles: (Fact & { reads: string[]; check: string | null }) | null;
  firstExercise: string;
  relatedPaths: string[];
  sources: SourceRef[];
  openQuestions: string[];
  /** Verified: no account needed to start. */
  noAccount: boolean;
  /** Verified: a plan at no cost is enough to start. */
  freeToStart: boolean;
}

/* ------------------------------------------------------------------ */

function isRecord(value: unknown): value is Loose {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function str(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function strList(value: unknown): string[] {
  return Array.isArray(value) ? value.map(str).filter(Boolean) : [];
}

export function isHttpUrl(value: unknown): value is string {
  return typeof value === 'string' && /^https?:\/\/[^\s]+$/i.test(value);
}

export function statusOf(value: unknown): Status {
  const status = isRecord(value) ? value.status : value;
  return status === 'verified' || status === 'partial' || status === 'needs-verification' ? status : 'unknown';
}

/** «code.claude.com/docs/en/quickstart» from a URL. */
export function shortAddress(url: string): string {
  try {
    const parsed = new URL(url);
    const path = parsed.pathname.replace(/\/$/, '');
    return `${parsed.hostname.replace(/^www\./, '')}${path}`;
  } catch {
    return url;
  }
}

function sourceIndex(record: Loose): Map<string, { title: string; checkedOn: string | null }> {
  const index = new Map<string, { title: string; checkedOn: string | null }>();
  if (!Array.isArray(record.sources)) return index;
  for (const item of record.sources) {
    if (!isRecord(item) || !isHttpUrl(item.url)) continue;
    index.set(item.url, { title: str(item.title), checkedOn: str(item.checked_on) || null });
  }
  return index;
}

function toSource(raw: string, index: Map<string, { title: string; checkedOn: string | null }>, fallbackDate: string | null): SourceRef {
  if (isHttpUrl(raw)) {
    const known = index.get(raw);
    return { url: raw, label: known?.title || shortAddress(raw), checkedOn: known?.checkedOn ?? fallbackDate };
  }
  return { url: null, label: raw, checkedOn: fallbackDate };
}

function sourcesOf(value: unknown, index: Map<string, { title: string; checkedOn: string | null }>, fallbackDate: string | null): SourceRef[] {
  if (!isRecord(value)) return [];
  const list = [...strList(value.sources), ...(str(value.source) ? [str(value.source)] : [])];
  const seen = new Set<string>();
  return list
    .filter((item) => (seen.has(item) ? false : (seen.add(item), true)))
    .map((item) => toSource(item, index, fallbackDate));
}

/** First sentence of an Arabic note (for short lines). */
export function firstSentence(text: string): string {
  const cut = text.split(/(?<=[.؟!])\s/)[0] ?? text;
  return cut.replace(/[.]$/, '').trim();
}

/** First clause of an Arabic note: up to the first «،» or full stop. */
export function firstClause(text: string): string {
  return firstSentence(text).split('،')[0]?.trim() ?? text;
}

function arabicText(value: unknown): string {
  if (!isRecord(value)) return '';
  for (const key of ['note_ar', 'summary_ar', 'value_ar']) {
    const text = str(value[key]);
    if (text) return text;
  }
  return '';
}

/** A fact is shown only with a source and only when it is not «needs-verification». */
function fact(text: string, status: Status, sources: SourceRef[]): Fact {
  const visible = text !== '' && sources.length > 0 && status !== 'needs-verification';
  return { text: visible ? text : null, status, sources };
}

function listFacts(value: unknown, index: Map<string, { title: string; checkedOn: string | null }>, date: string | null) {
  const shown: ListFact[] = [];
  let hidden = 0;
  if (!Array.isArray(value)) return { shown, hidden };
  for (const item of value) {
    if (!isRecord(item)) continue;
    const result = fact(str(item.ar), statusOf(item), sourcesOf(item, index, date));
    if (result.text === null) hidden += 1;
    else shown.push({ ...result, text: result.text });
  }
  return { shown, hidden };
}

/* ------------------------------------------------------------------ */
/* Install steps                                                         */

const COMMAND = /^(curl|irm|iwr|powershell|npm|npx|brew|cd|claude|codex|openclaw|git)\b/;
const OS_OF_KEY: Readonly<Record<string, OsId>> = {
  macos: 'mac',
  windows: 'windows',
  windows_powershell: 'windows',
  windows_cmd: 'windows',
  linux: 'linux',
  ios: 'phone',
  android: 'phone',
  web: 'web',
  web_embed: 'web',
};
const OS_ORDER: readonly OsId[] = ['mac', 'windows', 'linux', 'phone', 'web'];
const SKIP_INSTALL_KEYS = new Set(['status', 'sources', 'note']);

/** One part of an install value: split off a trailing «(…)» or «→ …» note. */
function splitNote(part: string): { main: string; note?: string } {
  const arrow = /^(.*?)\s+→\s+(.+)$/.exec(part);
  if (arrow?.[1] && arrow[2]) return { main: arrow[1].trim(), note: arrow[2].trim() };
  const paren = /^(.*?\S)\s*\(([^()]*)\)\s*$/.exec(part);
  if (paren?.[1] && paren[2]) return { main: paren[1].trim(), note: paren[2].trim() };
  return { main: part.trim() };
}

/**
 * Turns one install value from tools.json into steps. The command text is kept
 * exactly as written in the record; only the notes around it are separated.
 */
export function parseInstallValue(value: string): InstallStep[] {
  const trimmed = value.trim();
  if (!trimmed) return [];
  const link = /^(https?:\/\/\S+)\s*(.*)$/.exec(trimmed);
  if (link?.[1]) {
    const rest = (link[2] ?? '').trim().replace(/^\((.*)\)$/, '$1').trim();
    return [{ kind: 'link', text: link[1], ...(rest ? { note: rest } : {}) }];
  }
  if (/^no install\b/i.test(trimmed)) return [{ kind: 'text', text: trimmed }];
  const parts = trimmed.split(/\s{2,}then\s{2,}|,\s*then:?\s+|\s+then\s+/).filter((part) => part.trim());
  return parts.map((part) => {
    const { main, note } = splitNote(part);
    if (COMMAND.test(main)) {
      const alt = note && /^or:\s*/i.test(note) ? note.replace(/^or:\s*/i, '') : undefined;
      if (alt && COMMAND.test(alt)) return { kind: 'command', text: main, alt };
      return { kind: 'command', text: main, ...(note ? { note } : {}) };
    }
    return { kind: 'text', text: note ? `${main} (${note})` : main };
  });
}

function installView(value: unknown, index: Map<string, { title: string; checkedOn: string | null }>, date: string | null): InstallView {
  const byOs = new Map<OsId, InstallEntry[]>();
  const shared: InstallEntry[] = [];
  if (isRecord(value)) {
    for (const [key, raw] of Object.entries(value)) {
      if (SKIP_INSTALL_KEYS.has(key) || typeof raw !== 'string' || !raw.trim()) continue;
      const entry = { key, steps: parseInstallValue(raw) };
      const os = OS_OF_KEY[key];
      if (os) byOs.set(os, [...(byOs.get(os) ?? []), entry]);
      else shared.push(entry);
    }
  }
  const sharedOrder = ['requirements', 'any_os_with_node', 'try_without_install', 'check', 'start', 'desktop_alternative', 'download', 'other', 'chrome', 'figma'];
  const rank = (key: string) => {
    const position = sharedOrder.indexOf(key);
    return position === -1 ? sharedOrder.length : position;
  };
  shared.sort((a, b) => rank(a.key) - rank(b.key));
  return {
    os: OS_ORDER.filter((id) => byOs.has(id)).map((id) => ({ id, entries: byOs.get(id) ?? [] })),
    shared,
    status: statusOf(value),
    sources: sourcesOf(value, index, date),
  };
}

/* ------------------------------------------------------------------ */
/* Filters                                                               */

/** «بدون حساب»: verified, and the record says no account (or optional) to start. */
export function noAccountToStart(account: unknown): boolean {
  if (!isRecord(account) || statusOf(account) !== 'verified') return false;
  const value = account.value;
  if (value === false) return true;
  return typeof value === 'string' && /^(no for|optional)\b/i.test(value.trim());
}

/** «مجاني للبدء»: verified price of 0 (or «included»), and no paid model access needed. */
export function freeToStart(plan: unknown, account: unknown): boolean {
  if (!isRecord(plan) || statusOf(plan) !== 'verified' || !Array.isArray(plan.plans)) return false;
  const hasFree = plan.plans.some((item) => isRecord(item) && /^(0|included)\b/i.test(str(item.price)));
  const needsModel = isRecord(account) && typeof account.value === 'string' && /model access required/i.test(account.value);
  return hasFree && !needsModel;
}

/* ------------------------------------------------------------------ */

export function toToolView(record: Loose): ToolView {
  const id = str(record.id);
  const index = sourceIndex(record);
  const date = str(record.verified_on) || null;
  const access = isRecord(record.access) ? record.access : {};
  const official = isHttpUrl(access.official_url) ? access.official_url : isHttpUrl(record.official_docs_url) ? record.official_docs_url : null;

  const accessRows: AccessRow[] = ['web', 'desktop', 'mobile', 'cli', 'ide', 'api']
    .map((key) => ({ key, value: str(access[key]) }))
    .filter((row) => row.value !== '');

  const accountRaw = record.account_required;
  const accountText = arabicText(accountRaw);
  const accountStatus = statusOf(accountRaw);
  const accountSources = sourcesOf(accountRaw, index, date);

  const ageRaw = record.min_age;
  const ageText = arabicText(ageRaw);
  const ageStatus = statusOf(ageRaw);
  const ageSources = sourcesOf(ageRaw, index, date);

  const planRaw = isRecord(record.plan_or_cost) ? record.plan_or_cost : {};
  const planStatus = statusOf(planRaw);
  const planVerified = planStatus === 'verified';
  const plans: Plan[] = planVerified && Array.isArray(planRaw.plans)
    ? planRaw.plans.filter(isRecord).map((item) => ({
        name: str(item.name),
        price: str(item.price),
        currency: str(item.currency),
        billing: str(item.billing),
        note: str(item.note),
      }))
    : [];
  const planSources = sourcesOf(planRaw, index, str(planRaw.checked_on) || date);
  // Prices are shown only when verified; otherwise the page shows «راجع الصفحة الرسمية».
  const planFact = fact(planVerified ? str(planRaw.summary_ar) : '', planStatus, planSources);

  const caps = listFacts(record.capabilities, index, date);
  const limits = listFacts(record.limitations, index, date);

  const files = isRecord(record.instruction_files) ? record.instruction_files : null;
  const filesFact = files ? fact(str(files.value_ar), statusOf(files), sourcesOf(files, index, date)) : null;

  const sources: SourceRef[] = Array.isArray(record.sources)
    ? record.sources.filter(isRecord).map((item) => ({
        url: isHttpUrl(item.url) ? item.url : null,
        label: str(item.title) || (isHttpUrl(item.url) ? shortAddress(item.url) : str(item.url)),
        checkedOn: str(item.checked_on) || date,
      }))
    : [];

  return {
    id,
    name: str(record.name),
    vendor: str(record.vendor),
    category: str(record.category),
    tasks: tasksFor(id, str(record.category)),
    what: str(record.what_ar),
    when: str(record.when_ar),
    who: str(record.who_ar),
    pick: strList(record.pick_justification),
    officialUrl: official,
    docsUrl: isHttpUrl(record.official_docs_url) ? record.official_docs_url : official,
    verifiedOn: date,
    access: { rows: accessRows, status: statusOf(access), sources: sourcesOf(access, index, date) },
    install: installView(record.install, index, date),
    account: fact(accountText, accountStatus, accountSources),
    accountShort: fact(accountText ? firstSentence(accountText) : '', accountStatus, accountSources),
    age: fact(ageText, ageStatus, ageSources),
    ageShort: fact(ageText ? firstClause(ageText) : '', ageStatus, ageSources),
    plan: { ...planFact, plans, checkedOn: str(planRaw.checked_on) || date },
    saudi: fact(arabicText(record.saudi_availability), statusOf(record.saudi_availability), sourcesOf(record.saudi_availability, index, date)),
    licensing: fact(arabicText(record.licensing), statusOf(record.licensing), sourcesOf(record.licensing, index, date)),
    capabilities: caps.shown,
    limitations: limits.shown,
    hiddenCount: caps.hidden + limits.hidden,
    instructionFiles: files && filesFact ? { ...filesFact, reads: strList(files.reads), check: str(files.check) || null } : null,
    firstExercise: str(record.first_exercise_ar),
    relatedPaths: strList(record.related_paths),
    sources,
    openQuestions: strList(record.open_questions),
    noAccount: noAccountToStart(accountRaw),
    freeToStart: freeToStart(planRaw, accountRaw),
  };
}

/* ------------------------------------------------------------------ */
/* Lessons that use a tool (build time, from the lesson MDX source)       */

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * True when a lesson's MDX source refers to the tool: `toolHref('id')`,
 * a fact path `'id.field'`, a placeholder `[[tool:id.field]]`, or `<ToolChip id="id" />`.
 * «claude» does not match «claude-code».
 */
export function lessonUsesTool(body: string, toolId: string): boolean {
  const id = escapeRegExp(toolId);
  return new RegExp(`(?:toolHref\\(\\s*['"]|tool:|['"])${id}(?:['".)\\]])`).test(body);
}
