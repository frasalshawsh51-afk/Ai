#!/usr/bin/env python3
"""Route C marker-stroke generator (own work).
Turns a centre line (list of points) into a filled outline whose width varies like a
felt-tip marker: a soft start, a slightly uneven body and a quick lift at the end.
Used for the logo shadda and for the hand-drawn illustrations. Deterministic (seeded)."""
import math, random

def catmull(points, samples=14):
    """Smooth centre line through the points (Catmull-Rom)."""
    pts = [points[0]] + list(points) + [points[-1]]
    out = []
    for i in range(1, len(pts) - 2):
        p0, p1, p2, p3 = pts[i - 1], pts[i], pts[i + 1], pts[i + 2]
        for s in range(samples):
            t = s / samples
            t2, t3 = t * t, t * t * t
            x = 0.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3)
            y = 0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3)
            out.append((x, y))
    out.append(points[-1])
    return out

def centre_d(points, samples=14):
    c = catmull(points, samples)
    return "M" + " L".join(f"{x:.1f} {y:.1f}" for x, y in c)

def marker(points, width=10.0, seed=1, start=0.55, end=0.7, wobble=0.12, samples=14):
    """Filled outline for a marker stroke along the points."""
    rnd = random.Random(seed)
    c = catmull(points, samples)
    n = len(c)
    # cumulative length for the width profile
    L = [0.0]
    for i in range(1, n):
        L.append(L[-1] + math.dist(c[i - 1], c[i]))
    total = L[-1] or 1
    phase = rnd.random() * 6.28
    left, right = [], []
    for i, (x, y) in enumerate(c):
        a = c[max(i - 1, 0)]
        b = c[min(i + 1, n - 1)]
        dx, dy = b[0] - a[0], b[1] - a[1]
        d = math.hypot(dx, dy) or 1
        nx, ny = -dy / d, dx / d
        t = L[i] / total
        prof = 1.0
        if t < 0.12:
            prof = start + (1 - start) * (t / 0.12)
        elif t > 0.88:
            prof = end + (1 - end) * ((1 - t) / 0.12)
        prof *= 1 + wobble * math.sin(phase + t * 9.0) * 0.8 + wobble * (rnd.random() - 0.5) * 0.5
        w = width * prof / 2
        left.append((x + nx * w, y + ny * w))
        right.append((x - nx * w, y - ny * w))
    # round caps: arcs at both ends
    r0 = math.dist(left[0], right[0]) / 2
    r1 = math.dist(left[-1], right[-1]) / 2
    d = f"M{left[0][0]:.1f} {left[0][1]:.1f} " + " ".join(f"L{x:.1f} {y:.1f}" for x, y in left[1:])
    d += f" A{r1:.1f} {r1:.1f} 0 0 1 {right[-1][0]:.1f} {right[-1][1]:.1f} "
    d += " ".join(f"L{x:.1f} {y:.1f}" for x, y in reversed(right[:-1]))
    d += f" A{r0:.1f} {r0:.1f} 0 0 1 {left[0][0]:.1f} {left[0][1]:.1f} Z"
    return d

def jitter(points, amount=2.0, seed=3):
    rnd = random.Random(seed)
    return [(x + (rnd.random() - 0.5) * 2 * amount, y + (rnd.random() - 0.5) * 2 * amount) for x, y in points]

if __name__ == "__main__":
    print(marker([(0, 0), (50, 20), (100, 0)], 12))
