/**
 * Scroll-linked progress fallback. Browsers with CSS scroll-driven animations need nothing here
 * (motion.css animates `.m-fill` on a view timeline). Others get `--m-p` (0–1) on each
 * [data-scroll-progress] track: how far the middle of the screen has travelled through it.
 * Reduced motion: no updates; motion.css shows the full track.
 */
import { clamp01, frameThrottle, prefersReducedMotion, supportsScrollTimeline } from './env';

export function initScrollProgress(root: ParentNode = document): void {
  const tracks = [...root.querySelectorAll<HTMLElement>('[data-scroll-progress]')];
  if (tracks.length === 0 || supportsScrollTimeline() || prefersReducedMotion()) return;

  const update = frameThrottle(() => {
    const middle = window.innerHeight / 2;
    for (const track of tracks) {
      const box = track.getBoundingClientRect();
      const progress = box.height > 0 ? clamp01((middle - box.top) / box.height) : 1;
      track.style.setProperty('--m-p', progress.toFixed(4));
    }
  });

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  update();
}
