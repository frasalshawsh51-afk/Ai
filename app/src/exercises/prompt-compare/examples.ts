/**
 * Lesson material for PromptCompare: stored real runs, copied exactly, and one
 * labelled simulation. Sources (all in ../AI-Mastery-Arabic-Course/):
 * - manuscript/demo-runs/l04-weak.md and l04-strong.md (prompt and output, exact, unedited)
 * - project/starter/lesson-09/1-build-reply.txt (run w09-build; excerpt marked with «…»).
 *   Its folder held AGENTS.md, CLAUDE.md, brief.md, copy.txt and images/; that AGENTS.md
 *   forbids web fonts and asks the agent to list its checks. Claims below stay within that.
 * - the simulated side follows learning/lessons/context-markdown.md screen 4.2.
 * Fictional project data («معرض الأفكار») is labelled «بيانات تدريبية».
 */
import type { PromptCompareProps } from './PromptCompare';

const CHAT_RUN = {
  kind: 'real',
  tool: 'Claude Code بلا أدوات، بديلًا عن محادثة Claude',
  model: 'claude-sonnet-5-5',
  date: '8 ديسمبر 2026',
} as const;

/** ai-intro screen 1.1: same tool and model, five seconds apart; only the request differs. */
export const vagueVsSpecific: PromptCompareProps = {
  trainingData: '«معرض الأفكار» مشروع خيالي للتدريب.',
  sides: [
    {
      title: 'الطلب الأول',
      request: 'اكتب وصفًا لمعرض الأفكار',
      source: { ...CHAT_RUN, runId: 'l04-weak' },
      output: `**معرض الأفكار**

مساحة تلتقي فيها الأفكار قبل أن تصبح مشاريع. هنا تجد أفكارًا متنوعة في مجالات مختلفة، بعضها ناضج وجاهز للتنفيذ، وبعضها ما زال في بدايته وينتظر من يطوّره.

تصفّح الأفكار واستلهم منها، وشارك رأيك فيها، أو أضف فكرتك الخاصة ليراها الآخرون. فقد تكون ملاحظة صغيرة منك هي ما تحتاجه فكرة لتكبر، وقد تجد هنا شريك مشروعك القادم.

**اكتشف، شارك، وابدأ من فكرة.**

---

**نسخة قصيرة:**
معرض الأفكار: مساحة لاستكشاف الأفكار الملهمة ومشاركة أفكارك وتطويرها مع الآخرين.

افترضتُ أن المعرض قسم في موقع أو تطبيق. إن كان فعالية حضورية أو معرضًا داخل مؤسسة أو مدرسة، فأخبرني بالجمهور المستهدف وسأعدّل الوصف ليناسبه.`,
    },
    {
      title: 'الطلب الثاني',
      request: `أريد نصًّا قصيرًا لأعلى الصفحة التعريفية لـ«معرض الأفكار».
الهدف: أن يقرر الزائر الحضور ويضغط زر التفاصيل.
الجمهور: طلاب ومبتدئون مهتمون بالمشاريع الإبداعية المحلية.
البيانات المتوفرة فقط: معرض ليوم واحد يعرض 30 مشروعًا صغيرًا صنعها مبتدئون، يوم الخميس 21 أكتوبر 2027، من 4:00 م إلى 9:00 م، في مساحة الورشة بالرياض، والدخول مجاني.
المطلوب: عنوان من 5 إلى 8 كلمات، ووصف من جملتين، ونص زر من كلمتين إلى ثلاث.
النبرة: مرحة وواضحة، بالفصحى البسيطة.
القيود: لا تضف أي معلومة غير موجودة في البيانات، ولا تستخدم علامات التعجب.
شكل المخرج: ثلاثة أسطر تبدأ بـ: العنوان، الوصف، الزر.
بعدها اكتب سطرًا واحدًا يبيّن هل التزمت بعدد الكلمات المطلوب.`,
      source: { ...CHAT_RUN, runId: 'l04-strong' },
      output: `العنوان: ثلاثون فكرة صغيرة تنتظرك في معرض الأفكار
الوصف: اكتشف 30 مشروعًا صغيرًا صنعها مبتدئون، في معرض ليوم واحد قد تخرج منه وفي رأسك فكرة جديدة. موعدنا يوم الخميس 21 أكتوبر 2027، من 4:00 م إلى 9:00 م، في مساحة الورشة بالرياض، والدخول مجاني.
الزر: اعرض تفاصيل المعرض

التزمت بالعدد المطلوب: العنوان 7 كلمات، والوصف جملتان، والزر 3 كلمات.`,
    },
  ],
  question: 'ماذا تغيّر في النتيجة الثانية؟ اختر كل ما تلاحظه.',
  marks: [
    {
      id: 'facts',
      text: 'ظهر الموعد والمكان والدخول المجاني',
      correct: true,
      feedback: 'صح. الطلب الثاني أعطى البيانات، فلم تخمّنها الأداة.',
    },
    {
      id: 'model',
      text: 'استُخدم نموذج أقوى في الطلب الثاني',
      correct: false,
      feedback: 'انظر إلى سطر المصدر: الأداة والنموذج نفسهما. الفرق في الطلب.',
    },
    {
      id: 'length',
      text: 'جاء عنوان ووصف وزر بالطول المطلوب',
      correct: true,
      feedback: 'صح. حدّد الطلب الطول والشكل، فجاءت النتيجة بهما.',
    },
    {
      id: 'longer',
      text: 'النتيجة الثانية أطول من الأولى',
      correct: false,
      feedback: 'قارن الطولين مرة ثانية: الثانية أقصر، لأن الطلب حدّد الطول.',
    },
    {
      id: 'assumed',
      text: 'اختفى سطر «افترضتُ» من آخر النتيجة',
      correct: true,
      feedback: 'صح. الأولى انتهت بافتراض، والثانية بسطر يراجع الطول.',
    },
  ],
  done: 'وجدت الفروق الثلاثة، وكلها جاءت من أجزاء الطلب.',
  hint: 'خذ تلميحًا: قارن آخر سطر في كل نتيجة.',
  howMade:
    'شغّلنا الطلبين يوم 8 ديسمبر 2026 بفارق خمس ثوانٍ. استخدمنا Claude Code بوضع الطباعة، بلا أدوات، بديلًا عن محادثة Claude. النتيجتان كما جاءتا، بلا تعديل.',
};

