/**
 * Save text as a file on the learner's device. Nothing is uploaded:
 * the file is built in the page (Blob) and handed to the browser.
 * Returns false when the browser refuses, so the caller can offer copy instead.
 */
export function downloadText(fileName: string, text: string, type: 'text/plain' | 'text/markdown' = 'text/plain'): boolean {
  if (typeof document === 'undefined' || typeof URL.createObjectURL !== 'function') return false;
  try {
    const url = URL.createObjectURL(new Blob([text], { type: `${type};charset=utf-8` }));
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    link.rel = 'noopener';
    link.hidden = true;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 2000);
    return true;
  } catch {
    return false;
  }
}
