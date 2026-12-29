#!/usr/bin/env python3
# Xaritaga yangi hudud qo'shadi: hozirgi xarita.bin o'zgarmaydi, uning yoniga boshqa xarita.bin ning bir qismi ulanadi.
# Ishlatish: python3 qoshish.py <hozirgi xarita.bin> <yangi hudud xarita.bin> <hudud.json> <chiqish xarita.bin>
#   hudud.json (masalan, chilonzor.json): "bolak": [[x0, z0, x1, z1], ...] yangi fayldan olinadigan 200 m li bo'laklar, "qism": yangi o'ynaladigan to'rtburchaklar, "yo'nalish": markaz bilan avtobus bog'laydigan ko'cha nomi
# Ikkala fayl chegarada bir-birini qoplashi kerak (yangi hudud choki bo'ylab kamida 400 m ortiq olinadi): chokdan o'tgan ko'chalar yangi fayldan, uchlari koordinata bo'yicha ulanadi.
import sys, json, math, heapq, collections
from xbin import load, save, Map
C, X, H = load(sys.argv[1]), load(sys.argv[2]), json.load(open(sys.argv[3])); T = C.hd["plitka"]
EXT = {(tx, tz) for r in H["bolak"] for tx in range(int(r[0]//T), int(r[2]//T)) for tz in range(int(r[1]//T), int(r[3]//T))}
new = lambda x, z: (int(x//(T*10)), int(z//(T*10))) in EXT                    # decimetres
Q0 = C.hd.get("qism") or [C.hd["chegara"]]; QN = H["qism"]
in0 = lambda x, z, l=None, m=0: any(q[0]+m < x/10 < q[2]-m and q[1]+m < z/10 < q[3]-m for q in (l or Q0+QN))
d2 = lambda a, b: math.hypot(a[0]-b[0], a[1]-b[1])
def prep(M):
    M.inc = collections.defaultdict(list); M.cl = collections.defaultdict(list)
    for e in M.E: M.inc[e.a].append(e.i); M.inc[e.b].append(e.i)
    for i, (x, z, c) in enumerate(M.N):
        if c >= 0: M.cl[c].append(i)
    M.own = {c: new(sum(M.N[i][0] for i in l)/len(l), sum(M.N[i][1] for i in l)/len(l)) for c, l in M.cl.items()}      # a junction belongs to one side as a whole
    M.o = [M.own[c] if c >= 0 else new(x, z) for x, z, c in M.N]
prep(C); prep(X)
# ---- which roads come from where: everything that touches the new part comes from the new file
kX = {e.i for e in X.E if X.o[e.a] or X.o[e.b]}; go = True
while go:                                         # a road cut in two only because a tag changed: go on to the next junction
    go = False
    for i in list(kX):
        e = X.E[i]
        for n in (e.a, e.b):
            if not X.o[n] and X.N[n][2] < 0 and len(X.inc[n]) == 2:
                for j in X.inc[n]:
                    if j not in kX: kX.add(j); go = True
kC = {e.i for e in C.E if not (C.o[e.a] or C.o[e.b])}
grid = collections.defaultdict(list)
for i, (x, z, c) in enumerate(C.N): grid[x//50, z//50].append(i)
def same(x, z, lim=12):
    b = [(d2((x, z), C.N[i]), i) for u in (-1, 0, 1) for v in (-1, 0, 1) for i in grid[x//50+u, z//50+v]]; b = [q for q in b if q[0] <= lim]; return min(b)[1] if b else None
R = Map(); R.names = list(C.names); R.order = C.order; nC, nX, cC, cX, eC, eX = {}, {}, {}, {}, {}, {}
class Joy(list):
    """numbers of the old file stay as they are (the look of streets, the phases of the lights hang on them); the new ones fill the gaps and go on after them"""
    def __init__(s, n, taken): super().__init__([None]*n); s.free = [i for i in range(n-1, -1, -1) if i not in taken]
    def put(s, v, i=None):
        if i is None: i = s.free.pop() if s.free else len(s)
        if i == len(s): s.append(v)
        else: s[i] = v
        return i
    def close(s):
        """gaps that are left over at the end"""
        assert not s.free, ("bo'sh joy qoldi", len(s.free)); return s
nk = {n for i in kC for n in (C.E[i].a, C.E[i].b)}; R.N, R.E, R.C = Joy(len(C.N), nk), Joy(len(C.E), kC), Joy(len(C.C), {C.N[n][2] for n in nk})
def node(M, n):
    t = nC if M is C else nX
    if n in t: return t[n]
    x, z, c = M.N[n]
    if M is X and not X.o[n]:                     # the old side of the seam: the junction is already there
        m = same(x, z)
        if m is not None and not C.o[m]: t[n] = node(C, m); joined.append((n, m)); return t[n]
        c = -1
    if c >= 0:
        k = cC if M is C else cX
        if c not in k: k[c] = R.C.put(M.C[c], c if M is C else None)
        c = k[c]
    t[n] = R.N.put((x, z, c), n if M is C else None); return t[n]
nm = {}; joined = []
def name(n):
    if n < 0: return -1
    s = X.names[n]
    if s not in nm: nm[s] = R.names.index(s) if s in R.names else len(R.names); (R.names.append(s) if nm[s] == len(R.names) else None)
    return nm[s]
for M, k, em in ((C, kC, eC), (X, kX, eX)):
    for i in sorted(k):
        e = M.E[i]; q = Map(); q.__dict__.update(e.__dict__); q.a, q.b = node(M, e.a), node(M, e.b); q.i = em[i] = R.E.put(q, i if M is C else None); q.src = M is X; q.p = [R.N[q.a][:2]]+e.p[1:-1]+[R.N[q.b][:2]]
        if M is X: q.n = name(e.n)
for l in (R.N, R.E, R.C): l.close()
print("ko'chalar: hozirgi", len(kC), "/", len(C.E), "yangi", len(kX), "/", len(X.E), "ulangan uchlar", len(joined))
# every junction on the seam has to have as many roads as in the file it came from
prep_inc = collections.defaultdict(list)
for e in R.E: prep_inc[e.a].append(e.i); prep_inc[e.b].append(e.i)
R.inc = prep_inc; bad = [(C.N[m][0]/10, C.N[m][1]/10, len(C.inc[m]), len(R.inc[nC[m]])) for n, m in joined if C.N[m][2] >= 0 and len(C.inc[m]) != len(R.inc[nC[m]])]
print("chokdagi chorrahalarda yetishmagan ko'cha:", bad)
# ---- tiles
R.tiles = {k: v for k, v in C.tiles.items() if k not in EXT}; R.tiles.update({k: v for k, v in X.tiles.items() if k in EXT})
# ---- crossings between junctions, pavements and their links
R.mid = [[eC[i], s, l] for i, s, l in C.mid if i in eC]+[[eX[i], s, l] for i, s, l in X.mid if i in eX]
def ends(M):                                      # places of all pavement ends and crossing ends
    P = []
    for _, _, p in M.W: P += [(*p[0], 0), (*p[-1], 0)]
    for i, s, k in M.Z:
        x, z, ux, uz = at(M.E[i], s); h = M.E[i].w/2+13; P += [(x-uz*h, z+ux*h, 1), (x+uz*h, z-ux*h, 1)]
    return P
def at(e, s):
    l = 0
    for a, b in zip(e.p, e.p[1:]):
        q = d2(a, b)
        if s <= l+q or b is e.p[-1]: q = q or 1; u = (b[0]-a[0])/q, (b[1]-a[1])/q; return a[0]+u[0]*(s-l), a[1]+u[1]*(s-l), *u
        l += q
PC, PX = ends(C), ends(X); wC = [i for i, w in enumerate(C.W) if (w[0] in eC if w[0] >= 0 else not new(*w[2][0]))]; wX = [i for i, w in enumerate(X.W) if (w[0] in eX if w[0] >= 0 else new(*w[2][0]))]
zC = [i for i, z in enumerate(C.Z) if z[0] in eC]; zX = [i for i, z in enumerate(X.Z) if z[0] in eX]; mW = {(0, i): k for k, i in enumerate(wC)}; mW.update({(1, i): len(wC)+k for k, i in enumerate(wX)}); mZ = {(0, i): k for k, i in enumerate(zC)}; mZ.update({(1, i): len(zC)+k for k, i in enumerate(zX)})
R.W = [(eC.get(C.W[i][0], -1), *C.W[i][1:]) for i in wC]+[(eX.get(X.W[i][0], -1), *X.W[i][1:]) for i in wX]; R.Z = [[eC[C.Z[i][0]], *C.Z[i][1:]] for i in zC]+[[eX[X.Z[i][0]], *X.Z[i][1:]] for i in zX]; nW = len(R.W)*2
def end(s, M, i):                                 # number of an end in the new file, None if it is not taken over
    k = len(M.W)*2
    if i < k: q = mW.get((s, i//2)); return None if q is None else q*2+i%2
    i -= k; q = mZ.get((s, i//2)); return None if q is None else nW+q*2+i%2
def twin(s, i):                                   # the same place in the other file, if that one is taken over
    M, P, O, Q = (C, PC, X, PX) if s == 0 else (X, PX, C, PC); x, z, t = P[i]; b = [(d2((x, z), q), j) for j, q in enumerate(Q) if q[2] == t and abs(q[0]-x) < 25 and abs(q[1]-z) < 25]
    for _, j in sorted(b):
        q = end(1-s, O, j)
        if q is not None: return q
L = set(); seam = 0
for s, M in ((0, C), (1, X)):
    for a, b in M.L:
        p, q = end(s, M, a), end(s, M, b)
        if p is None and q is None: continue
        if p is None or q is None:
            if p is None: p = twin(s, a)
            else: q = twin(s, b)
            if p is None or q is None or p == q: continue
            seam += 1
        L.add((min(p, q), max(p, q)))
R.L = sorted(L); R.tie = [[end(s, M, a), mW[s, w], t] for s, M in ((0, C), (1, X)) for a, w, t in M.tie if end(s, M, a) is not None and (s, w) in mW]
print("yo'laklar", len(R.W), "o'tish joylari", len(R.Z), "bog'lanishlar", len(R.L), "shundan chokda", seam)
# ---- stops, places
R.stops = [[eC[i], s, d] for i, s, d in C.stops if i in eC]+[[eX[i], s, d] for i, s, d in X.stops if i in eX]
def near(x, z, lim=1700):
    b = None
    for e in R.E:
        if e.f >> 3 & 1 or e.w < 50 or e.len < 400: continue
        l = 0
        for p, q in zip(e.p, e.p[1:]):
            k = d2(p, q)
            if k and min(p[0], q[0])-lim < x < max(p[0], q[0])+lim and min(p[1], q[1])-lim < z < max(p[1], q[1])+lim:
                t = max(0, min(1, ((x-p[0])*(q[0]-p[0])+(z-p[1])*(q[1]-p[1]))/k/k)); d = d2((x, z), (p[0]+(q[0]-p[0])*t, p[1]+(q[1]-p[1])*t))
                if d < lim: lim = d; b = (e.i, round(l+k*t), 1 if (x-p[0])*-(q[1]-p[1])+(z-p[1])*(q[0]-p[0]) > 0 else -1)
            l += k
    return b
for e in R.E: e.len = sum(d2(a, b) for a, b in zip(e.p, e.p[1:]))
R.places = []; moved = 0
for k, n, x, z, i, s, d in C.places:
    if i in eC: R.places.append([k, n, x, z, eC[i], s, d]); continue
    q = near(x, z); moved += 1
    if q: R.places.append([k, n, x, z, *q])
old = list(R.places)
for k, n, x, z, i, s, d in X.places:
    if i in eX and in0(x, z, QN) and not any(p[0] == k and d2(p[2:4], (x, z)) < 600 for p in old): R.places.append([k, name(n), x, z, eX[i], s, d])
print("bekatlar", len(R.stops), "joylar", len(R.places), "yangi", len(R.places)-len(old), "ko'chasi almashgani", moved)
# ---- bus lines: those that ended at the old edge go on into the new part (rules as in xarita2.py)
cof = [c for _, _, c in R.N]; dirs = lambda i: (1,) if R.E[i].f & 1 else (1, -1); busok = lambda i: not R.E[i].f >> 1 & 3 and R.E[i].w >= 65; sof = collections.Counter((i, d) for i, s, d in R.stops)
def nexts(i, dr):
    n = R.E[i].b if dr > 0 else R.E[i].a; out = []; seen = {n}; q = [n]
    while q:
        a = q.pop()
        for j in R.inc[a]:
            f = R.E[j]
            for k in dirs(j):
                if (f.a if k > 0 else f.b) != a: continue
                b = f.b if k > 0 else f.a
                if f.f >> 3 & 1:
                    if b not in seen: seen.add(b); q.append(b)
                elif not (j == i and k == -dr): out.append((j, k))
    return out
def turn(i, a, j, b):
    e, f = R.E[i], R.E[j]; _, _, x, z = at(e, max(0, e.len-e.cb-10) if a > 0 else min(e.len, e.ca+10)); _, _, u, v = at(f, min(f.len, f.ca+10) if b > 0 else max(0, f.len-f.cb-10)); x, z, u, v = x*a, z*a, u*b, v*b; return math.atan2(x*v-z*u, x*u+z*v)
def route(src, dst, ok=lambda i: True):
    q = [(0., src, None)]; prev = {}
    while q:
        c, u, p = heapq.heappop(q)
        if u in prev: continue
        prev[u] = p
        if u in dst or u[0] in dst:
            r = []
            while u: r.append(u); u = prev[u]
            return c, r[::-1]
        for v in nexts(*u):
            if v in prev or not busok(v[0]) or not ok(v[0]): continue
            t = abs(turn(*u, *v))
            if t < 2.2: heapq.heappush(q, (c+R.E[v[0]].len*(1 if sof[v] else 1.5)+(900 if t > .6 else 0), v, u))
    return None
xi = {i for i in eX.values()}; rim = [i for i in xi if busok(i) and not (in0(*R.N[R.E[i].a][:2]) and in0(*R.N[R.E[i].b][:2])) and in0(*at(R.E[i], R.E[i].len/2)[:2], None, -200)]
twinE = {}                                        # a road over the seam: its number in the old file -> in the new one
for i in range(len(C.E)):
    e = C.E[i]
    if i in eC or e.f >> 3 & 1: continue
    for j in xi:
        f = R.E[j]
        if d2(C.N[e.a], f.p[0]) < 12 and d2(C.N[e.b], f.p[-1]) < 12: twinE[i] = j; break
R.lines = []; cont = 0
for l in C.lines:
    r = [(eC.get(i, twinE.get(i)), d) for i, d in l]; k = [q for q in r if q[0] is not None]
    if len(k) == len(l) and all(i in eC for i, _ in l): R.lines.append(k); continue
    cont += 1; a = next(i for i, q in enumerate(l) if q[0] in eC); b = len(l)-next(i for i, q in enumerate(l[::-1]) if q[0] in eC)      # the part in the old city
    core = [(eC[i], d) for i, d in l[a:b] if i in eC]
    if b < len(l):
        q = [route(core[-1], {j}, lambda i: i in xi) for j in rim]; q = [v for v in q if v]; same_ = lambda v: sum(R.E[i].len for i, _ in v[1] if R.E[i].n == R.E[core[-1][0]].n)
        if q: core += max(q, key=lambda v: same_(v)-.2*v[0])[1][1:]
    if a > 0:
        q = [route((j, d), {core[0]}, lambda i: i in xi or i == core[0][0]) for j in rim for d in dirs(j) if in0(*R.N[R.E[j].b if d > 0 else R.E[j].a][:2])]; q = [v for v in q if v]; same_ = lambda v: sum(R.E[i].len for i, _ in v[1] if R.E[i].n == R.E[core[0][0]].n)
        if q: core = max(q, key=lambda v: same_(v)-.2*v[0])[1][:-1]+core
    R.lines.append(core)
used = collections.Counter(q for r in R.lines for q in r); more = 0
for i in sorted(rim, key=lambda i: -R.E[i].w):    # and a few that stay in the new part
    for dr in dirs(i):
        if not in0(*R.N[R.E[i].b if dr > 0 else R.E[i].a][:2]) or more >= 6: continue
        q = [route((i, dr), {j}, lambda k: k in xi) for j in rim if j != i and d2(at(R.E[j], R.E[j].len/2), at(R.E[i], R.E[i].len/2)) > 9000]; q = [v[1] for v in q if v]
        if not q: continue
        r = max(q, key=lambda r: sum(R.E[k].len for k, d in r if not used[k, d])); L_ = sum(R.E[k].len for k, _ in r); fresh = sum(R.E[k].len for k, d in r if not used[k, d])/L_
        if fresh > .5 and sum(sof[k] for k in r) >= 2: R.lines.append(r); used.update(r); more += 1
rc = [i for i in eC.values() if busok(i) and not (in0(*R.N[R.E[i].a][:2]) and in0(*R.N[R.E[i].b][:2]))]; far_ = 0       # and one each way between the new part and the far side of the old one, along the street named in "yo'nalish"
for nmn in H.get("yo'nalish", []):
    own = [i for i in rim if R.names[R.E[i].n] == nmn]; share = lambda r: sum(R.E[k].len for k, _ in r if R.E[k].n >= 0 and R.names[R.E[k].n] == nmn)
    for out in (True, False):
        q = [route((i, d), {j}) for i in (own if out else rc) for d in dirs(i) if in0(*R.N[R.E[i].b if d > 0 else R.E[i].a][:2]) for j in (rc if out else own)]; q = [v[1] for v in q if v]
        if q: r = max(q, key=lambda r: 3*share(r)-sum(R.E[k].len for k, _ in r)*.4+4000*sum(sof[k] for k in r)); R.lines.append(r); far_ += 1
print("avtobus yo'nalishlari", len(R.lines), "markaz bilan", far_, "uzaytirilgani", cont, "yangi", more, [(round(sum(R.E[i].len for i, _ in r)/10000, 1), sum(sof[q] for q in r)) for r in R.lines])
for r in R.lines:
    for u, v in zip(r, r[1:]): assert v in nexts(*u), ("avtobus yo'li uzilgan", u, v)
# ---- header
q = C.hd["tashqi"]; box = [min([q[0]]+[r[0] for r in H["bolak"]]), min([q[1]]+[r[1] for r in H["bolak"]]), max([q[2]]+[r[2] for r in H["bolak"]]), max([q[3]]+[r[3] for r in H["bolak"]])]; Q = [list(map(float, r)) for r in Q0+QN]
tx, tz = zip(*R.tiles); hd = dict(C.hd, tx0=min(tx), tz0=min(tz), nx=max(tx)-min(tx)+1, nz=max(tz)-min(tz)+1, chegara=[min(r[0] for r in Q), min(r[1] for r in Q), max(r[2] for r in Q), max(r[3] for r in Q)], tashqi=box, qism=Q)
print("fayl", save(R, sys.argv[4], hd), "bayt, bo'laklar", hd["nx"], "x", hd["nz"])
