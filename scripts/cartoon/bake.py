"""Makes the solid cartoon of Safayat for the site: soft shapes (distance fields) turned into light meshes.

    python3 bake.py ../../src/lib/gl/toon-shape      needs numpy, scipy, scikit-image and fast-simplification

Units: half the width of the head is about 1; x to the viewer's right, y up, z to the viewer.
The head turns about its own middle, the body starts at the neck (y = 0). The eyes are made in toon.ts, because they move.
"""
import base64, json, sys
import numpy as np
from concurrent.futures import ProcessPoolExecutor
import fast_simplification
from sdf import *
A = np.abs
CELL = .018

def simple(f, lo, hi, want, cell=CELL, es=1.2, hid=None):
    """a fine mesh, thinned out to `want` triangles; the shading still comes from the exact shape"""
    V, N, F = mesh(f, lo, hi, cell, es)
    if hid is not None:                                         # what lies deep inside the head is never seen
        F = F[hid([V[F].mean(1)[:, j] for j in range(3)]) > -.045]; u, k = np.unique(F, return_inverse=True); V, N, F = V[u], N[u], k.reshape(-1, 3)
    if len(F) > want:
        V, F = fast_simplification.simplify(V.astype('f4'), F.astype('i4'), target_count=want, agg=3)
        V = V.astype(float); F = F.astype(int)
        for _ in range(2):                                      # back onto the surface
            g, d = grad(f, V, cell * .6); V = V - np.clip(d, -cell, cell)[:, None] * g
        N, _ = grad(f, V, cell * es)
        a, b, c = V[F[:, 0]], V[F[:, 1]], V[F[:, 2]]; n = np.cross(b - a, c - a); keep = np.linalg.norm(n, axis=1) > 1e-9
        F = F[keep]; n = n[keep]
        if (np.einsum('ij,ij->i', n, N[F[:, 0]]) < 0).mean() > .5: F = F[:, ::-1]
    return V, N, F

def grad(f, V, e):
    G = np.stack([f([V[:, j] + (e if j == i else 0) for j in range(3)]) - f([V[:, j] - (e if j == i else 0) for j in range(3)]) for i in range(3)], 1)
    l = np.linalg.norm(G, axis=1, keepdims=True) + 1e-12
    d = f([V[:, j] for j in range(3)]) / np.maximum(l[:, 0] / (2 * e), .3)
    return G / l, d

# ---------- head ----------
skull = lambda p: smin(ell(p, (0, .28, -.05), (.98, .94, 1.0)), ell(p, (0, -.48, .12), (.70, .66, .74)), .6)
def zat(x, y, f=skull):
    z = np.linspace(0, 1.6, 1600); v = f([np.full(1600, x), np.full(1600, y), z]); return z[np.where(v < 0)[0][-1]]
NOSE = zat(0, -.22)
def face(p):
    n = smin(ell(p, (0, -.22, NOSE + .13 * .25), (.115, .095, .13)), cone(p, (0, -.12, NOSE - .02), (0, .04, zat(0, .04) - .05), .07, .04), .12)
    d = smin(skull(p), n, .09)
    q = rot([A(p[0]), p[1], p[2]], 1, -.45, (.95, -.10, -.06))
    e = smax(ell(q, (.95, -.10, -.06), (.105, .25, .18)), -ell(q, (1.025, -.08, .04), (.075, .155, .105)), .05)
    return smin(d, e, .06)

line_ = interp([0, 28, 48, 62, 78, 92, 112, 135, 180], [.66, .65, .56, .34, -.02, .12, .18, -.12, -.46])
def hairline(p): return line_(np.clip(np.degrees(np.arctan2(A(p[0]), p[2])), 0, 180))
def cap(p):
    top = np.clip((p[1] - .28) / .5, 0, 1); t = .045 + .015 * top * top * (3 - 2 * top)
    return smax(skull(p) - t, (hairline(p) - p[1]) * .75, .07)
