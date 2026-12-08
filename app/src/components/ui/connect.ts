/**
 * The connector: one thin line from a marked word to the part of the result it made (DESIGN_SYSTEM.md §5.6).
 * Progressive enhancement — the page is complete without it (parts are tinted, regions bracketed, and the
 * text equivalent `.connect-desc` is static markup). Use it only on pages that show the device:
 *
 *   <div data-connect-scope> … <SentencePart link="k1" part="who" active> … <Region target="k1" part="who" /> … </div>
 *   <script> import { initConnectors } from '@/components/ui/connect'; initConnectors(); </script>
 *
 * Rules: 1 line on phones (< 900 px), at most 2 on desktop; the active part first; parts marked
 * `data-phone-quiet` are not drawn on phones; fixed orthogonal routing (down → across → down, or through the
 * stage's free lane, or beside the result on desktop); never crossing (both lane orders are tested, else one
 * line); reduced motion → the end state at once; redraw on font load, resize and any change in the scope.
 */
const NS = 'http://www.w3.org/2000/svg';
const DESKTOP = '(min-width: 900px)';
type Point = [number, number];
interface Line {
  mark: HTMLElement;
  target: HTMLElement;
  kind: string;
  dashed: boolean;
  pts: Point[] | null;
}

function visible(element: Element | null): element is HTMLElement {
  if (!(element instanceof HTMLElement) || element.closest('[hidden]')) return false;
  const rect = element.getBoundingClientRect();
  return rect.width > 0 && rect.height > 0 && getComputedStyle(element).visibility !== 'hidden';
}

function rounded(pts: Point[], radius: number): string {
  const first = pts[0];
  if (!first) return '';
  let d = `M${first[0].toFixed(1)},${first[1].toFixed(1)}`;
  for (let i = 1; i < pts.length - 1; i += 1) {
    const [x0, y0] = pts[i - 1] as Point;
    const [x1, y1] = pts[i] as Point;
    const [x2, y2] = pts[i + 1] as Point;
    const l1 = Math.hypot(x1 - x0, y1 - y0);
    const l2 = Math.hypot(x2 - x1, y2 - y1);
    const r = Math.min(radius, l1 / 2, l2 / 2);
    const ax = x1 - ((x1 - x0) / (l1 || 1)) * r;
    const ay = y1 - ((y1 - y0) / (l1 || 1)) * r;
    const bx = x1 + ((x2 - x1) / (l2 || 1)) * r;
    const by = y1 + ((y2 - y1) / (l2 || 1)) * r;
    d += ` L${ax.toFixed(1)},${ay.toFixed(1)} Q${x1.toFixed(1)},${y1.toFixed(1)} ${bx.toFixed(1)},${by.toFixed(1)}`;
  }
  const last = pts[pts.length - 1] as Point;
  return `${d} L${last[0].toFixed(1)},${last[1].toFixed(1)}`;
}

function crosses(a: Point[], b: Point[]): boolean {
  for (let i = 0; i < a.length - 1; i += 1) {
    for (let j = 0; j < b.length - 1; j += 1) {
      const p1 = a[i] as Point;
      const p2 = a[i + 1] as Point;
      const q1 = b[j] as Point;
      const q2 = b[j + 1] as Point;
      const overlapX = Math.min(p1[0], p2[0]) - 1 <= Math.max(q1[0], q2[0]) + 1 && Math.min(q1[0], q2[0]) - 1 <= Math.max(p1[0], p2[0]) + 1;
      const overlapY = Math.min(p1[1], p2[1]) - 1 <= Math.max(q1[1], q2[1]) + 1 && Math.min(q1[1], q2[1]) - 1 <= Math.max(p1[1], p2[1]) + 1;
      if (overlapX && overlapY) return true;
    }
  }
  return false;
}

function route(mark: HTMLElement, target: HTMLElement, box: DOMRect, lane: number, desktop: boolean): Point[] | null {
  const rects = mark.getClientRects();
  const m = rects[rects.length - 1];
  if (!m) return null;
  const t = target.getBoundingClientRect();
  const x1 = m.left + m.width / 2 - box.left;
  const y1 = m.bottom - box.top + 3;
  const beside = desktop && (t.right < m.left - 24 || t.left > m.right + 24);
  const stage = target.closest<HTMLElement>('[data-connect-lane]');
  if (!beside && t.top - box.top > y1 + 8) {
    if (stage) {
      const s = stage.getBoundingClientRect();
      const rtl = getComputedStyle(stage).direction === 'rtl';
      const width = parseFloat(getComputedStyle(stage).getPropertyValue('--connector-lane')) || 56;
      const laneX = (rtl ? s.left + width / 2 : s.right - width / 2) - box.left;
      const reaches = rtl ? t.left - s.left <= width : s.right - t.right <= width;
      const yLane = Math.max(y1 + 8, s.top - box.top - 12 - lane * 10);
      if (reaches) {
        const x2 = (rtl ? t.left + 16 : t.right - 16) - box.left;
        return [[x1, y1], [x1, yLane], [x2, yLane], [x2, t.top - box.top - 7]];
      }
      const yR = t.top + Math.min(t.height / 2, 120) - box.top;
      const x2 = (rtl ? t.left - 7 : t.right + 7) - box.left;
      return [[x1, y1], [x1, yLane], [laneX, yLane], [laneX, yR], [x2, yR]];
    }
    const x2 = t.left + t.width / 2 - box.left;
    const y2 = t.top - box.top - 7;
    const yLane = Math.min(y1 + 14 + lane * 12, y2 - 8);
    return Math.abs(x2 - x1) < 3 ? [[x1, y1], [x1, y2]] : [[x1, y1], [x1, yLane], [x2, yLane], [x2, y2]];
  }
  if (beside) {
    const toLeft = t.right < m.left;
    const x2 = toLeft ? t.right - box.left + 7 : t.left - box.left - 7;
    const yR = t.top + t.height / 2 - box.top;
    const yLane = y1 + 14 + lane * 12;
    const xTurn = toLeft ? x2 + 22 + lane * 12 : x2 - 22 - lane * 12;
    return [[x1, y1], [x1, yLane], [xTurn, yLane], [xTurn, yR], [x2, yR]];
  }
  return null;
}

