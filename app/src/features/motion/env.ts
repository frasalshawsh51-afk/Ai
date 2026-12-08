/** Shared motion environment checks. */

const REDUCE = '(prefers-reduced-motion: reduce)';

export function prefersReducedMotion(): boolean {
  return typeof matchMedia === 'function' && matchMedia(REDUCE).matches;
}

/** Calls `listener` when the reduced-motion preference changes. */
export function onReducedMotionChange(listener: (reduce: boolean) => void): void {
  if (typeof matchMedia !== 'function') return;
  matchMedia(REDUCE).addEventListener('change', (event) => listener(event.matches));
}

/** CSS scroll-driven animations (view and scroll timelines). */
export function supportsScrollTimeline(): boolean {
  return typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('animation-timeline: view()');
}

export function clamp01(value: number): number {
  return value < 0 ? 0 : value > 1 ? 1 : value;
}

/** Runs `callback` at most once per animation frame. */
export function frameThrottle(callback: () => void): () => void {
  let queued = false;
  return () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      callback();
    });
  };
}