/** context-markdown screen 4.2: the same build request with and without the project files. */
export const withAndWithoutRules: PromptCompareProps = {
  trainingData: '«معرض الأفكار» مشروع خيالي للتدريب.',
  sides: [
    {
      title: 'مع ملفات القواعد',
      setup: ['AGENTS.md', 'CLAUDE.md', 'brief.md', 'copy.txt', 'images/'],
      source: {
        kind: 'real',
        tool: 'Claude Code 2.1.337',
        model: 'claude-sonnet-5-5',
        date: '8 ديسمبر 2026',
        runId: 'w09-build',
      },
      output: `…
**ما فحصته بقراءة الكود**
- إعدادا \`lang="ar"\` و\`dir="rtl"\` موجودان.
- رابط الزر يطابق معرّف قسم التفاصيل.
- لا مكتبات ولا خطوط ولا روابط خارجية.
…`,
    },
    {
      title: 'بدون ملفات القواعد',
      setup: ['copy.txt', 'images/'],
      source: { kind: 'simulation', note: 'لم نشغّل هذه التجربة بعد، وتمثّل ما قد يحدث بدون الملف.' },
      output: 'أنشأت الصفحة واستخدمت خطًا عربيًا من الإنترنت ليبدو أجمل. وضعت كل نصوص copy.txt في الصفحة. افتح index.html للمعاينة.',
    },
  ],
  question: 'ماذا تغيّر بدون ملفات القواعد؟ اختر كل ما تلاحظه.',
  marks: [
    {
      id: 'font',
      text: 'جاء الخط من الإنترنت',
      correct: true,
      feedback: 'صح. في المحاكاة جاء الخط من الإنترنت، وفي AGENTS.md قاعدة تمنعه.',
    },
    {
      id: 'language',
      text: 'كُتبت الصفحة بلغة أخرى',
      correct: false,
      feedback: 'الصفحة عربية في الجهتين. انظر إلى الخط وإلى ذكر الفحوص.',
    },
    {
      id: 'checks',
      text: 'غاب ذكر الفحوص من الرد',
      correct: true,
      feedback: 'صح. مع الملفات ذكر ما فحصه، وفي AGENTS.md قاعدة تطلب ذلك.',
    },
  ],
  done: 'القواعد لا تجعل الوكيل مثاليًا، لكنها تحوّل التخمين إلى شروط تقدر تراجعها.',
};
