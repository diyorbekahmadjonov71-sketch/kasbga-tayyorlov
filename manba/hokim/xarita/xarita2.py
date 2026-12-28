# xarita.py ning davomi: chorrahalar, piyoda yo'laklari, binolar, hududlar va fayl yozish.
import shapely, heapq
C0 = (cen["origin"]["lon"]-69.262)*83721.27, (41.3245-cen["origin"]["lat"])*111060.16      # centre data -> our metres
def d2(a, b): return math.hypot(a[0]-b[0], a[1]-b[1])
def hsh(*k): return zlib.crc32(repr(k).encode())/4294967296

# ---------------------------------------------------------------- 4. junctions
def contract(n):
    """joins the two pieces of one road at node n when they are alike"""
    l = [i for i in inc[n]]
    if len(l) != 2 or l[0] == l[1] or l[0] in prof or l[1] in prof: return False
    e, f = E[l[0]], E[l[1]]; big_ = e if e["len"] > f["len"] else f
    if e["o"] != f["o"] or e["c"] != f["c"] or abs(e["w"]-f["w"]) > .7: return False
    if e["o"]:
        if e["b"] != n: e, f = f, e
        if e["b"] != n or f["a"] != n: return False
        p = np.vstack([e["p"], f["p"][1:]]); a, b = e["a"], f["b"]; lf, lb = big_["lf"], 0
    else:
        ep = e["p"] if e["b"] == n else e["p"][::-1]; fp = f["p"] if f["a"] == n else f["p"][::-1]
        a = e["a"] if e["b"] == n else e["b"]; b = f["b"] if f["a"] == n else f["a"]; p = np.vstack([ep, fp[1:]]); lf, lb = big_["lf"], big_["lb"]
    if a == b: return False
    i, j = l; E[i] = fin(dict(big_, a=a, b=b, p=p, lf=lf, lb=lb)); E[j] = None
    for x in (a, b): inc[x] = [k for k in inc[x] if k not in (i, j)]+[i]
    inc[n] = []; return True
for i in drop: E[i] = None
inc.clear()
for i, e in enumerate(E):
    if e: inc[e["a"]].append(i); inc[e["b"]].append(i)
def walkto(n, lim, stop):
    """nearest node for which stop(node) holds, going along the roads"""
    q = [(0., n)]; seen = set()
    while q:
        s, a = heapq.heappop(q)
        if a in seen: continue
        seen.add(a)
        if a != n and stop(a): return a, s
        for i in inc[a]:
            e = E[i]; b = e["b"] if e["a"] == a else e["a"]
            if s+e["len"] <= lim: heapq.heappush(q, (s+e["len"], b))
    return None, 0
midsig = []; lights = set(); stops_ = []
for n in list(sig):
    if len(inc[n]) >= 3: lights.add(n)
    elif len(inc[n]) == 2:
        a, s = walkto(n, 48, lambda k: len(inc[k]) >= 3)
        if a is None: midsig.append(N[n]); contract(n)
        else:
            lights.add(a)
            if not contract(n): stops_.append((n, a))
for n in list(inc):
    if len(inc[n]) == 2: contract(n)
par = {}
def root(a):
    par.setdefault(a, a)
    while par[a] != a: par[a] = par[par[a]]; a = par[a]
    return a
jn = [n for n in inc if len(inc[n]) >= 3]
for n in jn: root(n)
cand = sorted((e["len"], i) for i, e in enumerate(E) if e and i not in prof and len(inc[e["a"]]) >= 3 and len(inc[e["b"]]) >= 3 and e["a"] != e["b"])
mem = {n: [n] for n in jn}
for L_, i in cand:
    e = E[i]; a, b = root(e["a"]), root(e["b"])
    if a == b: continue
    lit = any(k in lights for k in mem[a]+mem[b]); both = e["o"] or any(E[k]["o"] for k in inc[e["a"]]+inc[e["b"]])
    if L_ > (38 if lit and both else 26 if both else 17): continue
    m = mem[a]+mem[b]
    if max(d2(N[p], N[q]) for p in m for q in m) > (78 if lit else 46): continue
    par[b] = a; mem[a] = m; del mem[b]
