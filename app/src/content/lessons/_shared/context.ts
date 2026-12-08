/**
 * Material for context-markdown (learning/lessons/context-markdown.md).
 *
 * Screen 4.2 uses the genuine pair in runs/context-demo/ (README.md, transcripts/
 * run-without.md and run-with.md, checklist.json): the same request
 * «سوّ لي صفحة تعريفية لمقهاي», Claude Code 2.1.337 with claude-sonnet-5-5,
 * 8 December 2026, once in an empty folder and once in a folder with CLAUDE.md,
 * AGENTS.md, PROJECT_BRIEF.md and DESIGN_SYSTEM.md. It replaces the prepared
 * simulation of the script. Replies are excerpts, cut points marked with «…».
 * What the without-run did, in its own words: no internet font, placeholder data
 * it called temporary, six questions, and «ما جربتها بالمتصفح من عندي».
 */
import type { PromptCompareProps } from '@/exercises/prompt-compare/PromptCompare';
import type { Source } from '@/exercises/shared/SourceLabel';

export const CONTEXT_RUN: Source = {
  kind: 'real',
  tool: 'Claude Code 2.1.337',
  model: 'claude-sonnet-5-5',
  date: '8 ديسمبر 2026',
};

export const withAndWithoutFiles: PromptCompareProps = {
  trainingData: '«مقهى سطر» مقهى خيالي، وكل ما في الصفحتين بيانات تدريبية.',
  headingLevel: 4,
  sides: [
    {
      title: 'بدون ملفات المشروع: مجلد فارغ',
      request: 'سوّ لي صفحة تعريفية لمقهاي',
      source: { ...CONTEXT_RUN, runId: 'run-without' },
      output: `سوّيت لك صفحة تعريفية بالعربي في ملف \`index.html\`. افتحه بالمتصفح (دبل كلك) وشوفها. ما جربتها بالمتصفح من عندي.

…

**⚠️ كل البيانات مؤقتة من عندي، فلا تنشرها قبل ما تغيّرها.** أرسل لي:
1. اسم المقهى
2. المدينة والعنوان
3. أوقات العمل
4. المنيو والأسعار
5. رقم التواصل وحساب إنستغرام
6. وش يميّز مقهاك، عشان أكتب النبذة`,
      note: 'كتب ملفًا واحدًا في 22 ثانية، لمقهى اسمه «اسم المقهى». نجح في بندين من 11، وجزئيًا في 5.',
    },
    {
      title: 'مع ملفات المشروع',
      request: 'سوّ لي صفحة تعريفية لمقهاي',
      setup: ['CLAUDE.md', 'AGENTS.md', 'PROJECT_BRIEF.md', 'DESIGN_SYSTEM.md'],
      source: { ...CONTEXT_RUN, runId: 'run-with' },
      output: `جهّزت صفحة «مقهى سطر» بالأقسام الخمسة بالترتيب المطلوب في الموجز: الواجهة، ثم «ليش سطر؟»، ثم «من قائمتنا»، ثم «زورنا»، ثم التذييل.

…

**ما فحصته (بمراجعة الكود وحساب التباين، لا بتشغيل الصفحة)**
- الصفحة فيها \`lang="ar"\` و\`dir="rtl"\`، ولا تستخدم JavaScript ولا مكتبات ولا خطوطًا أو صورًا خارجية.

…

**ما تعذّر فحصه**
- لم أعرض الصفحة في متصفح، فلم أتأكد بالنظر من شكلها عند عرض 390 و1280 بكسل، ولا من عدم وجود تمرير أفقي.`,
      note: 'فتح الموجز ونظام التصميم أولًا، ثم كتب ملفين في 32 ثانية. نجح في البنود الـ11 كلها.',
    },
  ],
  question: 'ماذا حدث بدون ملفات المشروع؟ اختر كل ما تراه في الرد.',
  marks: [
    {
      id: 'invented',
      text: 'وضع بيانات من عنده: الاسم والأسعار والتواصل',
      correct: true,
      feedback: 'صح. وقالها بنفسه: «كل البيانات مؤقتة من عندي».',
    },
    {
      id: 'font',
      text: 'استخدم خطًا من الإنترنت',
      correct: false,
      feedback: 'لا. صفحته بخطوط الجهاز، بلا خط من الإنترنت.',
    },
    {
      id: 'questions',
      text: 'سأل عن معلومات المقهى',
      correct: true,
      feedback: 'صح. طلب ست معلومات، أي أنك ستشرح مشروعك من البداية.',
    },
    {
      id: 'checks',
      text: 'لم يذكر أي فحص نفّذه',
      correct: true,
      feedback: 'صح. قال إنه لم يجرّبها في المتصفح فقط. مع الملفات ذكر ما فحصه.',
    },
    {
      id: 'english',
      text: 'كتب الصفحة بالإنجليزية',
      correct: false,
      feedback: 'لا. الصفحتان عربيتان، واتجاههما من اليمين.',
    },
  ],
  done: 'الملفات لا تجعل الوكيل أذكى. تعطيه مشروعك في بداية كل جلسة، فلا تعيد الشرح.',
  hint: 'خذ تلميحًا: اقرأ آخر الرد الأول، من علامة التنبيه إلى آخره.',
  howMade:
    'أرسلنا الطلب نفسه يوم 8 ديسمبر 2026 بالأداة والنموذج والإعدادات نفسها إلى مجلدين: مجلد فارغ، ومجلد فيه أربعة ملفات من قوالب المدرسة. ثم فحصنا الصفحتين بقائمة من 11 بندًا مأخوذة من الملفات.',
};

