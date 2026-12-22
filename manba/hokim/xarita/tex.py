#!/usr/bin/env python3
# Shahar teksturalarini tayyorlaydi: fasadlar (11 qatlam, alfa = oyna), yer (6 qatlam), barg, daraxt, osmon.
# Ishlatish: python3 tex.py <asl rasmlar papkasi> <CC0 teksturalar papkasi> <chiqish papkasi>
import sys, os, numpy as np, cv2
from PIL import Image
S, C, O = sys.argv[1:4]
rd = lambda f: cv2.imread(f, cv2.IMREAD_COLOR)
sm = lambda x, a, b: np.clip((x-a)/(b-a), 0, 1)
def save(img, name, q, alpha=None):
    a = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
    im = Image.fromarray(a if alpha is None else np.dstack([a, alpha])); im.save(f"{O}/{name}.webp", quality=q, method=6, alpha_quality=55, exact=False); return os.path.getsize(f"{O}/{name}.webp")
def glass(im, dark=(95, 140), sat=(70, 130), blue=False):
    """where the picture is window glass: dark and grey or blue"""
    h = cv2.cvtColor(im, cv2.COLOR_BGR2HSV).astype(np.float32); l = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY).astype(np.float32)
    m = (1-sm(l, *dark))*(1-sm(h[..., 1], *sat))
    if blue: m = np.maximum(m, sm(im[..., 0].astype(np.float32)-im[..., 2], 25, 60))
    m = cv2.morphologyEx((m*255).astype(np.uint8), cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8)); m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((9, 9), np.uint8)); return cv2.GaussianBlur(m, (0, 0), 2)
Z = 1024; L = []
for i in range(1, 9):
    im = rd(f"{S}/f{i}.jpg"); g = glass(im, *({1: ((70, 125), (60, 110)), 2: ((60, 120), (45, 90)), 3: ((70, 125), (60, 100)), 5: ((250, 256), (250, 256)), 6: ((60, 95), (200, 255)), 7: ((70, 120), (45, 80)), 8: ((30, 60), (250, 256))}.get(i, ((95, 140), (70, 130)))), blue=i == 4)
    if i == 5: l = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY).astype(np.float32); g = (sm(l, 60, 85)*255).astype(np.uint8)
    L.append((im, g))
def halves(im, y0, y1):
    im = im[int(y0*im.shape[0]):int(y1*im.shape[0])]; w = im.shape[1]//2; return np.vstack([cv2.resize(im[:, :w], (2048, 1024), interpolation=cv2.INTER_AREA), cv2.resize(im[:, w:w*2], (2048, 1024), interpolation=cv2.INTER_AREA)])
for f, y in (("m1", (.0, .947)), ("m2", (.006, .987))): im = halves(rd(f"{S}/{f}.jpg"), *y); L.append((im, glass(im, (45, 80), (40, 80))))
s = rd(f"{S}/s1.jpg"); s = s[int(.175*s.shape[0]):int(.985*s.shape[0])]; w = s.shape[1]//2; s = np.vstack([cv2.resize(s[:, :w], (2048, 1024), interpolation=cv2.INTER_AREA), cv2.resize(s[:, w:w*2], (2048, 1024), interpolation=cv2.INTER_AREA)])
g = np.zeros(s.shape[:2], np.uint8)
for r in range(2):
    for c in range(4): x = c*512; g[r*1024+330:r*1024+960, x+75:x+440] = 200
L.append((s, cv2.GaussianBlur(g, (0, 0), 3)))
# in the old quarter only the real windows are glass
for i, r in ((8, ((312, 382, 0), (845, 910, 0), (563, 630, 1))), (9, ((655, 745, 0), (36, 126, 1), (668, 758, 1)))):
    k = np.zeros((2048, 2048), np.uint8)
    for x0, x1, h in r: k[h*1024+(330 if i == 8 else 430):h*1024+(700 if i == 8 else 760), int(x0/942*2048):int(x1/942*2048)] = 255
    L[i] = (L[i][0], cv2.min(L[i][1], cv2.GaussianBlur(k, (0, 0), 3)))
