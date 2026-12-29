#!/usr/bin/env python3
# Toshkent markazi xaritasi: OpenStreetMap ma'lumotidan o'yin xaritasini yig'adi.
# Ishlatish: [XARITA_ESKI=eski.json] python3 xarita.py <tashkent.json> <center.json> <chiqish papkasi>   (to'liq yo'l: HOLAT.md, «Toshkent xaritasini yangilash»)
# Kirish: OSM (Geofabrik, ODbL) dan olingan JSON. Chiqish: xarita.bin (siqilgan), xarita.json (tekshirish uchun).
# Birlik: metr, x sharqqa, z janubga; koordinatalar 0,1 m gacha yaxlitlanadi.
import sys, os, json, math, collections, struct, zlib
import numpy as np
from shapely.geometry import LineString, Polygon, MultiPolygon, Point, box
from shapely.ops import unary_union, substring
from shapely.strtree import STRtree
from shapely import set_precision, make_valid
from shapely.prepared import prep

SRC, CEN, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
TILE = 200.0
R0 = (-2700.0, -2800.0, 2560.0, 2640.0)          # the playable rectangle
M = 170.0                                        # scenery outside it
R1 = (R0[0]-M, R0[1]-M, R0[2]+M, R0[3]+M)
Q0, Q1 = [R0], [R1]                              # the same as lists: a part of the city need not be one rectangle
if os.environ.get("HUDUD"):                      # HUDUD=chilonzor.json: another part of the city, "keng" in that file is {"qism": [[x0, z0, x1, z1], ...], "tashqi": [...]} (qoshish.py joins it to the map)
    q = json.load(open(os.environ["HUDUD"], encoding="utf8"))["keng"]; Q0, Q1 = [tuple(map(float, a)) for a in q["qism"]], [tuple(map(float, a)) for a in q["tashqi"]]
    R0, R1 = [(min(a[0] for a in l), min(a[1] for a in l), max(a[2] for a in l), max(a[3] for a in l)) for l in (Q0, Q1)]
in0 = lambda x, z, m=0: any(q[0]+m < x < q[2]-m and q[1]+m < z < q[3]-m for q in Q0)
in1 = lambda x, z, m=0: any(q[0]+m < x < q[2]-m and q[1]+m < z < q[3]-m for q in Q1)
d = json.load(open(SRC, encoding="utf8")); cen = json.load(open(CEN, encoding="utf8"))
P = lambda a: np.array(a, float).reshape(-1, 2)/10
polys = lambda g: [] if g.is_empty else [g] if g.geom_type == "Polygon" else [p for q in getattr(g, "geoms", []) for p in polys(q)]
names = d["names"]
log = lambda *a: print(*a, flush=True)

# ---------------------------------------------------------------- 1. the road graph
g = d["graph"]; N = [tuple(q) for q in P(g["nodes"])]; main = g["main"]; sig = {a: c for a, c in g["signals"]}
E = []
for e in g["edges"]:
    p = P(e[11])
    if not main[e[0]]: continue
    if not any(((p[:, 0] > q[0]) & (p[:, 0] < q[2]) & (p[:, 1] > q[1]) & (p[:, 1] < q[3])).any() for q in Q1): continue
    E.append(dict(a=e[0], b=e[1], o=e[2], lf=e[3], lb=e[4], w=e[5]/10, v=round(e[6]*3.6), c=e[7], n=e[8], mj=e[9], p=p))
inc = collections.defaultdict(list)
def reinc():
    inc.clear()
    for i, e in enumerate(E):
        if e: inc[e["a"]].append(i); inc[e["b"]].append(i)
