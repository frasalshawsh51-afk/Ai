/**
 * Sample project folders for the FileTree explorer.
 *
 * Which tool reads which file comes ONLY from research/tools/INSTRUCTION_FILES.md
 * (official docs, checked 2026-12-08):
 * - Claude Code reads CLAUDE.md at the start of every session; it reads AGENTS.md by
 *   itself only when no CLAUDE.md exists, so a project with both imports it with
 *   `@AGENTS.md` inside CLAUDE.md (§2, §7).
 * - Codex reads AGENTS.md before any work, once at the start of each run or session;
 *   it does not read CLAUDE.md unless the name is added to project_doc_fallback_filenames (§3).
 * - OpenClaw injects AGENTS.md at session start, also the AGENTS.md of the folder a
 *   session runs in; it does not read CLAUDE.md or README.md (§6).
 * - Ordinary Markdown (README.md, PROJECT_BRIEF.md, DESIGN_SYSTEM.md) is seen only when
 *   you ask, attach, import it, or the agent opens it while working (§0).
 * Contents are the training project «معرض الأفكار» (learning/lessons/templates/context/).
 */

export type ReaderStatus = 'auto' | 'import' | 'open' | 'no';

export interface Reader {
  tool: string;
  status: ReaderStatus;
  /** One short sentence, 14 words or fewer. */
  text: string;
}

export interface TreeFile {
  kind: 'file';
  name: string;
  /** One line: what the file is for. */
  explanation: string;
  /** `markdown` keeps each line's own direction; `code` is left-to-right. */
  format: 'markdown' | 'code';
  content: string;
  readers: Reader[];
}

export interface TreeFolder {
  kind: 'folder';
  name: string;
  explanation: string;
  expanded?: boolean;
  children: TreeNode[];
}

export type TreeNode = TreeFile | TreeFolder;

const ORDINARY: Reader[] = [
  { tool: 'Claude Code', status: 'open', text: 'لا يقرؤه تلقائيًا؛ يفتحه حين تطلب ذلك أو حين يحتاجه.' },
  { tool: 'Codex', status: 'open', text: 'لا يقرؤه تلقائيًا؛ يفتحه حين تطلب ذلك أو حين يحتاجه.' },
  { tool: 'OpenClaw', status: 'open', text: 'لا يقرؤه تلقائيًا؛ يفتحه حين تطلب ذلك أو حين يحتاجه.' },
];

const SITE_FILE: Reader[] = [
  { tool: 'Claude Code', status: 'open', text: 'ليس ملف تعليمات؛ يفتحه حين يعمل عليه.' },
  { tool: 'Codex', status: 'open', text: 'ليس ملف تعليمات؛ يفتحه حين يعمل عليه.' },
  { tool: 'OpenClaw', status: 'open', text: 'ليس ملف تعليمات؛ يفتحه حين يعمل عليه.' },
];

