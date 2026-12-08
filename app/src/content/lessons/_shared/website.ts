/**
 * Material shared by the website path (learning/lessons/website-01..04.md).
 *
 * Genuine runs: ../AI-Mastery-Arabic-Course/project/complete/website-runs/README.md
 * (Claude Code 2.1.337, claude-sonnet-5-5, 8 December 2026, file tools only, no
 * browser). Folder contents below are copied from that course's training folder
 * and from the school's templates; which tool reads which file comes ONLY from
 * research/tools/INSTRUCTION_FILES.md (verified 2026-12-08).
 */
import type { Source } from '@/exercises/shared/SourceLabel';
import type { PromptCompareProps } from '@/exercises/prompt-compare/PromptCompare';
import type { Reader, TreeFolder } from '@/exercises/file-tree/projects';
import finalIndex from '../../../../public/media/website-01/page-final/index.html?raw';
import finalStyles from '../../../../public/media/website-01/page-final/styles.css?raw';
import finalReport from '../../../../public/media/website-04/ideas-exhibition/REPORT.md?raw';
import finalBrief from '../../../../public/media/website-04/ideas-exhibition/brief.md?raw';
import finalCopy from '../../../../public/media/website-04/ideas-exhibition/copy.txt?raw';
import finalAgents from '../../../../public/media/website-04/ideas-exhibition/AGENTS.md?raw';
import finalClaude from '../../../../public/media/website-04/ideas-exhibition/CLAUDE.md?raw';

export const WEBSITE_RUN: Source = {
  kind: 'real',
  tool: 'Claude Code 2.1.337',
  model: 'claude-sonnet-5-5',
  date: '8 ديسمبر 2026',
};

const ORDINARY: Reader[] = [
  { tool: 'Claude Code', status: 'open', text: 'لا يقرؤه تلقائيًا؛ يفتحه حين تطلب ذلك أو حين يحتاجه.' },
  { tool: 'Codex', status: 'open', text: 'لا يقرؤه تلقائيًا؛ يفتحه حين تطلب ذلك أو حين يحتاجه.' },
];

const CLAUDE_FILE: Reader[] = [
  { tool: 'Claude Code', status: 'auto', text: 'يقرؤه تلقائيًا في بداية كل جلسة.' },
  { tool: 'Codex', status: 'no', text: 'لا يقرؤه، إلا إذا أضفت اسمه إلى إعداداته.' },
];

const AGENTS_FILE: Reader[] = [
  { tool: 'Claude Code', status: 'import', text: 'يصله عبر سطر @AGENTS.md في CLAUDE.md.' },
  { tool: 'Codex', status: 'auto', text: 'يقرؤه تلقائيًا قبل أي عمل، مرة في بداية كل جلسة.' },
];

