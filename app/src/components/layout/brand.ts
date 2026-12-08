/**
 * Brand name and shell lines (header, footer, page titles).
 * Owner decision 2026-12-08 21:50: «كريتيفيا أكاديمي» / Creativia Academy (DESIGN_SYSTEM.md).
 * Until the final logo files land in brand/selected/logo/ (creativia-*.svg), the header shows a text
 * wordmark: «كريتيفيا» in the display face at 700 and «أكاديمي» at 400.
 */
export const brand = {
  /** Full Arabic name, used in <title> and as the accessible name of the home link. */
  name: 'كريتيفيا أكاديمي',
  /** The two parts of the text wordmark. */
  wordmarkStrong: 'كريتيفيا',
  wordmarkLight: 'أكاديمي',
  /** Latin name for later English pages and the footer. */
  nameLatin: 'Creativia Academy',
  homeLabel: 'كريتيفيا أكاديمي، الصفحة الرئيسية',
  footer: {
    label: 'روابط التذييل',
    privacy: 'تقدّمك محفوظ في متصفحك فقط، ولا نطلب حسابًا.',
    founder: 'المؤسس والمدرّب: فراس الشاوش',
  },
} as const;
