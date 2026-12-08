/**
 * In-page anchors. base.css already scrolls smoothly (and instantly under reduced motion);
 * this adds what the browser does not: focus moves to the target, so keyboard and screen-reader
 * users continue from where they landed. Targets keep their own scroll-margin.
 */
export function initAnchors(root: ParentNode = document): void {
  root.addEventListener('click', (event) => {
    const mouse = event as MouseEvent;
    if (mouse.defaultPrevented || mouse.button !== 0 || mouse.metaKey || mouse.ctrlKey || mouse.shiftKey || mouse.altKey) return;
    const link = (event.target as Element | null)?.closest?.('a[href^="#"]');
    if (!(link instanceof HTMLAnchorElement)) return;
    const id = decodeURIComponent(link.hash.slice(1));
    if (!id) return;
    const target = document.getElementById(id);
    if (!target) return;
    if (!target.hasAttribute('tabindex') && !target.matches('a[href], button, input, select, textarea, summary')) {
      target.setAttribute('tabindex', '-1');
    }
    // Let the browser scroll (smooth or instant per the user's setting), then move focus without a second jump.
    requestAnimationFrame(() => target.focus({ preventScroll: true }));
  });
}
