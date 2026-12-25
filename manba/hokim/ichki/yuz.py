#!/usr/bin/env python3
"""Odamlarning yuzi: har bir modelning asl (og'ir) nusxasidagi yuz rasmi oldidan olinadi va alohida kichik rasm qilib saqlanadi.
O'yinda (shodam.js) bu rasm yuzning old tomoniga tushiriladi, shuning uchun ko'z, qosh va lablar yaqindan ham tiniq ko'rinadi; qolgan joylar eski teksturada qoladi.

  python3 ichki/yuz.py ASL ENGIL            # hammasi; ASL: <nom>.png va <nom>.json (asl boshning old ko'rinishi, 2 px = 1 mm), top.json (yuzning o'rni); ENGIL: <nom>.npz (o'yindagi model)
  python3 ichki/yuz.py ASL ENGIL qiz man2   # faqat shular

Chiqadi: assets/yuz/<nom>.webp va assets/yuz/yuz.json: {nom: [x0, y0, eni, bo'yi]} (metr, modelning tinch holatida).
Rang: teri rangi o'yindagi teksturadan olinadi (katta dog'larda), boshqa kiyim va yuzli nusxalar (man2, opa3, oshpaz ...) esa asosiy modelning yuzidan, ikki teksturaning farqi bilan bo'yab olinadi.
"""
import sys, os, json, glob, numpy as np, cv2
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); AS = HERE + "/assets/"; OLD, LOW = sys.argv[1].rstrip("/") + "/", sys.argv[2].split(","); only = sys.argv[3:]
TEX = {}
for d in ("shahar", "klinika", "maktab", "kasb", "idora", "vazirlik", "savdo", "sud"):
    for f in glob.glob(AS + d + "/o_*.webp"): TEX[os.path.basename(f)[2:-5]] = f
LIKE = {"man2": "man", "man3": "man", "man4": "man", "man5": "man", "yigit2": "yigit", "yigit3": "yigit", "opa2": "opa", "opa3": "opa", "qiz2": "qiz", "usta2": "usta", "ayol2": "ayol", "ayol3": "ayol"}
for n in LIKE: TEX[n] = AS + f"kiyim/{n}.webp"
KAFE = {"oshpaz": "opa", "oshpaz2": "dehqon", "oshpaz3": "usta", "ofits": "qiz", "ofits2": "yigit"}  # tadbirkor.js dagi looks bilan bir xil
for n in KAFE:
    if os.path.exists(AS + f"kafe/{n}.webp"): TEX[n] = AS + f"kafe/{n}.webp"; LIKE[n] = KAFE[n]
read = lambda f: cv2.cvtColor(cv2.imread(f, cv2.IMREAD_COLOR), cv2.COLOR_BGR2RGB).astype(np.float32) / 255
lin = lambda a: np.where(a <= .04045, a / 12.92, ((a + .055) / 1.055) ** 2.4).astype(np.float32); srgb = lambda a: np.where(a <= .0031308, a * 12.92, 1.055 * np.maximum(a, 1e-6) ** (1 / 2.4) - .055).astype(np.float32)
TOP = json.load(open(OLD + "../top.json")); BOX = {}; PXM = 1280  # yuz rasmining aniqligi: 1 metrga px
def light(n):
    for d in LOW:
        if os.path.exists(f"{d}/{n}.npz"): z = np.load(f"{d}/{n}.npz"); return z["bp"], z["bu"], z["bi"].reshape(-1, 3), z["bn"]
