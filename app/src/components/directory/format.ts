/**
 * Small formatting helpers shared by the directory, the tool sheet, the studio
 * library and «تقدّمي». Dates follow CONTENT_GUIDELINES.md §9: «8 ديسمبر 2026».
 */
const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

/** «2026-12-08» → «8 ديسمبر 2026». Anything else passes through. */
export function arabicDate(value: string | null | undefined): string {
  if (!value) return '';
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
  if (!match) return value;
  const [, year, month, day] = match;
  return `${Number(day)} ${MONTHS[Number(month) - 1] ?? month} ${year}`;
}

/** Today as YYYY-MM-DD in the learner's time zone (dates are stored as days). */
export function todayIso(now: Date = new Date()): string {
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

/**
 * Arabic counting (CONTENT_GUIDELINES.md §9): 1 and 2 have their own forms,
 * 3–10 take the plural, 11 and above the singular (accusative).
 */
export function countLabel(count: number, forms: { one: string; two: string; few: string; many: string }): string {
  if (count === 1) return forms.one;
  if (count === 2) return forms.two;
  if (count >= 3 && count <= 10) return `${count} ${forms.few}`;
  return `${count} ${forms.many}`;
}

/**
 * Normalises Arabic and Latin text for search: no diacritics or tatweel,
 * one form of alef, ya and ta marbuta, lower-case Latin.
 */
export function normaliseSearch(text: string): string {
  return text
    .toLowerCase()
    .replace(/[ً-ٰٟـ]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Every word of the query appears in the text (also without a leading «ال»). */
export function matchesQuery(haystack: string, query: string): boolean {
  const words = normaliseSearch(query).split(' ').filter(Boolean);
  if (words.length === 0) return true;
  return words.every((word) => {
    if (haystack.includes(word)) return true;
    const bare = word.replace(/^(وال|بال|لل|ال)/, '');
    if (bare.length >= 2 && haystack.includes(bare)) return true;
    // «صورة» should find «صور»: drop a final ta marbuta / alef-ta.
    const stem = bare.replace(/(ات|ه)$/, '');
    return stem.length >= 3 && haystack.includes(stem);
  });
}

/** Same rule as exercises/shared/bidi.tsx: `code` runs and runs of Latin words. */
const LTR_RUN = /(`[^`\n]+`|@?[A-Za-z][A-Za-z0-9._\-/@+]*(?: -{0,2}[A-Za-z][A-Za-z0-9._\-/@+]*)*)/g;

/** Splits Arabic text into parts; Latin runs (file names, commands, names) are marked for <bdi dir="ltr">. */
export function bidiParts(text: string): Array<{ text: string; ltr: boolean }> {
  return text
    .split(LTR_RUN)
    .map((part, index) => ({ text: part, ltr: index % 2 === 1 }))
    .filter((part) => part.text !== '');
}