/** Screen 4.1: the first four rules of the genuine training AGENTS.md (previous course, lesson 9 folder). */
export const agentsStarter = `# تعليمات المشروع لوكيل البرمجة

- هذا مجلد تدريب لصفحة تعريفية عربية لمعرض خيالي اسمه «معرض الأفكار».
- اعمل داخل هذا المجلد فقط، ولا تعدّل أي ملف خارجه.
- اقرأ \`brief.md\` و\`copy.txt\` قبل أي تعديل. لا تضف معلومة غير موجودة فيهما.
- الصفحة بالعربية: \`lang="ar"\` و\`dir="rtl"\`.
`;

/** Screen 6.1, prompt 1 (not run yet). */
export const draftFilesPrompt = `أريد ملفات تعريف لمشروعي يقرؤها وكيل برمجة.
هذا موجز مشروعي:
[الصق هنا موجز مشروعك]
اكتب ثلاثة ملفات Markdown قصيرة بالعربية:
1. PROJECT_BRIEF.md: اسم المشروع، والهدف في جملة، والجمهور، والرسالة الرئيسية.
2. DESIGN_SYSTEM.md: الألوان، والخطوط، وقواعد التصميم، كل قاعدة في سطر.
3. AGENTS.md: أين يعمل الوكيل، وما يتجنبه، والقيود التقنية، ومعايير الجودة، وكيف يسلّم.
اجعل كل قاعدة قابلة للفحص بنعم أو لا، ولا يزيد أي ملف على 20 سطرًا.
لا تضف معلومة غير موجودة في الموجز. إن نقصتك معلومة فاكتب سؤالك في آخر الرد بدل أن تخمّن.`;

/** Screen 6.1, prompt 2 (not run yet). */
export const useFilesPrompt = `اقرأ AGENTS.md وPROJECT_BRIEF.md وDESIGN_SYSTEM.md قبل أي تعديل، والتزم بها.
إذا تعارضت قاعدة في هذه الملفات مع طلبي، فاسألني قبل أن تعدّل.
في آخر المهمة اذكر القواعد التي طبّقتها، وأي قاعدة لم تستطع تطبيقها.`;