def front(P, U, I, N, x0, y0, w, h, W, H):
    """for every pixel of the front view of the light model: where it is on the texture, and how much the surface looks ahead"""
    X = (P[:, 0] - x0) / w * W; Y = (1 - (P[:, 1] - y0) / h) * H; Z = P[:, 2]; uv = np.zeros((H, W, 2), np.float32); nz = np.zeros((H, W), np.float32); zb = np.full((H, W), -9., np.float32)
    for t in I:
        x, y = X[t], Y[t]; a0, a1, b0, b1 = int(max(0, np.floor(x.min()))), int(min(W - 1, np.ceil(x.max()))), int(max(0, np.floor(y.min()))), int(min(H - 1, np.ceil(y.max())))
        if a1 < a0 or b1 < b0: continue
        d = (y[1] - y[2]) * (x[0] - x[2]) + (x[2] - x[1]) * (y[0] - y[2])
        if abs(d) < 1e-9: continue
        gx, gy = np.meshgrid(np.arange(a0, a1 + 1) + .5, np.arange(b0, b1 + 1) + .5); a = ((y[1] - y[2]) * (gx - x[2]) + (x[2] - x[1]) * (gy - y[2])) / d; b = ((y[2] - y[0]) * (gx - x[2]) + (x[0] - x[2]) * (gy - y[2])) / d; c = 1 - a - b
        z = a * Z[t[0]] + b * Z[t[1]] + c * Z[t[2]]; s = np.s_[b0:b1 + 1, a0:a1 + 1]; m = (a >= -.002) & (b >= -.002) & (c >= -.002) & (z > zb[s])
        if m.any(): zb[s][m] = z[m]; uv[s][m] = (a[..., None] * U[t[0]] + b[..., None] * U[t[1]] + c[..., None] * U[t[2]])[m]; nz[s][m] = (a * N[t[0], 2] + b * N[t[1], 2] + c * N[t[2], 2])[m]
    return uv, nz, zb > -8
def pick(tex, uv): h, w = tex.shape[:2]; return cv2.remap(tex, (uv[..., 0] * w - .5).astype(np.float32), ((1 - uv[..., 1]) * h - .5).astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
def soft(a, m, s): k = cv2.GaussianBlur(m.astype(np.float32), (0, 0), s) + 1e-4; return (cv2.GaussianBlur(np.where(m[..., None], a, 0).astype(np.float32), (0, 0), s) + 1e-6) / k[..., None]
def base(n):
    m = json.load(open(OLD + n + ".json")); a = cv2.imread(OLD + n + ".png", cv2.IMREAD_UNCHANGED); al = a[..., 3].astype(np.float32) / 255; im = lin(cv2.cvtColor(a[..., :3], cv2.COLOR_BGR2RGB).astype(np.float32) / 255)
    cx, cy, w = TOP[n][:3]; ex = TOP[n][3:] or [.50, .68, .05]; rx, ry, dy = ex[0] * w, ex[1] * w, ex[2] * w; px = m["px"]; bx = [m["x0"] + (cx - rx) / px, m["y1"] - (cy + dy + ry) / px, 2 * rx / px, 2 * ry / px]; W, H = [int(round(v * PXM / 4)) * 4 for v in bx[2:]]
    M = np.float32([[px * bx[2] / W, 0, (bx[0] - m["x0"]) * px], [0, px * bx[3] / H, (m["y1"] - bx[1] - bx[3]) * px]]); g = lambda q: cv2.warpAffine(q, M, (W, H), flags=cv2.INTER_AREA | cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_REPLICATE)
    return bx, W, H, g(cv2.GaussianBlur(im, (0, 0), .7)), g(al)
BEARD = {"man2", "man3", "man4", "man5", "yigit3", "usta2"}
def tidy(im, d, W, H, seed, man):
    """the difference of a variant (other scarf, beard) put on the sharp face: the forehead keeps the colour of the face, a beard gets hairs and a soft edge"""
    d = d.astype(np.float32); yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); y, x = yy / H, (xx / W - .5) * 2; mid = (np.abs(x) < .35) & (y > .30) & (y < .52); skin = np.median(im[mid], 0); dm = np.median(d[mid], 0)
    lum = lambda a: a @ np.float32([.3, .59, .11]); like = np.exp(-(np.abs(np.log((im + .01) / (skin + .01))).max(-1) / .55) ** 4); up = (np.clip((.40 - y) / .06, 0, 1) if man else 1.) * cv2.GaussianBlur(like.astype(np.float32), (0, 0), 2); d = d * (1 - up[..., None]) + dm * up[..., None]
    if not man: return d
    low = np.clip((y - .50) / .05, 0, 1); wide = cv2.GaussianBlur(d, (0, 0), 3.2); beard = np.clip((1 - lum(wide) / max(lum(dm), .01)) / .35, 0, 1) * low; r = np.random.default_rng(seed); q = cv2.GaussianBlur(r.normal(size=(H, W)).astype(np.float32), (0, 0), sigmaX=.65, sigmaY=1.5); q /= q.std(); lips = np.clip((im[..., 0] / (im[..., 1] + .01) / (skin[0] / (skin[1] + .01)) - 1.12) / .15, 0, 1) * low; beard *= 1 - cv2.GaussianBlur(lips.astype(np.float32), (0, 0), 1.2)
    d = d * (1 - (low * .8 * beard)[..., None]) + wide * (low * .8 * beard)[..., None]; return d * np.clip(1 + q * .30 * beard, .45, 1.6)[..., None]
