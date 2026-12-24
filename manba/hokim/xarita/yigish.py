#!/usr/bin/env python3
# Yengillashtirilgan mashina va odamlarni (past.py natijasi) ixcham fayllarga yig'adi: mashina.bin, odam.bin va webp teksturalar.
# python3 yigish.py <past papkasi> <skeletli GLB papkasi> <chiqish papkasi> [mashina|patrul|odam|uy ...]     (qism aytilmasa, hammasi)
# python3 yigish.py <past> <skeletli GLB> assets/klinika shifokor     (poliklinika odamlari: shifokor.bin, o_dok.webp ...)
# python3 yigish.py <past> <skeletli GLB> assets/maktab oqituvchi     (maktab odamlari: oqituvchi.bin, o_oqi.webp ...)
import sys, os, json, struct, zlib, numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from glb import load; from eshik import cut
P, G, O = sys.argv[1:4]; ALL = sys.argv[4:] or ["mashina", "patrul", "odam", "uy"]
CAR = ["cobalt", "gentra", "spark", "damas", "tracker", "vaz", "bus", "truck", "ambu"]
# name, rigged file, clips to take: game name
MAN = [("ypx", "ypx", "yur"), ("ypxf", "g_ypxf", "tur"), ("man", "man_rig", None), ("biz", "g_biz", "gap"), ("qiz", "g_qiz", "yurf"), ("opa", "g_opa", None), ("bobo", "g_bobo", "otir"), ("yigit", "g_yigit", "jahl"), ("bola", "g_bola", "tez"), ("qizcha", "g_qizcha", None)]
# the clinic's people: same bones, their own file
KLIN = [("dok", "r_dok", "tel"), ("dokf", "r_dokf", "otgap"), ("ham", "r_ham", "bosh"), ("tez", "r_tez", "turt"), ("hom", "r_hom", "yiqil")]
# the school's people: two teachers and six pupils
MAKT = [("oqi", "r_oqi", "ochiq"), ("oqif", "r_oqif", "jonli"), ("ob1", "r_ob1", "uyqu"), ("ob2", "r_ob2", "itar"), ("ob3", "r_ob3", "yugur"), ("qz1", "r_qz1", "qarsak"), ("qz2", "r_qz2", "salom"), ("qz3", "r_qz3", "suhbat")]
# umumiy kattalar: bir nechta kasb o'yini ishlatadi (assets/kasb, kasb-odam.js)
KASB = [("ota", "r_ota", "kotar"), ("ayol", "r_ayol", "ochiqo")]
# idora xodimlari (assets/idora, idora-odam.js): bank va soliq xodimlari, vazirlik zalidagilar
IDORA = [("bank", "r_bank", "tinglar"), ("bankf", "r_bankf", "kassa"), ("sol", "r_sol", "yelka"), ("solf", "r_solf", "qolbel")]
# savdo va ish odamlari (assets/savdo, savdo-odam.js): tadbirkor (erkak, ayol), dehqon, sotuvchi, usta
SAVDO = [("tad", "r_tad", "qolishqa"), ("tadf", "r_tadf", "hayr"), ("dehqon", "r_dehqon", "sugur"), ("sotuv", "r_sotuv", "chaqir"), ("usta", "r_usta", "egil")]
# ta'lim vaziri: erkak va ayol
TALIM = [("vaz", "r_vaz", "tasdiq"), ("vazf", "r_vazf", "belda")]
# sud odamlari (assets/sud, sud-odam.js): huquqshunos erkak va ayol (kostyumda), prokuror, sudya erkak va ayol (libosda; yuzi huquqshunoslarniki bilan bir xil)
SUD = [("yurist", "r_yur", "oyla"), ("yuristf", "r_yurf", "qaygu"), ("prok", "r_prok", "yoq"), ("sud", "r_sud", None), ("sudf", "r_sudf", "tazim")]
OWN = {"sud": SUD, "shifokor": KLIN, "oqituvchi": MAKT, "kasb": KASB, "idora": IDORA, "savdo": SAVDO, "talim": TALIM}
WALK, SIT, ONCE = ("yur", "yurf", "tez", "turt", "yugur"), ("otir", "otgap", "oyla"), ("yiqil", "itar", "egil", "sugur", "hayr", "tazim")
def delta(a, k):
    d = a.astype(np.int64).copy(); d[k:] -= a[:-k].astype(np.int64); return d.astype(a.dtype)
