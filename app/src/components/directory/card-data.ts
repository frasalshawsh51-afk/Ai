/**
 * The small, serialisable shape the directory island receives for each tool
 * (built at build time from ToolView, so the browser never parses tools.json).
 */
import { arabicDate, normaliseSearch } from './format';
import { TASKS, type TaskId } from './tasks';
import type { Status, ToolView } from './tool-model';

export const categoryLabels: Readonly<Record<string, string>> = {
  assistant: 'مساعد محادثة',
  'coding-agent': 'وكيل برمجة',
  'agent-platform': 'منصة وكلاء',
  'image-generation': 'توليد الصور',
  'video-editing': 'تحرير الفيديو',
  'video-image-generation': 'توليد الفيديو والصور',
  'image-video-generation': 'توليد الصور والفيديو',
  'stock-photos': 'مكتبة صور',
  typography: 'خطوط',
  'colour-palette': 'ألوان',
  'website-inspiration': 'معرض مواقع',
  deployment: 'نشر واستضافة',
};

export interface ToolCardData {
  id: string;
  name: string;
  vendor: string;
  kind: string;
  href: string;
  sourcesHref: string;
  what: string;
  when: string;
  who: string;
  account: { text: string | null; status: Status };
  checked: string;
  checkedIso: string;
  sourceCount: number;
  tasks: TaskId[];
  noAccount: boolean;
  freeToStart: boolean;
  /** Normalised text the search looks in. */
  search: string;
}

export function toCardData(tool: ToolView, href: string): ToolCardData {
  const taskWords = tool.tasks
    .map((id) => TASKS.find((task) => task.id === id))
    .map((task) => (task ? `${task.label} ${task.keywords}` : ''))
    .join(' ');
  const kind = categoryLabels[tool.category] ?? '';
  return {
    id: tool.id,
    name: tool.name,
    vendor: tool.vendor,
    kind,
    href,
    sourcesHref: `${href}#sources`,
    what: tool.what,
    when: tool.when,
    who: tool.who,
    account: { text: tool.accountShort.text, status: tool.accountShort.status },
    checked: arabicDate(tool.verifiedOn),
    checkedIso: tool.verifiedOn ?? '',
    sourceCount: tool.sources.length,
    tasks: tool.tasks,
    noAccount: tool.noAccount,
    freeToStart: tool.freeToStart,
    search: normaliseSearch([tool.name, tool.vendor, tool.id.replace(/-/g, ' '), kind, tool.what, tool.when, tool.who, taskWords].join(' ')),
  };
}
