# xarita.py ning oxirgi qismi: hammasini ixcham ikkilik faylga yozish.
# Fayl: 4 bayt sarlavha uzunligi, JSON sarlavha (bo'limlar), so'ng bo'limlar: zigzag-varint sonlar oqimi. Hammasi zlib bilan siqiladi.
import os
sec = {}
def zz(v): v = int(v); return v*2 if v >= 0 else -v*2-1
def put(name, vals):
    b = sec.setdefault(name, bytearray())
    for v in vals:
        v = zz(v)
        while v > 127: b.append(v & 127 | 128); v >>= 7
        b.append(v)
dm = lambda v: int(round(v*10))
def ring(name, r, ox, oz, first=(0, 0)):
    """open ring or line in decimetres, first point absolute in the tile, the rest as steps"""
    px, pz = first; out = []
    for x, z in r: x, z = dm(x-ox), dm(z-oz); out += [x-px, z-pz]; px, pz = x, z
    put(name, out)
def poly(name, p, ox, oz):
    p = shapely.geometry.polygon.orient(p, 1.)
    rs = [p.exterior]+list(p.interiors); put(name, [len(rs)])
    for r in rs: c = list(r.coords)[:-1]; put(name, [len(c)]); ring(name, c, ox, oz)
order = sorted(tiles, key=lambda t: (t[1], t[0])); tof = {t: i for i, t in enumerate(order)}
# ground
kind = {}
for t in order:
    T = tiles[t]; ox, oz = t[0]*TILE, t[1]*TILE; put("yer", [int(T["has"]), len(T["g"])])
    for p in T["g"]:
        q = gpt.query(p.representative_point(), predicate="intersects"); put("yer", [gk[int(q[0])] if len(q) else 0]); poly("yer", p, ox, oz)
    put("yer", [len(T["r"])]); [poly("yer", p, ox, oz) for p in T["r"]]
    put("yer", [len(T["w"])]); [poly("yer", p, ox, oz) for p in T["w"]]