export const myPageProject: TreeFolder = {
  kind: 'folder',
  name: 'my-page',
  explanation: 'مجلد المشروع: كل ملفاته في مكان واحد.',
  expanded: true,
  children: [
    {
      kind: 'file',
      name: 'README.md',
      explanation: 'للناس: ما المشروع وكيف تفتحه. ملف Markdown عادي.',
      format: 'markdown',
      readers: ORDINARY,
      content: `# معرض الأفكار

صفحة تعريفية لمعرض تدريبي خيالي ليوم واحد.

## كيف تفتحه
انقر \`src/index.html\` نقرًا مزدوجًا، فتفتح الصفحة في المتصفح.
`,
    },
    {
      kind: 'file',
      name: 'CLAUDE.md',
      explanation: 'ملف تعليمات Claude Code، وفيه سطر يستورد AGENTS.md.',
      format: 'markdown',
      readers: [
        { tool: 'Claude Code', status: 'auto', text: 'يقرؤه تلقائيًا في بداية كل جلسة.' },
        { tool: 'Codex', status: 'no', text: 'لا يقرؤه، إلا إذا أضفت اسمه إلى إعداداته.' },
        { tool: 'OpenClaw', status: 'no', text: 'لا يقرؤه.' },
      ],
      content: `# CLAUDE.md

@AGENTS.md

ملاحظات خاصة بـ Claude Code تُكتب هنا، تحت سطر الاستيراد.
`,
    },
    {
      kind: 'file',
      name: 'AGENTS.md',
      explanation: 'قواعد المشروع للوكيل: أين يعمل، وما يتجنبه، وكيف يسلّم.',
      format: 'markdown',
      readers: [
        { tool: 'Claude Code', status: 'import', text: 'يصله عبر سطر @AGENTS.md في CLAUDE.md؛ وحده لا يقرؤه ما دام CLAUDE.md موجودًا.' },
        { tool: 'Codex', status: 'auto', text: 'يقرؤه تلقائيًا قبل أي عمل، مرة في بداية كل جلسة.' },
        { tool: 'OpenClaw', status: 'auto', text: 'يضيفه إلى بداية الجلسة حين تعمل الجلسة في هذا المجلد.' },
      ],
      content: `# تعليمات المشروع لوكيل البرمجة

- اعمل داخل هذا المجلد فقط، ولا تعدّل أي ملف خارجه.
- اقرأ \`PROJECT_BRIEF.md\` و\`DESIGN_SYSTEM.md\` قبل أي تعديل.
- الصفحة بالعربية: \`lang="ar"\` و\`dir="rtl"\`.
- لا مكتبات خارجية، ولا خطوط من الإنترنت.
- في آخر كل مهمة اذكر: الملفات التي غيّرتها، والفحوص التي نفذتها، وما تعذّر فحصه.
`,
    },
    {
      kind: 'file',
      name: 'PROJECT_BRIEF.md',
      explanation: 'موجز المشروع: الاسم والهدف والجمهور والمعلومات المؤكدة.',
      format: 'markdown',
      readers: ORDINARY,
      content: `# موجز المشروع

## الهدف
أن يزور الطلاب المعرض ويجرّبوا المشاريع بأيديهم.

## الجمهور
طلاب ومبتدئون مهتمون بالمشاريع الإبداعية المحلية.

## المعلومات المؤكدة
- التاريخ: الخميس 21 أكتوبر 2027
- المكان: مساحة الورشة، الرياض
`,
    },
    {
      kind: 'file',
      name: 'DESIGN_SYSTEM.md',
      explanation: 'قرارات الشكل: الألوان والخطوط وقواعد التصميم.',
      format: 'markdown',
      readers: ORDINARY,
      content: `# نظام التصميم

## الألوان
- نيلي عميق: الخلفيات والعناوين
- عاجي دافئ: خلفية النصوص الطويلة

## قواعد التصميم
- نص الفقرات 16 بكسل على الأقل
- ارتفاع الزر 44 بكسل على الأقل
`,
    },
    {
      kind: 'folder',
      name: 'src',
      explanation: 'ملفات الموقع نفسه.',
      children: [
        {
          kind: 'file',
          name: 'index.html',
          explanation: 'صفحة الموقع: النصوص والأقسام والزر.',
          format: 'code',
          readers: SITE_FILE,
          content: `<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <title>معرض الأفكار</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <h1>معرض الأفكار</h1>
  <a href="#details">اعرف تفاصيل الزيارة</a>
</body>
</html>
`,
        },
        {
          kind: 'file',
          name: 'styles.css',
          explanation: 'تنسيق الصفحة: الخطوط والمسافات والأحجام.',
          format: 'code',
          readers: SITE_FILE,
          content: `body {
  margin: 0;
  line-height: 1.7;
}

a {
  display: inline-block;
  min-height: 44px;
  padding: 12px 20px;
}
`,
        },
      ],
    },
  ],
};