for n, a in stops_:                               # a stop line drawn as its own piece of road
    if len(inc[n]) == 2: par[n] = root(a); mem[root(a)].append(n)
for i, e in enumerate(E):                         # very short stubs next to a junction belong to it
    if e and i not in prof and e["len"] < 13:
        for n, m in ((e["a"], e["b"]), (e["b"], e["a"])):
            if len(inc[n]) == 2 and n not in par and m in par: par[n] = root(m); mem[root(m)].append(n)
clus = []; cof = {}
for r, m in mem.items():
    k = len(clus); clus.append(dict(n=m, s=any(n in lights for n in m)))
    for n in m: cof[n] = k
# keep only what is still in use
idx = {}; E3 = []; prof3 = {}
for i, e in enumerate(E):
    if e:
        idx[i] = len(E3)
        if i in prof: prof3[len(E3)] = prof[i]
        E3.append(e)
E = E3; prof = prof3; inc.clear()
for i, e in enumerate(E): inc[e["a"]].append(i); inc[e["b"]].append(i)
inner = [e["a"] in cof and e["b"] in cof and cof[e["a"]] == cof[e["b"]] and e["len"] < 80 for e in E]
log("junctions", len(clus), "with lights", sum(c["s"] for c in clus), "edges", len(E), "inner", sum(inner), "mid lights", len(midsig))
def pose(e, s):
    s = max(0., min(e["len"], s)); a = e["ls"].interpolate(max(0, s-.6)); b = e["ls"].interpolate(min(e["len"], s+.6)); p = e["ls"].interpolate(s); l = math.hypot(b.x-a.x, b.y-a.y) or 1
    return p.x, p.y, (b.x-a.x)/l, (b.y-a.y)/l
# where each road meets its junction: the carriageway is free of the other roads from "cut" on
for i, e in enumerate(E):
    e["cut"] = [0., 0.]; e["z"] = [0, 0]
    if inner[i]: continue
    for end, n in ((0, e["a"]), (1, e["b"])):
        if n not in cof: continue
        k = cof[n]; at = lambda s: pose(e, s if end == 0 else e["len"]-s); _, _, dx, dz = at(2.); sh = []
        for m in clus[k]["n"]:
            for j in inc[m]:
                if j == i: continue
                f = E[j]; se = f["ls"].project(Point(N[m])); near = substring(f["ls"], max(0, se-34), min(f["len"], se+34))
                if near.geom_type != "LineString" or near.length < .5: continue
                q = near.interpolate(min(near.length, 12) if near.project(Point(N[m])) < near.length/2 else max(0, near.length-12)); vx, vz = q.x-N[m][0], q.y-N[m][1]; l = math.hypot(vx, vz)
                if l > .5 and (vx*dx+vz*dz)*(1 if end == 0 else -1)/l < -.9: continue      # the same road going on beyond the junction
                sh.append(near.buffer(f["w"]/2, cap_style="flat"))
        if not sh: e["cut"][end] = .6; continue
        O = prep(unary_union(sh)); last = -1; s = 0.
        while s < min(e["len"]*.8, 46):
            x, z, ux, uz = at(s); h = e["w"]/2-.25
            if O.intersects(LineString([(x-uz*h, z+ux*h), (x+uz*h, z-ux*h)])): last = s
            elif s-last > 5: break
            s += .5
        e["cut"][end] = min(last+.6, e["len"]*.8)
    q = sum(e["cut"])
    if q > e["len"]-4: k_ = max(0, e["len"]-4)/q; e["cut"] = [v*k_ for v in e["cut"]]
