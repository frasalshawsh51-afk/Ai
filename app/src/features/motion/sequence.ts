/**
 * Scroll-driven sequence: inside [data-sequence], the [data-step] item that crosses the middle of the
 * screen becomes current. The container gets data-current="<n>" (CSS shows the matching panel) and
 * data-enhanced (layouts that need the script switch on only then). The current item gets
 * aria-current="step". Reduced motion keeps the behaviour (it is a state, not an animation).
 */
export function initSequence(root: ParentNode = document): void {
  const sequences = [...root.querySelectorAll<HTMLElement>('[data-sequence]')];
  if (sequences.length === 0 || !('IntersectionObserver' in window)) return;

  for (const sequence of sequences) {
    const items = [...sequence.querySelectorAll<HTMLElement>('[data-step]')];
    if (items.length === 0) continue;

    const setCurrent = (item: HTMLElement) => {
      const step = item.dataset.step ?? '1';
      if (sequence.dataset.current === step) return;
      sequence.dataset.current = step;
      for (const other of items) {
        if (other === item) other.setAttribute('aria-current', 'step');
        else other.removeAttribute('aria-current');
      }
    };

    // A one-pixel line across the middle of the viewport.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(entry.target as HTMLElement);
        }
      },
      { rootMargin: '-50% 0px -50% 0px', threshold: 0 },
    );
    items.forEach((item) => observer.observe(item));

    const first = items[0];
    if (first) setCurrent(first);
    sequence.dataset.enhanced = '';
  }
}
