# Bog'iston tumani xaritasini Toshkent xaritasi bilan bir xil ko'rinishda yozadi (shxarita.js ochadi). Kirish: bogiston.mjs ning JSON'i.
# Yo'llar to'g'ri chiziqli; blok burchaklari yumaloqlanadi, suv va yo'llar yerdan ayiriladi, hammasi 200 metrlik bo'laklarga kesiladi.
import json, math, sys
import shapely
from shapely.geometry import Polygon, LineString, Point, box
from shapely.ops import unary_union
sys.path.insert(0, __file__.rsplit("/", 1)[0]); import xbin
D = json.load(sys.stdin); OUT = sys.argv[1]; T = 200; T0 = -2; N = 4; R = [T0*T, T0*T, (T0+N)*T, (T0+N)*T]
dm = lambda v: int(round(v*10)); P = lambda a: [(a[i], a[i+1]) for i in range(0, len(a), 2)]
polys = lambda g: [] if g.is_empty else [g] if g.geom_type == "Polygon" else [q for q in getattr(g, "geoms", []) if q.geom_type == "Polygon"]
main = [r for r in D["yol"] if not r["lane"]]; lane = [r for r in D["yol"] if r["lane"]]
def strip(r, e0=0, e1=0):
    (x0, z0), (x1, z1) = r["a"], r["b"]; l = math.hypot(x1-x0, z1-z0); u, v = (x1-x0)/l, (z1-z0)/l; h = r["hw"]
    return Polygon([(x0-u*e0-v*h, z0-v*e0+u*h), (x1+u*e1-v*h, z1+v*e1+u*h), (x1+u*e1+v*h, z1+v*e1-u*h), (x0-u*e0+v*h, z0-v*e0-u*h)])
def on(r, p, m=.5): return LineString([r["a"], r["b"]]).distance(Point(p)) < m
# ---- the carriageway: a road that ends in nothing goes on to the edge of the map
def ends(r):
    out = []
    for p, q in ((r["a"], r["b"]), (r["b"], r["a"])):
        met = any(o is not r and on(o, p, o["hw"]+.5) for o in D["yol"]); d = 0
        if not met and not r["lane"]:
            u = (p[0]-q[0]) or 0, (p[1]-q[1]) or 0; l = math.hypot(*u); u = u[0]/l, u[1]/l
            d = min([abs((R[2] if c > 0 else R[0])-v) for c, v in zip(u, p) if abs(c) > .5])+30 if abs(p[0]) > 270 or abs(p[1]) > 238 else 8      # to the edge, or a turning place
        elif not met: d = 3
        elif not r["lane"] and not any(o is not r and not o["lane"] and on(o, p, .5) and all(math.hypot(p[0]-e[0], p[1]-e[1]) > 1 for e in (o["a"], o["b"])) for o in main): d = 8 # an L corner is a full square
        out.append(d)
    return out
Um = unary_union([strip(r, *ends(r)) for r in main]); Um = Um.buffer(-5, quad_segs=5).buffer(5, quad_segs=5).buffer(6, quad_segs=5).buffer(-6, quad_segs=5)
U = Um.union(unary_union([strip(r, *ends(r)) for r in lane])); U = U.buffer(3.2, quad_segs=4).buffer(-3.2, quad_segs=4)
dry = unary_union([box(k["x"]-k["a"], k["z"]-k["b"], k["x"]+k["a"], k["z"]+k["b"]) for k in D["koprik"]]); W = unary_union([Polygon(P(s)) for s in D["suv"]]).difference(dry); U = U.difference(W).simplify(.03)
LAND = box(*R).difference(U).difference(W)
# kind of ground: 0 town grass, 1 thinner grass, 2 bare yards
MAH = [(-152, 26, -52, 136), (-52, 76, 52, 136), (52, 52, 168, 136), (108, 8, 168, 76), (-276, 8, -164, 260), (-276, -110, -164, -8), (208, 8, 362, 250), (208, -250, 362, -8), (-276, -272, 200, -212), (-276, 140, 200, 272)]
def kind(p):
    q = p.representative_point(); return 2 if p.area < 45000 and any(a <= q.x <= c and b <= q.y <= d for a, b, c, d in MAH) else 0 if abs(q.x) < 185 and -112 < q.y < 90 else 1
# ---- tiles
M = xbin.Map(); M.tiles = {}; M.order = ["yer", "bino", "binot", "binop", "maydon", "yolak", "tugun", "yol", "yolp", "chor", "zebra", "piyoda", "piyodap", "bekat", "joy"]; M.names = [r["id"] for r in D["yol"]]
def ring(c, ox, oz, first=(0, 0)):
    o = []; x, z = first
    for a, b in c: a, b = dm(a-ox), dm(b-oz); o += [a-x, b-z]; x, z = a, b
    return o
def poly(p, ox, oz):
    p = shapely.geometry.polygon.orient(p, 1.); rs = [list(r.coords)[:-1] for r in [p.exterior]+list(p.interiors)]; o = [len(rs)]
    for c in rs: o += [len(c)]+ring(c, ox, oz)
    return o
