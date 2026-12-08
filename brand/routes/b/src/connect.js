/* Route B «يصير» — the signature connector.
   A marked word (.part[data-link="k"]) is joined by one thin orthogonal line to the region of the result it changed
   ([data-target="k"]). Lines are drawn into an SVG overlay inside the nearest .connect-scope.
   Route "v": down → across → down (phone, sentence above the result).
   Route "h": down → across → down/up → across (desktop, result beside the sentence).
   Reduced motion: lines appear without drawing. */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  function rounded(pts, r) {
    let d = `M${pts[0][0]},${pts[0][1]}`;
    for (let i = 1; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
      const l1 = Math.hypot(x1 - x0, y1 - y0), l2 = Math.hypot(x2 - x1, y2 - y1);
      const rr = Math.min(r, l1 / 2, l2 / 2);
      const ax = x1 - ((x1 - x0) / (l1 || 1)) * rr, ay = y1 - ((y1 - y0) / (l1 || 1)) * rr;
      const bx = x1 + ((x2 - x1) / (l2 || 1)) * rr, by = y1 + ((y2 - y1) / (l2 || 1)) * rr;
      d += ` L${ax.toFixed(1)},${ay.toFixed(1)} Q${x1},${y1} ${bx.toFixed(1)},${by.toFixed(1)}`;
    }
    const last = pts[pts.length - 1];
    return d + ` L${last[0]},${last[1]}`;
  }
  function draw(scope) {
    scope.querySelectorAll(':scope > svg.connect-layer').forEach(s => s.remove());
    const box = scope.getBoundingClientRect();
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'connect-layer');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('width', box.width); svg.setAttribute('height', box.height);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    scope.appendChild(svg);   // in the DOM first, so path lengths can be measured
    const marks = [...scope.querySelectorAll('[data-link]')];
    // text equivalent of the lines, for screen readers: «word» made: region
    let desc = scope.querySelector(':scope > ul.connect-desc');
    if (!desc) { desc = document.createElement('ul'); desc.className = 'connect-desc sr-only'; scope.appendChild(desc); }
    desc.innerHTML = '';
    marks.forEach((mark, i) => {
      const key = mark.dataset.link;
      const route = scope.dataset.route || 'v';
      const target = (route === 'h' && scope.querySelector(`[data-target-h="${key}"]`)) || scope.querySelector(`[data-target="${key}"]`);
      if (!target) return;
      const kind = ['what', 'who', 'style'].find(k => mark.classList.contains(k)) || 'who';
      const li = document.createElement('li');
      const made = target.getAttribute('aria-label') || target.textContent.trim();
      li.textContent = mark.classList.contains('slot') ? `ينقص سطرك: ${mark.textContent.trim()} لذلك بقي هذا الجزء فارغًا` : `«${mark.textContent.trim()}» صنعت: ${made}`;
      desc.appendChild(li);
      // use the last line box of a wrapped mark
      const rects = mark.getClientRects();
      const m = rects[rects.length - 1];
      const t = target.getBoundingClientRect();
      const x1 = m.left + m.width / 2 - box.left, y1 = m.bottom - box.top + 3;
      const lane = Number(mark.dataset.lane || 0);
      let pts;
      if (route === 'v') {
        const anchor = target.dataset.anchor || 'center';
        const x2 = anchor === 'right' ? t.right - box.left - 18 : anchor === 'left' ? t.left - box.left + 18 : t.left + t.width / 2 - box.left;
        const y2 = t.top - box.top - 10;
        const yLane = Number(mark.dataset.drop || 18) + y1;
        pts = [[x1, y1], [x1, yLane], [x2, yLane], [x2, y2]];
        if (Math.abs(x2 - x1) < 2) pts = [[x1, y1], [x1, y2]];
      } else {
        const x2 = t.right - box.left + 10, yR = t.top + t.height / 2 - box.top;
        const yLane = y1 + Number(mark.dataset.drop || 18);
        const xTurn = x2 + 26 + lane * 12;
        pts = [[x1, y1], [x1, yLane], [xTurn, yLane], [xTurn, yR], [x2, yR]];
      }
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('d', rounded(pts, 10));
      p.setAttribute('class', kind);
      if (mark.classList.contains('slot')) p.setAttribute('stroke-dasharray', '4 4');  // a missing part: dashed link to an empty region
      svg.appendChild(p);
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('cx', x1); c.setAttribute('cy', y1); c.setAttribute('r', 3.5); c.setAttribute('class', kind);
      svg.appendChild(c);
      if (mark.dataset.progress) {   // a static key frame: the line partly drawn
        const len = p.getTotalLength();
        p.style.strokeDasharray = len; p.style.strokeDashoffset = len * (1 - Number(mark.dataset.progress));
      } else if (scope.classList.contains('animate') && !reduce) {
        const len = p.getTotalLength();
        p.style.strokeDasharray = len; p.style.strokeDashoffset = len;
        p.style.transition = `stroke-dashoffset var(--t-connect) var(--ease-out) ${200 + i * 380}ms`;
        requestAnimationFrame(() => requestAnimationFrame(() => { p.style.strokeDashoffset = 0; }));
      }
    });
  }
  function all() { document.querySelectorAll('.connect-scope').forEach(draw); }
  window.yseerConnect = all;
  // draw only after the real faces are in: fallback metrics would put every line in the wrong place
  if (document.fonts) {
    Promise.all(['500 24px "Noto Naskh Arabic"', '400 18px "Readex Pro"', '700 36px "Readex Pro"'].map(f => document.fonts.load(f)))
      .then(() => document.fonts.ready).then(() => requestAnimationFrame(all));
    document.fonts.addEventListener('loadingdone', () => requestAnimationFrame(all));
  }
  addEventListener('load', () => requestAnimationFrame(all));
  addEventListener('resize', all);
})();