/** website-01 screen 5.2: the learner's folder, from the school's templates (public/media/website-01/my-page/). */
export const myPageFolder: TreeFolder = {
  kind: 'folder',
  name: 'my-page',
  explanation: 'مجلد صفحتك: ملفات يقرؤها الوكيل قبل أن يكتب.',
  expanded: true,
  children: [
    {
      kind: 'file',
      name: 'brief.md',
      explanation: 'موجز صفحتك: الفكرة والجمهور والهدف والمعلومات المؤكدة.',
      format: 'markdown',
      readers: ORDINARY,
      content: `# موجز صفحة [اسم مشروعك]

| البند | القيمة |
|---|---|
| ما هو | [فكرتك في سطر: ما هي، ولمن] |
| الجمهور | [جمهور واحد محدد، لا «الجميع»] |
| الهدف | أن [يزورنا الزائر، أو يتواصل معي، أو يحجز مكانه] |
| الدعوة إلى الإجراء | زر «[نص الزر]» ينقل الزائر إلى [قسم الزيارة] |
| معلومات مؤكدة | [حتى ثلاث معلومات تعرفها فقط] |
`,
    },
    {
      kind: 'file',
      name: 'copy.txt',
      explanation: 'نصوص صفحتك، وأسطر «ملاحظة:» موجهة لك وحدك.',
      format: 'markdown',
      readers: ORDINARY,
      content: `نصوص صفحة [اسم مشروعك]
ملاحظة: الأسطر التي تبدأ بـ «ملاحظة:» لك وحدك، وليست من نصوص الصفحة.

[أعلى الصفحة]
العنوان: [اسم مشروعك]
الوصف: [فكرتك في سطر]
الزر: [نص الزر]
`,
    },
    {
      kind: 'file',
      name: 'AGENTS.md',
      explanation: 'قواعد يقرؤها الوكيل قبل أي تعديل. نشرحها في درس لاحق.',
      format: 'markdown',
      readers: AGENTS_FILE,
      content: `# تعليمات المشروع لوكيل البرمجة

- اعمل داخل هذا المجلد فقط، ولا تعدّل أي ملف خارجه.
- اقرأ \`brief.md\` و\`copy.txt\` قبل أي تعديل. لا تضف معلومة غير موجودة فيهما.
- الأسطر التي تبدأ بـ «ملاحظة:» في \`copy.txt\` موجهة لي، فلا تضعها في الصفحة.
- الصفحة بالعربية: \`lang="ar"\` و\`dir="rtl"\`.
- لا مكتبات خارجية، ولا خطوط من الإنترنت.
- في آخر كل مهمة اذكر: الملفات التي غيّرتها، وطريقة فتح المعاينة، والفحوص التي نفذتها، وما تعذّر فحصه.
`,
    },
    {
      kind: 'file',
      name: 'CLAUDE.md',
      explanation: 'سطر @AGENTS.md فيه يضيف قواعدك إلى بداية كل جلسة في Claude Code.',
      format: 'markdown',
      readers: CLAUDE_FILE,
      content: `# تعليمات Claude Code

@AGENTS.md
`,
    },
  ],
};

