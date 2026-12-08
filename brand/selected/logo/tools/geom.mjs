// Geometry kit for the «يصير» lettering: polygons with exact circular fillets → SVG path data.
// Coordinates: SVG space (y grows downward). Baseline bottom edge is y = 0; letters rise to negative y.
// Every letter outline is a closed polygon whose corners carry a fillet radius (0 = sharp).
// The fillet at a corner is the circle tangent to both edges, written as an SVG «A» command (exact, no approximation).

const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
const mul = (a, k) => [a[0] * k, a[1] * k];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
const cross = (a, b) => a[0] * b[1] - a[1] * b[0];
const len = (a) => Math.hypot(a[0], a[1]);
const norm = (a) => { const l = len(a) || 1; return [a[0] / l, a[1] / l]; };
const f = (n) => (Math.abs(n) < 5e-4 ? '0' : (+n.toFixed(2)).toString());

export const V2 = { sub, add, mul, dot, cross, len, norm };

export function signedArea(pts) {
  let s = 0;
  for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; s += a[0] * b[1] - b[0] * a[1]; }
  return s / 2;
}

// contour = [{p:[x,y], r:number}, ...]. Returns {d, fillets:[{c,r,a,b}], warnings}
export function filletContour(contour, { name = 'contour', clockwise = null } = {}) {
  let pts = contour.map((c) => c.p), rs = contour.map((c) => c.r || 0);
  if (clockwise !== null) {
    const cw = signedArea(pts) > 0; // in y-down space, positive area = clockwise on screen
    if (cw !== clockwise) { pts = pts.slice().reverse(); rs = rs.slice().reverse(); }
  }
  const n = pts.length, info = [], warnings = [];
  for (let i = 0; i < n; i++) {
    const P = pts[i], A = pts[(i - 1 + n) % n], B = pts[(i + 1) % n];
    const u = norm(sub(A, P)), v = norm(sub(B, P));
    const th = Math.acos(Math.max(-1, Math.min(1, dot(u, v))));
    const r = rs[i];
    if (r <= 0 || th < 1e-4 || Math.PI - th < 1e-4) { info.push({ P, t: 0, r: 0 }); continue; }
    info.push({ P, u, v, th, r, t: r / Math.tan(th / 2) });
  }
  for (let i = 0; i < n; i++) {
    const a = info[i], b = info[(i + 1) % n];
    const L = len(sub(pts[(i + 1) % n], pts[i]));
    if (a.t + b.t > L + 1e-6) {
      warnings.push(`${name}: fillets at ${i} and ${(i + 1) % n} exceed edge (${(a.t + b.t).toFixed(1)} > ${L.toFixed(1)}), scaled`);
      const k = L / (a.t + b.t);
      for (const q of [a, b]) if (q.t) { q.t *= k; q.r = q.t * Math.tan(q.th / 2); }
    }
  }
  const fillets = [];
  let d = '';
  for (let i = 0; i < n; i++) {
    const q = info[i];
    if (!q.r) { d += (i === 0 ? 'M' : 'L') + f(q.P[0]) + ' ' + f(q.P[1]) + ' '; continue; }
    const A = add(q.P, mul(q.u, q.t)), B = add(q.P, mul(q.v, q.t));
    const bis = norm(add(q.u, q.v));
    const C = add(q.P, mul(bis, q.r / Math.sin(q.th / 2)));
    const sweep = cross(sub(A, C), sub(B, C)) > 0 ? 1 : 0;
    d += (i === 0 ? 'M' : 'L') + f(A[0]) + ' ' + f(A[1]) + ' ';
    d += `A${f(q.r)} ${f(q.r)} 0 0 ${sweep} ${f(B[0])} ${f(B[1])} `;
    fillets.push({ c: C, r: q.r, a: A, b: B, p: q.P });
  }
  return { d: d + 'Z', fillets, warnings, pts };
}

// Offset a centre line (polyline with fillet radii) into a closed outline contour of width w.
// caps: 'flat' (perpendicular) or a direction vector for an angled cut through the end point.
export function strokeContour(points, radii, w, { capStart = 'flat', capEnd = 'flat', capR = 0 } = {}) {
  const n = points.length, h = w / 2;
  const dirs = [];
  for (let i = 0; i < n - 1; i++) dirs.push(norm(sub(points[i + 1], points[i])));
  const nrm = (a) => [-a[1], a[0]];
  const side = (s) => {
    const out = [];
    for (let i = 0; i < n; i++) {
      if (i === 0 || i === n - 1) {
        const a = dirs[i === 0 ? 0 : n - 2];
        const base = add(points[i], mul(nrm(a), s * h));
        const cap = i === 0 ? capStart : capEnd;
        if (cap === 'flat') out.push({ p: base, r: capR });
        else { // intersect offset line (base, a) with cut line through points[i] along cap
          const c = norm(cap), den = cross(a, c);
          const t = cross(sub(points[i], base), c) / den;
          out.push({ p: add(base, mul(a, t)), r: capR });
        }
        continue;
      }
      const a = dirs[i - 1], b = dirs[i];
      const m = norm(add(nrm(a), nrm(b)));
      const k = h / dot(m, nrm(a));
      const turnTowardPlus = cross(a, b) > 0;
      const r = radii[i] || 0;
      const rr = r ? Math.max(0.5, (s > 0) === turnTowardPlus ? r - h : r + h) : 0;
      out.push({ p: add(points[i], mul(m, s * k)), r: rr });
    }
    return out;
  };
  const plus = side(1), minus = side(-1).reverse();
  return plus.concat(minus);
}

export function bbox(contours) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const c of contours) for (const v of c) { const p = v.p || v; x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); }
  return { x0, y0, x1, y1, w: x1 - x0, h: y1 - y0 };
}

export const rad = (deg) => (deg * Math.PI) / 180;
