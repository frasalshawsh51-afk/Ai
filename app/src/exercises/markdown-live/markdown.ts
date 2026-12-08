/**
 * A small, safe Markdown parser for the live editor. Pure functions, no DOM.
 *
 * It returns a tree that MarkdownPreview renders as React elements, so nothing
 * is ever inserted as HTML: raw HTML in the text is shown as text, only http(s)
 * links become clickable, and images are never loaded (privacy: a remote image
 * would reveal the learner's address), they show as their alt text.
 *
 * Supported (the parts learners meet in project files): ATX headings, paragraphs,
 * bullet and numbered lists (nested by indentation, task items), block quotes,
 * fenced code, thematic breaks, GFM tables, and inline code, strong, emphasis,
 * links, autolinks, hard breaks and backslash escapes. Not supported: setext
 * headings, indented code, reference links, HTML.
 */

export type Inline =
  | { type: 'text'; value: string }
  | { type: 'code'; value: string }
  | { type: 'strong'; children: Inline[] }
  | { type: 'em'; children: Inline[] }
  | { type: 'link'; href: string; children: Inline[] }
  | { type: 'image'; alt: string }
  | { type: 'break' };

export interface ListItem {
  /** null for a normal item; true/false for a task item «- [x]» / «- [ ]». */
  checked: boolean | null;
  children: Block[];
}

export type Block =
  | { type: 'heading'; level: number; children: Inline[] }
  | { type: 'paragraph'; children: Inline[] }
  | { type: 'code'; lang: string; value: string }
  | { type: 'quote'; children: Block[] }
  | { type: 'list'; ordered: boolean; start: number; tight: boolean; items: ListItem[] }
  | { type: 'hr' }
  | { type: 'table'; header: Inline[][]; rows: Inline[][][] };

/** Documents longer than this are cut for the preview (the editor keeps everything). */
export const PREVIEW_LIMIT = 40_000;

