/**
 * Material for the ai-intro lesson (learning/lessons/ai-intro.md).
 * Stored real runs, copied exactly from ../AI-Mastery-Arabic-Course/manuscript/demo-runs/
 * (l04-strong.md and l04-change.md, same conversation, 8 December 2026).
 * The runs used Claude Code in print mode with no tools and a neutral system
 * prompt, standing in for a plain Claude chat; the label says exactly that.
 */
import type { PromptCompareProps } from '@/exercises/prompt-compare/PromptCompare';

export const CHAT_RUN = {
  kind: 'real',
  tool: 'Claude Code بلا أدوات، بديلًا عن محادثة Claude',
  model: 'claude-sonnet-5-5',
  date: '8 ديسمبر 2026',
} as const;

/** Screen 5.1: one change request in the same conversation (runs l04-strong → l04-change). */
export const oneChange: PromptCompareProps = {
  trainingData: '«معرض الأفكار» مشروع خيالي للتدريب.',
  headingLevel: 4,
  sides: [
    {
      title: 'قبل طلب التعديل',
      source: { ...CHAT_RUN, runId: 'l04-strong' },
      output: `العنوان: ثلاثون فكرة صغيرة تنتظرك في معرض الأفكار
الوصف: اكتشف 30 مشروعًا صغيرًا صنعها مبتدئون، في معرض ليوم واحد قد تخرج منه وفي رأسك فكرة جديدة. موعدنا يوم الخميس 21 أكتوبر 2027، من 4:00 م إلى 9:00 م، في مساحة الورشة بالرياض، والدخول مجاني.
الزر: اعرض تفاصيل المعرض

التزمت بالعدد المطلوب: العنوان 7 كلمات، والوصف جملتان، والزر 3 كلمات.`,
    },
    {
      title: 'بعد طلب التعديل',
      request: 'النتيجة مناسبة. غيّر العنوان فقط ليصبح سؤالًا يخاطب الزائر، وأبقِ الوصف والزر كما هما.',
      source: { ...CHAT_RUN, runId: 'l04-change' },
      output: `العنوان: هل تبحث عن فكرة لمشروعك القادم؟
الوصف: اكتشف 30 مشروعًا صغيرًا صنعها مبتدئون، في معرض ليوم واحد قد تخرج منه وفي رأسك فكرة جديدة. موعدنا يوم الخميس 21 أكتوبر 2027، من 4:00 م إلى 9:00 م، في مساحة الورشة بالرياض، والدخول مجاني.
الزر: اعرض تفاصيل المعرض

التزمت بالعدد المطلوب: العنوان 6 كلمات، والوصف جملتان، والزر 3 كلمات.`,
    },
  ],
  question: 'أي جزء تغيّر في نص الصفحة؟ اختر كل ما تلاحظه.',
  marks: [
    { id: 'title', text: 'العنوان', correct: true, feedback: 'صح. طلبت تغييرًا واحدًا، فتغيّر العنوان وحده.' },
    { id: 'description', text: 'الوصف', correct: false, feedback: 'قارن الوصفين كلمة بكلمة: الوصف كما هو.' },
    { id: 'button', text: 'الزر', correct: false, feedback: 'انظر مرة ثانية: نص الزر نفسه في النتيجتين.' },
    { id: 'count', text: 'سطر المراجعة الأخير', correct: true, feedback: 'صح. العنوان الجديد 6 كلمات، فتغيّر العدد في سطر المراجعة.' },
  ],
  done: 'طلبت تغيير جزء واحد، فتغيّر هو وسطر المراجعة الذي يعدّه فقط.',
  hint: 'خذ تلميحًا: ابدأ بالسطر الأول، ثم آخر سطر.',
  howMade:
    'أرسلنا طلب التعديل في المحادثة نفسها يوم 8 ديسمبر 2026. استخدمنا Claude Code بوضع الطباعة، بلا أدوات، بديلًا عن محادثة Claude. النتيجتان كما جاءتا.',
};
