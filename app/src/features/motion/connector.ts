/**
 * The signature connector: a thin line from a marked part of the learner's sentence to the part of the
 * result it made. Port of brand/selected/src/connect.js (DESIGN_SYSTEM.md §5) as a typed module.
 *
 * Markup
 *   scope    [data-connect]                       position: relative; the SVG layer is added inside it
 *   marks    [data-link="k"][data-part="what|who|style"]   optional data-active (drawn first),
 *                                                  data-phone-quiet (not drawn below 900 px)
 *   targets  [data-target="k"] or [data-target-desktop="k"] (from 900 px); data-anchor="start|end|center"
 *   stage    [data-stage-linked] keeps a free lane (--connector-lane) so a line never crosses its label
 *   text     .connect-desc inside the scope: the line's meaning in words (the SVG is aria-hidden)
 *
 * Rules: 1 line on phones, at most 2 on desktop; fixed orthogonal routing with rounded elbows; if two
 * lines would touch, only the first is drawn. Lines redraw after fonts load, on resize and on changes.
 * Drawing animates (stroke-dashoffset, --motion-connect) only when play() is called; reduced motion and
 * plain redraws show the end state at once.
 */
const NS = 'http://www.w3.org/2000/svg';
const DESKTOP = '(min-width: 900px)';
const KINDS = ['what', 'who', 'style'] as const;
type Kind = (typeof KINDS)[number];
type Point = [number, number];

interface Line {
  mark: HTMLElement;
  target: HTMLElement;
  kind: Kind;
  dashed: boolean;
  pts: Point[] | null;
}

function kindOf(element: HTMLElement): Kind {
  const part = element.dataset.part as Kind | undefined;
  return part && KINDS.includes(part) ? part : 'who';
}

function visible(element: Element | null): element is HTMLElement {
  if (!(element instanceof HTMLElement) || element.closest('[hidden]')) return false;
  const box = element.getBoundingClientRect();
  return box.width > 0 && box.height > 0 && getComputedStyle(element).visibility !== 'hidden';
}