# buildings
by = collections.defaultdict(list)
for b in B: by[int(b["c"].x//TILE), int(b["c"].y//TILE)].append(b)
nb = 0
for t in order:
    l = sorted(by.get(t, []), key=lambda b: (b["c"].y//40, b["c"].x)); put("bino", [len(l)]); nb += len(l); ox, oz = t[0]*TILE, t[1]*TILE; last = (0, 0)
    for b in l:
        a = shapely.geometry.polygon.orient(b["a"], 1.); c = [(x, z) for x, z in list(a.exterior.coords)[:-1]]; n = len(c); hs = [h for h in a.interiors if abs(Polygon(h).area) > 25][:3]
        rect = n == 4 and d2(c[3], (c[0][0]+c[2][0]-c[1][0], c[0][1]+c[2][1]-c[1][1])) < .25 and not hs
        put("binot", [b["l"] | b["shop"] << 4 | min(7, b["rf"]) << 5, max(4, round(b["h"]*2)), round(b["rh"]*2), round(b["m"]*2), 0 if rect else (n-2)*4+len(hs)])
        q = c[:3] if rect else c; ring("binop", q, ox, oz, last); last = (dm(q[0][0]-ox), dm(q[0][1]-oz))
        for h in hs: h = list(h.coords)[:-1]; put("binop", [len(h)]); ring("binop", h, ox, oz, last)
# areas painted on the ground: 0 park 1 wood 2 pitch 3 cemetery 4 playground 5 square 6 car park 7 pool
ar = collections.defaultdict(list)
def area_(k, pts, hol=()):
    a = Polygon(pts, hol) if len(pts) > 2 else None
    if a is None: return
    a = make_valid(a) if not a.is_valid else a
    for q in polys(a.intersection(B1)):
        q = q.simplify(.25)
        for p in polys(q):
            if p.area > 12:
                x0, z0, x1, z1 = p.bounds
                for tz in range(int(z0//TILE), int(z1//TILE)+1):
                    for tx in range(int(x0//TILE), int(x1//TILE)+1):
                        if (tx, tz) in tof:
                            for r in polys(p.intersection(box(tx*TILE-3, tz*TILE-3, tx*TILE+TILE+3, tz*TILE+TILE+3))):
                                if r.area > 8: ar[tx, tz].append((k, r))
for q in d["greens"]: area_(q["k"], P(q["p"]), [P(h) for h in q.get("ho", [])])
for q in d["plazas"]: area_(5+q["k"], P(q["p"]), [P(h) for h in q.get("ho", [])])
for p in pools: area_(7, list(p.exterior.coords))
for t in order:
    l = ar.get(t, []); put("maydon", [len(l)])
    for k, p in l: put("maydon", [k]); poly("maydon", p, t[0]*TILE, t[1]*TILE)
# lanes, yards and paths
sm = collections.defaultdict(list)
for r in d["roads"]:
    if r["t"] < 2: continue
    l = LineString(P(r["p"])).intersection(B1)
    for s in (l.geoms if hasattr(l, "geoms") else [l]):
        if s.geom_type != "LineString" or s.length < 1: continue
        c = list(s.simplify(.3).coords); x0, z0, x1, z1 = s.bounds
        for tz in range(int(z0//TILE), int(z1//TILE)+1):
            for tx in range(int(x0//TILE), int(x1//TILE)+1):
                if (tx, tz) in tof:
                    q = LineString(c).intersection(box(tx*TILE-5, tz*TILE-5, tx*TILE+TILE+5, tz*TILE+TILE+5))
                    for u in (q.geoms if hasattr(q, "geoms") else [q]):
                        if u.geom_type == "LineString" and u.length > .8: sm[tx, tz].append((r["t"], r["w"], list(u.coords)))
for t in order:
    l = sm.get(t, []); put("yolak", [len(l)])
    for k, w, c in l: put("yolak", [k, w//2, len(c)]); ring("yolak", c, t[0]*TILE, t[1]*TILE)
# the graph
un = {}; nl = []
def nm(i):
    if i is None or i == -1 or i == "": return -1
    s = names[i] if isinstance(i, int) else i
    if s not in un: un[s] = len(nl); nl.append(s)
    return un[s]
nid = {}; px = pz = 0
for e in E:
    for n in (e["a"], e["b"]): nid.setdefault(n, len(nid))
put("tugun", [len(nid)])
for n in nid: x, z = dm(N[n][0]), dm(N[n][1]); put("tugun", [x-px, z-pz, cof.get(n, -1)]); px, pz = x, z
put("yol", [len(E)])
for i, e in enumerate(E):
    put("yol", [nid[e["a"]], nid[e["b"]]-nid[e["a"]], e["o"] | e["c"] << 1 | int(inner[i]) << 3 | int(i in prof) << 4 | e["z"][0] << 5 | e["z"][1] << 6, e["lf"], e["lb"], dm(e["w"]), e["v"], nm(e["n"]), dm(e["cut"][0]), dm(e["cut"][1]), len(e["p"])-2])
    x0, z0 = N[e["a"]]; ring("yolp", [tuple(q) for q in e["p"][1:-1]], x0, z0)
    if i in prof: put("yol", [dm(v) for v in prof[i]])
put("chor", [len(clus)]+[int(c["s"]) for c in clus])
put("zebra", [len(mid)]); [put("zebra", [i, dm(s), l]) for i, s, l in mid]
put("piyoda", [len(walks)]); 
for w in walks:
    c = list(LineString(w["p"]).simplify(.25).coords); put("piyoda", [w["e"], w["side"], len(c)]); ring("piyodap", c, 0, 0)
put("piyoda", [len(zeb)]); [put("piyoda", [i, dm(s), k]) for i, s, k in zeb]
put("piyoda", [len(links)]); la = 0
for a, b in links: put("piyoda", [a-la, b-a]); la = a
put("piyoda", [len(mids)]); [put("piyoda", [a, b, dm(s)]) for a, b, s in mids]
put("bekat", [len(stops)]); [put("bekat", [i, dm(s), sd]) for i, s, sd in stops]
put("bekat", [len(lines)]); [put("bekat", [len(r)]+[v for q in r for v in q]) for r in lines]
put("joy", [len(places)]); [put("joy", [ord(k), nm(n), dm(x), dm(z), i, dm(s), sd]) for k, n, x, z, i, s, sd in places]
raw = b"".join(sec.values()); hd = json.dumps(dict(v=1, plitka=TILE, tx0=tx0, tz0=tz0, nx=tx1-tx0, nz=tz1-tz0, chegara=R0, tashqi=R1, **({"qism": Q0} if len(Q0) > 1 else {}), nomlar=nl, bolim=[[k, len(v)] for k, v in sec.items()], manba="© OpenStreetMap contributors (ODbL)"), ensure_ascii=False, separators=(",", ":")).encode()
z = zlib.compress(struct.pack("<I", len(hd))+hd+raw, 9); open(OUT+"/xarita.bin", "wb").write(z)
log("bino", nb, "names", len(nl), "raw", len(raw), "file", len(z), {k: (len(v), len(zlib.compress(bytes(v), 9))) for k, v in sec.items()})
if os.environ.get("TEKSHIR"):
    import pickle
    pickle.dump({k: globals()[k] for k in "N E prof clus cof inner mid zeb walks ends links mids stops lines places gk tiles gl".split()}, open(OUT+"/yarim.pkl", "wb")); pickle.dump(B, open(OUT+"/bino.pkl", "wb"))
