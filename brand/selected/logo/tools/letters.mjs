// Constructed lettering for «يصير» (and the swap word «سوّي»). Units: 1 u = 1/1000 of the wordmark design grid.
// Every value is named so the construction drawing can show it.
import { rad, strokeContour } from './geom.mjs';

export const BASE = {
  V: 60,      // stem width (teeth, walls)
  Hb: 56,     // baseline (kashida) thickness
  Ht: 54,     // top stroke of the ص loop
  T: 188,     // ص loop height
  T1: 214,    // initial ي height (the tallest tooth)
  phi: 12,    // pen angle: tooth tops and the dash are cut at 12°
  g1: 44,     // ي → ص gap
  WL: 336,    // ص loop width
  R1: 112,    // ص loop shoulder (top right)
  R3: 64,     // ص loop top left
  nw: 24,     // notch between the loop and the ص tooth
  Ts: 184,    // ص tooth height
  K1: 92,     // kashida ص → ي
  T2: 200,    // medial ي height
  K2: 92,     // kashida ي → ر
  alpha: 60,  // ر tail angle below the baseline
  wt: 62,     // ر tail width
  Dd: 118,    // ر descent
  Rr: 120,    // ر outer turn
  ri: 30,     // ر inner turn
  Rb: 76,     // initial ي: outer turn into the baseline
  rIn: 14,    // initial ي: inner turn
  rT: 10,     // tooth-to-baseline joins
  rTop: 4,    // tooth top corners
  Dw: 120,    // dash (two dots written as one stroke): length
  Dt: 46,     // dash thickness
  Dgap: 44,   // gap between the baseline and the dash
  Dslope: 10, // dash slope
};

export function dashContour(cx, yTopCenter, p, { w = p.Dw, t = p.Dt, slope = p.Dslope, r = 5 } = {}) {
  const s = (w * Math.tan(rad(slope))) / 2; // right end higher
  return [
    { p: [cx - w / 2, yTopCenter + s], r },
    { p: [cx + w / 2, yTopCenter - s], r },
    { p: [cx + w / 2, yTopCenter - s + t], r },
    { p: [cx - w / 2, yTopCenter + s + t], r },
  ];
}

// «يصير». Returns contours (outer, counter), dash contours, and anchors for drawings.
export function yseer(over = {}) {
  const p = { ...BASE, ...over };
  const V1 = p.V1 ?? p.V, Vs = p.Vs ?? p.V, V2 = p.V2 ?? p.V;
  const hA = p.hA ?? p.Hb, hB = p.hB ?? p.Hb, hC = p.hC ?? p.Hb; // baseline segments right → left
  const cut = (w) => w * Math.tan(rad(p.phi));
  const T1 = p.T1 ?? p.T;
  // x positions, right to left
  const xR = 0, x1L = -V1;
  const xLR = x1L - p.g1, xLL = xLR - p.WL;
  const xsR = xLL - p.nw, xsL = xsR - Vs;
  const x2R = xsL - p.K1, x2L = x2R - V2;
  const xo = x2L - p.K2;
  const a = rad(p.alpha), ca = Math.cos(a), sa = Math.sin(a);
  const To = [xo - (p.Dd + hC) * ca / sa, p.Dd];
  const Ti = [To[0] + p.wt / sa, p.Dd];
  const Vi = [Ti[0] + (p.Dd / sa) * ca, 0];
  const outer = [
    { p: [xR, -T1], r: p.rTop },
    { p: [x1L, -T1 + cut(V1)], r: p.rTop },
    { p: [x1L, -hA], r: p.rIn },
    { p: [xLR, -hA], r: 16 },
    { p: [xLR, -p.T], r: p.R1 },
    { p: [xLL, -p.T], r: p.R3 },
    { p: [xLL, -hA], r: p.nw / 2 },
    { p: [xsR, -hA], r: p.nw / 2 },
    { p: [xsR, -p.Ts], r: p.rTop },
    { p: [xsL, -p.Ts + cut(Vs)], r: p.rTop },
    { p: [xsL, -hB], r: p.rT },
    { p: [x2R, -hB], r: p.rT },
    { p: [x2R, -p.T2], r: p.rTop },
    { p: [x2L, -p.T2 + cut(V2)], r: p.rTop },
    { p: [x2L, -hC], r: p.rT },
    ...(p.noTail
      ? [{ p: [xo + 40, -hC], r: 4 }, { p: [xo + 40, 0], r: 4 }]
      : [{ p: [xo, -hC], r: p.Rr }, { p: To, r: 4 }, { p: Ti, r: 4 }, { p: Vi, r: p.ri }]),
    { p: [xR, 0], r: p.Rb },
  ];
  const counter = [
    { p: [xLR - p.V, -p.T + p.Ht], r: Math.max(8, p.R1 - 57) },
    { p: [xLR - p.V, -hA], r: 10 },
    { p: [xLL + p.V, -hA], r: 10 },
    { p: [xLL + p.V, -p.T + p.Ht], r: Math.max(6, p.R3 - 50) },
  ];
  const c1 = (xR + x1L) / 2 - 20, c2 = (x2R + x2L) / 2 - 6;
  const dashes = [dashContour(c1, p.Dgap, p), dashContour(c2, p.Dgap, p)];
  return { p, outer, counter, dashes, anchors: { xR, x1L, xLR, xLL, xsR, xsL, x2R, x2L, xo, To, Ti, Vi, c1, c2, T1 } };
}

