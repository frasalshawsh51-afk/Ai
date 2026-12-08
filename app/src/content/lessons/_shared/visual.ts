/**
 * Material for the visual path (learning/lessons/visual-01..03.md).
 *
 * Illustrations: SVG files in public/media/visual-0x/, drawn with code
 * (generator kept outside the tracked files). An AI agent wrote that code under
 * the school's direction; no image model was used. Label: «رسم بالكود من المدرسة».
 * Genuine chat runs: ../AI-Mastery-Arabic-Course/manuscript/demo-runs/ (p12-run,
 * l06-prompt, l06-change, l07-alt), Claude Code in print mode with no tools,
 * standing in for a plain Claude chat, 8 December 2026.
 */
import type { Source } from '@/exercises/shared/SourceLabel';
import type { PromptCompareProps } from '@/exercises/prompt-compare/PromptCompare';
import p12Excerpt from '../../../../public/media/visual-01/p12-excerpt.txt?raw';

export { p12Excerpt };

export const ILLUSTRATION: Source = {
  kind: 'template',
  note: 'رسمناه بكود SVG، لا بمولّد صور. كتب الكود وكيل ذكاء اصطناعي بتوجيه منّا.',
};
export const ILLUSTRATION_LABEL = 'رسم بالكود من المدرسة';

export const CHAT_RUN = {
  kind: 'real',
  tool: 'Claude Code بلا أدوات، بديلًا عن محادثة Claude',
  model: 'claude-sonnet-5-5',
  date: '8 ديسمبر 2026',
} as const;

/** visual-01 screen 4.4: the learner's visual direction card, filled with the coffee defaults (training data). */
export const directionCard = `# الاتجاه البصري: قهوة باردة بالهيل

> بيانات تدريبية: «مقهى الركن» مقهى خيالي. ضع بدل كل سطر قرارك لمنتجك.

## الهدف
أعلن عن منتج جديد

## المشاهد
موظفون وطلاب يمرّون صباحًا

## الرسالة (6 كلمات أو أقل)
قهوة باردة بالهيل

## المرجع وما يعجبني فيه
- ضوء الصباح: ضوء نافذة جانبي ناعم
- كوب واحد وفراغ واسع

## الألوان
- الخلفية: عاجي دافئ #F4ECDF
- النص: بنّي قهوائي #4A3426، والتباين 9.8 إلى 1
- لون مساعد: رملي #C8A27A
- اللمسة: أخضر الهيل #5E7A2E

## العنصر الرئيسي والمساحة الهادئة
- العنصر الرئيسي: كوب القهوة الباردة
- مكان الرسالة: أعلى الصورة
`;