os.system(f"rm -f {O}/fasad*.webp"); tot = tos = 0; M = np.zeros((768, 1024), np.uint8)
for i, (im, g) in enumerate(L):
    tot += save(cv2.resize(im, (Z, Z), interpolation=cv2.INTER_AREA), f"fasad{i}", 58); tos += save(cv2.resize(im, (512, 512), interpolation=cv2.INTER_AREA), f"fasad{i}_s", 58)
    M[i//4*256:i//4*256+256, i%4*256:i%4*256+256] = cv2.resize(g, (256, 256), interpolation=cv2.INTER_AREA)
print("fasad", tot, "kichik", tos, "oyna", save(cv2.cvtColor(M, cv2.COLOR_GRAY2BGR), "oyna", 60))
def flat(im, k=.75):
    """evens out large dark and light patches so that the tile does not show"""
    f = im.astype(np.float32); b = np.stack([cv2.blur(np.pad(f[..., c], 128, "wrap"), (257, 257))[128:-128, 128:-128] for c in range(3)], -1); return np.clip(f-(b-f.mean((0, 1)))*k, 0, 255).astype(np.uint8)
def seam(im):
    """makes the edges meet: the picture is mixed with itself moved by half near its borders"""
    h, w = im.shape[:2]; f = im.astype(np.float32); r = np.roll(np.roll(f, h//2, 0), w//2, 1); x = np.abs(np.linspace(-1, 1, w)); y = np.abs(np.linspace(-1, 1, h)); m = np.maximum(sm(x[None], .72, .98), sm(y[:, None], .72, .98)); return (f*(1-m[..., None])+r*m[..., None]).astype(np.uint8)
def loess(im):
    """mossy ground -> the dry, light-brown earth of Tashkent; a little of the green stays as weeds"""
    f = im.astype(np.float32); l = f @ np.float32([.12, .56, .32]); green = np.clip((f[..., 1]-np.maximum(f[..., 0], f[..., 2]))/45, 0, 1); green = cv2.GaussianBlur(green, (0, 0), 5)
    l = l-cv2.GaussianBlur(l, (0, 0), 60)+l.mean(); e = np.dstack([l*.80, l*.965, l*1.10])*1.12; w = (sm(green, .72, 1)*.30)[..., None]; return np.clip(e*(1-w)+f*w, 0, 255).astype(np.uint8)
yer = [("asfalt", seam(flat(rd(f"{S}/g2.jpg")))), ("yolak", rd(f"{S}/g1.jpg")), ("maysa", rd(f"{C}/grass_color.jpg")), ("tuproq", loess(rd(f"{C}/ground_color.jpg"))), ("bordyur", cv2.resize(rd(f"{C}/curb_color.jpg"), (1024, 1024))), ("plita", rd(f"{C}/sidewalk_color.jpg"))]
print("yer", [(n, save(cv2.resize(a, (512, 512), interpolation=cv2.INTER_AREA), n, 72)) for n, a in yer], [tuple(int(v) for v in a.mean((0, 1))[::-1]) for _, a in yer])
def rgba(f, z, name, q):
    a = Image.open(f).convert("RGBA"); a = np.array(a); al = a[..., 3]; ys, xs = np.where(al > 40); a = a[ys.min():ys.max()+1, xs.min():xs.max()+1]; print(name, a.shape)
    rgb = a[..., :3].astype(np.float32); m = (a[..., 3:4] > 128).astype(np.float32); k = rgb*m; w = m.copy()
    for s_ in (3, 9, 27, 81): bk = cv2.blur(k, (s_, s_)); bw = cv2.blur(w, (s_, s_))[..., None] if w.ndim == 2 else cv2.blur(w, (s_, s_)).reshape(*w.shape[:2], 1); rgb = np.where((w > .5), rgb, np.where(bw > 1e-3, bk/np.maximum(bw, 1e-3), rgb)); k = np.where(w > .5, k, np.where(bw > 1e-3, rgb, 0)); w = np.maximum(w, (bw > 1e-3).astype(np.float32))
    im = Image.fromarray(np.dstack([rgb.astype(np.uint8), a[..., 3]])).resize(z, Image.LANCZOS); im.save(f"{O}/{name}.webp", quality=q, method=6, alpha_quality=80, exact=True); print(name, os.path.getsize(f"{O}/{name}.webp"))
def key(f):
    """cuts a picture out of its magenta background"""
    a = np.array(Image.open(f).convert("RGB")).astype(np.float32); m = np.minimum(a[..., 0], a[..., 2])-a[..., 1]; al = 1-sm(m, 18, 95); sp = np.maximum(m, 0)*(al < 1); a[..., 0] -= sp*.9; a[..., 2] -= sp*.9
    h = int(a.shape[0]*.80); q = a[:h]; q[..., 0] = np.where(q[..., 0] > q[..., 1]*.96, q[..., 1]*.96, q[..., 0])      # no red rim on the leaves
    f2 = f.replace(".png", "_k.png"); Image.fromarray(np.dstack([np.clip(a, 0, 255), al*255]).astype(np.uint8)).save(f2, compress_level=1); return f2
rgba(f"{S}/leaf.png", (512, 512), "barg", 70); w = []
for i, (f, z) in enumerate(((f"{S}/tree1.png", (512, 768)), (key(f"{S}/t4.png"), (512, 768)), (key(f"{S}/t2.png"), (512, 768)), (key(f"{S}/t3.png"), (512, 768)))): rgba(f, z, f"_d{i}", 95); w.append(Image.open(f"{O}/_d{i}.webp"))
at = Image.new("RGBA", (2048, 768)); [at.paste(q, (i*512, 0)) for i, q in enumerate(w)]
for z, d in (((2048, 768), ""), ((1024, 384), "_s")): at.resize(z, Image.LANCZOS).save(f"{O}/daraxt{d}.webp", quality=68, method=6, alpha_quality=70, exact=True); print("daraxt"+d, os.path.getsize(f"{O}/daraxt{d}.webp"))
os.system(f"rm -f {O}/_d*.webp"); rgba(key(f"{S}/t5.png"), (512, 256), "buta", 70)
for a, b in (("sky1", "osmon"), ("sky2", "shom")):
    im = rd(f"{S}/{a}.jpg")
    for z, d in ((4096, ""), (2048, "_s")): print(b+d, save(cv2.resize(im, (z, z//4), interpolation=cv2.INTER_AREA), b+d, 68))