STOP = 7.2                                        # from the end of the junction to the stop line when there is a zebra
def ext(k): return [(i, end) for n in clus[k]["n"] for i in inc[n] if not inner[i] for end in (0, 1) if (E[i]["a"], E[i]["b"])[end] == n]
for k, c in enumerate(clus):
    x_ = ext(k); c["x"] = x_
    if len(x_) < 3: continue
    top = min(E[i]["c"] for i, _ in x_); wide = max(E[i]["w"] for i, _ in x_)
    # without lights only the side road's mouth gets a crossing, and never where lanes merely join or part
    dv = {}
    for i, end in x_: _, _, ux, uz = pose(E[i], min(6, E[i]["len"]/2) if end == 0 else E[i]["len"]-min(6, E[i]["len"]/2)); sg = 1 if end == 0 else -1; dv[i, end] = (ux*sg, uz*sg)
    pr = max(((a, b) for a in dv for b in dv if a < b), key=lambda q: -(dv[q[0]][0]*dv[q[1]][0]+dv[q[0]][1]*dv[q[1]][1])+.2*(E[q[0][0]]["c"] == 0)+.2*(E[q[1][0]]["c"] == 0))
    joinl = any(a < b and dv[a][0]*dv[b][0]+dv[a][1]*dv[b][1] > .72 for a in dv for b in dv)
    for i, end in x_:
        e = E[i]
        if i in prof or e["w"] < 5 or e["len"]-sum(e["cut"]) < STOP*2+4: continue
        if c["s"] or (top == 0 and (i, end) not in pr and not joinl and hsh("z", round(N[(e["a"], e["b"])[end]][0]), end) < .6): e["z"][end] = 1
mid = []                                          # crossings between junctions: edge, place, with lights or not
etree = STRtree([e["ls"] for e in E])
def near_edge(x, z, lim, ok=lambda e: True):
    best = None
    for j in etree.query(Point(x, z).buffer(lim)):
        j = int(j)
        if inner[j] or not ok(E[j]): continue
        dd = E[j]["ls"].distance(Point(x, z))
        if dd <= lim and (best is None or dd < best[1]): best = (j, dd)
    if not best: return None
    j = best[0]; return j, E[j]["ls"].project(Point(x, z)), best[1]
def addmid(x, z, lit, lim=9):
    r = near_edge(x, z, lim, lambda e: e["w"] >= 5)
    if not r: return
    i, s, _ = r; e = E[i]
    if i in prof: return
    for end in (0, 1):
        if e["z"][end] or (e["a"], e["b"])[end] in cof:
            q = s if end == 0 else e["len"]-s
            if q < e["cut"][end]+STOP+24:              # a crossing this close to the corner is the corner's own (two crossings a few metres apart trap the cars between them)
                if e["len"]-sum(e["cut"]) >= STOP*2+4: e["z"][end] = 1
                return
    if any(m[0] == i and abs(m[1]-s) < 30 for m in mid): return
    mid.append([i, s, int(lit)])
for x, z in midsig: addmid(x, z, True)
for q in cen["crossings"]:
    if q["kind"] in ("zebra", "signal"): addmid(q["position"][0]+C0[0], q["position"][1]+C0[1], q["kind"] == "signal" and str(q.get("controllerId", "")).startswith("ped-"))
sch = [(q["position"][0]+C0[0], q["position"][1]+C0[1]) for q in cen["pois"] if q["kind"] == "school"]
for x, z in sch:
    r = near_edge(x, z, 160, lambda e: e["w"] >= 6 and e["len"] > 60)
    if r: p = E[r[0]]["ls"].interpolate(r[1]); addmid(p.x, p.y, False, 4)
bs = P(d["busStops"])
for i, e in enumerate(E):
    if e["c"] == 0 and e["len"] > 330 and i not in prof and not inner[i] and not any(m[0] == i for m in mid):
        b = [e["ls"].project(Point(q)) for q in bs[(np.abs(bs[:, 0]-e["p"][:, 0].mean()) < 900)] if e["ls"].distance(Point(q)) < 22]; b = [s for s in b if .25 < s/e["len"] < .75]
        s = (b[0]+22) if b else e["len"]*.5; p = e["ls"].interpolate(s); addmid(p.x, p.y, e["w"] > 12)
for m in list(mid):                               # the other carriageway of a divided road gets its half of the crossing
    e = E[m[0]]; x, z, ux, uz = pose(e, m[1])
    if not e["o"]: continue
    for sd in (-1, 1):
        l = LineString([(x-uz*sd*e["w"]*.5, z+ux*sd*e["w"]*.5), (x-uz*sd*(e["w"]*.5+34), z+ux*sd*(e["w"]*.5+34))])
        for j in etree.query(l, predicate="intersects"):
            j = int(j); f = E[j]
            if j == m[0] or not f["o"] or f["c"] != e["c"] or inner[j]: continue
            q = f["ls"].intersection(l)
            if q.geom_type != "Point": continue
            _, _, vx, vz = pose(f, f["ls"].project(q))
            if ux*vx+uz*vz < -.9: addmid(q.x, q.y, m[2], 3)
