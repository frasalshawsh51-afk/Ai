/**
 * Number sequencing: [data-count-to] counts from [data-count-from] (default 0) to its final value once,
 * when it enters the viewport. The final value is already in the HTML (no JavaScript, reduced motion
 * and screen readers get it at once). Put the counting element inside aria-hidden markup and give the
 * sentence a text equivalent, so assistive technology never reads the intermediate numbers.
 * Digits are Western (CONTENT_GUIDELINES.md §9).
 */
import { prefersReducedMotion } from './env';

const DURATION = 900;

function easeOut(t: number): number {
  return 1 - (1 - t) ** 3;
}

function run(element: HTMLElement): void {
  const to = Number(element.dataset.countTo);
  const from = Number(element.dataset.countFrom ?? 0);
  if (!Number.isFinite(to) || !Number.isFinite(from) || to === from) return;
  const start = performance.now();
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / DURATION);
    element.textContent = String(Math.round(from + (to - from) * easeOut(t)));
    if (t < 1) requestAnimationFrame(tick);
  };
  element.textContent = String(from);
  requestAnimationFrame(tick);
}

export function initCounters(root: ParentNode = document): void {
  const counters = [...root.querySelectorAll<HTMLElement>('[data-count-to]')];
  if (counters.length === 0 || prefersReducedMotion() || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        run(entry.target as HTMLElement);
      }
    },
    { rootMargin: '0px 0px -15% 0px', threshold: 0 },
  );

  const viewport = window.innerHeight;
  for (const counter of counters) {
    const box = counter.getBoundingClientRect();
    // Already visible at start: show the final value, do not count in front of the reader.
    if (box.top < viewport && box.bottom > 0) continue;
    observer.observe(counter);
  }
}

/** Counts a single element now (used when a result changes in place, for example a toggle). */
export function countNow(element: HTMLElement): void {
  if (!prefersReducedMotion()) run(element);
}