def heights():
    """how tall every model is in the game's own files (some were made taller or shorter than the light copy the faces are measured on)"""
    import zlib, struct; H = {}
    for f in glob.glob(AS + "*/*.bin"):
        try: raw = zlib.decompress(open(f, "rb").read()); h = json.loads(raw[4:4 + struct.unpack("<I", raw[:4])[0]])
        except Exception: continue
        for m in (h.get("men", []) if isinstance(h, dict) else []): H[m["name"]] = m["h"]
    return H
TALL = heights()
DONE = {}
def one(n):
    if n in DONE: return DONE[n]
    b = LIKE.get(n, n); P, U, I, N = light(b)
    if b == n:
        bx, W, H, im, al = base(n); uv, nz, hit = front(P, U, I, N, *bx, W, H); now = pick(lin(read(TEX[n])), uv); ok = hit & (al > .98); s = PXM * .014; k = np.clip(soft(now, ok, s) / np.maximum(soft(im, ok, s), .004), .35, 2.2); out = im * k; DONE[n] = (bx, W, H, out, uv, ok)
    else:
        bx, W, H, im, uv, ok = one(b); A, B = lin(read(TEX[n])), lin(read(TEX[b])); d = soft(pick(A, uv) + .006, ok, 1.6) / soft(pick(B, uv) + .006, ok, 1.6); d = np.where(cv2.GaussianBlur(ok.astype(np.float32), (0, 0), 1.6)[..., None] > .2, d, 1); d = tidy(im, d, W, H, sum(map(ord, n)), n in BEARD); out = np.clip(im * np.clip(d, .05, 4), 0, 1); DONE[n] = (bx, W, H, out, uv, ok)
    return DONE[n]
os.makedirs(AS + "yuz", exist_ok=True); J = AS + "yuz/yuz.json"; BOX = json.load(open(J)) if os.path.exists(J) else {}; tot = 0
for n in sorted(TEX):
    if only and n not in only: continue
    b = LIKE.get(n, n)
    if b not in TOP or not os.path.exists(OLD + b + ".png") or light(b) is None: print("yo'q", n); continue
    bx, W, H, out, uv, ok = one(n); f = AS + f"yuz/{n}.webp"; o = (np.clip(srgb(np.clip(out, 0, 1)), 0, 1) * 255 + .5).astype(np.uint8); from PIL import Image; Image.fromarray(o).save(f, quality=int(os.environ.get("SIFAT", "80")), method=6); k = TALL[b] / float(light(b)[0][:, 1].max()); BOX[n] = [round(float(v) * k, 4) for v in bx]; tot += os.path.getsize(f); print(n, W, H, os.path.getsize(f))
json.dump(BOX, open(J, "w"), indent=0, sort_keys=True); print("jami", tot)