reinc()
for n in list(inc):                               # ways that were split only because a tag changed
    l = inc[n]
    if len(l) != 2 or n in sig or l[0] == l[1]: continue
    e, f = E[l[0]], E[l[1]]
    if any(e[k] != f[k] for k in ("o", "c", "lf", "lb", "n")) or abs(e["w"]-f["w"]) > .6: continue
    if e["o"]:
        if e["b"] != n: e, f = f, e
        if e["b"] != n or f["a"] != n: continue
        p = np.vstack([e["p"], f["p"][1:]]); a, b = e["a"], f["b"]
    else:
        ep = e["p"] if e["b"] == n else e["p"][::-1]; fp = f["p"] if f["a"] == n else f["p"][::-1]
        a = e["a"] if e["b"] == n else e["b"]; b = f["b"] if f["a"] == n else f["a"]; p = np.vstack([ep, fp[1:]])
    if a == b: continue
    i, j = l; E[i] = dict(e, a=a, b=b, p=p); E[j] = None
    for x in (a, b): inc[x] = [k for k in inc[x] if k not in (i, j)]+[i]
    inc[n] = []
E = [e for e in E if e]
def fin(e): e["ls"] = LineString(e["p"]); e["len"] = e["ls"].length; return e
for e in E: fin(e)
reinc(); log("edges", len(E))

# ---------------------------------------------------------------- 2. flyovers and underpasses
br = [(LineString(P(r["p"])), r) for r in d["roads"] if r["b"] and r["t"] <= 2]
def isbridge(e, x, y):
    pt = Point(x, y)
    for l, r in br:
        if l.distance(pt) < 1.5:
            s = l.project(pt); a = l.interpolate(max(0, s-3)); b = l.interpolate(min(l.length, s+3)); s = e["ls"].project(pt); c = e["ls"].interpolate(max(0, s-3)); q = e["ls"].interpolate(min(e["len"], s+3))
            v = np.array([b.x-a.x, b.y-a.y]); u = np.array([q.x-c.x, q.y-c.y])
            if abs(v@u)/(np.linalg.norm(v)*np.linalg.norm(u)+1e-9) > .95: return True
    return False
def room(i, end, seen):
    n = E[i]["a"] if end == 0 else E[i]["b"]; l = [k for k in inc[n] if k not in seen]
    if len(inc[n]) != 2 or not l: return 0
    j = l[0]; seen.add(j); return E[j]["len"]+room(j, 1 if E[j]["a"] == n else 0, seen)
tr = STRtree([e["ls"] for e in E]); X = []
for i, e in enumerate(E):
    for j in tr.query(e["ls"], predicate="crosses"):
        j = int(j)
        if j <= i: continue
        f = E[j]; it = e["ls"].intersection(f["ls"])
        for pt in (it.geoms if hasattr(it, "geoms") else [it]):
            if pt.geom_type != "Point": continue
            if min(math.hypot(pt.x-N[k][0], pt.y-N[k][1]) for k in (e["a"], e["b"], f["a"], f["b"])) < .6: continue
            X.append((i, j, pt.x, pt.y))
sep = collections.defaultdict(list); drop = set(); flat = []
for i, j, x, y in X:
    e, f = E[i], E[j]; p = Point(x, y); si, sj = e["ls"].project(p), f["ls"].project(p); bi, bj = isbridge(e, x, y), isbridge(f, x, y)
    di = min(si+room(i, 0, {i}), e["len"]-si+room(i, 1, {i})); dj = min(sj+room(j, 0, {j}), f["len"]-sj+room(j, 1, {j}))
    k = i if bi and not bj else j if bj and not bi else (i if di > dj else j); o = j if k == i else i
    if E[k]["n"] < 0 and E[k]["c"] >= 1: drop.add(k); continue      # a nameless lane under a junction: no traffic on it
    sep[k].append((si if k == i else sj, E[o]["w"]/2, bi or bj, o, x, y, sj if k == i else si))
