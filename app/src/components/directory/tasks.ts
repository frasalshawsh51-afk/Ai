/**
 * The directory is organised by what the learner wants to make (directive §19:
 * «not a random catalogue»). This grouping is our editorial choice, not a tool
 * fact, so it lives here and not in research/tools/tools.json.
 *
 * Order follows the homepage destinations, then the two supporting groups.
 * A tool has one primary task (the section it sits in) and may help others.
 */
export type TaskId = 'images' | 'websites' | 'video' | 'content' | 'agents' | 'references' | 'publishing';

export interface Task {
  id: TaskId;
  /** Section heading and filter chip. */
  label: string;
  /** One line under the section heading. */
  line: string;
  /** Extra words the search understands for this task (normalised at runtime). */
  keywords: string;
}

export const TASKS: readonly Task[] = [
  { id: 'images', label: 'صور وهوية', line: 'ولّد صورك، واختر ألوانك وخطوطك.', keywords: 'صورة صور تصميم هوية شعار لون ألوان خط خطوط إعلان بوستر' },
  { id: 'websites', label: 'مواقع', line: 'وكيل برمجة يبني صفحتك داخل مجلد على جهازك.', keywords: 'موقع مواقع صفحة صفحات برمجة كود ويب' },
  { id: 'video', label: 'فيديو', line: 'ولّد لقطات قصيرة، ثم ركّبها في فيديو.', keywords: 'فيديو مقطع لقطة لقطات مونتاج تحرير ريلز' },
  { id: 'content', label: 'محتوى ونصوص', line: 'اكتب وخطّط ورتّب فكرة مشروعك.', keywords: 'محتوى كتابة نص نصوص منشور مقال محادثة مساعد' },
  { id: 'agents', label: 'وكلاء', line: 'وكيل ينفّذ مهمة محدودة، وأنت تراجع ما يفعله.', keywords: 'وكيل وكلاء أتمتة مهام' },
  { id: 'references', label: 'مراجع وإلهام', line: 'صور حقيقية ومواقع منشورة تتعلّم منها.', keywords: 'مرجع مراجع إلهام فوتوغرافية تصوير أمثلة' },
  { id: 'publishing', label: 'نشر', line: 'انشر موقعك وخذ رابطًا تفتحه من جوالك.', keywords: 'نشر استضافة رابط إطلاق' },
];

/** Primary task first. Tools missing here fall back to their research category. */
export const TOOL_TASKS: Readonly<Record<string, readonly TaskId[]>> = {
  chatgpt: ['content'],
  claude: ['content'],
  'claude-code': ['websites', 'agents'],
  'openai-codex': ['websites', 'agents'],
  openclaw: ['agents'],
  'chatgpt-images': ['images'],
  capcut: ['video'],
  higgsfield: ['video', 'images'],
  unsplash: ['references', 'images', 'websites'],
  'google-fonts': ['images', 'websites'],
  'adobe-firefly': ['images', 'video'],
  coolors: ['images', 'websites'],
  'land-book': ['references', 'websites'],
  'netlify-drop': ['publishing', 'websites'],
};

/** Research categories → task, for tools added later without an entry above. */
const CATEGORY_TASK: Readonly<Record<string, TaskId>> = {
  assistant: 'content',
  'coding-agent': 'websites',
  'agent-platform': 'agents',
  'image-generation': 'images',
  'video-editing': 'video',
  'video-image-generation': 'video',
  'image-video-generation': 'images',
  'stock-photos': 'references',
  typography: 'images',
  'colour-palette': 'images',
  'website-inspiration': 'references',
  deployment: 'publishing',
};

export function tasksFor(id: string, category: string | null | undefined): TaskId[] {
  const listed = TOOL_TASKS[id];
  if (listed && listed.length > 0) return [...listed];
  const fromCategory = category ? CATEGORY_TASK[category] : undefined;
  return [fromCategory ?? 'references'];
}

export function taskById(id: string | null | undefined): Task | undefined {
  return TASKS.find((task) => task.id === id);
}

export function isTaskId(value: unknown): value is TaskId {
  return typeof value === 'string' && TASKS.some((task) => task.id === value);
}
