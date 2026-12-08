/**
 * Reveal on scroll: [data-reveal] and [data-draw] elements get `is-in` once they enter the viewport.
 * Time-based (IntersectionObserver), so every element ends fully visible: no half-faded text at rest.
 * Elements already on screen at start appear at once (no flash, no layout shift).
 * [data-draw="scroll"] paths are left to CSS scroll-driven animations where the browser supports them.
 */
import { prefersReducedMotion, supportsScrollTimeline } from './env';

const SELECTOR = '[data-reveal], [data-draw]';

function stagger(root: ParentNode): void {
  root.querySelectorAll<HTMLElement>('[data-reveal-group]').forEach((group) => {
    group.querySelectorAll<HTMLElement | SVGElement>(SELECTOR).forEach((element, index) => {
      if (!element.style.getPropertyValue('--m-i')) element.style.setProperty('--m-i', String(index));
    });
  });
}

export function initReveal(root: ParentNode = document): void {
  stagger(root);
  const scrollDriven = supportsScrollTimeline();
  const elements = [...root.querySelectorAll<HTMLElement | SVGElement>(SELECTOR)].filter(
    (element) => !(scrollDriven && element.getAttribute('data-draw') === 'scroll'),
  );
  if (elements.length === 0) return;

  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    elements.forEach((element) => element.classList.add('is-in'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0 },
  );

  const viewport = window.innerHeight;
  for (const element of elements) {
    const box = element.getBoundingClientRect();
    if (box.top < viewport && box.bottom > 0) {
      element.classList.add('m-instant', 'is-in');
      requestAnimationFrame(() => requestAnimationFrame(() => element.classList.remove('m-instant')));
    } else {
      observer.observe(element);
    }
  }
}
