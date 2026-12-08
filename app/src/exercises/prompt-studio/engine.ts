/**
 * Prompt studio engine: pure functions, no DOM, no network, no AI.
 * Rules: learning/lessons/prompt-studio.md §2.3 (checks), §4 (assembly), §9.2 (.md file).
 * Text: ./studio-data.json (verbatim from prompt-studio-templates.md).
 */
import rawData from './studio-data.json' with { type: 'json' };

export type FieldId = 'what' | 'audience' | 'style' | 'must' | 'avoid';
export type Family = 'agent' | 'chat' | 'image';
export type Mode = 'basic' | 'advanced';
export type AdvancedValue = string | string[] | boolean;

export const FIELD_IDS: readonly FieldId[] = ['what', 'audience', 'style', 'must', 'avoid'];

interface Option {
  label: string;
  value: string;
  imageValue?: string;
  id?: string;
  warn?: string;
  chatOnly?: boolean;
}

export interface AdvancedField {
  id: string;
  group: string;
  kind: 'text' | 'list' | 'choice' | 'multi' | 'number' | 'toggle';
  label: string;
  helper?: string;
  note?: string;
  examples?: string[];
  options?: Option[];
  default?: string | string[];
  min?: number;
  max?: number;
  ltr?: boolean;
  basic?: boolean;
  trainingData?: boolean;
}

export interface Goal {
  id: string;
  group: string;
  level: number;
  title: string;
  promise: string;
  defaultTarget: string;
  targets: string[];
}

export interface Target {
  name: string;
  family: Family;
  copied: string;
  sheet: string;
  notes: string[];
}

export interface BasicField {
  id: FieldId;
  label: string;
  helper: string;
  maxWords: number;
  note: string;
  list?: boolean;
}

interface Template {
  lines: string[];
  notes: Record<string, string>;
}

interface TemplateOptions {
  agentKeepsBasicFilesLine?: boolean;
  langReplace?: { lineStartsWith: string; from: string; to: string };
}

export interface StudioData {
  groups: Array<{ id: string; label: string }>;
  levelLabel: string;
  goals: Goal[];
  targets: Record<string, Target>;
  copiedReviewChat: string;
  switchMessages: Record<string, string>;
  fields: BasicField[];
  helpers: Record<string, Partial<Record<FieldId, string>>>;
  examples: Record<string, Record<FieldId, string[]>>;
  ratio: Record<string, { default: string; options: Option[] }>;
  advanced: AdvancedField[];
  advancedGroups: Record<string, string>;
  slotNotes: Record<string, string>;
  tokens: {
    agent: string[];
    agentFolder: string;
    agentFiles: string;
    agentReadonly: string[];
    agentReadonlyFolder: string;
    report: string[];
    ask: string;
    askImage: string;
    lang: Record<string, string>;
    langAgentEn: string;
    pagelang: Record<string, string>;
    ratio: string;
    ratioFrame: string;
    noletters: string;
    titlespace: string;
    titlespaceSide: string;
    files: string;
    criteria: string;
    checks: string;
    checked: string;
  };
  tokenNotes: Record<string, string>;
  templates: Record<string, Partial<Record<Family, Template>>>;
  templateOptions: Record<string, TemplateOptions>;
  goalObjects: Record<string, string[]>;
  rules: {
    vagueWords: string[];
    broadWords: string[];
    secretWords: string[];
    textInImageVerbs: string[];
    textInImagePlaces: string[];
    vagueCriteria: string[];
    numGoals: string[];
    secretGoals: string[];
  };
  messages: Record<string, string>;
  whyTitle: string;
  why: Record<string, string>;
}

export const studio = rawData as unknown as StudioData;

export interface StudioValues {
  what: string;
  audience: string;
  style: string;
  must: string;
  avoid: string;
  /** Shape option id for image and video goals, such as "1:1". */
  ratio?: string;
  advanced: Record<string, AdvancedValue>;
}