// Initial ي alone («يـ») for the app icon. ext = length of the kashida to the left of the stem.
export function yaInitial(over = {}) {
  const p = { ...BASE, ...over };
  const V = p.V, cut = V * Math.tan(rad(p.phi));
  const ext = p.ext ?? 170;
  const xR = 0, xL = -V, xE = xL - ext;
  const endCut = p.endCut ?? 0; // >0 slants the kashida end like the pen angle
  const T1 = p.T1 ?? p.T;
  const outer = [
    { p: [xR, -T1], r: p.rTop },
    { p: [xL, -T1 + cut], r: p.rTop },
    { p: [xL, -p.Hb], r: p.rIn },
    { p: [xE + endCut, -p.Hb], r: p.endR ?? 4 },
    { p: [xE, 0], r: p.endR ?? 4 },
    { p: [xR, 0], r: p.Rb },
  ];
  const cx = (xR + xL) / 2 - (p.dashShift ?? 20);
  const dash = dashContour(cx, p.Dgap, p);
  return { p, outer, dash, anchors: { xR, xL, xE, cx } };
}

// Swap test «سوّي»: same pen angle, stem, kashida and dash rule.
export function sawwi(over = {}) {
  const p = { ...BASE, ...over };
  const V = p.V, Hb = p.Hb, cut = (w) => w * Math.tan(rad(p.phi));
  // س initial: three teeth (right one tallest), joined by the baseline, then ـو with its tail.
  const t1 = 0.80 * p.T, t2 = 0.56 * p.T, t3 = 0.56 * p.T, gap = 52;
  const xR = 0, a1 = -V, b2R = a1 - gap, b2L = b2R - V, b3R = b2L - gap, b3L = b3R - V;
  // و head: rounded box from wR to wL, height hw; tail from its left side
  const wR = b3L - 40, Wh = 0.80 * p.T, Ww = 196, wL = wR - Ww;
  const alpha = rad(p.alpha), ca = Math.cos(alpha), sa = Math.sin(alpha);
  const xo = wL + 2; // tail leaves from the bottom left of the head
  const Dd = p.Dd, wt = p.wt;
  const To = [xo - (Dd) * ca / sa - 10, Dd];
  const Ti = [To[0] + wt / sa, Dd];
  const Vi = [Ti[0] + (Dd / sa) * ca, 0];
  const outer = [
    { p: [xR, -t1], r: p.rTop },
    { p: [a1, -t1 + cut(V)], r: p.rTop },
    { p: [a1, -Hb], r: p.rT },
    { p: [b2R, -Hb], r: p.rT },
    { p: [b2R, -t2], r: p.rTop },
    { p: [b2L, -t2 + cut(V)], r: p.rTop },
    { p: [b2L, -Hb], r: p.rT },
    { p: [b3R, -Hb], r: p.rT },
    { p: [b3R, -t3], r: p.rTop },
    { p: [b3L, -t3 + cut(V)], r: p.rTop },
    { p: [b3L, -Hb], r: p.rT },
    { p: [wR, -Hb], r: 14 },
    { p: [wR, -Wh], r: 86 },
    { p: [wL, -Wh], r: 86 },
    { p: [xo - 8, 0], r: 40 },
    { p: To, r: 4 },
    { p: Ti, r: 4 },
    { p: Vi, r: 24 },
    { p: [xR, 0], r: p.Rb },
  ];
  const counter = [
    { p: [wR - V, -Wh + p.Ht], r: 34 },
    { p: [wR - V, -Hb], r: 8 },
    { p: [wL + V, -Hb], r: 8 },
    { p: [wL + V, -Wh + p.Ht], r: 34 },
  ];
  // shadda over و: a small comb of three teeth on a bar (plain, ink)
  const sw = 124, bar = 26, th = 50, tk = 26, sy = -Wh - 44;
  const x0 = (wR + wL) / 2 - sw / 2 + 8, x1 = x0 + sw, xm = (x0 + x1) / 2, sc = cut(tk);
  const shadda = [
    { p: [x0, sy], r: 5 }, { p: [x0, sy - th + sc], r: 3 }, { p: [x0 + tk, sy - th], r: 3 }, { p: [x0 + tk, sy - bar], r: 6 },
    { p: [xm - tk / 2, sy - bar], r: 6 }, { p: [xm - tk / 2, sy - th + sc], r: 3 }, { p: [xm + tk / 2, sy - th], r: 3 }, { p: [xm + tk / 2, sy - bar], r: 6 },
    { p: [x1 - tk, sy - bar], r: 6 }, { p: [x1 - tk, sy - th + sc], r: 3 }, { p: [x1, sy - th], r: 3 }, { p: [x1, sy], r: 5 },
  ];
  // ي isolated: reversed-S stroke (head above the baseline, bowl below it returning right)
  const yR = Math.min(To[0], wL) - 64; // right edge of the ي
  const top = -0.80 * p.T, mid = -0.24 * p.T, bot = 0.60 * p.T, yl = yR - 210;
  const ya = strokeContour(
    [[yR - 70, top], [yR, top], [yR, mid], [yl, mid], [yl, bot], [yR + 30, bot]],
    [0, 52, 60, 60, 90, 0],
    V,
    { capStart: [Math.sin(rad(p.phi)), -Math.cos(rad(p.phi))], capEnd: [Math.sin(rad(p.phi)), -Math.cos(rad(p.phi))], capR: 4 }
  );
  const dash = dashContour(yR - 96, bot + V / 2 + 34, p, { w: 112 });
  return { p, outer, counter, shadda, ya, dash };
}