B = [dict(q, a=shapely.geometry.polygon.orient(Polygon(P(q["p"])), 1.)) for q in D["bino"]]; land = [(g, kind(g)) for g in polys(LAND)]   # a block is one piece of land between roads and water: its kind is the same in all its tiles
for tz in range(T0, T0+N):
    for tx in range(T0, T0+N):
        ox, oz = tx*T, tz*T; b = box(ox, oz, ox+T, oz+T); t = xbin.Map(); g = [(q, k) for p, k in land for q in polys(p.intersection(b)) if q.area > .5]; r = [q for q in polys(U.buffer(.35).intersection(b)) if q.area > .5]; w = [q for q in polys(W.intersection(b)) if q.area > .5]
        t.yer = [1 if r else 0, len(g)]
        for q, k in g: t.yer += [k]+poly(q, ox, oz)
        t.yer += [len(r)]
        for q in r: t.yer += poly(q, ox, oz)
        t.yer += [len(w)]
        for q in w: t.yer += poly(q, ox, oz)
        t.may = [0]; l = []
        for k, wd, p in D["yolak"]:
            q = LineString(P(p)).intersection(box(ox-5, oz-5, ox+T+5, oz+T+5))
            for u in (q.geoms if hasattr(q, "geoms") else [q]):
                if u.geom_type == "LineString" and u.length > .8: c = list(u.coords); l += [k, round(wd*5), len(c)]+ring(c, ox, oz)
        t.yol = [sum(1 for k, wd, p in D["yolak"] for u in (lambda q: q.geoms if hasattr(q, "geoms") else [q])(LineString(P(p)).intersection(box(ox-5, oz-5, ox+T+5, oz+T+5))) if u.geom_type == "LineString" and u.length > .8)]+l
        mine = [q for q in B if ox <= q["a"].centroid.x < ox+T and oz <= q["a"].centroid.y < oz+T]; t.nb = len(mine); t.bt = []; t.bp = []; last = (0, 0)
        for q in mine: c = list(q["a"].exterior.coords)[:-1]; t.bt += [q["k"] | q["s"] << 4, max(4, round(q["h"]*2)), 0, 0, 0]; t.bp += ring(c[:3], ox, oz, last); last = (dm(c[0][0]-ox), dm(c[0][1]-oz))
        M.tiles[tx, tz] = t
# ---- the graph: main roads are cut only where they meet main roads, mahalla streets where they meet main roads
nid = {}; NODE = []
def node(p):
    k = (dm(p[0]), dm(p[1]))
    if k not in nid: nid[k] = len(NODE); NODE.append(k)
    return nid[k]
E = []; lit = {tuple(dm(v) for v in c) for c in D["chiroq"]}
def cuts(r, others):
    (x0, z0), (x1, z1) = r["a"], r["b"]; L = math.hypot(x1-x0, z1-z0); s = {0.: None, L: None}
    for o in others:
        q = LineString([r["a"], r["b"]]).intersection(LineString([o["a"], o["b"]]))
        if q.geom_type == "Point": d = math.hypot(q.x-x0, q.y-z0); s[min(s, key=lambda v: abs(v-d)) if min(abs(v-d) for v in s) < 1 else d] = o
    return L, sorted(s.items())
for i, r in enumerate(D["yol"]):
    L, S = cuts(r, [o for o in main if o is not r]+([o for o in lane if o is not r and any(on(r, e) and min(math.hypot(e[0]-q[0], e[1]-q[1]) for q in (r["a"], r["b"])) < 1 for e in (r["a"], r["b"]) if on(o, e))] if r["lane"] else [])); (x0, z0), (x1, z1) = r["a"], r["b"]; u, v = (x1-x0)/L, (z1-z0)/L
    for (s0, o0), (s1, o1) in zip(S, S[1:]):
        a, b = node((x0+u*s0, z0+v*s0)), node((x0+u*s1, z0+v*s1)); ca, cb = [(o["hw"]+(0 if not r["lane"] else .5)) if o else 0 for o in (o0, o1)]; za, zb = [int(not r["lane"] and NODE[n] in lit) for n in (a, b)]
        e = xbin.Map(); e.a, e.b, e.lf, e.lb, e.w, e.v, e.n, e.ca, e.cb = a, b, 1 if r["lane"] else 2, 1 if r["lane"] else 2, 64 if r["lane"] else 160, 30 if r["lane"] else 60, i, dm(ca), dm(cb); e.f = 1 << 1 | za << 5 | zb << 6; e.p = [NODE[a], NODE[b]]; e.prof = None; e.len = s1-s0; e.r = r["id"]; e.lane = r["lane"]; E.append(e)
deg = {}
for e in E: deg.setdefault(e.a, []).append(e); deg.setdefault(e.b, []).append(e)
M.C = []; cof = {}
for n, k in enumerate(NODE):
    if len(deg[n]) >= 3 or k in lit: cof[n] = len(M.C); M.C.append(int(k in lit))
M.N = [(x, z, cof.get(n, -1)) for n, (x, z) in enumerate(NODE)]; M.E = E; M.mid = []; M.W = []; M.L = []; M.tie = []; M.lines = []; M.places = []; M.Z = []; M.stops = []
for i, e in enumerate(E):
    if e.f >> 5 & 1: M.Z.append((i, e.ca+38, 0))
    if e.f >> 6 & 1: M.Z.append((i, dm(e.len)-e.cb-38, 0))
for x, z, rid, nx, nz in D["bekat"]:
    for i, e in enumerate(E):
        if e.r != rid: continue
        a, b = NODE[e.a], NODE[e.b]; u, v = (b[0]-a[0])/10/e.len, (b[1]-a[1])/10/e.len; s = (x-a[0]/10)*u+(z-a[1]/10)*v
        if 0 <= s <= e.len: M.stops.append((i, dm(s), 1 if -v*nx+u*nz > 0 else -1)); break
hd = dict(v=1, plitka=T, tx0=T0, tz0=T0, nx=N, nz=N, chegara=R, tashqi=R, manba="Bog'iston tumani: o'yin uchun o'ylab topilgan")
n = xbin.save(M, OUT, hd); print("bogiston.bin", n, "bayt; bino", len(B), "yo'l", len(E), "chorraha", len(M.C), "zebra", len(M.Z), "bekat", len(M.stops), "blok", len(land), file=sys.stderr)
