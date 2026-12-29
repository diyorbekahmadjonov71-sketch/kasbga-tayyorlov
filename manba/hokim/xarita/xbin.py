# xarita.bin ni to'liq ochish va qayta yozish (hamma sonlar o'zgarmaydi: dm, bo'lakka nisbatan)
import json, struct, zlib
class Map: pass
def ints(b):
    out = []; r = 0; s = 0; ap = out.append
    for x in b:
        r |= (x & 127) << s
        if x & 128: s += 7
        else: ap(-((r+1) >> 1) if r & 1 else r >> 1); r = 0; s = 0
    return out
def load(path):
    raw = zlib.decompress(open(path, "rb").read()); n = struct.unpack("<I", raw[:4])[0]; hd = json.loads(raw[4:4+n].decode("utf8")); S = {}; o = 4+n
    for k, l in hd["bolim"]: S[k] = ints(raw[o:o+l]); o += l
    M = Map(); M.hd = hd; M.names = hd["nomlar"]; NT = hd["nx"]*hd["nz"]; M.tiles = {}
    def rd(k):
        a = S[k]; p = [0]
        def f(m=None):
            if m is None: p[0] += 1; return a[p[0]-1]
            p[0] += m; return a[p[0]-m:p[0]]
        f.p = p; f.a = a; return f
    yer, may, yol, cnt, bt, bp = (rd(k) for k in ("yer", "maydon", "yolak", "bino", "binot", "binop"))
    def polyskip(f):
        for _ in range(f()): f(f()*2)
    for t in range(NT):
        T = Map(); key = (t % hd["nx"]+hd["tx0"], t//hd["nx"]+hd["tz0"]); a = yer.p[0]; yer()
        for _ in range(yer()): yer(); polyskip(yer)
        for q in range(2):
            for _ in range(yer()): polyskip(yer)
        T.yer = yer.a[a:yer.p[0]]; a = may.p[0]
        for _ in range(may()): may(); polyskip(may)
        T.may = may.a[a:may.p[0]]; a = yol.p[0]
        for _ in range(yol()): yol(2); yol(yol()*2)
        T.yol = yol.a[a:yol.p[0]]; T.nb = cnt(); a, c = bt.p[0], bp.p[0]
        for _ in range(T.nb):
            q = bt(5)[4]; m = (q >> 2)+2 if q else 3; bp(m*2)
            for _ in range(q & 3): bp(bp()*2)
        T.bt = bt.a[a:bt.p[0]]; T.bp = bp.a[c:bp.p[0]]; M.tiles[key] = T
    f = rd("tugun"); x = z = 0; M.N = []
    for _ in range(f()): x += f(); z += f(); M.N.append((x, z, f()))
    f, g = rd("yol"), rd("yolp"); M.E = []
    for i in range(f()):
        a = f(); b = a+f(); e = Map(); e.a, e.b, e.f, e.lf, e.lb, e.w, e.v, e.n, e.ca, e.cb = a, b, *f(8); m = f(); x = z = 0; e.p = [M.N[a][:2]]
        for _ in range(m): x += g(); z += g(); e.p.append((M.N[a][0]+x, M.N[a][1]+z))
        e.p.append(M.N[b][:2]); e.prof = f(4) if e.f >> 4 & 1 else None; e.i = i; M.E.append(e)
    f = rd("chor"); M.C = f(f()); f = rd("zebra"); M.mid = [f(3) for _ in range(f())]
    f, g = rd("piyoda"), rd("piyodap"); M.W = []
    for _ in range(f()):
        e, s, m = f(3); x = z = 0; p = []
        for _ in range(m): x += g(); z += g(); p.append((x, z))
        M.W.append((e, s, p))
    M.Z = [f(3) for _ in range(f())]; M.L = []; a = 0
    for _ in range(f()): a += f(); M.L.append((a, a+f()))
    M.tie = [f(3) for _ in range(f())]
    f = rd("bekat"); M.stops = [f(3) for _ in range(f())]; M.lines = []
    for _ in range(f()): m = f(); q = f(m*2); M.lines.append([(q[i*2], q[i*2+1]) for i in range(m)])
    f = rd("joy"); M.places = [f(7) for _ in range(f())]; M.order = [k for k, _ in hd["bolim"]]; return M
def save(M, path, hd):
    sec = {k: bytearray() for k in M.order}
    def put(k, l):
        b = sec[k]
        for v in l:
            v = v*2 if v >= 0 else -v*2-1
            while v > 127: b.append(v & 127 | 128); v >>= 7
            b.append(v)
    def ring(k, l, x=0, z=0):
        o = []
        for a, b in l: o += [a-x, b-z]; x, z = a, b
        put(k, o)
    E0 = Map(); E0.yer = [0, 0, 0, 0]; E0.may = [0]; E0.yol = [0]; E0.nb = 0; E0.bt = []; E0.bp = []
    for tz in range(hd["tz0"], hd["tz0"]+hd["nz"]):
        for tx in range(hd["tx0"], hd["tx0"]+hd["nx"]):
            T = M.tiles.get((tx, tz), E0); put("yer", T.yer); put("maydon", T.may); put("yolak", T.yol); put("bino", [T.nb]); put("binot", T.bt); put("binop", T.bp)
    put("tugun", [len(M.N)]); x = z = 0
    for a, b, c in M.N: put("tugun", [a-x, b-z, c]); x, z = a, b
    put("yol", [len(M.E)])
    for e in M.E:
        put("yol", [e.a, e.b-e.a, e.f, e.lf, e.lb, e.w, e.v, e.n, e.ca, e.cb, len(e.p)-2]); ring("yolp", e.p[1:-1], *M.N[e.a][:2])
        if e.prof: put("yol", e.prof)
    put("chor", [len(M.C)]+list(M.C)); put("zebra", [len(M.mid)]); [put("zebra", q) for q in M.mid]
    put("piyoda", [len(M.W)])
    for e, s, p in M.W: put("piyoda", [e, s, len(p)]); ring("piyodap", p)
    put("piyoda", [len(M.Z)]); [put("piyoda", q) for q in M.Z]; put("piyoda", [len(M.L)]); a = 0
    for i, j in M.L: put("piyoda", [i-a, j-i]); a = i
    put("piyoda", [len(M.tie)]); [put("piyoda", q) for q in M.tie]
    put("bekat", [len(M.stops)]); [put("bekat", q) for q in M.stops]; put("bekat", [len(M.lines)]); [put("bekat", [len(r)]+[v for q in r for v in q]) for r in M.lines]
    put("joy", [len(M.places)]); [put("joy", q) for q in M.places]
    raw = b"".join(bytes(sec[k]) for k in M.order); h = json.dumps(dict(hd, nomlar=M.names, bolim=[[k, len(sec[k])] for k in M.order]), ensure_ascii=False, separators=(",", ":")).encode()
    z = zlib.compress(struct.pack("<I", len(h))+h+raw, 9); open(path, "wb").write(z); return len(z)
