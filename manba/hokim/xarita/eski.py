#!/usr/bin/env python3
# Eski xarita.bin dagi binolarning ko'rinishi (turi va pastki qavatdagi do'koni): xarita yangi OSM nusxasidan qayta yig'ilganda o'zgarmagan binolar avvalgidek qolsin.
# Ishlatish: python3 eski.py <eski xarita.bin> <eski.json>; keyin XARITA_ESKI=eski.json python3 xarita.py ... (xarita2.py uni o'qiydi).
# Chiqish: [[markaz x, markaz z, maydon, tur, do'kon], ...] metrda.
import sys, json, struct, zlib
from shapely.geometry import Polygon

raw = zlib.decompress(open(sys.argv[1], "rb").read()); n = struct.unpack("<I", raw[:4])[0]; hd = json.loads(raw[4:4+n].decode("utf8"))
S = {}; o = 4+n
for k, l in hd["bolim"]: S[k] = o; o += l
def rd(k):
    p = [S[k]]
    def f():
        r, m = 0, 1
        while True:
            b = raw[p[0]]; p[0] += 1; r += (b & 127)*m; m *= 128
            if not b & 128: break
        return -(r+1)//2 if r % 2 else r//2
    return f
T, NX, NZ = hd["plitka"], hd["nx"], hd["nz"]; NT = NX*NZ
cnt, bt, bp = rd("bino"), rd("binot"), rd("binop"); per = [cnt() for _ in range(NT)]; out = []
for t in range(NT):
    ox, oz = (t % NX+hd["tx0"])*T, (t//NX+hd["tz0"])*T; lx = lz = 0
    for _ in range(per[t]):
        f = bt(); bt(); bt(); bt(); q = bt(); m = (q >> 2)+2 if q else 3; nh = q & 3; x, z = lx, lz; P = []
        for k in range(m):
            x += bp(); z += bp(); P.append((ox+x/10, oz+z/10))
            if not k: lx, lz = x, z
        if not q: P.append((P[0][0]+P[2][0]-P[1][0], P[0][1]+P[2][1]-P[1][1]))
        for _ in range(nh):
            for _ in range(bp()*2): bp()
        a = Polygon(P); c = a.centroid
        out.append([round(c.x, 2), round(c.y, 2), round(a.area, 1), f & 15, f >> 4 & 1])
json.dump(out, open(sys.argv[2], "w")); print("binolar", len(out))
