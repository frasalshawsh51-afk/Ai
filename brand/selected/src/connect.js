/*
 * «كريتيفيا أكاديمي» connector v2 — the signature line from a marked word to the part of the result it made.
 * Component rules (DESIGN_SYSTEM.md §5.6):
 *   - Markup: a scope `.connect-scope`; marks `[data-link="k"]` with class part--what|who|style or slot--*;
 *     targets `[data-target="k"]` (optional `[data-target-desktop="k"]` from 900 px).
 *   - Lines per screen: 1 on phones (< 900 px), at most 2 on desktop. The active mark (`data-active`) goes first.
 *     Marks with `data-phone-quiet` are not drawn on phones (colour budget: one tint, one line colour).
 *   - Fixed routing. Target below the mark: down → across → down. Target beside it (desktop): down → across → up/down → into
 *     the region. Rounded 10 px elbows, a 3.5 px dot under the word, the line ends at the region's bracket.
 *   - Never crossing: both lane orders are tested segment by segment; if neither is clean, only the first line is drawn.
 *     A mark that wraps onto two lines is drawn from its last line box.
 *   - Accessibility: the SVG is aria-hidden; the text equivalent is static markup in the page (`.connect-desc`),
 *     so it exists without JavaScript. This script warns in the console when a scope has no description.
 *   - Reduced motion: the end state is drawn at once. Otherwise, with `data-animate`, lines draw in 320 ms, 380 ms apart.
 *   - Redraws after fonts load, on resize (ResizeObserver), on any change inside the scope (radio, content, hidden).
 */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const DESKTOP = '(min-width: 900px)';
  const KINDS = ['what', 'who', 'style'];

  function kindOf(el) {
    const cls = el.className && typeof el.className === 'string' ? el.className : '';
    return KINDS.find((k) => cls.includes(`--${k}`) || el.dataset.part === k) || 'who';
  }
  function visible(el) {
    if (!el || el.closest('[hidden]')) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden';
  }
  function rounded(pts, r) {
    let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
    for (let i = 1; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
      const l1 = Math.hypot(x1 - x0, y1 - y0), l2 = Math.hypot(x2 - x1, y2 - y1);
      const rr = Math.min(r, l1 / 2, l2 / 2);
      const ax = x1 - ((x1 - x0) / (l1 || 1)) * rr, ay = y1 - ((y1 - y0) / (l1 || 1)) * rr;
      const bx = x1 + ((x2 - x1) / (l2 || 1)) * rr, by = y1 + ((y2 - y1) / (l2 || 1)) * rr;
      d += ` L${ax.toFixed(1)},${ay.toFixed(1)} Q${x1.toFixed(1)},${y1.toFixed(1)} ${bx.toFixed(1)},${by.toFixed(1)}`;
    }
    const last = pts[pts.length - 1];
    return `${d} L${last[0].toFixed(1)},${last[1].toFixed(1)}`;
  }
  // Orthogonal segments only: do two polylines touch anywhere?
  function crosses(a, b) {
    for (let i = 0; i < a.length - 1; i++) {
      for (let j = 0; j < b.length - 1; j++) {
        const [p1, p2] = [a[i], a[i + 1]], [q1, q2] = [b[j], b[j + 1]];
        const ax0 = Math.min(p1[0], p2[0]) - 1, ax1 = Math.max(p1[0], p2[0]) + 1;
        const ay0 = Math.min(p1[1], p2[1]) - 1, ay1 = Math.max(p1[1], p2[1]) + 1;
        const bx0 = Math.min(q1[0], q2[0]) - 1, bx1 = Math.max(q1[0], q2[0]) + 1;
        const by0 = Math.min(q1[1], q2[1]) - 1, by1 = Math.max(q1[1], q2[1]) + 1;
        if (ax0 <= bx1 && bx0 <= ax1 && ay0 <= by1 && by0 <= ay1) return true;
      }
    }
    return false;
  }
  function route(mark, target, box, laneIndex, desktop) {
    const rects = mark.getClientRects();
    const m = rects[rects.length - 1];
    const t = target.getBoundingClientRect();
    const x1 = m.left + m.width / 2 - box.left;
    const y1 = m.bottom - box.top + 3;
    const drop = 14 + laneIndex * 12;
    const beside = desktop && (t.right < m.left - 24 || t.left > m.right + 24) && t.bottom > m.top - 400;
    const linked = target.closest('.stage--linked');
    if (!beside && linked && t.top - box.top > y1 + 8) {
      // The stage keeps a free lane at its end side (left in RTL, right in LTR) so the line never crosses the label.
      const s = linked.getBoundingClientRect();
      const rtl = getComputedStyle(linked).direction === 'rtl';
      const lane = parseFloat(getComputedStyle(linked).getPropertyValue('--connector-lane')) || 56;
      const laneX = (rtl ? s.left + lane / 2 : s.right - lane / 2) - box.left;
      const reaches = rtl ? t.left - s.left <= lane : s.right - t.right <= lane;
      // run across in the free gap just above the stage, not through the text under the word
      const yLane = Math.max(y1 + 8, s.top - box.top - 12 - laneIndex * 10);
      if (reaches) {
        // the region already reaches the lane: down → across → down onto its end corner
        const x2 = (rtl ? t.left + 16 : t.right - 16) - box.left;
        return [[x1, y1], [x1, yLane], [x2, yLane], [x2, t.top - box.top - 7]];
      }
      // down → across to the lane → down the lane → across into the region's end side
      const yR = t.top + Math.min(t.height / 2, 120) - box.top;
      const x2 = (rtl ? t.left - 7 : t.right + 7) - box.left;
      return [[x1, y1], [x1, yLane], [laneX, yLane], [laneX, yR], [x2, yR]];
    }
    if (!beside && t.top - box.top > y1 + 8) {
      // down → across → down
      const anchor = target.dataset.anchor || 'center';
      const x2 = anchor === 'start' ? t.right - box.left - 16 : anchor === 'end' ? t.left - box.left + 16 : t.left + t.width / 2 - box.left;
      const y2 = t.top - box.top - 7;
      const yLane = Math.min(y1 + drop, y2 - 8);
      if (Math.abs(x2 - x1) < 3) return [[x1, y1], [x1, y2]];
      return [[x1, y1], [x1, yLane], [x2, yLane], [x2, y2]];
    }
    if (beside) {
      // down → across → up/down → into the region (result beside the sentence)
      const toLeft = t.right < m.left;
      const x2 = toLeft ? t.right - box.left + 7 : t.left - box.left - 7;
      const yR = t.top + t.height / 2 - box.top;
      const yLane = y1 + drop;
      const xTurn = toLeft ? x2 + 22 + laneIndex * 12 : x2 - 22 - laneIndex * 12;
      return [[x1, y1], [x1, yLane], [xTurn, yLane], [xTurn, yR], [x2, yR]];
    }
    return null;
  }
  function draw(scope) {
    scope.querySelectorAll(':scope > svg.connect-layer').forEach((s) => s.remove());
    const desktop = matchMedia(DESKTOP).matches;
    const max = Number(desktop ? scope.dataset.maxDesktop || 2 : scope.dataset.maxPhone || 1);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!scope.querySelector('.connect-desc')) console.warn('connector scope without a text description', scope);
    let marks = [...scope.querySelectorAll('[data-link]')].filter(visible);
    if (!desktop) marks = marks.filter((m) => !m.hasAttribute('data-phone-quiet'));
    marks.sort((a, b) => (b.hasAttribute('data-active') ? 1 : 0) - (a.hasAttribute('data-active') ? 1 : 0));
    const pairs = [];
    for (const mark of marks) {
      const key = mark.dataset.link;
      const target = (desktop && scope.querySelector(`[data-target-desktop="${key}"]`)) || scope.querySelector(`[data-target="${key}"]`);
      if (target && visible(target)) pairs.push({ mark, target, kind: kindOf(mark), dashed: mark.className.includes('slot') });
      if (pairs.length === max) break;
    }
    if (!pairs.length) return;
    const box = scope.getBoundingClientRect();
    let lines = pairs.map((p, i) => ({ ...p, pts: route(p.mark, p.target, box, i, desktop) })).filter((l) => l.pts);
    if (lines.length === 2 && crosses(lines[0].pts, lines[1].pts)) {
      const swapped = [{ ...lines[0], pts: route(lines[0].mark, lines[0].target, box, 1, desktop) }, { ...lines[1], pts: route(lines[1].mark, lines[1].target, box, 0, desktop) }];
      lines = swapped[0].pts && swapped[1].pts && !crosses(swapped[0].pts, swapped[1].pts) ? swapped : [lines[0]];
    }
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'connect-layer');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.setAttribute('width', String(box.width));
    svg.setAttribute('height', String(box.height));
    scope.appendChild(svg);
    scope.dataset.lines = String(lines.length);
    lines.forEach((line, i) => {
      const path = document.createElementNS(NS, 'path');
      path.setAttribute('d', rounded(line.pts, 10));
      path.setAttribute('class', line.kind);
      if (line.dashed) path.setAttribute('stroke-dasharray', '4 4');
      svg.appendChild(path);
      const dot = document.createElementNS(NS, 'circle');
      dot.setAttribute('cx', line.pts[0][0].toFixed(1));
      dot.setAttribute('cy', line.pts[0][1].toFixed(1));
      dot.setAttribute('r', '3.5');
      dot.setAttribute('class', line.kind);
      svg.appendChild(dot);
      if (scope.hasAttribute('data-animate') && !reduce && !line.dashed) {
        const length = path.getTotalLength();
        path.style.strokeDasharray = String(length);
        path.style.strokeDashoffset = String(length);
        path.style.transition = `stroke-dashoffset var(--motion-connect) var(--motion-easing) calc(${i} * var(--motion-stagger))`;
        requestAnimationFrame(() => requestAnimationFrame(() => { path.style.strokeDashoffset = '0'; }));
      }
    });
  }
  const scheduled = new WeakMap();
  function schedule(scope) {
    if (scheduled.get(scope)) return;
    scheduled.set(scope, true);
    requestAnimationFrame(() => { scheduled.set(scope, false); draw(scope); });
  }
  function init() {
    document.querySelectorAll('.connect-scope').forEach((scope) => {
      schedule(scope);
      if ('ResizeObserver' in window) new ResizeObserver(() => schedule(scope)).observe(scope);
      scope.addEventListener('change', () => schedule(scope));
      new MutationObserver((records) => {
        if (records.some((r) => !(r.target instanceof SVGElement))) schedule(scope);
      }).observe(scope, { subtree: true, childList: true, attributes: true, attributeFilter: ['hidden', 'class', 'data-active'] });
    });
    const root = document.querySelector('[data-connect-root]');
    if (root) root.addEventListener('change', () => document.querySelectorAll('.connect-scope').forEach(schedule));
  }
  window.creativiaConnect = () => document.querySelectorAll('.connect-scope').forEach(draw);
  const ready = document.fonts ? document.fonts.ready : Promise.resolve();
  ready.then(() => requestAnimationFrame(init));
  addEventListener('load', () => document.querySelectorAll('.connect-scope').forEach(schedule));
})();
