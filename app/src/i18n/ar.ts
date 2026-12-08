/**
 * Arabic interface strings (buttons, labels, status messages).
 * Lesson text lives in MDX (src/content/lessons), not here.
 * Writing rules: CONTENT_GUIDELINES.md (project root).
 */

export const site = {
  /** Working name only. The brand name is chosen in Phase One (PROJECT_STATUS.md, D5). */
  name: 'المدرسة الذكية',
} as const;

export const ui = {
  skipToContent: 'انتقل إلى المحتوى',
  nav: {
    label: 'التنقل الرئيسي',
    tools: 'الأدوات',
    studio: 'استوديو الطلبات',
  },
  home: {
    question: 'ماذا تريد أن تصنع اليوم؟',
    destinationsLabel: 'وجهات التعلم',
  },
  path: {
    empty: 'لا توجد دروس في هذا المسار بعد.',
    completed: 'مكتمل',
  },
  lesson: {
    pathLabel: 'المسار',
    markComplete: 'أنهيت هذا الدرس',
    saved: 'حُفظ تقدمك على هذا الجهاز.',
    unsaved: 'أُلغي تعليم الدرس.',
    next: 'الدرس التالي',
    downloads: 'ملفات للتحميل',
  },
  promptBox: {
    copy: 'نسخ',
    copied: 'نُسخ الطلب.',
    copyFailed: 'لم ينجح النسخ. حدد النص وانسخه يدويًا.',
    reset: 'استرجع النص الأصلي',
  },
  tools: {
    title: 'الأدوات',
    checkedOn: 'آخر تحقق',
    official: 'الموقع الرسمي',
    external: 'رابط خارجي',
    relatedPaths: 'مسارات مرتبطة',
    fixtureNotice: 'بيانات اختبار: ملف الأدوات من فريق البحث غير موجود.',
  },
  studio: {
    title: 'استوديو الطلبات',
    stub: 'هذه الصفحة قيد البناء.',
  },
  notFound: {
    title: 'الصفحة غير موجودة',
    back: 'العودة إلى الرئيسية',
  },
} as const;

/** Digits: Western (0-9), matching the research files. Change here if CONTENT_GUIDELINES.md decides otherwise. */
const numberFormat = new Intl.NumberFormat('ar', { numberingSystem: 'latn' });

export function formatNumber(value: number): string {
  return numberFormat.format(value);
}

export function formatProgress(done: number, total: number): string {
  return `أنهيت ${formatNumber(done)} من ${formatNumber(total)}`;
}

/* ------------------------------------------------------------------
 * Interactive learning components (src/exercises). Appended by the
 * interactive-components track. Labels follow CONTENT_GUIDELINES.md §6;
 * the simulation label is one string here so it changes in one place.
 * ------------------------------------------------------------------ */
