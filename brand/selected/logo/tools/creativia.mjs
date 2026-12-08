// Constructed lettering for «كريتيفيا» (Creativia). Same kit as before: straight edges, exact circular fillets,
// one pen angle (12°) for tooth tops. Coordinates in SVG space; baseline bottom edge y = 0; 1 u = 1/1000 grid.
import { rad, V2 } from './geom.mjs';
import { dashContour } from './letters.mjs';

export const CBASE = {
  V: 60, Hb: 56, Ht: 54, phi: 12,
  // كـ: a mirrored-C bowl + the shaq (the slanted stroke that makes it a kaf)
  Tk: 232, Wk: 232, Rk: 104, Rkb: 76, shaqA: 30, shaqT: 54, shaqTip: 404, shaqRun: 196, notch: 52,
  // ر
  krGap: 30, alpha: 60, wt: 62, Dd: 118, Rr: 116, ri: 30,
  // يتيفيا
  T1: 214, Tt: 200, Ty: 200, K: 70, Kf: 62, Rb: 76, rIn: 14, rT: 10, rTop: 4,
  WF: 172, HF: 192, RF: 80, RFL: 36,
  A: 404, Ka: 78,
  // dots: two-dot pairs are one stroke (dash); single dot of ف is a square
  Dw: 116, Dt: 44, Dgap: 44, Dslope: 10, dashUp: 40, dot: 50,
  dashShift: 34, tailClear: 30,
};

export function creativia(over = {}) {
  const p = { ...CBASE, ...over };
  const V = p.V, Hb = p.Hb, cut = (w) => w * Math.tan(rad(p.phi));
  // ---------------- group 1: «كر»
  const xk0 = -p.Wk; // left end of the bowl
  const b = rad(p.shaqA);
  const N = [xk0 + p.notch, -p.Tk];                              // shaq lower edge meets the bowl top
  const u = [Math.cos(b), -Math.sin(b)];                          // up-right
  const nUp = [-Math.sin(b), -Math.cos(b)];                       // normal, up-left
  const xtip = xk0 + p.shaqRun;
  const lowerAt = (x) => N[1] + (x - N[0]) * (u[1] / u[0]);
  const P0 = V2.add(N, V2.mul(nUp, p.shaqT));                     // a point on the upper edge
  const upperAt = (x) => P0[1] + (x - P0[0]) * (u[1] / u[0]);
  const xo = xk0 - p.krGap;
  const a = rad(p.alpha), ca = Math.cos(a), sa = Math.sin(a);
  const To = [xo - (p.Dd + Hb) * ca / sa, p.Dd];
  const Ti = [To[0] + p.wt / sa, p.Dd];
  const Vi = [Ti[0] + (p.Dd / sa) * ca, 0];
  const kaf = [
    { p: [xk0, upperAt(xk0)], r: 4 },
    { p: [xtip, upperAt(xtip)], r: 4 },
    { p: [xtip, lowerAt(xtip)], r: 4 },
    { p: N, r: 8 },
    { p: [0, -p.Tk], r: p.Rk },
    { p: [0, 0], r: p.Rkb },
    { p: Vi, r: p.ri },
    { p: Ti, r: 4 },
    { p: To, r: 4 },
    { p: [xo, -Hb], r: p.Rr },
    { p: [-V, -Hb], r: 12 },
    { p: [-V, -p.Tk + p.Ht], r: Math.max(8, p.Rk - 56) },
    { p: [xk0, -p.Tk + p.Ht], r: 4 },
  ];
  // the shaq as its own polygon (for colouring) — the same edges as above, closed along the bowl top
  const shaq = [
    { p: [xk0, upperAt(xk0)], r: 4 },
    { p: [xtip, upperAt(xtip)], r: 4 },
    { p: [xtip, lowerAt(xtip)], r: 4 },
    { p: N, r: 0 },
    { p: [xk0, -p.Tk], r: 0 },
  ];
  // kaf without the shaq (bowl only) — used when the shaq is coloured separately
  const bowl = [
    { p: [xk0, -p.Tk], r: 4 },
    { p: [0, -p.Tk], r: p.Rk },
    ...kaf.slice(5),
  ];
  // ---------------- group 2: «يتيفيا»
  const tailLeft = (y) => xo - (y + Hb) * ca / sa;               // outer edge of the ر tail
  const dashBottom = p.Dgap + p.Dt + (p.Dw * Math.tan(rad(p.Dslope))) / 2;
  const stemC = tailLeft(dashBottom) - p.tailClear - p.Dw / 2 + p.dashShift;
  const y1R = stemC + V / 2, y1L = y1R - V;
  const tR = y1L - p.K, tL = tR - V;
  const y2R = tL - p.K, y2L = y2R - V;
  const fR = y2L - p.Kf, fL = fR - p.WF;
  const y3R = fL - p.Kf, y3L = y3R - V;
  const aR = y3L - p.Ka, aL = aR - V;
  const word = [
    { p: [y1R, -p.T1], r: p.rTop },
    { p: [y1L, -p.T1 + cut(V)], r: p.rTop },
    { p: [y1L, -Hb], r: p.rIn },
    { p: [tR, -Hb], r: p.rT }, { p: [tR, -p.Tt], r: p.rTop }, { p: [tL, -p.Tt + cut(V)], r: p.rTop }, { p: [tL, -Hb], r: p.rT },
    { p: [y2R, -Hb], r: p.rT }, { p: [y2R, -p.Ty], r: p.rTop }, { p: [y2L, -p.Ty + cut(V)], r: p.rTop }, { p: [y2L, -Hb], r: p.rT },
    { p: [fR, -Hb], r: 14 }, { p: [fR, -p.HF], r: p.RF }, { p: [fL, -p.HF], r: p.RFL }, { p: [fL, -Hb], r: 14 },
    { p: [y3R, -Hb], r: p.rT }, { p: [y3R, -p.Ty], r: p.rTop }, { p: [y3L, -p.Ty + cut(V)], r: p.rTop }, { p: [y3L, -Hb], r: p.rT },
    { p: [aR, -Hb], r: p.rT }, { p: [aR, -p.A], r: p.rTop }, { p: [aL, -p.A + cut(V)], r: p.rTop }, { p: [aL, 0], r: 6 },
    { p: [y1R, 0], r: p.Rb },
  ];
  const fCounter = [
    { p: [fR - V, -p.HF + p.Ht], r: Math.max(8, p.RF - 56) },
    { p: [fR - V, -Hb], r: 8 },
    { p: [fL + V, -Hb], r: 8 },
    { p: [fL + V, -p.HF + p.Ht], r: Math.max(6, p.RFL - 30) },
  ];
  const cy1 = (y1R + y1L) / 2 - p.dashShift, cy2 = (y2R + y2L) / 2 - 6, cy3 = (y3R + y3L) / 2 - 6, ct = (tR + tL) / 2 - 4;
  const dashes = [
    dashContour(cy1, p.Dgap, p),                                  // ي (below)
    dashContour(ct, -p.Tt - p.dashUp - p.Dt, p),                  // ت (above)
    dashContour(cy2, p.Dgap, p),                                  // ي (below)
    dashContour(cy3, p.Dgap, p),                                  // ي (below)
  ];
  const fc = (fR + fL) / 2 + 8, d = p.dot;
  const fDot = [
    { p: [fc - d / 2, -p.HF - 40 - d], r: 7 }, { p: [fc + d / 2, -p.HF - 40 - d], r: 7 },
    { p: [fc + d / 2, -p.HF - 40], r: 7 }, { p: [fc - d / 2, -p.HF - 40], r: 7 },
  ];
  return { p, kaf, shaq, bowl, word, fCounter, dashes, fDot,
    anchors: { xk0, xtip, xo, To, Ti, Vi, y1R, y1L, tR, tL, y2R, y2L, fR, fL, y3R, y3L, aR, aL, cy1, cy2, cy3, ct, N } };
}