class Pack:
    def __init__(s): s.b = []; s.h = []
    def add(s, a): r = a.tobytes(); s.b.append(r+b"\0"*(-len(r) % 4))
    def save(s, f):
        h = json.dumps(s.h, separators=(",", ":")).encode(); h += b" "*(-(len(h)) % 4); z = zlib.compress(struct.pack("<I", len(h))+h+b"".join(s.b), 9); open(f, "wb").write(z); print(os.path.basename(f), len(z))
def order(i, *A):
    """vertices in the order they are first used: neighbours lie close together and pack well"""
    _, f = np.unique(i, return_index=True); o = i[np.sort(f)]; inv = np.empty(len(A[0]), np.int64); inv[o] = np.arange(len(o)); return inv[i], [a[o] for a in A]
def mesh(pk, p, n, u, i, S, extra=()):
    i, (p, n, u, *ex) = order(i, p, n, u, *extra); e = delta(np.round(p/S*4095).astype(np.int16).reshape(-1), 3).reshape(-1, 3).T.reshape(-1).view(np.uint8); pk.add(e[0::2].copy()); pk.add(e[1::2].copy())      # low and high bytes apart
    pk.add(delta(np.round(n*31).astype(np.int8).reshape(-1), 3).reshape(-1, 3).T.reshape(-1).copy()); e = delta(np.round(np.clip(u, 0, 1)*2047).astype(np.uint16).reshape(-1), 2).reshape(-1, 2).T.reshape(-1).copy().view(np.uint8); pk.add(e[0::2].copy()); pk.add(e[1::2].copy()); e = delta(i.astype(np.uint16), 1).view(np.uint8); pk.add(e[0::2].copy()); pk.add(e[1::2].copy()); [pk.add(e) for e in ex]; return [len(p), len(i)]
def tex(f, out, z, q, ref=None, uv=None):
    """the empty places between the pieces take the nearest colour: smaller file and no dark seams from afar; uv=(coordinates, triangles): the pieces are known exactly, so black hair is not taken for an empty place"""
    import cv2
    a = cv2.imread(f); m = ((cv2.imread(ref or f)).sum(2) > 9).astype(np.uint8); m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8))
    if uv is not None: h, w = a.shape[:2]; t = np.round(np.stack([uv[0][:, 0]*w-.5, (1-uv[0][:, 1])*h-.5], 1)*16).astype(np.int32)[uv[1].reshape(-1, 3)]; m[:] = 0; [cv2.fillConvexPoly(m, k, 1, cv2.LINE_8, 4) for k in t]
    _, lb = cv2.distanceTransformWithLabels(1-m, cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL); y, x = np.nonzero(m); lut = np.zeros((lb.max()+1, 3), np.uint8); lut[lb[y, x]] = a[y, x]; b = lut[lb]; b = np.where(m[..., None] > 0, a, cv2.GaussianBlur(b, (0, 0), 6))
    b = cv2.resize(b, (z, z), interpolation=cv2.INTER_AREA); Image.fromarray(b[..., ::-1]).save(out, quality=q, method=6); return os.path.getsize(out)
# ---- cars in the traffic
if "mashina" in ALL:
    pk = Pack(); tot = 0
    for n in CAR:
        d = np.load(f"{P}/{n}.npz"); L, R, zf, zr, wx, W, H = [float(v) for v in d["info"]]; S = max(L/2, W, H)*1.02; pk.h.append(dict(name=n, S=round(S, 4), W=round(W*2, 3), H=round(H, 3), L=L, R=R, zf=round(zf, 3), zr=round(zr, 3), wx=round(wx, 3), n=[mesh(pk, d["bp"], d["bn"], d["bu"], d["bi"], S), mesh(pk, d["wp"], d["wn"], d["wu"], d["wi"], S)]))
        tot += tex(f"{P}/{n}_c.png", f"{O}/m_{n}.webp", 1024, 52)
    os.system(f"rm -f {O}/mashina.bin"); pk.save(f"{O}/mashina.bin"); print("teksturalar", tot)