WAVES = [((-.02, .70, -.06), (1.02, .64, 1.04)), ((-.16, 1.06, .40), (.74, .42, .58)), ((.50, .92, .28), (.50, .36, .55))]
def waves(p):
    d = None
    for c, q in WAVES: e = ell(p, c, q); d = e if d is None else smin(d, e, .28)
    # a few big folds that run back from the parting
    th = np.degrees(np.arctan2(p[0] - .36 * .35, np.maximum(p[1], -.2) + 1e-6)) - .36 * 62
    t = np.clip((.9 - p[2]) / 1.8, 0, 1.15); f = (th + 8 * np.sin(p[2] * 2.6 + .5)) / (1 + .35 * t + 1.2 * np.clip(p[1] - .62, 0, 1.2))
    u = np.where(f < 0, -f / 23, f / 26); k = np.floor(u); fr = u - k; prof = .5 * (1 - np.abs(2 * fr - 1) ** 2.4) + .5 * (.5 - .5 * np.cos(2 * np.pi * fr))
    amp = .125 * (1 + .3 * np.sin(k * 2.3 + (f < 0) * 1.1)) * (1 - .85 * np.clip((A(th + .36 * 62) - 52) / 30, 0, 1))
    d = d - amp * prof * np.clip((d + .35) / .35, 0, 1) + .55 * np.clip(.62 - p[1], 0, 1) ** 1.3
    d = smax(d, (hairline(p) + .03 - p[1]) * .8, .10)
    return smax(d, (-.6 - p[1]) * .7, .28)
main = lambda p: smin(cap(p), waves(p), .13)
# the lock at the temple comes out of the front fold and lies down on the forehead: x, y, thickness, how deep it is sunk in
LOCK = [(x, y, zat(x, y, lambda p: np.minimum(main(p), skull(p))) - deep, r) for x, y, r, deep in
        [(-.02, 1.02, .05, .10), (-.20, .98, .09, .085), (-.39, .89, .115, .055), (-.55, .755, .11, .03), (-.64, .60, .08, -.02), (-.665, .50, .045, -.03), (-.625, .425, .010, -.015)]]
hair = lambda p: smin(main(p), chain(p, LOCK, .02, 6), .06)

MY, MW = -.545, .265
beardline = interp([0, .3, .55, .8, .95, 1.1], [-.80, -.77, -.63, -.32, -.02, .2])
def beard(p):
    x = A(p[0]); reg = (p[1] - beardline(np.clip(x, 0, 1.1))) * .7
    reg = smax(reg, -ell(p, (0, MY - .03, 1), (MW * 1.42, .175, 3)), .07)
    reg = smax(reg, (np.degrees(np.arctan2(x, p[2])) - 90) * .02, .06)
    return smax(skull(p) - .024, reg, .05)
sit = lambda pts, up=0: [(x, y, zat(x, y) + up, r) for x, y, r in pts]
STACHE = sit([(.0, -.425, .022), (.10, -.415, .036), (.21, -.435, .030), (.31, -.49, .010)])
BROW = sit([(.18, .36, .046), (.36, .42, .052), (.58, .355, .032)], .01)
both = lambda pts: lambda p: chain([A(p[0]), p[1], p[2]], pts, .02, 6)
q2 = lambda x: np.clip(np.abs(x) / MW, 0, 1.3) ** 2
smile = lambda p: smax(p[1] - (MY + .055 * q2(p[0])), (MY - .19 + .245 * q2(p[0])) - p[1], .02) * .8
mouth = lambda p: smax(skull(p) - .012, smile(p), .012)
teeth = lambda p: smax(smax(skull(p) - .026, smile(p) + .022, .012), (MY - .19 * .42 + .05 * q2(p[0])) - p[1], .02)

# ---------- body ----------
YS = [-.02, .10, .25, .5, .9, 1.5, 2.7]
wide, deep = interp(YS, [.38, .66, .90, 1.00, .95, .90, .92]), interp(YS, [.34, .42, .50, .56, .58, .54, .54])
VEE, PLACKET, HAND, KS = .55, 1.15, .20, .16
def trunk(p, o=0):
    y = np.clip(-p[1], YS[0], YS[-1]); w = wide(y) + o; d = deep(y) + o; n = 2.5
    r = ((A(p[0]) / w) ** n + (A(p[2]) / d) ** n + 1e-9) ** (1 / n)
    return smax((r - 1) * np.minimum(w, d) * .9, p[1] + YS[0] - o, .12)
