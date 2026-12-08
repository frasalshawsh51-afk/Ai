/**
 * Motion and scroll system — one entry point. Import `./motion.css` once on the page and call
 * initMotion() from a page script. Everything is progressive: the page is complete without it.
 * Documentation and the shell patches for the lead: ./README.md.
 */
import { initAnchors } from './anchors';
import { initConnectors } from './connector';
import { initCounters } from './counter';
import { initReveal } from './reveal';
import { initScrollProgress } from './scroll-progress';
import { initSequence } from './sequence';

export { drawConnectors, playConnectors } from './connector';
export { countNow } from './counter';
export { prefersReducedMotion } from './env';

declare global {
  interface Window {
    __mReady?: boolean;
  }
}

export function initMotion(root: ParentNode = document): void {
  window.__mReady = true;
  document.documentElement.classList.add('m-js');
  initReveal(root);
  initScrollProgress(root);
  initSequence(root);
  initCounters(root);
  initConnectors(root);
  initAnchors(root);
}