prof = {}                                         # edge -> (lo, hi, ramp length, height)
for k, l in sorted(sep.items()):
    e = E[k]; lo = min(s-w for s, w, *_ in l)-5; hi = max(s+w for s, w, *_ in l)+5; up = any(q[2] for q in l)
    rl, rr = lo+room(k, 0, {k}), e["len"]-hi+room(k, 1, {k}); inside = in0(l[0][4], l[0][5], 40)
    if rl < 70 or rr < 70 or not inside:
        flat += [(k, q[0], q[3], q[6], q[4], q[5]) for q in l]; continue
    L = min(98, rl-6, rr-6); H = 5.7 if up else -5.5; prof[k] = (lo, hi, L, H); log(" ", "ko'prik" if up else "yer osti", names[e["n"]] if e["n"] >= 0 else "-", "x %.0f z %.0f" % l[0][4:6], "lo %.0f hi %.0f ramp %.0f" % (lo, hi, L))
    for end in (0, 1):                            # carry the ramp on into the next piece of the same road
        i, en = k, end; a, b = lo, hi
        while True:
            need = L-a if en == 0 else L-(E[i]["len"]-b)
            if need <= 0: break
            n = E[i]["a"] if en == 0 else E[i]["b"]; q = [t for t in inc[n] if t != i]
            if len(q) != 1: break
            j = q[0]; f = E[j]; fwd = f["b"] == n if en == 0 else f["a"] == n
            if not fwd: break
            if en == 0: a, b = a+f["len"], b+f["len"]
            else: a, b = a-E[i]["len"], b-E[i]["len"]
            prof[j] = (a, b, L, H); i = j
smooth = lambda t: (lambda q: q*q*(3-2*q))(max(0., min(1., t)))
def height(k, s):
    if k not in prof: return 0.
    lo, hi, L, H = prof[k]; return H*(smooth((s-lo+L)/L) if s < lo else smooth((hi+L-s)/L) if s > hi else 1.)
# crossings that stay on the ground: give both roads a common node there
cut = collections.defaultdict(list); extra = []
for k, s, o, so, x, y in flat:
    if k in prof or o in prof or k in drop or o in drop: continue
    n = len(N); N.append((x, y)); cut[k].append((s, n)); cut[o].append((so, n)); extra.append(n)
for k, l in cut.items():
    e = E[k]; l = sorted(l); prev, pn = 0., e["a"]
    for s, n in l+[(e["len"], e["b"])]:
        if s-prev > .3:
            q = np.array(substring(e["ls"], prev, s).coords); E.append(fin(dict(e, a=pn, b=n, p=q)))
        prev, pn = s, n
    E[k] = None
ren = {}; E2 = []
for i, e in enumerate(E):
    if e: ren[i] = len(E2); E2.append(e)
E = E2; prof = {ren[k]: v for k, v in prof.items() if k in ren}; drop = {ren[k] for k in drop if k in ren}; reinc()
for n in extra: sig.setdefault(n, 900+len(sig))
log("edges", len(E), "separated", len(prof), "level crossings added", len(extra))

# ---------------------------------------------------------------- 3. road surface on the ground, kerb line, ground pieces
HK = .3                                           # below this height a ramp still counts as ground level
B1 = unary_union([box(*q) for q in Q1]); rib = []; low = []; high = []
for i, e in enumerate(E):
    if e["c"] > 1: continue
    if i in prof:
        lo, hi, L, H = prof[i]; ss = np.arange(0, e["len"]+.01, 1.); hs = np.array([abs(height(i, s)) for s in ss]); on = hs > HK
        k = 0
        while k < len(ss):
            j = k
            while j+1 < len(ss) and on[j+1] == on[k]: j += 1
            a, b = ss[k], min(e["len"], ss[j]+1 if j+1 < len(ss) else e["len"])
            if b-a > .5:
                r = substring(e["ls"], a, b)
                if not on[k]: rib.append(r.buffer(e["w"]/2, quad_segs=3))
                elif H < 0:
                    # an open ramp cuts the ground, the covered part does not
                    for u, v in ((max(a, lo-L), min(b, lo)), (max(a, hi), min(b, hi+L))):
                        if v-u > .5: low.append(substring(e["ls"], u, v).buffer(e["w"]/2+.35, cap_style="flat"))
            k = j+1
        continue
    rib.append(e["ls"].buffer(e["w"]/2, quad_segs=3))