export const exercises = {
  /** Honesty labels shown at the start of every block that shows a result. */
  source: {
    real: 'نتيجة حقيقية',
    simulation: 'محاكاة مُعدّة',
    simulationNote: 'كتبناها لتوضيح سلوك متوقع، وليست نتيجة أداة.',
    template: 'من قالب داخل المدرسة',
    templateNote: 'تجميع آلي من قالب، بدون ذكاء اصطناعي.',
    trainingData: 'بيانات تدريبية',
    autoCheck: 'فحص آلي بسيط',
    untested: 'لم نجرّبه بعد',
    tool: 'الأداة',
    model: 'النموذج',
    date: 'التاريخ',
  },
  stepper: {
    label: 'خطوات الدرس',
    steps: {
      result: 'النتيجة',
      idea: 'الفكرة',
      tool: 'الأداة',
      try: 'جرّب',
      improve: 'حسّن',
      apply: 'دورك',
      deeper: 'للتعمّق',
    },
    optional: 'اختيارية',
    back: 'السابق',
    nextPrefix: 'التالي',
    skip: 'أعرف هذا، وديني للتمرين',
    last: 'هذه آخر خطوة في الدرس.',
    restart: 'ابدأ من الأول',
    deeper: 'تعمّق أكثر',
  },
  compare: {
    request: 'الطلب',
    setup: 'ما في المجلد',
    result: 'النتيجة',
    showFullRequest: 'اعرض الطلب كاملًا',
    hideFullRequest: 'اختصر الطلب',
    reveal: 'اعرض الفروق',
    revealedTag: 'فرق',
    answers: 'الفروق',
    noScript: 'الاختيار هنا يحتاج JavaScript، والفروق مكتوبة تحت.',
    howMade: 'كيف انصنعت؟',
  },
  /** Prompt studio interface (learning/lessons/prompt-studio.md, Screens 1–9). Goal and template text: studio-data.json. */
  studio: {
    goalHeading: 'وش هدفك اليوم؟',
    goalSub: 'اختر هدفًا واحدًا، وتستطيع تغييره لاحقًا من دون أن تخسر ما كتبت.',
    estimate: 'نحو 3 دقائق (تقدير)',
    goalChanged: 'غيّرت الهدف، وبقيت إجاباتك. راجع الأمثلة الجديدة إن أردت.',
    modeLabel: 'مستوى التفاصيل',
    basic: 'أساسي',
    advanced: 'متقدم',
    advancedOff: 'أخفينا الخانات المتقدمة، وقيمها محفوظة إن رجعت إليها.',
    advancedHint: 'يمكنك ترك أي خانة متقدمة فارغة؛ لا يظهر سطرها في البرومبت.',
    examples: 'أمثلة تضغطها وتعدّلها',
    privacy: 'ما تكتبه يبقى في متصفحك فقط.',
    noPersonal: 'لا تكتب هنا رقم جوال أو رقم هوية أو بيانات عميل.',
    ratioImage: 'شكل الصورة',
    ratioVideo: 'شكل الإطار',
    promptHeading: 'هذا برومبتك، جاهز للنسخ',
    promptSub: 'كل سطر جاء من إجابة. اضغط الزر بجانب السطر لتعرف لماذا هو هنا.',
    targetLabel: 'لأي أداة؟',
    why: 'ليش؟',
    whyFrom: 'من خانة',
    advancedLine: 'سطر متقدم',
    empty: 'سيظهر برومبتك هنا، سطرًا مع كل إجابة.',
    emptyWhat: 'اكتب أولًا ماذا تريد أن تصنع، ولو بكلمتين.',
    copy: 'انسخ البرومبت',
    edit: 'عدّل النص',
    editField: 'نص البرومبت',
    /** Followed by the isolated file type: «نزّل (.txt)», «نزّل (.md)». */
    download: 'نزّل',
    copyFailed: 'تعذّر النسخ التلقائي. حدّدنا النص لك، فانسخه يدويًا.',
    privacyCopy: 'لا تكتب في أي أداة معلومة لا تريد أن يراها شخص آخر.',
    nextStepTitle: 'الخطوة الجاية',
    nextStepBody: 'احكم على الرد بقائمتك: أقبله، أم أعدّله، أم أرفضه؟',
    checklist: 'قائمتك للحكم على الناتج',
    detached: 'عدّلت النص بيدك. تغيير الخانات الآن يعيد التجميع ويمحو تعديلك.',
    keepEdit: 'أبقِ تعديلي',
    reassemble: 'أعد التجميع',
    editedLabel: 'من قالب داخل المدرسة، وعدّلته أنت',
    downloaded: 'بدأ تنزيل الملف.',
    downloadFailed: 'تعذّر التنزيل في هذا المتصفح. انسخ النص بدلًا منه.',
    noScript: 'الاستوديو يحتاج JavaScript. هذه القوالب نفسها نصًا تنسخه.',
    beforePaste: 'قبل اللصق',
    showExample: 'اعرض مثالًا',
    changeGoal: 'غيّر الهدف',
    none: 'لا أحدد',
    md: {
      tool: 'الأداة',
      goal: 'الهدف',
      date: 'التاريخ',
      prompt: 'البرومبت',
      before: 'قبل أن تستخدم الناتج',
      decision: 'أقبله، أم أعدّله، أم أرفضه؟ ولماذا؟',
    },
  },
  /** Markdown editor with live preview (learning/lessons/context-markdown.md, screen 4.1). */
  markdown: {
    editorLabel: 'نص الملف',
    previewLabel: 'الشكل',
    textView: 'النص',
    previewView: 'الشكل',
    viewLabel: 'ماذا تعرض؟',
    snippetsLabel: 'أضف علامة',
    snippetHeading: '# عنوان',
    snippetRule: '- قاعدة',
    snippetStrong: '**مهم**',
    strongWord: 'مهم',
    headingWord: 'عنوان',
    ruleWord: 'قاعدة',
    download: 'نزّل الملف',
    downloaded: 'بدأ تنزيل الملف.',
    downloadFailed: 'تعذّر التنزيل في هذا المتصفح. انسخ النص بدلًا منه.',
    reset: 'استرجع النص الأصلي',
    restored: 'رجع النص الأصلي.',
    privacy: 'ما تكتبه يبقى في متصفحك فقط.',
    trainingNote: '«معرض الأفكار» مشروع خيالي للتدريب.',
    image: 'صورة',
    newWindow: 'يفتح في نافذة جديدة',
    taskDone: 'منجز',
    taskOpen: 'غير منجز',
    noScript: 'المعاينة الحية تحتاج JavaScript. هذا شكل النص الأصلي.',
    tooLong: 'الملف طويل، فعرضنا أوله فقط. النص كله محفوظ في المحرر.',
    /** Rule-based coaching on the line just finished (context-markdown.md 4.1, messages 1–5). */
    coach: {
      heading: 'هذا عنوان. علامة # في أول السطر تجعله عنوانًا.',
      headingSpace: 'ضع مسافة بعد #، ثم اكتب العنوان.',
      rule: 'هذه قاعدة في قائمة. كل قاعدة في سطر يبدأ بشرطة.',
      ruleSpace: 'ضع مسافة بعد الشرطة، ثم اكتب القاعدة.',
      done: 'كتبت أول ملف Markdown. الوكيل يقرأ النص، والناس يقرؤون الشكل المرتب.',
    },
  },
  beforeAfter: {
    before: 'قبل',
    after: 'بعد',
    slider: 'قارن بين قبل وبعد',
    show: 'اعرض',
    description: 'ما الفرق؟',
  },
  device: {
    switchLabel: 'حجم الشاشة',
    phone: 'جوال',
    desktop: 'كمبيوتر',
    sampleNote: 'صفحة مثال كتبناها لهذا التمرين، بدون ذكاء اصطناعي.',
    noScript: 'التبديل بين الشاشتين يحتاج JavaScript. هذه الصفحة بعرض العمود.',
  },
  fileTree: {
    treeLabel: 'ملفات المشروع',
    pick: 'اختر ملفًا لترى ما فيه، ومن يقرؤه تلقائيًا.',
    keys: 'تنقّل بالأسهم، وافتح بـ Enter.',
    readers: 'من يقرؤه تلقائيًا؟',
    content: 'ما في الملف',
    source: 'المصدر: التوثيق الرسمي لكل أداة، تحققنا منه في 8 ديسمبر 2026.',
    opened: 'فتحت',
    folder: 'مجلد',
    status: {
      auto: 'تلقائيًا',
      import: 'عبر الاستيراد',
      open: 'حين يفتحه',
      no: 'لا',
    },
    noScript: 'المستكشف يحتاج JavaScript. هذه الملفات ومن يقرؤها:',
  },
} as const;