log("zebras at junctions", sum(sum(e["z"]) for e in E), "between", len(mid), "with lights", sum(m[2] for m in mid))

# ---------------------------------------------------------------- 5. buildings
Ub = U.buffer(.45, quad_segs=1); upb = prep(Ub); Utr = STRtree(polys(Ub)); ub_ = polys(Ub)
wat = unary_union([W.buffer(.5), TR.buffer(.6)]); wpb = prep(wat)
cb = [(Polygon([(x+C0[0], z+C0[1]) for x, z in b["footprint"]]), b) for b in cen["buildings"] if len(b["footprint"]) > 2]; ctree = STRtree([a.centroid for a, _ in cb])
mainl = STRtree([e["ls"] for e in E if e["c"] == 0]); mainw = [e["w"]/2 for e in E if e["c"] == 0]; anyl = STRtree([e["ls"] for e in E]); anyw = [e["w"]/2 for e in E]
B = []; lost = 0
for b in d["buildings"]:
    a = Polygon(P(b["p"]), [P(h) for h in b.get("ho", [])])
    if not a.is_valid: a = make_valid(a); a = max(polys(a), key=lambda q: q.area) if polys(a) else None
    if a is None or a.area < 9: continue
    c = a.centroid
    if not (R1[0]+4 < c.x < R1[2]-4 and R1[1]+4 < c.y < R1[3]-4): continue
    for i in Utr.query(a, predicate="intersects"): a = a.difference(ub_[i])
    if wpb.intersects(a): a = a.difference(wat)
    ps = polys(a)
    if not ps: lost += 1; continue
    a = max(ps, key=lambda q: q.area)
    if a.area < 12: lost += 1; continue
    a = a.simplify(.12)
    if a.geom_type != "Polygon" or a.area < 12: lost += 1; continue
    B.append(dict(a=a, h=b["h"]/10, s=b["s"], rf=b["rf"], rh=b.get("rh", 0)/10, m=b.get("m", 0)/10, c=c))
btree = STRtree([b["a"] for b in B])
LAY = dict(panel=0, brick=1, neo=2, public=3, glass=4, new=5, inst=6, hotel=7, old=8, reno=9)
for b in B:
    a, c, h = b["a"], b["c"], b["h"]; r = hsh("s", round(c.x), round(c.y)); area = a.area; q = a.minimum_rotated_rectangle.exterior.coords; sd = sorted((d2(q[0], q[1]), d2(q[1], q[2]))); long_ = sd[1]/max(1, sd[0])
    k = mainl.nearest(c); dm = mainl.geometries[k].distance(a)-mainw[k]; k = anyl.nearest(c); da = anyl.geometries[k].distance(a)-anyw[k]; st = None
    j = ctree.query_nearest(c, max_distance=9); known = None
    if len(j): known = cb[int(j[0])][1]["style"]
    centre = d2((c.x, c.y), (1480, 1480)) < 1100 or d2((c.x, c.y), (700, 1500)) < 700
    if b["s"] == 1 and h < 8.5 and area < 420: st = "old" if r < .42 else "reno"
    elif known == "tower" or b["s"] == 3: st = "glass"
    elif known == "stucco": st = "neo"
    elif known == "brick": st = "brick"
    elif known == "panel": st = "panel"
    elif known == "public": st = "public" if r < .55 else "inst" if h < 26 else "hotel"
    elif known == "shed" or b["s"] == 5: st = "reno"
    elif b["s"] == 4: st = "glass" if h > 38 and r < .5 else "public" if r < .6 else "inst"
    elif h > 32: st = "new" if r < .8 else "glass"
    elif h > 11 and long_ > 1.9 and area > 240: st = ("panel" if r < .62 else "brick" if r < .9 else "new") if h < 30 else "new"
    elif h > 11: st = "neo" if centre and dm < 30 and r < .7 else "new" if r < .4 else "public" if r < .6 else "brick"
    elif area > 900: st = "public" if r < .5 else "inst" if r < .75 else "neo"
    elif h < 5.2 and area < 420: st = "old" if r < .3 else "reno"
    else: st = "neo" if centre and r < .55 else "reno" if h < 6.5 else "brick" if r < .5 else "public"
    b["l"] = LAY[st]; b["shop"] = int(dm < 26 and h > 7 and st in ("panel", "brick", "neo", "new") and r*7 % 1 < .8) if st not in ("old", "reno") else int(dm < 13 and r < .7)
    b["da"] = da; b["dm"] = dm