export interface PromptLine {
  text: string;
  /** Why note id (W1–W23), when the line has one. */
  note?: string;
  /** The learner field or advanced field that filled the line. */
  field?: string;
  /** True for lines that exist only in advanced mode. */
  advanced: boolean;
}

export interface Assembly {
  lines: PromptLine[];
  text: string;
  /** The ask line came in because a field was left empty (ASK-ADDED). */
  askAdded: boolean;
  empty: boolean;
}

const LIST_FIELDS = new Set(['must', 'data', 'criteria', 'checks', 'limits', 'stop']);

export function goalById(id: string | null | undefined): Goal | undefined {
  return studio.goals.find((goal) => goal.id === id);
}

export function familyOf(targetId: string): Family {
  return studio.targets[targetId]?.family ?? 'chat';
}

export function advancedField(id: string): AdvancedField | undefined {
  return studio.advanced.find((field) => field.id === id);
}

/** Arabic-Indic and Persian digits become Western digits before any check (§2.3). */
export function normaliseDigits(value: string): string {
  return value
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0));
}

function stripEnd(value: string): string {
  return value.replace(/[.،؛:]+$/u, '').trim();
}

/** §4.3: trim, collapse spaces, drop a final «.»، «،»، «؛» or «:». Never rephrase. */
export function cleanValue(value: string, list = false): string {
  const lines = value
    .replace(/\r/g, '')
    .split('\n')
    .map((line) => line.replace(/[ \t\u00a0]+/g, ' ').trim())
    .filter(Boolean);
  if (list) return lines.map(stripEnd).filter(Boolean).join('\n');
  return stripEnd(lines.join(' '));
}