/** website-02 path B: the genuine training folder as it was before the run (lesson-09/ideas-exhibition). */
export const trainingFolder: TreeFolder = {
  kind: 'folder',
  name: 'ideas-exhibition',
  explanation: 'مجلد التدريب كما بدأ في تجربتنا، قبل أن يعمل فيه الوكيل.',
  expanded: true,
  children: [
    {
      kind: 'file',
      name: 'AGENTS.md',
      explanation: 'قواعد المشروع للوكيل.',
      format: 'markdown',
      readers: AGENTS_FILE,
      content: `# تعليمات المشروع لوكيل البرمجة

- هذا مجلد تدريب لصفحة تعريفية عربية لمعرض خيالي اسمه «معرض الأفكار».
- اعمل داخل هذا المجلد فقط، ولا تعدّل أي ملف خارجه.
- اقرأ \`brief.md\` و\`copy.txt\` قبل أي تعديل. لا تضف معلومة غير موجودة فيهما.
- الصفحة بالعربية: \`lang="ar"\` و\`dir="rtl"\`.
- استخدم HTML وCSS فقط، وJavaScript عند الحاجة الحقيقية فقط. لا مكتبات خارجية، ولا خطوط من الإنترنت.
- يجب أن تعمل الصفحة بفتح \`index.html\` مباشرة، من دون خادم أو حساب.
- راعِ إمكانية الوصول: تباين كافٍ، وتركيز ظاهر عند التنقل بلوحة المفاتيح، ونص بديل للصور.
- في آخر كل مهمة اذكر: الملفات التي غيّرتها، وطريقة فتح المعاينة، والفحوص التي نفذتها، وما تعذّر فحصه.
`,
    },
    {
      kind: 'file',
      name: 'CLAUDE.md',
      explanation: 'في هذه التجربة: جملة تطلب قراءة AGENTS.md. الطريقة الموثقة سطر @AGENTS.md.',
      format: 'markdown',
      readers: [
        { tool: 'Claude Code', status: 'auto', text: 'يقرؤه تلقائيًا في بداية كل جلسة.' },
        { tool: 'Codex', status: 'no', text: 'لا يقرؤه، إلا إذا أضفت اسمه إلى إعداداته.' },
      ],
      content: `# تعليمات Claude Code

اقرأ ملف \`AGENTS.md\` قبل أي تعديل، واتبع كل ما فيه.
`,
    },
    {
      kind: 'file',
      name: 'brief.md',
      explanation: 'موجز المعرض: ما هو، ولمن، والموعد والمكان والزر.',
      format: 'markdown',
      readers: ORDINARY,
      content: `# موجز مشروع «معرض الأفكار»

> بيانات تدريبية: كل معلومات هذه الفعالية خيالية، وُضعت للتدريب فقط.

| البند | القيمة |
|---|---|
| اسم الفعالية | معرض الأفكار |
| ما هو | معرض ليوم واحد يعرض 30 مشروعًا صغيرًا صنعها مبتدئون، مع عروض حية قصيرة |
| الجمهور | طلاب ومبتدئون ومهتمون بالمشاريع الإبداعية المحلية |
| التاريخ | الخميس 21 أكتوبر 2027 |
| الوقت | من 4:00 م إلى 9:00 م |
| الموقع | مساحة الورشة، الرياض |
| الدخول | مجاني، ومن دون تسجيل |
| الدعوة إلى الإجراء | «اعرف تفاصيل الزيارة»، وينقل الزائر إلى قسم التفاصيل داخل الصفحة |
`,
    },
    {
      kind: 'file',
      name: 'copy.txt',
      explanation: 'نصوص الصفحة كما يجب أن تظهر.',
      format: 'markdown',
      readers: ORDINARY,
      content: `نصوص صفحة «معرض الأفكار» (بيانات تدريبية)

[أعلى الصفحة]
العنوان: هل تبحث عن فكرة لمشروعك القادم؟
الوصف: اكتشف 30 مشروعًا صغيرًا صنعها مبتدئون، في معرض ليوم واحد قد تخرج منه وفي رأسك فكرة جديدة. موعدنا يوم الخميس 21 أكتوبر 2027، من 4:00 م إلى 9:00 م، في مساحة الورشة بالرياض، والدخول مجاني.
الزر: اعرف تفاصيل الزيارة

[تفاصيل الزيارة]
اليوم: الخميس 21 أكتوبر 2027
الوقت: من 4:00 م إلى 9:00 م
المكان: مساحة الورشة، الرياض
الدخول: مجاني، ومن دون تسجيل
`,
    },
    {
      kind: 'folder',
      name: 'images',
      explanation: 'صورة أعلى الصفحة ونصها البديل.',
      children: [
        {
          kind: 'file',
          name: 'alt.txt',
          explanation: 'النص البديل للصورة.',
          format: 'markdown',
          readers: ORDINARY,
          content: `النص البديل لصورة hero.jpg:
سطح عمل نيلي من الأعلى، عليه رسم تخطيطي لصفحة ويب ولوحة قصة ونماذج ورقية عاجية وهرم ورقي ليموني وجهاز لوحي يعرض تصميمًا ملونًا، مع مساحة هادئة على اليمين.

ملاحظة: الصورة رسم أصلي صُنع لهذه الدورة (بيانات تدريبية)، وليست صورة لمكان حقيقي.
`,
        },
      ],
    },
  ],
};

/** The genuine build prompt P15, exactly as it ran (run w09-build). */
export const P15 = `اعمل داخل مجلد \`ideas-exhibition\` لمعرض الأفكار. اقرأ ملفات المشروع الموجودة أولًا: \`brief.md\` و \`copy.txt\` و \`images/alt.txt\`.
أنشئ أو حسّن صفحة عربية RTL من HTML و CSS، واستخدم JavaScript فقط إن احتجت إليه.
اجعل زر «اعرف تفاصيل الزيارة» ينتقل إلى قسم التفاصيل داخل الصفحة.
استخدم الصورة \`images/hero.jpg\` ونصها البديل، والبيانات التدريبية في \`copy.txt\` كما هي.
افحص الصفحة عند 390 و1280 بكسل، وجرّب الزر والتنقل بلوحة المفاتيح.
سجّل الملفات التي غيّرتها، وطريقة فتح المعاينة، ونتيجة الفحوص التي نفذتها.
عند تعذّر اختبار معيّن، اذكره بوضوح.
حافظ على كل التغييرات داخل مجلد \`ideas-exhibition\`.`;