import os
if os.environ.get("XARITA_ESKI"):                 # a building that has not changed keeps the look it had in the last map (eski.py)
    old = json.load(open(os.environ["XARITA_ESKI"])); otree = STRtree([Point(q[0], q[1]) for q in old]); kept = 0
    for b in B:
        j = otree.query_nearest(b["c"], max_distance=1.5)
        if len(j):
            q = old[int(j[0])]
            if abs(q[2]-b["a"].area) < .15*max(q[2], b["a"].area): b["l"], b["shop"] = q[3], q[4]; kept += 1
    log("buildings as before", kept, "of", len(B))
log("buildings", len(B), "lost", lost, collections.Counter(b["l"] for b in B), "shops", sum(b["shop"] for b in B))

# ---------------------------------------------------------------- 6. where people can walk
gl = polys(G); gk = []                             # city blocks: kind of ground
gpt = STRtree(gl); house = collections.Counter(); other = collections.Counter()
for b in B:
    for i in gpt.query(b["c"], predicate="intersects"): (house if b["l"] in (8, 9) else other)[int(i)] += b["a"].area
grn = STRtree([Polygon(P(q["p"])).buffer(0) for q in d["greens"] if q["k"] in (0, 1) and len(q["p"]) >= 6])
for i, p in enumerate(gl):
    thin = 2*p.area/p.length; gk.append(4 if thin < 4.6 and p.area < 9000 else 2 if house[i] > .10*p.area else 1 if house[i] > .04*p.area else 0)
gb = [p.buffer(-.75, quad_segs=1) for p in gl]; pts = []; key = []
for i, e in enumerate(E):
    if inner[i]: continue
    for side in (1, -1):
        s = e["cut"][0]+1.; z1 = e["len"]-e["cut"][1]-1.; k = 0
        while s < z1:
            if not (i in prof and abs(height(i, s)) > .05):
                x, z, ux, uz = pose(e, s)
                for o in (3.7, 2.7, 1.8): pts.append((x-uz*side*(e["w"]/2+o), z+ux*side*(e["w"]/2+o))); key.append((i, side, k, o, s))
            s += 3.; k += 1
A = shapely.points(np.array(pts)); inb = np.zeros(len(pts), bool); inb[np.unique(btree.query(A, predicate="dwithin", distance=.55)[0])] = True
gbs = STRtree(gb); qi, qg = gbs.query(A, predicate="within"); blk = np.full(len(pts), -1); blk[qi] = qg; ok = ~inb & (blk >= 0)
walks = []; cur = None; prevk = None; t = 0
def flush():
    global cur
    if cur and len(cur["p"]) >= 4: walks.append(cur)
    cur = None
while t < len(pts):
    i, side, k, o, s = key[t]; best = None
    if cur is not None and (cur["e"], cur["side"]) == (i, side) and k == cur["k"]+1: want = cur["o"]
    else: flush(); want = None
    for u in range(3):
        if ok[t+u] and gk[blk[t+u]] != 4 and (want is None or abs(key[t+u][3]-want) < 1.3) and (cur is None or blk[t+u] == cur["g"]): best = t+u; break
    if best is None: flush()
    else:
        if cur is None: cur = dict(e=i, side=side, g=int(blk[best]), p=[], s=[])
        cur["p"].append(pts[best]); cur["s"].append(s); cur["o"] = key[best][3]; cur["k"] = k
    t += 3
flush()
for r in d["roads"]:                              # pedestrian streets
    if r["t"] == 3:
        l = LineString(P(r["p"]))
        if l.length > 25 and box(*R0).contains(l): walks.append(dict(e=-1, side=0, g=-2, p=[l.interpolate(s).coords[0] for s in np.arange(0, l.length+.1, 4)], s=[0]))