/** «جوال: عرض 390 بكسل، مصغّرة إلى 90٪»: what the preview shows, in words. */
export function formatDevice(device: string, width: number, scale: number): string {
  // Widths are written as in the lessons («1280», no grouping comma).
  const size = `${device}: عرض ${String(Math.round(width))} بكسل`;
  return scale < 0.995 ? `${size}، مصغّرة إلى ${formatNumber(Math.round(scale * 100))}٪` : size;
}

/** «قبل 60٪، بعد 40٪»: what the slider shows, for screen readers. */
export function formatSplit(before: number): string {
  const shown = Math.round(before);
  return `${exercises.beforeAfter.before} ${formatNumber(shown)}٪، ${exercises.beforeAfter.after} ${formatNumber(100 - shown)}٪`;
}

/** «أضفنا 7 خانات اختيارية» with Arabic number agreement (CONTENT_GUIDELINES.md §9). */
export function formatAdvancedOn(count: number): string {
  const noun = count === 1 ? 'خانة اختيارية واحدة' : count === 2 ? 'خانتين اختياريتين' : count <= 10 ? `${formatNumber(count)} خانات اختيارية` : `${formatNumber(count)} خانة اختيارية`;
  return `أضفنا ${noun}. املأ ما يفيد مهمتك فقط.`;
}

export function formatPromptParts(filled: number): string {
  return `برومبتك الآن: ${formatNumber(filled)} من 5 أجزاء`;
}

export function formatFound(found: number, total: number): string {
  return `وجدت ${formatNumber(found)} من ${formatNumber(total)}`;
}

export function formatStep(step: number, total: number): string {
  return `الخطوة ${formatNumber(step)} من ${formatNumber(total)}`;
}

export function formatResumed(step: number): string {
  return `رجعناك إلى الخطوة ${formatNumber(step)}، آخر خطوة فتحتها.`;
}