function rounded(points: Point[], radius: number): string {
  const [first] = points;
  if (!first) return '';
  let d = `M${first[0].toFixed(1)},${first[1].toFixed(1)}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [x0, y0] = points[i - 1] as Point;
    const [x1, y1] = points[i] as Point;
    const [x2, y2] = points[i + 1] as Point;
    const l1 = Math.hypot(x1 - x0, y1 - y0);
    const l2 = Math.hypot(x2 - x1, y2 - y1);
    const r = Math.min(radius, l1 / 2, l2 / 2);
    const ax = x1 - ((x1 - x0) / (l1 || 1)) * r;
    const ay = y1 - ((y1 - y0) / (l1 || 1)) * r;
    const bx = x1 + ((x2 - x1) / (l2 || 1)) * r;
    const by = y1 + ((y2 - y1) / (l2 || 1)) * r;
    d += ` L${ax.toFixed(1)},${ay.toFixed(1)} Q${x1.toFixed(1)},${y1.toFixed(1)} ${bx.toFixed(1)},${by.toFixed(1)}`;
  }
  const last = points[points.length - 1] as Point;
  return `${d} L${last[0].toFixed(1)},${last[1].toFixed(1)}`;
}

/** Orthogonal polylines: do they touch anywhere (1 px tolerance)? */
function touches(a: Point[], b: Point[]): boolean {
  for (let i = 0; i < a.length - 1; i++) {
    for (let j = 0; j < b.length - 1; j++) {
      const p1 = a[i] as Point, p2 = a[i + 1] as Point, q1 = b[j] as Point, q2 = b[j + 1] as Point;
      const ax0 = Math.min(p1[0], p2[0]) - 1, ax1 = Math.max(p1[0], p2[0]) + 1;
      const ay0 = Math.min(p1[1], p2[1]) - 1, ay1 = Math.max(p1[1], p2[1]) + 1;
      const bx0 = Math.min(q1[0], q2[0]) - 1, bx1 = Math.max(q1[0], q2[0]) + 1;
      const by0 = Math.min(q1[1], q2[1]) - 1, by1 = Math.max(q1[1], q2[1]) + 1;
      if (ax0 <= bx1 && bx0 <= ax1 && ay0 <= by1 && by0 <= ay1) return true;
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
  const drop = 14 + lane * 12;
  const beside = desktop && (t.right < m.left - 24 || t.left > m.right + 24) && t.bottom > m.top - 400;
  const linked = target.closest<HTMLElement>('[data-stage-linked]');

  if (!beside && linked && t.top - box.top > y1 + 8) {
    const s = linked.getBoundingClientRect();
    const rtl = getComputedStyle(linked).direction === 'rtl';
    const laneWidth = parseFloat(getComputedStyle(linked).getPropertyValue('--connector-lane')) || 56;
    const laneX = (rtl ? s.left + laneWidth / 2 : s.right - laneWidth / 2) - box.left;
    const reaches = rtl ? t.left - s.left <= laneWidth : s.right - t.right <= laneWidth;
    const yLane = y1 + drop;
    if (reaches) {
      const x2 = (rtl ? t.left + 16 : t.right - 16) - box.left;
      return [[x1, y1], [x1, yLane], [x2, yLane], [x2, t.top - box.top - 7]];
    }
    const yR = t.top + Math.min(t.height / 2, 120) - box.top;
    const x2 = (rtl ? t.left - 7 : t.right + 7) - box.left;
    return [[x1, y1], [x1, yLane], [laneX, yLane], [laneX, yR], [x2, yR]];
  }
  if (!beside && t.top - box.top > y1 + 8) {
    const anchor = target.dataset.anchor ?? 'center';
    const x2 = anchor === 'start' ? t.right - box.left - 16 : anchor === 'end' ? t.left - box.left + 16 : t.left + t.width / 2 - box.left;
    const y2 = t.top - box.top - 7;
    const yLane = Math.min(y1 + drop, y2 - 8);
    if (Math.abs(x2 - x1) < 3) return [[x1, y1], [x1, y2]];
    return [[x1, y1], [x1, yLane], [x2, yLane], [x2, y2]];
  }
  if (beside) {
    const toLeft = t.right < m.left;
    const x2 = toLeft ? t.right - box.left + 7 : t.left - box.left - 7;
    const yR = t.top + t.height / 2 - box.top;
    const yLane = y1 + drop;
    const xTurn = toLeft ? x2 + 22 + lane * 12 : x2 - 22 - lane * 12;
    return [[x1, y1], [x1, yLane], [xTurn, yLane], [xTurn, yR], [x2, yR]];
  }
  return null;
}

function reduced(): boolean {
  return matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Draws (or redraws) the lines of one scope. `animate` plays the drawing once. */
export function drawConnectors(scope: HTMLElement, animate = false): number {
  scope.querySelectorAll(':scope > svg.m-connect-layer').forEach((layer) => layer.remove());
  const desktop = matchMedia(DESKTOP).matches;
  const max = Number(desktop ? scope.dataset.maxDesktop ?? 2 : scope.dataset.maxPhone ?? 1);
  let marks = [...scope.querySelectorAll<HTMLElement>('[data-link]')].filter(visible);
  if (!desktop) marks = marks.filter((mark) => !mark.hasAttribute('data-phone-quiet'));
  marks.sort((a, b) => Number(b.hasAttribute('data-active')) - Number(a.hasAttribute('data-active')));

  const pairs: Omit<Line, 'pts'>[] = [];
  for (const mark of marks) {
    const key = mark.dataset.link ?? '';
    const target =
      (desktop && scope.querySelector<HTMLElement>(`[data-target-desktop="${key}"]`)) || scope.querySelector<HTMLElement>(`[data-target="${key}"]`);
    if (visible(target)) pairs.push({ mark, target, kind: kindOf(mark), dashed: mark.dataset.dashed !== undefined });
    if (pairs.length >= max) break;
  }
  scope.dataset.lines = '0';
  if (pairs.length === 0) return 0;

  const box = scope.getBoundingClientRect();
  let lines: Line[] = pairs.map((pair, i) => ({ ...pair, pts: route(pair.mark, pair.target, box, i, desktop) })).filter((line) => line.pts);
  const [a, b] = lines;
  if (a && b && a.pts && b.pts && touches(a.pts, b.pts)) {
    const swapped: Line[] = [
      { ...a, pts: route(a.mark, a.target, box, 1, desktop) },
      { ...b, pts: route(b.mark, b.target, box, 0, desktop) },
    ];
    const [s0, s1] = swapped;
    lines = s0?.pts && s1?.pts && !touches(s0.pts, s1.pts) ? swapped : [a];
  }

  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'm-connect-layer');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  svg.setAttribute('width', String(Math.round(box.width)));
  svg.setAttribute('height', String(Math.round(box.height)));
  const play = animate && !reduced();

  lines.forEach((line, i) => {
    if (!line.pts) return;
    const path = document.createElementNS(NS, 'path');
    path.setAttribute('d', rounded(line.pts, 10));
    path.setAttribute('class', line.kind);
    path.setAttribute('pathLength', '1');
    if (line.dashed) path.setAttribute('stroke-dasharray', '0.02 0.02');
    else if (play) {
      path.classList.add('is-drawing');
      path.style.setProperty('--m-i', String(i));
    }
    svg.appendChild(path);
    const dot = document.createElementNS(NS, 'circle');
    const [start] = line.pts;
    if (start) {
      dot.setAttribute('cx', start[0].toFixed(1));
      dot.setAttribute('cy', start[1].toFixed(1));
    }
    dot.setAttribute('r', '3.5');
    dot.setAttribute('class', line.kind);
    svg.appendChild(dot);
  });
  scope.appendChild(svg);
  scope.dataset.lines = String(lines.length);
  if (play) {
    requestAnimationFrame(() => requestAnimationFrame(() => svg.querySelectorAll('.is-drawing').forEach((path) => path.classList.add('is-drawn'))));
  }
  return lines.length;
}

const scheduled = new WeakSet<HTMLElement>();

function schedule(scope: HTMLElement, animate = false): void {
  if (animate) scope.dataset.play = '';
  if (scheduled.has(scope)) return;
  scheduled.add(scope);
  requestAnimationFrame(() => {
    scheduled.delete(scope);
    const play = scope.dataset.play !== undefined;
    delete scope.dataset.play;
    drawConnectors(scope, play);
  });
}

/** Plays the drawing of a scope's lines (after its content changed in front of the reader). */
export function playConnectors(scope: HTMLElement): void {
  schedule(scope, true);
}

export function initConnectors(root: ParentNode = document): void {
  const scopes = [...root.querySelectorAll<HTMLElement>('[data-connect]')];
  if (scopes.length === 0) return;
  const start = () => {
    for (const scope of scopes) {
      schedule(scope, scope.hasAttribute('data-animate'));
      if ('ResizeObserver' in window) {
        let first = true;
        new ResizeObserver(() => {
          if (first) {
            first = false;
            return;
          }
          schedule(scope);
        }).observe(scope);
      }
    }
  };
  const fonts = document.fonts?.ready ?? Promise.resolve();
  fonts.then(() => requestAnimationFrame(start)).catch(start);
  window.addEventListener('load', () => scopes.forEach((scope) => schedule(scope)));
}