/** visual-02 screen 4.1: the genuine eight-element prompt and the one-change run (l06-prompt → l06-change). */
export const styleChange: PromptCompareProps = {
  trainingData: '«معرض الأفكار» مشروع خيالي للتدريب.',
  headingLevel: 4,
  sides: [
    {
      title: 'البرومبت الأول',
      source: { ...CHAT_RUN, runId: 'l06-prompt' },
      output:
        'صورة فوتوغرافية واقعية أفقية بنسبة 16:9 لرأس صفحة تعريفية: مشاريع صغيرة من صنع مبتدئين، نماذج ورقية وأدوات رسم وشاشات صغيرة تعرض رسومًا تجريدية، مرتبة على طاولة معرض في قاعة هادئة. تتجمع العناصر في الثلثين الأيسرين، ويبقى الثلث الأيمن مساحة نيلية هادئة وفارغة. ضوء نهار طبيعي دافئ وظلال ناعمة. ألوان نيلي عميق وعاجي دافئ مع تفصيلة ليمونية واحدة. مزاج مرح وواضح. دون أي كتابة أو حروف أو أرقام أو شعارات أو أشخاص.',
    },
    {
      title: 'بعد تغيير الأسلوب وحده',
      request:
        'غيّر عنصر الأسلوب فقط: رسم توضيحي مسطح، والكاميرا فوق سطح العمل مباشرة. أبقِ بقية العناصر كما هي، وأعد كتابة البرومبت كاملًا مع الجدول.\nإن تعارض عنصر آخر مع هذا التغيير، فاذكره في سطر واحد بعد الجدول.',
      source: { ...CHAT_RUN, runId: 'l06-change' },
      output: `رسم توضيحي مسطح أفقي بنسبة 16:9 لرأس صفحة تعريفية، بكاميرا فوق سطح العمل مباشرة: مشاريع صغيرة من صنع مبتدئين، نماذج ورقية وأدوات رسم وشاشات صغيرة تعرض رسومًا تجريدية، مرتبة على طاولة معرض في قاعة هادئة. تتجمع العناصر في الثلثين الأيسرين، ويبقى الثلث الأيمن مساحة نيلية هادئة وفارغة. ضوء نهار طبيعي دافئ وظلال ناعمة. ألوان نيلي عميق وعاجي دافئ مع تفصيلة ليمونية واحدة. مزاج مرح وواضح. دون أي كتابة أو حروف أو أرقام أو شعارات أو أشخاص.

…

**التعارض:** المنظور العلوي المباشر يكاد يخفي «القاعة الهادئة»، و«الظلال الناعمة» قد تُضعف تسطيح الرسم، فإن ظهرت النتيجة مرتبكة فاحذف «في قاعة هادئة» و«وظلال ناعمة».`,
    },
  ],
  question: 'طلبنا تغيير الأسلوب فقط. ماذا تغيّر في البرومبت؟ اختر كل ما تراه.',
  marks: [
    { id: 'style', text: 'كلمات الأسلوب: رسم توضيحي مسطح', correct: true, feedback: 'صح. هذا ما طلبناه.' },
    { id: 'camera', text: 'زاوية الكاميرا فوق سطح العمل', correct: true, feedback: 'صح. طلبناها مع الأسلوب في الطلب نفسه.' },
    { id: 'agreement', text: '«أفقية» صارت «أفقي»', correct: true, feedback: 'صح. تغيّرت لتوافق كلمة «رسم». قارن قبل أن تقبل.' },
    { id: 'colours', text: 'تغيّرت الألوان', correct: false, feedback: 'قارن سطر الألوان: بقي حرفًا بحرف.' },
  ],
  done: 'تغيّر الأسلوب والزاوية وكلمة واحدة معهما، وبقي الباقي كما هو. وفي آخر الرد تنبيه من الأداة.',
  hint: 'خذ تلميحًا: قارن أول ثلاث كلمات في البرومبتين.',
  howMade:
    'أرسلنا الطلبين يوم 8 ديسمبر 2026 في محادثة واحدة. استخدمنا Claude Code بوضع الطباعة، بلا أدوات، بديلًا عن محادثة Claude. النصوص كما جاءت.',
};

/** visual-02 screen 4.2: the learner's eight-element prompt, pre-filled from the visual direction of visual-01. */
export const imagePromptTemplate = `أريد صورة لإعلان «قهوة باردة بالهيل» لمقهى صغير.
الموضوع: كوب قهوة باردة بالهيل، وحبتا هيل بجانبه.
البيئة: طاولة فاتحة قرب نافذة.
التكوين: الكوب في أسفل الإطار، والثلث الأعلى مساحة هادئة فارغة للرسالة.
الإضاءة: ضوء نافذة جانبي ناعم في الصباح.
الألوان: عاجي دافئ وبنّي قهوائي ورملي، ولمسة خضراء صغيرة واحدة.
المزاج: هادئ ومنعش.
الأسلوب: [صورة فوتوغرافية واقعية، أو تصوير منتج قريب، أو رسم توضيحي مسطح]
الاستخدام: [منشور مربع 1:1، أو منشور طولي 4:5، أو قصة عمودية 9:16]
الممنوع: أي كتابة أو حروف أو أرقام أو شعارات أو وجوه أو أشخاص داخل الصورة.`;

/** visual-03 screen 4.1: one fix request (structure of P10). */
export const fixRequest = `في هذه الصورة مشكلة واحدة: [حروف تشبه الكتابة] [على غلاف الكوب].
التصحيح: [غلاف بلا حروف].
أبقِ كما هو: [التكوين والألوان والإضاءة].
لا تغيّر أي شيء آخر في الصورة.`;