SW, L1, L2 = 1.22, .85, .85
R = [.235, .24, .215, .19, .145]
S0 = (SW * .66, -.50, 0)
REST = [S0, (SW * .93, -.50 - L1 * .55, -.02), (SW * 1.06, -.50 - L1, -.02), (SW * 1.08, -.50 - L1 - L2 * .55, .10), (SW * 1.02, -.50 - L1 - L2, .26)]
WAVE = [S0, (SW * .98, -.50 - L1 * .42, .05), (SW * .98 + L1 * .42, -.50 - L1 * .62, .16), (SW * .98 + L1 * .52, -.50 - L1 * .62 + L2 * .5, .30), (SW * .98 + L1 * .56, -.50 - L1 * .62 + L2 * .98, .38)]
rows = lambda j: [(*a, b) for a, b in zip(j, R)]
def along(j, n=12):
    q = curve([(*a, 0) for a in j], n)[:, :3]; return q, np.cumsum(np.r_[0, np.linalg.norm(np.diff(q, axis=0), axis=1)])
def cuff(j):
    q, l = along(j); i = np.searchsorted(l, .80); n = q[i + 1] - q[i - 1]; return q[i], n / np.linalg.norm(n)
def upper(q, j, m, o):
    c = curve(rows(j), 6); l = np.cumsum(np.r_[0, np.linalg.norm(np.diff(c[:, :3], axis=0), axis=1)]); c = c[:np.searchsorted(l, .92) + 1]; d = None
    for a, b in zip(c, c[1:]): e = cone(q, a[:3], b[:3], a[3] * m + o, b[3] * m + o); d = e if d is None else np.minimum(d, e)
    return d
off = lambda q, c, n: sum((q[i] - c[i]) * n[i] for i in range(3))
def shirt(right):
    cuts = [(s, j, *cuff(j)) for s, j in ((-1, REST), (1, right))]
    def f(p):
        d = trunk(p)
        for s, j, c, n in cuts: q = [s * p[0], p[1], p[2]]; d = smin(d, smax(upper(q, j, 1.0, .08), off(q, c, n), .03), KS)
        return smax(d, -smax(A(p[0]) - (p[1] + VEE) * .42, -p[2], .02), .02)
    return f
def chest(p): return smin(cone(p, (0, -.45, -.02), (0, .65, .05), .34 * 1.08, .34), smax(trunk(p, -.045), -(p[1] + .9), .05), .12)
def hand(q, d, j, up):
    h = np.array(j[-1]); u = h - np.array(j[-2]); u = u / np.linalg.norm(u); r = HAND; pc = h + u * r * .75
    d = smin(d, ell(q, pc, (r * (.98 if up else .62), r * 1.02, r * (.5 if up else .9))), .08)
    if up:
        for fx, fl in ((-.72, .85), (-.25, 1.08), (.25, 1.05), (.7, .8)):
            a = pc + np.array([fx * r * .85, r * .6, 0]); d = smin(d, cone(q, a, a + np.array([fx * .32 * r, fl * r, .05]), r * .235, r * .21), .035)
        a = pc + np.array([-r * .6, -r * .2, .05]); return smin(d, cone(q, a, a + np.array([-r * .75, r * .55, .1]), r * .27, r * .22), .05)
    a = pc + np.array([-.02, r * .2, r * .6]); d = smin(d, cone(q, a, a + np.array([-r * .25, -r * .8, r * .3]), r * .27, r * .22), .05)
    return smin(d, ell(q, pc + np.array([-.03, -r * .95, r * .12]), (r * .5, r * .75, r * .72)), .1)
def line(p, q, k=.03):
    d = None
    for a, b in zip(q, q[1:]): e = cone(p, a[:3], b[:3], a[3], b[3]); d = e if d is None else smin(d, e, k)
    return d
def limb(s, j):
    c, n = cuff(j)
    def f(p): q = [s * p[0], p[1], p[2]]; return smax(hand(q, line(q, curve(rows(j), 6)), j, False), -(off(q, c, n) + .25), .02)
    return f