/** website-01 screen 5.2: P15 with its blanks for the learner's folder (the image line is dropped: no image yet). */
export const buildPromptTemplate = `اعمل داخل مجلد \`my-page\` لـ[اسم مشروعك]. اقرأ ملفات المشروع الموجودة أولًا: \`brief.md\` و \`copy.txt\`.
أنشئ أو حسّن صفحة عربية RTL من HTML و CSS، واستخدم JavaScript فقط إن احتجت إليه.
اجعل زر «[نص الزر]» ينتقل إلى [قسم الزيارة] داخل الصفحة.
استخدم البيانات في \`copy.txt\` كما هي، ولا تضف معلومة غير موجودة فيها.
افحص الصفحة عند 390 و1280 بكسل، وجرّب الزر والتنقل بلوحة المفاتيح.
سجّل الملفات التي غيّرتها، وطريقة فتح المعاينة، ونتيجة الفحوص التي نفذتها.
عند تعذّر اختبار معيّن، اذكره بوضوح.
حافظ على كل التغييرات داخل مجلد \`my-page\`.`;

/** website-01 screen 4.1: the brief the learner fills (same text as public/media/website-01/my-page/brief.md). */
export const briefTemplate = `# موجز صفحة [اسم مشروعك]

> قالب من المدرسة. املأ ما بين القوسين بكلماتك، ثم احذف هذا السطر.

| البند | القيمة |
|---|---|
| ما هو | [فكرتك في سطر: ما هي، ولمن] |
| الجمهور | [جمهور واحد محدد، لا «الجميع»] |
| الهدف | أن [يزورنا الزائر، أو يتواصل معي، أو يحجز مكانه] |
| الدعوة إلى الإجراء | زر «[نص الزر]» ينقل الزائر إلى [قسم الزيارة] |
| معلومات مؤكدة | [حتى ثلاث معلومات تعرفها فقط، أو: لا توجد بعد] |

## معايير النجاح
- يعرف الزائر ما هو المشروع في أول شاشة.
- ينقل زر «[نص الزر]» الزائر إلى [قسم الزيارة].
- تعمل الصفحة عند عرض 390 و1280 بكسل، وبلوحة المفاتيح وحدها.
`;

/** website-04 screen 1.1: the genuine final folder (files copied unchanged into public/media/). */

const SITE_FILE: Reader[] = [
  { tool: 'Claude Code', status: 'open', text: 'ليس ملف تعليمات؛ يفتحه حين يعمل عليه.' },
  { tool: 'Codex', status: 'open', text: 'ليس ملف تعليمات؛ يفتحه حين يعمل عليه.' },
];

export const finalFolder: TreeFolder = {
  kind: 'folder',
  name: 'ideas-exhibition',
  explanation: 'مجلد الصفحة الحقيقية بعد الإصلاحات، كما سُلّم.',
  expanded: true,
  children: [
    { kind: 'file', name: 'index.html', explanation: 'الصفحة، كتبها الوكيل في التشغيل الأول.', format: 'code', readers: SITE_FILE, content: finalIndex },
    { kind: 'file', name: 'styles.css', explanation: 'التنسيق، بعد ثلاثة إصلاحات صغيرة.', format: 'code', readers: SITE_FILE, content: finalStyles },
    { kind: 'file', name: 'REPORT.md', explanation: 'تقرير الوكيل من التشغيل الأول. لم يحدّثه بعدها.', format: 'markdown', readers: ORDINARY, content: finalReport },
    { kind: 'file', name: 'brief.md', explanation: 'الموجز: ما هو، ولمن، والموعد والمكان والزر.', format: 'markdown', readers: ORDINARY, content: finalBrief },
    { kind: 'file', name: 'copy.txt', explanation: 'نصوص الصفحة كما يجب أن تظهر.', format: 'markdown', readers: ORDINARY, content: finalCopy },
    { kind: 'file', name: 'AGENTS.md', explanation: 'قواعد الوكيل.', format: 'markdown', readers: AGENTS_FILE, content: finalAgents },
    { kind: 'file', name: 'CLAUDE.md', explanation: 'ملف Claude Code في هذه التجربة: جملة تطلب قراءة AGENTS.md.', format: 'markdown', readers: CLAUDE_FILE, content: finalClaude },
  ],
};