const HEADING = /^ {0,3}(#{1,6})(?:[ \t]+(.*?))?(?:[ \t]+#+)?[ \t]*$/;
const FENCE = /^ {0,3}(`{3,}|~{3,})[ \t]*([^`\s]*)[^`]*$/;
const HR = /^ {0,3}([-*_])(?:[ \t]*\1){2,}[ \t]*$/;
const QUOTE = /^ {0,3}> ?(.*)$/;
const LIST_ITEM = /^( {0,3})([-*+]|\d{1,9}[.)])(?:([ \t]+)(.*))?$/;
const TABLE_DELIMITER = /^ {0,3}\|?[ \t]*:?-+:?[ \t]*(?:\|[ \t]*:?-+:?[ \t]*)*\|?[ \t]*$/;
const TASK = /^\[([ xX])\][ \t]+/;

function isBlank(line: string): boolean {
  return line.trim() === '';
}

function splitRow(line: string): string[] {
  let row = line.trim();
  if (row.startsWith('|')) row = row.slice(1);
  if (row.endsWith('|') && !row.endsWith('\\|')) row = row.slice(0, -1);
  const cells: string[] = [];
  let current = '';
  for (let index = 0; index < row.length; index += 1) {
    const char = row[index];
    if (char === '\\' && row[index + 1] === '|') {
      current += '|';
      index += 1;
    } else if (char === '|') {
      cells.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  cells.push(current.trim());
  return cells;
}

function startsBlock(line: string): boolean {
  if (HEADING.test(line) || FENCE.test(line) || HR.test(line) || QUOTE.test(line)) return true;
  const item = LIST_ITEM.exec(line);
  // A numbered item interrupts a paragraph only when it starts at 1 (CommonMark).
  return Boolean(item && item[4] !== undefined && item[4].trim() !== '' && (/^[-*+]$/.test(item[2] ?? '') || /^1[.)]$/.test(item[2] ?? '')));
}

function markerKind(marker: string): string {
  return /^\d/.test(marker) ? `ordered${marker.slice(-1)}` : `bullet${marker}`;
}

export function parseBlocks(source: string): Block[] {
  const lines = source.replace(/\r\n?/g, '\n').replace(/\t/g, '    ').split('\n');
  return parseLines(lines);
}

function parseLines(lines: string[]): Block[] {
  const blocks: Block[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index] ?? '';
    if (isBlank(line)) {
      index += 1;
      continue;
    }

    const fence = FENCE.exec(line);
    if (fence) {
      const marker = fence[1] ?? '```';
      const body: string[] = [];
      index += 1;
      while (index < lines.length) {
        const current = lines[index] ?? '';
        const close = /^ {0,3}(`{3,}|~{3,})[ \t]*$/.exec(current);
        if (close && close[1]?.[0] === marker[0] && (close[1]?.length ?? 0) >= marker.length) {
          index += 1;
          break;
        }
        body.push(current);
        index += 1;
      }
      blocks.push({ type: 'code', lang: fence[2] ?? '', value: body.join('\n') });
      continue;
    }

    const heading = HEADING.exec(line);
    if (heading) {
      blocks.push({ type: 'heading', level: heading[1]?.length ?? 1, children: parseInline(heading[2] ?? '') });
      index += 1;
      continue;
    }

    if (HR.test(line)) {
      blocks.push({ type: 'hr' });
      index += 1;
      continue;
    }

    if (QUOTE.test(line)) {
      const inner: string[] = [];
      while (index < lines.length && QUOTE.test(lines[index] ?? '')) {
        inner.push(QUOTE.exec(lines[index] ?? '')?.[1] ?? '');
        index += 1;
      }
      blocks.push({ type: 'quote', children: parseLines(inner) });
      continue;
    }

    const item = LIST_ITEM.exec(line);
    if (item && (item[4] !== undefined || item[3] === undefined)) {
      const kind = markerKind(item[2] ?? '-');
      const ordered = kind.startsWith('ordered');
      const start = ordered ? Number.parseInt(item[2] ?? '1', 10) : 1;
      const items: ListItem[] = [];
      let tight = true;
      let sawBlankBetween = false;

      while (index < lines.length) {
        const current = lines[index] ?? '';
        const match = LIST_ITEM.exec(current);
        if (!match || markerKind(match[2] ?? '') !== kind) break;
        if (sawBlankBetween) tight = false;
        const contentIndent = (match[1]?.length ?? 0) + (match[2]?.length ?? 0) + Math.min(Math.max(match[3]?.length ?? 1, 1), 4);
        let first = match[4] ?? '';
        let checked: boolean | null = null;
        const task = TASK.exec(first);
        if (task) {
          checked = task[1] !== ' ';
          first = first.slice(task[0].length);
        }
        const content = [first];
        index += 1;
        let blankRun = 0;
        while (index < lines.length) {
          const next = lines[index] ?? '';
          if (isBlank(next)) {
            blankRun += 1;
            index += 1;
            continue;
          }
          const indent = next.length - next.trimStart().length;
          if (indent >= Math.min(contentIndent, 2) && !(LIST_ITEM.test(next) && indent < contentIndent && markerKind(LIST_ITEM.exec(next)?.[2] ?? '') === kind && indent <= 3)) {
            if (blankRun > 0) {
              content.push(...Array.from({ length: blankRun }, () => ''));
              tight = false;
            }
            blankRun = 0;
            content.push(next.slice(Math.min(indent, contentIndent)));
            index += 1;
            continue;
          }
          if (blankRun === 0 && !startsBlock(next) && !LIST_ITEM.test(next)) {
            // Lazy continuation of the item's paragraph.
            content.push(next.trim());
            index += 1;
            continue;
          }
          break;
        }
        sawBlankBetween = blankRun > 0;
        items.push({ checked, children: parseLines(content) });
        if (blankRun > 0) {
          const next = lines[index] ?? '';
          const again = LIST_ITEM.exec(next);
          if (!again || markerKind(again[2] ?? '') !== kind) break;
        }
      }
      blocks.push({ type: 'list', ordered, start, tight, items });
      continue;
    }

    const nextLine = lines[index + 1] ?? '';
    if (line.includes('|') && TABLE_DELIMITER.test(nextLine) && nextLine.includes('-')) {
      const header = splitRow(line);
      const rows: Inline[][][] = [];
      index += 2;
      while (index < lines.length && !isBlank(lines[index] ?? '') && (lines[index] ?? '').includes('|')) {
        const cells = splitRow(lines[index] ?? '');
        rows.push(header.map((_, cell) => parseInline(cells[cell] ?? '')));
        index += 1;
      }
      blocks.push({ type: 'table', header: header.map((cell) => parseInline(cell)), rows });
      continue;
    }

    const paragraph: string[] = [line.trim()];
    index += 1;
    while (index < lines.length && !isBlank(lines[index] ?? '') && !startsBlock(lines[index] ?? '')) {
      const next = lines[index] ?? '';
      if (next.includes('|') && TABLE_DELIMITER.test(lines[index + 1] ?? '')) break;
      paragraph.push(next.trimStart());
      index += 1;
    }
    blocks.push({ type: 'paragraph', children: parseInline(paragraph.join('\n')) });
  }
  return blocks;
}

/* ------------------------------------------------------------------ */
/* Inline                                                               */
/* ------------------------------------------------------------------ */

const ESCAPABLE = '!"#$%&\'()*+,-./:;<=>?@[\\]^_`{|}~';

interface InlineRule {
  pattern: RegExp;
  build: (match: RegExpExecArray) => Inline | Inline[];
}

const RULES: InlineRule[] = [
  { pattern: /\\([!-/:-@[-`{-~])/, build: (match) => ({ type: 'text', value: match[1] ?? '' }) },
  { pattern: /\\\n|[ ]{2,}\n/, build: () => ({ type: 'break' }) },
  {
    pattern: /(`+)([\s\S]*?[^`])\1(?!`)/,
    build: (match) => {
      let value = (match[2] ?? '').replace(/\n/g, ' ');
      if (value.length > 2 && value.startsWith(' ') && value.endsWith(' ') && value.trim()) value = value.slice(1, -1);
      return { type: 'code', value };
    },
  },
  { pattern: /<(https?:\/\/[^\s<>]+)>/, build: (match) => linkOrText(match[1] ?? '', [{ type: 'text', value: match[1] ?? '' }], match[0]) },
  { pattern: /!\[([^\]\n]*)\]\(([^)\s]*)(?:\s+"[^"]*")?\)/, build: (match) => ({ type: 'image', alt: match[1] ?? '' }) },
  {
    pattern: /\[((?:[^[\]\n]|\[[^\]\n]*\])+)\]\(([^)\s]*)(?:\s+"[^"]*")?\)/,
    build: (match) => linkOrText(match[2] ?? '', parseInline(match[1] ?? ''), match[0]),
  },
  { pattern: /\*\*(?=\S)([\s\S]*?\S)\*\*/, build: (match) => ({ type: 'strong', children: parseInline(match[1] ?? '') }) },
  { pattern: /(?<![A-Za-z0-9_])__(?=\S)([\s\S]*?\S)__(?![A-Za-z0-9_])/, build: (match) => ({ type: 'strong', children: parseInline(match[1] ?? '') }) },
  { pattern: /\*(?=[^\s*])([\s\S]*?[^\s*])\*/, build: (match) => ({ type: 'em', children: parseInline(match[1] ?? '') }) },
  { pattern: /(?<![A-Za-z0-9_])_(?=[^\s_])([\s\S]*?[^\s_])_(?![A-Za-z0-9_])/, build: (match) => ({ type: 'em', children: parseInline(match[1] ?? '') }) },
];

/** Only absolute http(s) URLs become links; anything else (javascript:, data:, relative paths) stays text. */
export function safeHref(href: string): string | null {
  return /^https?:\/\/[^\s<>"']+$/i.test(href) ? href : null;
}

function linkOrText(href: string, children: Inline[], raw: string): Inline | Inline[] {
  const safe = safeHref(href);
  if (safe) return { type: 'link', href: safe, children };
  return children.length > 0 ? children : [{ type: 'text', value: raw }];
}

function pushText(nodes: Inline[], value: string) {
  if (!value) return;
  const last = nodes[nodes.length - 1];
  if (last && last.type === 'text') last.value += value;
  else nodes.push({ type: 'text', value });
}

export function parseInline(text: string): Inline[] {
  const nodes: Inline[] = [];
  let rest = text;
  let guard = 0;
  while (rest && guard < 10_000) {
    guard += 1;
    let best: { index: number; match: RegExpExecArray; rule: InlineRule } | null = null;
    for (const rule of RULES) {
      const match = rule.pattern.exec(rest);
      if (match && (best === null || match.index < best.index)) best = { index: match.index, match, rule };
    }
    if (!best) {
      pushText(nodes, rest);
      break;
    }
    pushText(nodes, rest.slice(0, best.index));
    const built = best.rule.build(best.match);
    for (const node of Array.isArray(built) ? built : [built]) {
      if (node.type === 'text') pushText(nodes, node.value);
      else nodes.push(node);
    }
    rest = rest.slice(best.index + best.match[0].length);
  }
  return nodes;
}

/** Characters that a backslash can escape (exported for tests and the helper text). */
export const escapable = ESCAPABLE;