ends = []                                         # x, z, block, what, index, which end
for i, w in enumerate(walks):
    g_ = w["g"]
    if g_ == -2: q = gbs.query(Point(w["p"][0]), predicate="within"); g_ = int(q[0]) if len(q) else -1
    ends.append((*w["p"][0], g_, 0, i, 0)); ends.append((*w["p"][-1], g_, 0, i, 1))
zeb = []                                          # edge, place, kind: 0 at a junction 1 between 2 between with lights
for i, e in enumerate(E):
    for end in (0, 1):
        if e["z"][end]: zeb.append((i, e["cut"][end]+3.8 if end == 0 else e["len"]-e["cut"][end]-3.8, 0))
for i, s, l in mid: zeb.append((i, s, 1+l))
for i, (k, s, _) in enumerate(zeb):
    e = E[k]; x, z, ux, uz = pose(e, s); h = e["w"]/2+1.3
    for w_, sd in ((0, 1), (1, -1)):
        q = (x-uz*sd*h, z+ux*sd*h); g_ = gpt.query(Point(q), predicate="within"); ends.append((*q, int(g_[0]) if len(g_) else -1, 1, i, w_))
links = []; et = STRtree(shapely.points(np.array([q[:2] for q in ends])))
for i, q in enumerate(ends):
    if q[2] < 0: continue
    lim = 15 if q[3] == 0 else 13; m = []
    for j in et.query(Point(q[:2]).buffer(lim)):
        j = int(j); r = ends[j]
        if j == i or r[2] != q[2] or (q[3] == r[3] == 0 and q[4] == r[4]) or (q[3] == r[3] == 1 and q[4] == r[4]): continue
        m.append((d2(q, r), j))
    for dd, j in sorted(m)[:4]:
        l = LineString([q[:2], ends[j][:2]])
        if dd > .3 and (len(btree.query(l, predicate="intersects")) or not gb[q[2]].buffer(.5).covers(l)): continue
        links.append((min(i, j), max(i, j)))
# a zebra in the middle of a long pavement is tied to the nearest place on it
mids = []; wl = [LineString(w["p"]) for w in walks]; wt = STRtree(wl); tied = {a for l in links for a in l}
for i, q in enumerate(ends):
    if q[3] != 1 or q[2] < 0 or i in tied: continue
    for j in wt.query(Point(q[:2]).buffer(9)):
        w = walks[int(j)]
        if w["g"] == q[2]:
            s = wl[int(j)].project(Point(q[:2])); p = wl[int(j)].interpolate(s)
            if not len(btree.query(LineString([q[:2], (p.x, p.y)]), predicate="intersects")): mids.append((i, int(j), s)); break
links = sorted(set(links)); log("walks", len(walks), "km", round(sum(l.length for l in wl)/1000), "zebras", len(zeb), "links", len(links), "tied", len(mids))

# ---------------------------------------------------------------- 7. bus stops and lines, places
stops = []
for x, z in bs:
    r = near_edge(x, z, 24, lambda e: e["c"] == 0 and e["w"] >= 6.5)
    if not r: continue
    i, s, _ = r; e = E[i]; px, pz, ux, uz = pose(e, s); side = 1 if (x-px)*-uz+(z-pz)*ux > 0 else -1
    if e["o"]: side = 1
    lo = e["cut"][0]+STOP+16; hi = e["len"]-e["cut"][1]-STOP-16
    if hi < lo or i in prof: continue
    s = min(hi, max(lo, s))
    for m in mid:
        if m[0] == i and abs(m[1]-s) < 17: s = m[1]+(18 if side > 0 else -18)
    if not lo <= s <= hi or any(q[0] == i and q[2] == side and abs(q[1]-s) < 60 for q in stops): continue
    px, pz, ux, uz = pose(e, s); h = e["w"]/2+2.4; q = Point(px-uz*side*h, pz+ux*side*h)
    if len(btree.query(q, predicate="dwithin", distance=2.2)) or not any(g_.contains(q) for g_ in [gl[k] for k in gpt.query(q)]): continue
    stops.append((i, s, side))