U = unary_union(rib); U = U.buffer(.6, quad_segs=2).buffer(-.6, quad_segs=2)
disc = []
for n, l in inc.items():
    l = [i for i in l if E[i]["c"] <= 1 and i not in prof]
    if len(l) >= 3: disc.append(Point(N[n]).buffer(max(E[i]["w"]/2 for i in l)+7.5, quad_segs=4))
F = U.buffer(5.5, quad_segs=3).buffer(-5.5, quad_segs=3).intersection(unary_union(disc))
U = unary_union([U, F]).buffer(.05).buffer(-.05)
TR = unary_union(low) if low else Polygon()
U = unary_union([Polygon(p.exterior, [h for h in p.interiors if abs(Polygon(h).area) > 14]) for p in polys(U) if p.area > 30]).simplify(.1).difference(TR)
water = []
for q in d["water"]:
    p = make_valid(Polygon(P(q["p"]), [P(h) for h in q.get("ho", [])])); water.append(p)
for q in d["waterways"]:
    if q["w"] >= 40: water.append(LineString(P(q["p"])).buffer(q["w"]/20, quad_segs=2, cap_style="flat"))
W0 = unary_union([w.buffer(0) for w in water]).intersection(B1)
big = [p for p in polys(W0.buffer(.4).buffer(-.4)) if p.area > 420]; pools = [p for p in polys(W0) if p.area <= 420 and p.area > 6]
W = unary_union(big).simplify(.4).difference(U.buffer(1.2)).difference(TR.buffer(1)); W = unary_union([p for p in polys(W) if p.area > 60])
hole = unary_union([U, TR, W])
G = B1.difference(hole); log("ground", len(polys(G)), "water", len(polys(W)), "pools", len(pools))
tx0, tz0 = math.floor(R1[0]/TILE), math.floor(R1[1]/TILE); tx1, tz1 = math.ceil(R1[2]/TILE), math.ceil(R1[3]/TILE)
gtree = STRtree(polys(G)); gp = polys(G); utree_p = polys(U); utree = STRtree(utree_p); wp = polys(W); wtree = STRtree(wp) if wp else None
def snap(p):
    q = set_precision(p, .1); return [Polygon(a.exterior, [h for h in a.interiors if abs(Polygon(h).area) > .8]) for a in polys(q) if a.area > 1.2]
tiles = {}
for tz in range(tz0, tz1):
    for tx in range(tx0, tx1):
        b = box(tx*TILE, tz*TILE, (tx+1)*TILE, (tz+1)*TILE).intersection(B1); gr = []
        for i in gtree.query(b): gr += snap(gp[i].intersection(b))
        t = dict(g=gr, r=[], w=[], has=False)
        a = unary_union([utree_p[i].intersection(b) for i in utree.query(b)]) if len(utree.query(b)) else Polygon(); t["has"] = a.area > 2
        ww = [wp[i].intersection(b) for i in wtree.query(b)] if wtree is not None else []; ww = [p for q in ww for p in polys(q) if p.area > 2]
        if ww: t["w"] = [q for p in ww for q in snap(p)]
        if t["has"] and (ww or TR.intersects(b)): t["r"] = [q for p in polys(a) for q in snap(p)]   # here the asphalt cannot simply be a full square
        tiles[tx, tz] = t
nv = lambda l: sum(len(p.exterior.coords)-1+sum(len(h.coords)-1 for h in p.interiors) for p in l)
log("tiles", len(tiles), "ground verts", sum(nv(t["g"]) for t in tiles.values()), "road verts", sum(nv(t["r"]) for t in tiles.values()), "water verts", sum(nv(t["w"]) for t in tiles.values()))
exec(open(__file__.replace("xarita.py", "xarita2.py"), encoding="utf8").read())