# ---- the player's patrol car, its dashboard, steering wheel, door, seat and hand; the statue in the square
if "patrul" in ALL:
    pk = Pack(); tot = 0
    for n, z, q in (("patrul", 2048, 58), ("panel", 1024, 50), ("rul", 512, 60), ("eshik", 768, 55), ("orindiq", 512, 55), ("qol", 512, 62), ("haykal", 512, 60)):
        d = np.load(f"{P}/{n}.npz"); S = float(np.abs(d["bp"]).max()*1.02); body, door = cut(d["bp"], d["bn"], d["bu"], d["bi"]) if n == "patrul" else ((d["bp"], d["bn"], d["bu"], d["bi"]), None); h = dict(name=n, S=round(S, 4), n=[mesh(pk, *body, S)])
        if n == "patrul": L, R, zf, zr, wx, W, H = [float(v) for v in d["info"]]; h.update(L=L, R=R, zf=round(zf, 3), zr=round(zr, 3), wx=round(wx, 3), W=round(W*2, 3), H=round(H, 3)); h["n"].append(mesh(pk, d["wp"], d["wn"], d["wu"], d["wi"], S)); h["n"].append(mesh(pk, *door, S))
        pk.h.append(h); tot += tex(f"{P}/{n}_c.png", f"{O}/p_{n}.webp", z, q)
    pk.save(f"{O}/patrul.bin"); print("patrul teksturalari", tot)