def dirs(i): return (1,) if E[i]["o"] else (1, -1)
def nexts(i, dr):
    """roads that can be taken after road i in direction dr, through the junction"""
    n = E[i]["b"] if dr > 0 else E[i]["a"]; out = []; k = cof.get(n); seen = {n}; q = [n]
    while q:
        a = q.pop()
        for j in inc[a]:
            f = E[j]
            for d_ in dirs(j):
                if (f["a"] if d_ > 0 else f["b"]) != a: continue
                b = f["b"] if d_ > 0 else f["a"]
                if inner[j]:
                    if b not in seen: seen.add(b); q.append(b)
                elif not (j == i and d_ == -dr): out.append((j, d_))
    return out
def head(i, dr, at_end):
    e = E[i]; s = e["len"]-e["cut"][1]-1 if (dr > 0) == at_end else e["cut"][0]+1; _, _, ux, uz = pose(e, s); return ux*dr, uz*dr
def turn(i, a, j, b):
    u, v = head(i, a, True), head(j, b, False); return math.atan2(u[0]*v[1]-u[1]*v[0], u[0]*v[0]+u[1]*v[1])     # + right, - left
busok = lambda i: E[i]["c"] == 0 and E[i]["w"] >= 6.5
sof = collections.Counter((i, side) for i, s, side in stops)
def route(src, dst):
    q = [(0., src, None)]; prev = {}
    while q:
        c, u, p = heapq.heappop(q)
        if u in prev: continue
        prev[u] = p
        if u[0] in dst: 
            r = []
            while u: r.append(u); u = prev[u]
            return r[::-1]
        for v in nexts(*u):
            if v in prev or not busok(v[0]): continue
            tn = abs(turn(*u, *v))
            if tn > 2.2: continue
            heapq.heappush(q, (c+E[v[0]]["len"]*(1 if sof[v] else 1.5)+(90 if tn > .6 else 0), v, u))
    return None
rim = [i for i, e in enumerate(E) if busok(i) and any(not (R0[0] < N[n][0] < R0[2] and R0[1] < N[n][1] < R0[3]) for n in (e["a"], e["b"]))]
rim = [i for i in rim if any(E[i]["n"] == E[j]["n"] for j in rim if j != i) or E[i]["w"] >= 9]
lines = []; used = collections.Counter(); ctr = (1100, 900)
for i in sorted(rim, key=lambda i: -E[i]["w"]):
    for dr in dirs(i):
        a = N[E[i]["b"] if dr > 0 else E[i]["a"]]
        if not (R0[0] < a[0] < R0[2] and R0[1] < a[1] < R0[3]): continue
        far = {j for j in rim if j != i and d2(pose(E[j], E[j]["len"]/2)[:2], a) > 3300}
        r = route((i, dr), far)
        if not r: continue
        new = sum(E[q[0]]["len"] for q in r if used[q] == 0)/sum(E[q[0]]["len"] for q in r); ns = sum(sof[q] for q in r)
        if new > .45 and ns >= 5: lines.append(r); [used.update([q]) for q in r]
log("bus stops", len(stops), "lines", len(lines), [(len(r), round(sum(E[q[0]]["len"] for q in r)/1000, 1), sum(sof[q] for q in r)) for r in lines][:20])
places = []
def addplace(kind, name, x, z, lim=170):
    r = near_edge(x, z, lim, lambda e: e["w"] >= 5 and e["len"] > 40)
    if r and R0[0] < x < R0[2] and R0[1] < z < R0[3]:
        e = E[r[0]]; px, pz, ux, uz = pose(e, r[1]); places.append((kind, name, x, z, r[0], r[1], 1 if (x-px)*-uz+(z-pz)*ux > 0 else -1))
for q in cen["pois"]:
    if q["kind"] in ("school", "hospital", "kindergarten"): addplace(q["kind"][0], "", q["position"][0]+C0[0], q["position"][1]+C0[1])
for k, l in (("h", d["hospitals"]), ("p", d["police"]), ("f", d["fuel"])):
    for q in l: addplace(k, q["n"], q["x"]/10, q["z"]/10)
for q in d["metro"]:
    for x, z in q["e"]: addplace("m", q["n"], x/10, z/10, 60)
log("places", collections.Counter(q[0] for q in places))
exec(open(__file__.replace("xarita.py", "xarita3.py"), encoding="utf8").read())