# the waving arm in two: the forearm turns about the elbow
CW = curve(rows(WAVE), 6); ELBOW = CW[12]
elbow = lambda p: smax(line(p, CW[:13]), .12 - L(p[0] - S0[0], p[1] - S0[1], p[2] - S0[2]), .02)
fore = lambda p: hand(p, line(p, CW[12:]), WAVE, True)
def hem(s, j):
    c, n = cuff(j)
    def f(p): q = [s * p[0], p[1], p[2]]; a = upper(q, j, 1.0, .092); return smax(smax(a, A(off(q, c, n) + .05) - .055, .03), -(a + .09), .02)
    return f, np.array([s * c[0], c[1], c[2]])
def watch(j, up):
    q, l = along(j); k = np.searchsorted(l, l[-1] - HAND * .55); w = q[k]; u = q[k] - q[k - 1]; u /= np.linalg.norm(u); r0 = R[-1]
    z = np.array([0, 0, 1.]) if up else np.array([.55, 0, 1.]); z -= u * (z @ u); z /= np.linalg.norm(z)
    flat = lambda p, n: (off(p, w, n), L(*[p[i] - w[i] - off(p, w, n) * n[i] for i in range(3)]))
    def strap(p): t, r = flat(p, u); return smax(A(r - r0 - .03) - .03, A(t) - .075, .03)
    def disc(rad, a, b):
        def f(p): t, r = flat(p, z); return smax(r - rad, A(t - (a + b) / 2) - (b - a) / 2, .02)
        return f
    return [('strap', strap, w - .4, w + .4, 560, .014), ('steel', disc(.15, r0, r0 + .09), w - .25, w + .25, 380, .010), ('dial', disc(.12, r0 + .05, r0 + .105), w - .25, w + .25, 260, .009)]
def collar(p):
    z = p[2] + .02; r = L(p[0], z * .96); a = np.arctan2(A(p[0]), z); y = p[1] - .10 * np.clip(-z, -1, 1)
    d = A(r - (.385 + .85 * np.clip(.16 - y, 0, 1))) * .85 - .035
    d = smax(smax(d, y - .16, .05), ((-.10 - .24 * np.exp(-((a - .52) / .34) ** 2)) - y) * .8, .04)
    return smax(d, (.05 + np.clip(.16 - y, 0, 1) * .62 - a) * .385, .04)
placket = lambda p: smax(smax(trunk(p, .028), -trunk(p, -.02), .01), smax(smax(A(p[0]) - .085, A(p[1] + (VEE + PLACKET) / 2 - .05) - (PLACKET - VEE) / 2 - .05, .03), -p[2], .02), .02)
def button(y):
    z = zat(0, -y, lambda p: trunk([np.asarray(q, float) for q in p]) - .028)
    return ('button', lambda p: ell(p, (0, -y, z), (.036, .036, .022)), (-.06, -y - .06, z - .05), (.06, -y + .06, z + .05), 120, .006)

def arm(s, j):
    a = np.array(j); lo, hi = a.min(0) - .5, a.max(0) + .5
    h, c = hem(s, j)
    return [('skin', limb(s, j), (lo[0] if s > 0 else -hi[0], lo[1], lo[2]), (hi[0] if s > 0 else -lo[0], hi[1], hi[2]), 1000, .02), ('trim', h, c - .5, c + .5, 700, .014)]