export function wordCount(value: string): number {
  const trimmed = value.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

function joinArabicList(items: string[]): string {
  return items.map((item, index) => (index === 0 ? item : `و${item}`)).join('، ');
}

function ratioValue(goalId: string, family: Family, ratioId: string | undefined): string {
  const config = studio.ratio[goalId];
  if (!config) return '';
  const option = config.options.find((item) => item.id === (ratioId ?? config.default));
  if (!option) return '';
  return goalId === 'video-scene' && family === 'image' ? (option.imageValue ?? option.value) : option.value;
}

function advancedDefault(id: string): AdvancedValue | undefined {
  return advancedField(id)?.default;
}

/** The learner value behind a slot, already cleaned. Empty when the slot does not apply. */
function slotValue(slot: string, goalId: string, family: Family, mode: Mode, values: StudioValues): string {
  const advanced = mode === 'advanced';
  if ((FIELD_IDS as readonly string[]).includes(slot)) {
    return cleanValue(values[slot as FieldId] ?? '', LIST_FIELDS.has(slot));
  }
  if (slot === 'ratio') return ratioValue(goalId, family, values.ratio);
  if (slot === 'rulesFile') {
    const chosen = advanced ? values.advanced.rulesFile : undefined;
    return typeof chosen === 'string' && chosen ? chosen : String(advancedDefault('rulesFile') ?? 'AGENTS.md');
  }
  if (!advanced) return '';
  const raw = values.advanced[slot] ?? advancedDefault(slot);
  if (slot === 'tools') {
    const list = Array.isArray(raw) ? raw : [];
    return joinArabicList(list);
  }
  if (typeof raw === 'boolean') return '';
  if (Array.isArray(raw)) return joinArabicList(raw);
  if (raw === undefined) return '';
  return cleanValue(String(raw), LIST_FIELDS.has(slot));
}

function endLine(text: string): string {
  const line = text.trim();
  if (!line || /[.؟:]$/u.test(line) || line.endsWith(']')) return line;
  return `${line}.`;
}

/** Fill one template line. A list value becomes a numbered list under the line (§4.3 rule 4). */
function fillLine(template: string, slot: string, value: string): string[] {
  const items = LIST_FIELDS.has(slot) ? value.split('\n').filter(Boolean) : [value];
  if (items.length <= 1) return [template.split(`{${slot}}`).join(value)];
  const [before = '', after = ''] = template.split(`{${slot}}`);
  const head = before.trimEnd();
  const rest = after.replace(/^\./, '').trim();
  const lines = [head.endsWith(':') ? head : `${head}:`, ...items.map((item, index) => `${index + 1}. ${item}`)];
  if (rest) lines.push(rest);
  return lines;
}

function isFixed(line: string): boolean {
  return !line.startsWith('+ ') && !line.startsWith('⟨') && !line.includes('{');
}

/**
 * Assemble the prompt for a goal, a target and a mode (§4.1).
 * Returns an empty assembly while «ماذا تريد أن تصنع؟» is empty (§4.2 rule 2).
 */
export function assemble(goalId: string, targetId: string, mode: Mode, values: StudioValues): Assembly {
  const family = familyOf(targetId);
  const template = studio.templates[goalId]?.[family];
  const what = cleanValue(values.what ?? '');
  if (!template || !what) return { lines: [], text: '', askAdded: false, empty: true };

  const advanced = mode === 'advanced';
  const options = studio.templateOptions[`${goalId}.${family}`] ?? {};
  const tokens = studio.tokens;
  const notes = studio.tokenNotes;
  const lang = advanced ? String(values.advanced.lang ?? advancedDefault('lang') ?? 'ar') : 'ar';
  const value = (slot: string) => slotValue(slot, goalId, family, mode, values);
  const missingBasic = (['audience', 'style', 'must'] as const).some((field) => !cleanValue(values[field] ?? ''));
  const askAlways = advanced && values.advanced.askAlways === true;
  const lastFixed = template.lines.reduce((last, line, index) => (isFixed(line) ? index : last), -1);

  const out: PromptLine[] = [];
  let askAdded = false;
  const push = (text: string, note: string | undefined, advancedLine: boolean, field?: string) => {
    const line: PromptLine = { text, advanced: advancedLine };
    if (note) line.note = note;
    if (field) line.field = field;
    out.push(line);
  };
  const pushFilled = (template: string, slot: string, note: string | undefined, advancedLine: boolean) => {
    const filled = value(slot);
    if (!filled) return;
    for (const text of fillLine(template, slot, filled)) push(text, note, advancedLine, slot);
  };

  template.lines.forEach((rawLine, index) => {
    const advancedLine = rawLine.startsWith('+ ');
    if (advancedLine && !advanced) return;
    let line = advancedLine ? rawLine.slice(2) : rawLine;
    const token = /^⟨([\w-]+)⟩$/u.exec(line)?.[1];

    if (token) {
      switch (token) {
        case 'agent': {
          const folder = advanced ? value('folder') : '';
          const files = advanced && !options.agentKeepsBasicFilesLine ? value('files') : '';
          if (folder) push(tokens.agentFolder.replace('{folder}', folder), notes.agentFolder, true, 'folder');
          else push(tokens.agent[0] ?? '', notes.agent, false);
          if (files) push(tokens.agentFiles.replace('{files}', files), notes.agentFiles, true, 'files');
          else push(tokens.agent[1] ?? '', notes.agentFiles, false);
          break;
        }
        case 'agent-readonly': {
          const folder = advanced ? value('folder') : '';
          push(folder ? tokens.agentReadonlyFolder.replace('{folder}', folder) : (tokens.agentReadonly[0] ?? ''), notes.agentReadonly, Boolean(folder), folder ? 'folder' : undefined);
          push(tokens.agentReadonly[1] ?? '', notes.agentReadonly, false);
          break;
        }
        case 'report':
          if (advanced && lang === 'en' && goalId !== 'website') push(tokens.langAgentEn, notes.lang, true, 'lang');
          for (const text of tokens.report) push(text, notes.report, false);
          break;
        case 'ask':
          if (missingBasic || askAlways) {
            push(family === 'image' ? tokens.askImage : tokens.ask, notes.ask, false);
            askAdded = missingBasic;
          }
          break;
        case 'lang': {
          const choice = lang in tokens.lang ? lang : 'ar';
          push(tokens.lang[choice] ?? '', notes.lang, choice !== 'ar', 'lang');
          break;
        }
        case 'pagelang':
          push(tokens.pagelang[lang === 'en' ? 'en' : 'ar'] ?? '', notes.pagelang, lang === 'en', 'lang');
          break;
        case 'ratio': {
          const ratio = value('ratio');
          if (ratio) push((goalId === 'video-scene' && family === 'chat' ? tokens.ratioFrame : tokens.ratio).replace('{ratio}', ratio), notes.ratio, false, 'ratio');
          break;
        }
        case 'noletters':
          push(tokens.noletters, notes.noletters, false);
          break;
        case 'titlespace': {
          if (!advanced) {
            push(tokens.titlespace, notes.titlespace, false);
            break;
          }
          const side = values.advanced.titleSide ?? advancedDefault('titleSide') ?? '';
          if (typeof side === 'string' && side) push(tokens.titlespaceSide.replace('{titleSide}', side), notes.titlespace, true, 'titleSide');
          break;
        }
        case 'files':
          pushFilled(tokens.files, 'files', notes.files, true);
          break;
        case 'criteria':
          pushFilled(tokens.criteria, 'criteria', notes.criteria, true);
          break;
        case 'checks':
          pushFilled(tokens.checks, 'checks', notes.checks, true);
          break;
        case 'checked':
          push(tokens.checked, notes.checked, true);
          break;
        default:
          break;
      }
      return;
    }

    const slot = /\{(\w+)\}/.exec(line)?.[1];
    if (slot) {
      pushFilled(line, slot, studio.slotNotes[slot], advancedLine);
      return;
    }

    if (advanced && lang === 'en' && options.langReplace && line.startsWith(options.langReplace.lineStartsWith)) {
      line = line.replace(options.langReplace.from, options.langReplace.to);
    }
    const fixedNote =
      Object.entries(template.notes).find(([key]) => !key.startsWith('__') && !key.startsWith('{') && line.startsWith(key))?.[1] ??
      (index === lastFixed ? template.notes.__last_fixed__ : undefined);
    push(line, fixedNote, advancedLine);
  });

  const lines = out.map((line) => ({ ...line, text: endLine(line.text) })).filter((line) => line.text);
  return { lines, text: lines.map((line) => line.text).join('\n'), askAdded, empty: false };
}

/* ------------------------------------------------------------------ */
/* Checks («فحص آلي بسيط», §2.3). They only claim what they check.     */
/* ------------------------------------------------------------------ */

export interface Check {
  /** Rule id, such as V-PII, OK-what or E-audience. */
  id: string;
  text: string;
  kind: 'ok' | 'skipped' | 'nudge';
  /** V-GOAL offers to switch to the goal the learner described. */
  switchGoal?: string;
}

function message(id: string, fill: Record<string, string> = {}): string {
  let text = studio.messages[id] ?? '';
  for (const [key, value] of Object.entries(fill)) text = text.replace(`{${key}}`, value);
  return text;
}

function nudge(id: string, fill?: Record<string, string>, switchGoal?: string): Check {
  const check: Check = { id, text: message(id, fill), kind: 'nudge' };
  if (switchGoal) check.switchGoal = switchGoal;
  return check;
}

const PHONE = /(\+?966|0)?5\d{8}/;
const LONG_DIGITS = /\d{9,}/;
const EMAIL = /\S+@\S+\.\S+/;

function hasPii(value: string): boolean {
  const digits = normaliseDigits(value);
  return PHONE.test(digits.replace(/[\s-]/g, '')) || LONG_DIGITS.test(digits.replace(/[\s-]/g, '')) || EMAIL.test(digits);
}

function hasSecret(value: string): boolean {
  const lower = value.toLowerCase();
  return studio.rules.secretWords.some((word) => lower.includes(word));
}

/** Check one basic field. Returns null while the field is empty and untouched. */
export function checkField(field: FieldId, raw: string, goalId: string, targetId: string, left = false): Check | null {
  const value = raw.trim();
  const fieldDef = studio.fields.find((item) => item.id === field);
  const words = wordCount(value);
  const rules = studio.rules;

  if (!value) {
    if (field === 'what') return left ? nudge('V-REQ') : null;
    return left ? { id: `E-${field}`, text: message(`E-${field}`), kind: 'skipped' } : null;
  }
  if (hasPii(value)) return nudge('V-PII');
  if (rules.secretGoals.includes(goalId) && hasSecret(value)) return nudge('V-SECRET');
  if (field === 'what' && words < 3) return nudge('V-SHORT-1');
  if (field === 'audience' && words === 1) return nudge('V-SHORT-2');
  if (fieldDef && words > fieldDef.maxWords) return nudge('V-LONG');
  if (field === 'what' || field === 'style' || field === 'must') {
    const tokens = value.split(/\s+/).map((word) => word.replace(/[.،؛:!؟]/gu, ''));
    if (tokens.length < 5 && tokens.every((word) => rules.vagueWords.includes(word))) return nudge('V-VAGUE', { word: tokens[0] ?? '' });
  }
  if (field === 'audience') {
    const broad = rules.broadWords.find((word) => value.includes(word));
    if (broad) return nudge('V-BROAD', { word: broad });
  }
  if (field === 'style' && value.split(/،| و/u).filter((part) => part.trim()).length > 3) return nudge('V-MANY');
  if (field === 'what' && studio.goalObjects[goalId]) {
    const own = studio.goalObjects[goalId] ?? [];
    if (!own.some((word) => value.includes(word))) {
      for (const [otherGoal, objects] of Object.entries(studio.goalObjects)) {
        if (otherGoal === goalId) continue;
        const found = objects.find((word) => value.includes(word));
        if (found) return nudge('V-GOAL', { found, expected: own[0] ?? '' }, otherGoal);
      }
    }
  }
  if (field === 'must' && rules.numGoals.includes(goalId) && !/\d/.test(normaliseDigits(value))) return nudge('V-NUM');
  const imageLike = goalId === 'image' || (goalId === 'video-scene' && familyOf(targetId) === 'image');
  if (imageLike && (field === 'what' || field === 'must')) {
    const asksText = rules.textInImageVerbs.some((word) => value.includes(word)) && rules.textInImagePlaces.some((place) => value.includes(place));
    if (asksText) return nudge('V-TEXTIMG');
  }
  return { id: `OK-${field}`, text: message(`OK-${field}`), kind: 'ok' };
}

/** Checks for advanced fields (§3.1–§3.4). Null when nothing to say. */
export function checkAdvanced(id: string, raw: AdvancedValue, goalId: string, targetId: string): Check | null {
  if (Array.isArray(raw)) {
    if (raw.includes('تشغيل أوامر')) return nudge('V-TOOLS-EXEC');
    if (raw.includes('فتح الويب') || raw.includes('إرسال رسائل')) return nudge('V-TOOLS-NET');
    return null;
  }
  if (typeof raw !== 'string') return null;
  const value = raw.trim();
  if (!value) return null;
  if (hasPii(value)) return nudge('V-PII');
  if (studio.rules.secretGoals.includes(goalId) && hasSecret(value)) return nudge('V-SECRET');
  if (id === 'files' && familyOf(targetId) === 'agent' && !value.includes('.')) return nudge('V-FILE');
  if (id === 'folder' && !/^[a-z0-9][a-z0-9._-]*$/.test(value.replace(/`/g, ''))) return nudge('V-FOLDER');
  if (id === 'criteria') {
    for (const line of value.split('\n')) {
      const words = line.trim().split(/\s+/).map((word) => word.replace(/[.،؛:]/gu, '')).filter(Boolean);
      const vague = words.length > 0 && words.every((word) => studio.rules.vagueCriteria.includes(word));
      if (vague) return nudge('V-CRIT', { word: words[0] ?? '' });
    }
  }
  if (id === 'onscreen' && wordCount(value) > 6) return nudge('V-OS');
  if (id === 'seconds' && Number(normaliseDigits(value)) > 30) return nudge('V-SECONDS');
  return null;
}

/** Advanced fields that change this goal and target's prompt (from the template's slots and tokens). */
export function advancedFieldsFor(goalId: string, targetId: string): AdvancedField[] {
  const family = familyOf(targetId);
  const template = studio.templates[goalId]?.[family];
  if (!template) return [];
  const options = studio.templateOptions[`${goalId}.${family}`] ?? {};
  const used = new Set<string>();
  for (const line of template.lines) {
    for (const match of line.matchAll(/\{(\w+)\}/g)) if (match[1]) used.add(match[1]);
    if (line.includes('⟨agent⟩')) {
      used.add('folder');
      if (!options.agentKeepsBasicFilesLine) used.add('files');
    }
    if (line.includes('⟨agent-readonly⟩')) used.add('folder');
    if (line.includes('⟨files⟩')) used.add('files');
    if (line.includes('⟨criteria⟩')) used.add('criteria');
    if (line.includes('⟨checks⟩')) used.add('checks');
    if (line.includes('⟨titlespace⟩')) used.add('titleSide');
    if (line.includes('⟨lang⟩') || line.includes('⟨pagelang⟩') || line.includes('⟨report⟩') || options.langReplace) used.add('lang');
    if (line.includes('⟨ask⟩')) used.add('askAlways');
  }
  return studio.advanced.filter((field) => used.has(field.id) && !(FIELD_IDS as readonly string[]).includes(field.id));
}

/** Language choices offered for this target (the English-instructions choice is for chat tools). */
export function langOptions(goalId: string, targetId: string) {
  const options = advancedField('lang')?.options ?? [];
  const chatWithLangToken = familyOf(targetId) === 'chat' && !studio.templateOptions[`${goalId}.chat`]?.langReplace;
  return options.filter((option) => !option.chatOnly || chatWithLangToken);
}

/* ------------------------------------------------------------------ */
/* Files (§9.2)                                                         */
/* ------------------------------------------------------------------ */

export function today(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

export function fileName(goalId: string, targetId: string, extension: 'txt' | 'md', date = today()): string {
  return `prompt-${goalId}-${targetId}-${date}.${extension}`;
}

/** First six words of «ماذا تريد أن تصنع؟», the default title of a saved prompt. */
export function defaultTitle(what: string): string {
  return cleanValue(what).split(/\s+/).slice(0, 6).join(' ');
}

export interface MarkdownLabels {
  label: string;
  tool: string;
  goal: string;
  date: string;
  prompt: string;
  checklist: string;
  before: string;
  decision: string;
}

/** The .md download: title, label, metadata, the prompt in a fence, the checklist, the decision line. */
export function toMarkdown(options: {
  title: string;
  text: string;
  goalTitle: string;
  targetName: string;
  checklist: string[];
  labels: MarkdownLabels;
  date?: string;
}): string {
  const { title, text, goalTitle, targetName, checklist, labels } = options;
  const fence = text.includes('```') ? '~~~~' : '```';
  const parts = [
    `# ${title}`,
    '',
    labels.label,
    `${labels.tool}: ${targetName}، ${labels.goal}: ${goalTitle}، ${labels.date}: ${options.date ?? today()}`,
    '',
    `## ${labels.prompt}`,
    '',
    `${fence}text`,
    text,
    fence,
  ];
  if (checklist.length > 0) parts.push('', `## ${labels.checklist}`, '', ...checklist.map((item) => `- [ ] ${item}`));
  parts.push('', `## ${labels.before}`, '', labels.decision, '');
  return parts.join('\n');
}

/** The learner's checklist: their «must» lines, plus criteria in advanced mode. */
export function checklistFor(values: StudioValues, mode: Mode): string[] {
  const must = cleanValue(values.must ?? '', true).split('\n').filter(Boolean);
  const criteria =
    mode === 'advanced' && typeof values.advanced.criteria === 'string' ? cleanValue(values.advanced.criteria, true).split('\n').filter(Boolean) : [];
  return [...must, ...criteria];
}