# ---- people
for PART in [q for q in ("odam", *OWN) if q in ALL]:
    MAN = OWN.get(PART, MAN); no = [q[1] for q in MAN if not os.path.exists(f"{G}/{q[1]}.glb")]; MAN = [q for q in MAN if q[1] not in no]; no and print("skeletli fayli yo'q, qoldirildi:", *no)
    def quat(q): x, y, z, w = q; return np.array([[1-2*(y*y+z*z), 2*(x*y-z*w), 2*(x*z+y*w)], [2*(x*y+z*w), 1-2*(x*x+z*z), 2*(y*z-x*w)], [2*(x*z-y*w), 2*(y*z+x*w), 1-2*(x*x+y*y)]])
    from scipy.spatial.transform import Rotation as Ro
    q_of = lambda m: Ro.from_matrix(m).as_quat()
    def world(T, Q): # rest frames of all joints
        R = [None]*24; X = [None]*24
        for k in range(24): r = quat(Q[k]); R[k], X[k] = (R[pr[k]]@r, X[pr[k]]+R[pr[k]]@T[k]) if pr[k] >= 0 else (r, T[k])
        return R, X
    def head(T, Q): # some skeletons come with the head bone lying on its side: it is turned upright like in the others; gives the change
        h = names.index("Head"); R, X = world(T, Q)
        if R[h][1, 1] > .7: return None
        new = REF; C = R[h].T@new; T, Q = T.copy(), Q.copy(); Q[h] = q_of(R[pr[h]].T@new)
        for c in range(24):
            if pr[c] == h: at_ = X[h]+np.array([.015, .243, .03]) if names[c] == "head_end" else X[c]; T[c] = new.T@(at_-X[h]); Q[c] = q_of(new.T@(new if names[c] == "head_end" else R[c]))
        return T, Q, C, h
    pk = Pack(); tot = 0; names = None; clips = []; REF = None
    from scipy.spatial import cKDTree
    for n, f, clip in MAN:
        j, acc = load(f"{G}/{f}.glb"); N = j["nodes"]; sk = j["skins"][0]; J = sk["joints"]; par = {c: i for i, q in enumerate(N) for c in q.get("children", [])}; nm = [N[i]["name"] for i in J]
        if names is None: names = nm; pr = [nm.index(N[par[i]]["name"]) if par.get(i) in J else -1 for i in J]
        ix = [nm.index(q) for q in names]; at = j["meshes"][0]["primitives"][0]["attributes"]; V = acc(at["POSITION"]).astype(float); wj = acc(at["JOINTS_0"]).astype(int); ww = acc(at["WEIGHTS_0"]).astype(float); ww = ww/ww.max(1, keepdims=True)*1.0; back = {a: b for b, a in enumerate(ix)}; wj = np.vectorize(back.get)(wj)
        T = np.array([N[J[k]].get("translation", [0, 0, 0]) for k in ix])*.01; Q = np.array([N[J[k]].get("rotation", [0, 0, 0, 1]) for k in ix])
        if REF is None: REF = world(T, Q)[0][names.index("Head")]
        fx = head(T, Q)
        if fx: T, Q = fx[0], fx[1]; print("   bosh suyagi to'g'rilandi:", n)
        d = np.load(f"{P}/{n}.npz"); p = d["bp"].astype(float); h = V[:, 1].max()-V[:, 1].min(); s = h/p[:, 1].max(); p = p*s; c = [(V[:, 0].min()+V[:, 0].max())/2, V[:, 1].min(), (V[:, 2].min()+V[:, 2].max())/2]; p = p+c
        t = cKDTree(V); dd, ii = t.query(p, k=6); w = 1/(dd+1e-4)**2; M = np.zeros((len(p), 24)); 
        for a in range(6):
            for b in range(4): np.add.at(M, (np.arange(len(p)), wj[ii[:, a], b]), w[:, a]*ww[ii[:, a], b])
        top = np.argsort(-M, 1)[:, :4]; tw = np.take_along_axis(M, top, 1); tw[:, 3] = 0; tw = tw/tw.sum(1, keepdims=True); q8 = np.round(tw*15).astype(int)*17; q8[:, 0] += 255-q8.sum(1); top[q8 == 0] = 0
        S = float(np.abs(p).max()*1.02); cnt = mesh(pk, p, d["bn"], d["bu"], d["bi"], S, tuple(x[:, e].astype(np.uint8).copy() for x in (top, q8) for e in range(3))); pk.add(np.concatenate([T, Q], 1).astype(np.float32)); pk.h.append(dict(name=n, S=round(S, 4), h=round(h, 3), n=cnt)); print(n, "far", round(float(dd[:, 0].max()), 3))
        tot += tex(f"{P}/{n}_c.png", f"{O}/o_{n}.webp", 768 if n in ("oqi", "oqif") or PART != "oqituvchi" else 640, 80 if PART in OWN else 52, uv=(d["bu"], d["bi"]) if PART in OWN else None)
        if clip:
            a = j["animations"][0]; ch = {(N[q["target"]["node"]]["name"], q["target"]["path"]): a["samplers"][q["sampler"]] for q in a["channels"]}; dur = max(j["accessors"][q["input"]]["max"][0] for q in a["samplers"]); fps = 20 if clip in WALK else 15 if clip in ONCE else 10; nf = int(round(dur*fps))+1; ts = np.linspace(0, dur, nf); R = np.zeros((nf, 24, 4)); H = np.zeros((nf, 3))
            for k, b in enumerate(names):
                x = ch.get((b, "rotation")); 
                if x is None: R[:, k] = Q[k]; continue
                tt, v = acc(x["input"])[:, 0], acc(x["output"]).astype(float); 
                for m in range(1, len(v)):
                    if v[m]@v[m-1] < 0: v[m] = -v[m]
                for e in range(4): R[:, k, e] = np.interp(ts, tt, v[:, e])
            R /= np.linalg.norm(R, axis=2, keepdims=True)
            if fx: # its own clip: the head turns in the new frame, what hangs on it stays still
                for m in range(nf): R[m, fx[3]] = q_of(quat(R[m, fx[3]])@fx[2])
                for c in range(24): R[:, c] = Q[c] if pr[c] == fx[3] else R[:, c]
            x = ch[("Hips", "translation")]; tt, v = acc(x["input"])[:, 0], acc(x["output"])*.01; H = np.stack([np.interp(ts, tt, v[:, e]) for e in range(3)], 1); clips.append((clip, fps, R, H, float(T[0, 1]))); print("  ", clip, "dur", round(dur, 2), "hips from", H[0].round(3), "to", H[-1].round(3), "min", H.min(0).round(2), "max", H.max(0).round(2))
    # cut the clips so that they repeat without a jump
    def dist(R, a, b): return float(np.minimum(((R[a]-R[b])**2).sum(1), ((R[a]+R[b])**2).sum(1)).sum())
    CL = []
    for name, fps, R, H, hy in clips:
        n = len(R); walk = name in WALK; lo = min(n-1, int(fps*(.8 if walk else 5 if name == "jonli" else 2.4))) if name != "otir" else 1; best = (1e9, 0, n-1)
        for a in range(0, n-lo if name not in ONCE else 0): 
            for b in range(a+lo, min(n, a+int(fps*(1.45 if walk else 7 if name != "otir" else .3)))): v = dist(R, a, b)+(0 if walk else 30*((H[a, 1]-H[b, 1])**2)); best = min(best, (v, a, b))
        v, a, b = best; r = R[a:b].copy(); q = H[a:b].copy(); m = b-a; sp = np.linalg.norm((H[b]-H[a])[[0, 2]])/(m/fps); u = np.arange(m)/m; off = H[b]-H[a]
        for e in (0, 2) if name not in ONCE else (): q[:, e] -= off[e]*u; q[:, e] -= q[:, e].mean()
        k = max(2, int(m*.12)) # the last moments flow into the beginning
        for t in range(k): f = (t+1)/(k+1); z = R[a-1-t] if a-1-t >= 0 else R[a]; w = m-1-t; z = z*np.sign((z*r[w]).sum(1, keepdims=True)); r[w] = r[w]*(1-(1-f)*.0)+0; 
        if v > .02 and name not in ONCE:
            for t in range(k): w = m-k+t; f = (t+1)/(k+1); g = r[0]*np.sign((r[0]*r[w]).sum(1, keepdims=True)); r[w] = r[w]*(1-f)+g*f; q[w] = q[w]*(1-f)+q[0]*f
        r /= np.linalg.norm(r, axis=2, keepdims=True); r *= np.where(r[..., 3:] < 0, -1, 1); e = delta(np.round(r*2047).astype(np.int16).reshape(m, -1).reshape(-1), 96).reshape(m, 96).T.reshape(-1).copy().view(np.uint8); pk.add(e[0::2].copy()); pk.add(e[1::2].copy()); pk.add(np.round((q-[0, hy, 0])*5000).astype(np.int16)); CL.append(dict(name=name, fps=fps, n=m, speed=round(float(sp), 3), hy=round(hy, 4))); print(name, "loop", a, b, "gap", round(v, 4), "speed", round(float(sp), 2))
    pk.h = dict(names=names, par=pr, men=pk.h, clips=CL); pk.save(f"{O}/{PART}.bin"); print("teksturalar", tot)
# ---- things of the inspector's home: chair, dishes, tea set, fruit
if "uy" in ALL:
    pk = Pack(); tot = 0
    for n, z, q in (("kursi", 512, 58), ("palov", 640, 60), ("choy", 768, 58), ("meva", 768, 56)):
        if not os.path.exists(f"{P}/{n}.npz"): continue
        d = np.load(f"{P}/{n}.npz"); S = float(np.abs(d["bp"]).max()*1.02); pk.h.append(dict(name=n, S=round(S, 4), n=[mesh(pk, d["bp"], d["bn"], d["bu"], d["bi"], S)])); tot += tex(f"{P}/{n}_c.png", f"{O}/u_{n}.webp", z, q)
    pk.save(f"{O}/uy.bin"); print("uy teksturalari", tot)