X = 3.0
def torso(j): return ('shirt', shirt(j), (-X + .6, -2.65, -.9), (X - .6, .2, 1.0), 3400, .024)
FILES = {
  'base': dict(
    head=[('skin', face, (-1.35, -1.3, -1.15), (1.35, 1.35, 1.35), 3600, .018), ('hair', hair, (-1.5, -.9, -1.5), (1.5, 1.95, 1.5), 6600, .015),
      ('beard', beard, (-1.2, -1.3, -.2), (1.2, .4, 1.3), 2600, .014), ('stache', both(STACHE), (-.45, -.65, .4), (.45, -.25, 1.4), 340, .012), ('hair', both(BROW), (-.8, .2, .4), (.8, .6, 1.4), 640, .012),
      ('maw', mouth, (-.4, -.85, .5), (.4, -.35, 1.3), 260, .010), ('white', teeth, (-.4, -.75, .5), (.4, -.35, 1.3), 220, .009)],
    body=[('skin', chest, (-.95, -1.0, -.7), (.95, .75, .8), 900, .024), ('trim', collar, (-1.0, -.6, -.9), (1.0, .35, 1.0), 2200, .016), ('trim', placket, (-.15, -1.25, .2), (.15, -.4, .9), 260, .012), button(VEE + .16), button(PLACKET - .14), *arm(-1, REST)]),
  'stand': dict(body=[torso(REST), *arm(1, REST), *watch(REST, False)]),
  'wave': dict(body=[torso(WAVE), ('skin', elbow, (.5, -1.4, -.4), (1.9, -.2, .6), 500, .02), ('trim', hem(1, WAVE)[0], hem(1, WAVE)[1] - .5, hem(1, WAVE)[1] + .5, 700, .014)],
    arm=[('skin', fore, (1.1, -1.35, -.2), (2.2, .7, .9), 1700, .016), *watch(WAVE, True)]),
}

# ---------- packing ----------
GRID = 900
def pack(V, N, F):
    """points in the order of first use; every number as its step from the last one, in as few bytes as it needs"""
    order, seen = [], {}
    # neighbours after each other, so the steps stay small
    F = F[np.argsort((V[F].mean(1) * [1, 6, 1]).round(1) @ [1, 100, .01], kind='stable')]
    idx = []
    for i in F.ravel():
        if i not in seen: seen[i] = len(order); order.append(i)
        idx.append(len(order) - 1 - seen[i])
    Q = np.round(V[order] * GRID).astype(int); D = np.diff(np.vstack([[0, 0, 0], Q]), axis=0)
    out = bytearray()
    def num(n):
        while n > 127: out.append(n & 127 | 128); n >>= 7
        out.append(n)
    # an index is the distance back from the newest point; a new point is written as 0 and the counter moves on
    new = -1; seq = []
    for i in F.ravel():
        k = seen[i]
        if k > new: seq.append(0); new = k
        else: seq.append(new - k + 1)
    for n in seq: num(n)
    for d in D.ravel(): num(int(d) * 2 if d >= 0 else -int(d) * 2 - 1)
    n = N[order]; n = n / np.abs(n).sum(1, keepdims=True); o = n[:, :2].copy(); b = n[:, 2] < 0
    o[b] = (1 - np.abs(n[b][:, ::-1][:, 1:])) * np.where(n[b][:, :2] >= 0, 1, -1)
    out += np.clip(np.round(o * 127), -127, 127).astype('i1').tobytes()
    return len(order), len(F), base64.b64encode(bytes(out)).decode()

def make(job):
    name, group, k = job; col, f, lo, hi, want, cell = FILES[name][group][k]
    V, N, F = simple(f, lo, hi, want, cell, 2.4 if f is hair else 1.2, hid=face if group == 'head' and f is not face else None); n, t, s = pack(V, N, F)
    return name, dict(c=col, g=group, n=n, t=t, d=s)

if __name__ == '__main__':
    out = sys.argv[1]; jobs = [(a, g, k) for a in FILES for g in FILES[a] for k in range(len(FILES[a][g]))]
    with ProcessPoolExecutor() as ex: got = list(ex.map(make, jobs))
    print('eye', round(zat(.345, .03), 4), 'elbow', ELBOW.round(4).tolist())
    for a in FILES:
        parts = [p for n, p in got if n == a]
        with open(f'{out}/{a}.ts', 'w') as h:
            h.write('/** Made by scripts/cartoon/bake.py; change it there. See toon.ts for how it is read. */\nexport default [\n' + ''.join('  ' + json.dumps(p).replace('"c"', 'c').replace('"g"', 'g').replace('"n"', 'n').replace('"t"', 't').replace('"d"', 'd') + ',\n' for p in parts) + '] as const;\n')
        print(a, sum(p['t'] for p in parts), 'triangles', sum(len(p['d']) for p in parts) // 1024, 'KB', [(p['c'], p['t']) for p in parts])