// Icon: «كـ» alone (bowl + shaq) with a short kashida, the shaq carries the signal colour.
export function kafMark(over = {}) {
  const p = { ...CBASE, ...over };
  const V = p.V, Hb = p.Hb;
  const xk0 = -p.Wk;
  const b = rad(p.shaqA);
  const N = [xk0 + p.notch, -p.Tk];
  const u = [Math.cos(b), -Math.sin(b)], nUp = [-Math.sin(b), -Math.cos(b)];
  const xtip = xk0 + p.shaqRun;
  const lowerAt = (x) => N[1] + (x - N[0]) * (u[1] / u[0]);
  const P0 = V2.add(N, V2.mul(nUp, p.shaqT));
  const upperAt = (x) => P0[1] + (x - P0[0]) * (u[1] / u[0]);
  const xe = xk0 - (p.ext ?? 40);
  const bowl = [
    { p: [xk0, -p.Tk], r: 4 },
    { p: [0, -p.Tk], r: p.Rk },
    { p: [0, 0], r: p.Rkb },
    { p: [xe, 0], r: 4 },
    { p: [xe, -Hb], r: 4 },
    { p: [-V, -Hb], r: 12 },
    { p: [-V, -p.Tk + p.Ht], r: Math.max(8, p.Rk - 56) },
    { p: [xk0, -p.Tk + p.Ht], r: 4 },
  ];
  const shaq = [
    { p: [xk0, upperAt(xk0)], r: 4 },
    { p: [xtip, upperAt(xtip)], r: 4 },
    { p: [xtip, lowerAt(xtip)], r: 4 },
    { p: N, r: 0 },
    { p: [xk0, -p.Tk], r: 0 },
  ];
  return { p, bowl, shaq };
}