/** website-04 screen 4.1: review prompt (structure of P18; never executed, label «لم نجرّبه بعد»). */
export const reviewPrompt = `اعمل داخل مجلد \`my-page\` فقط، ولا تعدّل أي ملف في هذه المهمة.
أريد مراجعة قبل التسليم.
1. اعرض الملفات التي تغيّرت منذ آخر حفظ في Git، ولخّص التغيير في كل ملف بسطر.
2. نبّهني إلى أي ملف تغيّر ولا أتوقعه، أو ملف خارج المجلد.
3. نفّذ هذه الفحوص:
- يعرف الزائر ما هو المشروع في أول شاشة.
- ينقل الزر الزائر إلى قسمه.
- تعمل الصفحة عند عرض 390 و1280 بكسل، وبلوحة المفاتيح وحدها.
4. قارن كل تاريخ ووقت ورقم في الصفحة مع \`copy.txt\`.
شكل المخرج: جدول أعمدته: الفحص، وكيف نفّذته، والنتيجة (نجح، أو فشل، أو تعذّر).
اختم بقائمة ما يجب أن أفحصه بنفسي لأنك لم تستطع فحصه.`;

/** website-04 screen 4.2: the delivery note, filled for the training page; the learner edits it. */
export const deliveryNote = `# ملف التسليم: [اسم مشروعك]

## ما في المجلد
- \`index.html\` و\`styles.css\`: الصفحة
- \`brief.md\` و\`copy.txt\`: الموجز والنصوص
- \`AGENTS.md\` و\`CLAUDE.md\`: قواعد وكيل البرمجة

## كيف تفتحها
انقر \`index.html\` نقرًا مزدوجًا، فتفتح الصفحة في المتصفح. لا تحتاج إلى إنترنت ولا حساب.

## الفحوص التي نجحت
- [الفحوص التي نفذتها بنفسك، مثل: الزر ينقل إلى قسمه بالفأرة وبمفتاح Enter]

## ما لم يُفحص
- [اكتبه بصراحة، مثل: لم أجرّب الصفحة بقارئ شاشة حقيقي]

## المصادر والحقوق
- [مصدر كل صورة ونص]
- ساعدت أداة ذكاء اصطناعي في كتابة الكود، وراجعتُ النتيجة بنفسي.
`;

/** website-04 screen 5.1: two delivery messages we wrote as examples (prepared simulation). */
export const deliveryCompare: PromptCompareProps = {
  trainingData: '«معرض الأفكار» مشروع خيالي للتدريب.',
  headingLevel: 4,
  sides: [
    {
      title: 'رسالة التسليم الأولى',
      source: { kind: 'simulation', note: 'رسالتان كتبناهما مثالًا، وليستا من أداة.' },
      output: 'خلصت الصفحة، وكل شيء تمام.',
    },
    {
      title: 'رسالة التسليم الثانية',
      source: { kind: 'simulation', note: 'رسالتان كتبناهما مثالًا، وليستا من أداة.' },
      output: 'الصفحة في المجلد. افتح index.html. نجحت 5 فحوص، ولم أفحص قارئ الشاشة.',
    },
  ],
  question: 'ماذا يعرف المستلم من الرسالة الثانية، ولا يعرفه من الأولى؟',
  marks: [
    { id: 'open', text: 'كيف يفتح الصفحة', correct: true, feedback: 'صح. يعرف أي ملف يفتح.' },
    { id: 'checked', text: 'ما الذي فُحص', correct: true, feedback: 'صح. خمسة فحوص نجحت، ويعرف عددها.' },
    { id: 'not-checked', text: 'ما الذي لم يُفحص', correct: true, feedback: 'صح. قارئ الشاشة لم يُفحص، فيعرف ما بقي.' },
    { id: 'polite', text: 'أن العمل ممتاز', correct: false, feedback: '«تمام» لا يقول للمستلم ما فُحص وما لم يُفحص.' },
  ],
  done: 'من يستلم يعرف ما يفتح، وما فُحص، وما بقي.',
};