function draw(scope: HTMLElement): void {
  scope.querySelectorAll(':scope > svg[data-connect-layer]').forEach((layer) => layer.remove());
  const desktop = matchMedia(DESKTOP).matches;
  const max = desktop ? 2 : 1;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let marks = [...scope.querySelectorAll<HTMLElement>('[data-link]')].filter(visible);
  if (!desktop) marks = marks.filter((mark) => !mark.hasAttribute('data-phone-quiet'));
  marks.sort((a, b) => Number(b.hasAttribute('data-active')) - Number(a.hasAttribute('data-active')));
  const pairs: Line[] = [];
  for (const mark of marks) {
    const target = scope.querySelector(`[data-target="${CSS.escape(mark.dataset.link ?? '')}"]`);
    if (visible(target)) {
      pairs.push({ mark, target, kind: mark.dataset.part ?? 'who', dashed: mark.hasAttribute('data-missing'), pts: null });
    }
    if (pairs.length === max) break;
  }
  if (pairs.length === 0) return;
  const box = scope.getBoundingClientRect();
  let lines = pairs.map((pair, index) => ({ ...pair, pts: route(pair.mark, pair.target, box, index, desktop) })).filter((line) => line.pts);
  const [first, second] = lines;
  if (first?.pts && second?.pts && crosses(first.pts, second.pts)) {
    const a = route(first.mark, first.target, box, 1, desktop);
    const b = route(second.mark, second.target, box, 0, desktop);
    lines = a && b && !crosses(a, b) ? [{ ...first, pts: a }, { ...second, pts: b }] : [first];
  }
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('data-connect-layer', '');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  svg.setAttribute('width', String(box.width));
  svg.setAttribute('height', String(box.height));
  Object.assign(svg.style, { position: 'absolute', inset: '0', overflow: 'visible', pointerEvents: 'none', zIndex: '3' });
  scope.appendChild(svg);
  lines.forEach((line, index) => {
    if (!line.pts) return;
    const colour = `var(--color-line-${line.kind})`;
    const path = document.createElementNS(NS, 'path');
    path.setAttribute('d', rounded(line.pts, 10));
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke-linecap', 'round');
    path.style.stroke = colour;
    path.style.strokeWidth = 'var(--connector-width)';
    if (line.dashed) path.setAttribute('stroke-dasharray', '4 4');
    svg.appendChild(path);
    const start = line.pts[0] as Point;
    const dot = document.createElementNS(NS, 'circle');
    dot.setAttribute('cx', start[0].toFixed(1));
    dot.setAttribute('cy', start[1].toFixed(1));
    dot.setAttribute('r', '3.5');
    dot.style.fill = `var(--color-part-${line.kind})`;
    dot.style.stroke = colour;
    dot.style.strokeWidth = 'var(--connector-width)';
    svg.appendChild(dot);
    if (scope.hasAttribute('data-animate') && !reduce && !line.dashed) {
      const length = path.getTotalLength();
      path.style.strokeDasharray = String(length);
      path.style.strokeDashoffset = String(length);
      path.style.transition = `stroke-dashoffset var(--motion-connect) var(--motion-easing) calc(${index} * var(--motion-stagger))`;
      requestAnimationFrame(() => requestAnimationFrame(() => (path.style.strokeDashoffset = '0')));
    }
  });
}

/** Draw every `[data-connect-scope]` under `root` and keep the lines in place. */
export function initConnectors(root: ParentNode = document): void {
  const scopes = [...root.querySelectorAll<HTMLElement>('[data-connect-scope]')];
  const pending = new WeakSet<HTMLElement>();
  const schedule = (scope: HTMLElement) => {
    if (pending.has(scope)) return;
    pending.add(scope);
    requestAnimationFrame(() => {
      pending.delete(scope);
      draw(scope);
    });
  };
  const start = () =>
    scopes.forEach((scope) => {
      if (!scope.querySelector('.connect-desc')) console.warn('connector scope without a text description', scope);
      schedule(scope);
      new ResizeObserver(() => schedule(scope)).observe(scope);
      scope.addEventListener('change', () => schedule(scope));
      new MutationObserver((records) => {
        if (records.some((record) => !(record.target instanceof SVGElement))) schedule(scope);
      }).observe(scope, { subtree: true, childList: true, attributes: true, attributeFilter: ['hidden', 'class', 'data-active'] });
    });
  void document.fonts.ready.then(start);
}
