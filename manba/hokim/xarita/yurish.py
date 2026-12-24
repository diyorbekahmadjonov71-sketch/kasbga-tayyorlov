#!/usr/bin/env python3
# Odamlarning yurishi, turishi va o'tirishi: assets/shahar/harakat.bin (build-shahar.mjs uni shahar-odam.js ga qo'shadi, src/shmos.js har bir modelga moslaydi).
# python3 xarita/yurish.py <BVH papkasi> assets/shahar/harakat.bin
#   Yurish haqiqiy odamlardan yozib olingan: CMU Graphics Lab Motion Capture Database, mocap.cs.cmu.edu («may be copied, modified, or redistributed without permission», ko'rilgan sana 2026-12-24).
#   Kerakli fayllar (BVH, B. Hahne): https://raw.githubusercontent.com/una-dinosauria/cmu-mocap/master/data/<uch xonali odam raqami>/<nomi>.bvh ; papkada bo'lmasa, o'zi yuklab oladi.
#   Bitta odamning hamma qadamlari o'rtachalanadi, chap va o'ng tomoni tenglashtiriladi (oqsash qolmaydi), yerda turgan oyoq joyidan siljimaydigan qilib tozalanadi. Turish va o'tirish shu yerda hisoblab yasalgan.
# Harakat «tik turish» holatidan (qo'llar yonda, kaftlar songa qaragan, oyoqlar tik) burilishlar sifatida yoziladi, uzunliklar oyoq uzunligida (1 = son bo'g'imidan yergacha).
import sys, os, re, json, zlib, struct, urllib.request, warnings, numpy as np
from scipy.spatial.transform import Rotation as Ro
from scipy.signal import find_peaks, savgol_filter
warnings.filterwarnings("ignore")
DIR, OUT = (sys.argv[1:3]+["", ""])[:2]
T = ["Hips", "Spine02", "Spine01", "Spine", "neck", "Head", "head_end", "headfront", "LeftShoulder", "LeftArm", "LeftForeArm", "LeftHand", "RightShoulder", "RightArm", "RightForeArm", "RightHand", "LeftUpLeg", "LeftLeg", "LeftFoot", "LeftToeBase", "RightUpLeg", "RightLeg", "RightFoot", "RightToeBase"]
S = ["Hips", "LowerBack", "Spine", "Spine1", "Neck1", "Head", "Head", "Head"]+T[8:]
P = [-1, 0, 1, 2, 3, 4, 5, 5, 3, 8, 9, 10, 3, 12, 13, 14, 0, 16, 17, 18, 0, 20, 21, 22]
IX = {t: i for i, t in enumerate(T)}; MIR = [IX[t.replace("Left", "#").replace("Right", "Left").replace("#", "Right")] for t in T]
Rx, Ry, Rz = [(lambda ax: lambda a: Ro.from_euler(ax, a, degrees=True).as_matrix())(c) for c in "xyz"]
DN, FW = np.array([0, -1., 0]), np.array([0, 0, 1.])
L1, L2, AN, HX, HEEL, BALL, TOE = .50, .41, .09, .085, -.07, .13, .21          # a leg of length 1: thigh, shin, ankle height, half the hips; soles from the ankle
svd = lambda M: (lambda u, _, v: (u*np.stack([np.ones(M.shape[:-2]), np.ones(M.shape[:-2]), np.linalg.det(u@v)], -1)[..., None, :])@v)(*np.linalg.svd(M))
mean = lambda A, ax=0: svd(A.mean(ax)); log = lambda R: Ro.from_matrix(R.reshape(-1, 3, 3)).as_rotvec().reshape(R.shape[:-2]+(3,)); exp = lambda v: Ro.from_rotvec(v.reshape(-1, 3)).as_matrix().reshape(v.shape[:-1]+(3, 3)); tr = lambda R: np.swapaxes(R, -1, -2)
def arc(a, b):
    """the shortest turn from direction a to b"""
    a = a/np.linalg.norm(a); b = np.asarray(b, float)/np.linalg.norm(b); v = np.cross(a, b); c = a@b; K = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]]); return np.eye(3)+K+K@K/(1+c)
def low(x, k): F = np.fft.rfft(x, axis=0); F[k+1:] = 0; return np.fft.irfft(F, len(x), axis=0)
ss = lambda w: w*w*(3-2*w)
# ---------------------------------------------------------------- recordings
def bvh(name):
    f = f"{DIR}/{name}.bvh"
    if not os.path.exists(f): os.makedirs(DIR, exist_ok=True); urllib.request.urlretrieve(f"https://raw.githubusercontent.com/una-dinosauria/cmu-mocap/master/data/{int(name.split('_')[0]):03d}/{name}.bvh", f)
    h, m = open(f).read().split("MOTION"); names, par, off, ch, st, end, cur = [], [], [], [], [], False, 0
    for ln in h.split("\n"):
        w = ln.split()
        if not w: continue
        if w[0] in ("ROOT", "JOINT"): names.append(w[1]); par.append(st[-1] if st else -1); off.append([0, 0, 0]); ch.append([]); cur = len(names)-1; end = False
        elif w[0] == "End": end = True
        elif w[0] == "{": st.append(-2 if end else cur)
        elif w[0] == "}": st.pop(); end = False
        elif w[0] == "OFFSET" and not end: off[cur] = [float(x) for x in w[1:4]]
        elif w[0] == "CHANNELS": ch[cur] = w[2:]
    L = [x for x in m.strip().split("\n") if x.strip()]; dt = float(L[1].split()[-1]); D = np.array([[float(v) for v in x.split()] for x in L[2:2+int(re.findall(r"\d+", L[0])[0])]]); off = np.array(off); R, X, k = [], [], 0
    for j in range(len(names)):
        r = np.broadcast_to(np.eye(3), (len(D), 3, 3)); t = np.broadcast_to(off[j], (len(D), 3)).copy()
        for c in ch[j]:
            v = D[:, k]; k += 1
            if c.endswith("position"): t[:, "XYZ".index(c[0])] = v+(0 if par[j] < 0 else off[j]["XYZ".index(c[0])])
            else: r = r@Ro.from_euler(c[0].lower(), v[:, None], degrees=True).as_matrix().reshape(-1, 3, 3)
        R.append(r if par[j] < 0 else R[par[j]]@r); X.append(t if par[j] < 0 else X[par[j]]+np.einsum("nij,nj->ni", R[par[j]], t))
    I = {a: i for i, a in enumerate(names)}; C = {}
    for s in ("Left", "Right"):
        for a, b in (("UpLeg", "Leg"), ("Leg", "Foot"), ("Arm", "ForeArm"), ("ForeArm", "Hand")): C[s+a] = arc(off[I[s+b]], DN)
        C[s+"Hand"] = C[s+"ForeArm"]
    R, X = np.stack(R, 1)[1:], np.stack(X, 1)[1:]                               # the first frame of these files is a calibration pose
    return np.stack([R[:, I[s]]@(C[s].T if s in C else np.eye(3)) for s in S], 1), X, I, dt, np.linalg.norm(off[I["LeftLeg"]])+np.linalg.norm(off[I["LeftFoot"]])
def gait(files, N=32, lean=2.5, head=0., arm=1., K=7, clav=.5, toe=6):
    """the mean of all steps, left and right made alike; the first frame: the left heel lands"""
    cyc, hp, per, sp = [], [], [], []; M = np.diag([-1., 1, 1])
    for f in files:
        D, X, I, dt, leg = bvh(f); hip = (X[:, I["LeftUpLeg"]]+X[:, I["RightUpLeg"]])/2; d = savgol_filter(hip, 31, 2, axis=0); d = d[-1]-d[0]; H = Ry(-np.degrees(np.arctan2(d[0], d[2]))); D = H@D; X = np.einsum("ij,nkj->nki", H, X); hip = np.einsum("ij,nj->ni", H, hip); g = np.arange(len(hip))
        for side, mir in (("Left", 0), ("Right", 1)):
            ev = find_peaks(savgol_filter(X[:, I[side+"Foot"], 2]-hip[:, 2], 9, 2), distance=int(.7/dt), prominence=.15*leg/.83)[0]
            for i, j in zip(ev[:-1], ev[1:]):
                if not .8 < (j-i)*dt < 1.7: continue
                t = np.linspace(i, j, N, endpoint=False); a = np.floor(t).astype(int); u = (t-a)[:, None, None, None]; C = svd(D[a]*(1-u)+D[np.minimum(a+1, len(D)-1)]*u); h = np.stack([np.interp(t, g, hip[:, e]) for e in range(3)], 1); d = hip[j]-hip[i]; h = h-np.outer(np.arange(N)/N, [d[0], 0, d[2]]); h[:, [0, 2]] -= h[:, [0, 2]].mean(0)
                if mir: C = np.stack([M@C[:, MIR[k]]@M for k in range(24)], 1); h[:, 0] *= -1
                cyc.append(C); hp.append(h/leg); per.append((j-i)*dt); sp.append(np.hypot(d[0], d[2])/((j-i)*dt)/leg)
    D = mean(np.array(cyc)); h = np.mean(hp, 0); D = mean(np.stack([D, np.stack([M@np.roll(D, -N//2, 0)[:, MIR[k]]@M for k in range(24)], 1)])); h = low((h+np.roll(h, -N//2, 0)*[-1, 1, 1])/2, 4); D = svd(low(D, K))
    # the markers sit a little askew on every person: the mean posture is set to a natural one, the movement stays
    pitch = lambda R: np.degrees(np.arctan2((R@-DN)[..., 2], (R@-DN)[..., 1])).mean()
    for j, deg in (("Hips", 1), ("Spine02", lean*.6), ("Spine01", lean), ("Spine", lean), ("neck", lean+5), ("Head", head), ("head_end", head), ("headfront", head)): D[:, IX[j]] = Rx(deg-pitch(D[:, IX[j]]))@D[:, IX[j]]
    for s, g in (("Left", 1), ("Right", -1)):
        j, sp3 = IX[s+"Shoulder"], D[:, IX["Spine"]]; C = tr(sp3)@D[:, j]; D[:, j] = sp3@exp(log(mean(C).T@C)*clav)
        a, f, o = IX[s+"Arm"], IX[s+"ForeArm"], IX[s+"Hand"]; out = lambda R: np.degrees(np.arctan2(g*(R@DN)[:, 0], -(R@DN)[:, 1])).mean()
        D[:, [a, f]] = Rz(-g*out(D[:, a]))@D[:, [a, f]]; D[:, f] = Rz(g*min(0, -3-out(D[:, f])))@D[:, f]; D[:, o] = D[:, f]@Rx(-6)
        for j in (a, f, o): m = mean(D[:, j]); D[:, j] = m@exp(log(m.T@D[:, j])*arm)
        q = D[:, IX[s+"Foot"]]; st = (np.arange(int(N*.16), int(N*.36))+(0 if g > 0 else N//2)) % N; E = mean(q[st]); D[:, IX[s+"Foot"]] = q@(E.T@Ry(np.degrees(np.arctan2(E[0, 2], E[2, 2]))))
    print("  ", files, len(cyc), "steps, %.2f s, %.2f legs/s" % (np.mean(per), np.mean(sp))); return dict(D=D, h=h, sec=float(np.mean(per)), speed=float(np.mean(sp))*(L1+L2))
def clean(g, width=.09, toe=6):
    """the standing foot stays exactly where it landed: heel, whole sole, ball and toes; the hips ride on the standing leg; the heel rises as much as the leg behind needs; the knee follows"""
    D, h, n = g["D"], g["h"], len(g["D"]); W, v = L1+L2, g["speed"]*g["sec"]/n; sway = h[:, 0]*W; ya = np.radians(toe); hj = {k: np.einsum("tij,j->ti", D[:, 0], np.array([k*HX, 0, 0]))+np.stack([sway, 0*sway, 0*sway], 1) for k in (1, -1)}
    p = D[:, IX["LeftUpLeg"]]@(DN*L1)+D[:, IX["LeftLeg"]]@(DN*L2)+hj[1]; p[:, 2] += h[:, 2]*W; p[:, 1] += h[:, 1]*W; f = D[:, IX["LeftFoot"]]@FW; rec = np.degrees(np.arcsin(np.clip(f[:, 1], -1, 1)))   # + = toes up
    vz = np.gradient(np.r_[p[:, 2], p[:, 2], p[:, 2]])[n:2*n]; TO = next(i for i in range(int(.55*n), int(.8*n)) if vz[i] > 0); FF = next(i for i in range(1, n//4) if rec[i] < 2); BEND = 32
    flat = lambda z: np.array([np.sin(ya)*z, 0, np.cos(ya)*z]); R = lambda a: Ry(toe)@Rx(-a); so = lambda a, b: [R(a)@np.array([0, -AN, HEEL]), R(a)@np.array([0, -AN, BALL]), R(a)@np.array([0, -AN, BALL])+R(b)@np.array([0, 0, TOE-BALL])]
    mid = range(FF, int(.36*n)); z0 = np.mean([p[t, 2]+v*t for t in mid]); base = lambda t: np.array([width/2, 0, z0-v*t])      # the place under the ankle while the sole is flat
    bend = lambda a: min(0, a+BEND)                                             # the shoe bends at the ball up to BEND degrees, then rolls over the tip of the toes
    ankle = lambda t, a: base(t)+(flat(HEEL)-so(a, a)[0] if a > 0 else flat(TOE)-so(a, bend(a))[2])
    # the hips: the standing leg lands almost straight, gives in to about 18 degrees, straightens (as in textbooks of human walking)
    kp = np.interp(np.arange(n//2+1)/n, [0, .05, .12, .20, .30, .40, .5], [6, 13, 18, 15, 9, 6, 6]); hh = np.zeros(n//2+1)
    for t in range(n//2+1): a = ankle(t, max(0, rec[t]) if t < FF else 0); d = hj[1][t]-a; hh[t] = a[1]+np.sqrt(max(.01, L1**2+L2**2+2*L1*L2*np.cos(np.radians(kp[t]))-d[0]**2-d[2]**2))-hj[1][t, 1]
    c0 = int(round(.40*n)); hh[c0:] = hh[c0]+(hh[0]-hh[c0])*ss(np.linspace(0, 1, n//2+1-c0)); H = low(np.r_[hh[:-1], hh[:-1]], 6)
    # the heel rises just enough for the leg behind to reach the ground, then as in the recording
    A, B1 = rec.copy(), np.zeros(n); A[:FF] = np.maximum(0, rec[:FF]); A[FF:TO+1] = 0; need = np.zeros(n)
    for t in range(int(.28*n), TO+1): need[t] = next((a for a in np.arange(0, 80, .25) if np.linalg.norm(hj[1][t]+[0, H[t], 0]-ankle(t, -a)) < .9962*W), 80)
    end = max(need[TO], -rec[TO], 40); t = np.arange(n); grow = end*np.clip((t-.36*n)/(TO-.36*n), 0, 1)**1.7; A[FF:TO+1] = -np.maximum(need, grow)[FF:TO+1]; e = A[TO]-rec[TO]
    for t in range(TO+1, n): w = (t-TO)/(n-TO); A[t] = rec[t]+e*(1-ss(min(1, w*2.2)))+(A[0]-rec[0])*ss(w)
    A[FF:] = np.convolve(np.pad(A, 1, mode="wrap"), [.25, .5, .25], "valid")[FF:]; A[FF:int(.33*n)] = 0
    for t in range(n): B1[t] = A[t] if A[t] > 0 else bend(A[t]) if t <= TO else A[t]+min(BEND, -A[t])*max(0, 1-(t-TO)/(.14*n))
    Q = np.array([ankle(t, A[t]) for t in range(TO+1)]+[p[t] for t in range(TO+1, n)]); e0, e1, m = Q[TO]-p[TO], Q[0]-p[0], n-TO
    for t in range(TO+1, n): w = (t-TO)/m; s = ss(w); Q[t] = p[t]+e0*(1-s)+e1*s; Q[t, 1] = max(Q[t, 1], -min(c[1] for c in so(A[t], B1[t]))+.014*np.sin(np.pi*w))
    out, kn = D.copy(), []
    for s, k, c in (("Left", 1, 0), ("Right", -1, n//2)):
        for t in range(n):
            i = (t-c) % n; d = Q[i]*[k, 1, 1]-hj[k][t]-[0, H[t], 0]; L = min(np.linalg.norm(d), .9985*W); d = d/np.linalg.norm(d); o, o2 = D[t, IX[s+"UpLeg"]], D[t, IX[s+"Leg"]]; fw = o@FW; fw = fw-d*(fw@d); fw /= np.linalg.norm(fw); x = (L1**2-L2**2+L*L)/(2*L); th = d*x+fw*np.sqrt(max(0, L1**2-x*x)); sh = d*L-th
            out[t, IX[s+"UpLeg"]] = arc(o@DN, th)@o; out[t, IX[s+"Leg"]] = arc(o2@DN, sh)@o2; out[t, IX[s+"Foot"]] = Ry(k*toe)@Rx(-A[i]); out[t, IX[s+"ToeBase"]] = Ry(k*toe)@Rx(-B1[i]); kn.append(np.degrees(np.arccos(np.clip(th@sh/L1/L2, -1, 1))))
    kn = kn[:n]; print("      sole flat %.2f, heel up %.2f, toes off %.2f; hips %.3f..%.3f; knee: lands %.0f, gives in %.0f, straight %.0f, swings %.0f" % (FF/n, next(t for t in range(FF, n) if A[t] < -1)/n, TO/n, H.min(), H.max(), kn[0], max(kn[:n//3]), min(kn[n//4:n//2]), max(kn)))
    return dict(g, D=out, h=np.stack([sway, H-1, 0*H], 1))
# ---------------------------------------------------------------- made here: quiet standing and sitting
def stand(sec=12, fps=6, width=.25, toe=9, step=.03, shift=.030, tilt=2.6, flex=13, back=2.5, lean=.5, head=0, look=5, knee=7, fidget=1., turnin=10):
    """the feet stay where they are, the weight goes slowly from one leg to the other, breathing, the head looks about a little"""
    n = int(sec*fps); t = np.arange(n)/n; w = 2*np.pi*t; D = np.tile(np.eye(3), (n, 24, 1, 1)); S = lambda x: 1/(1+np.exp(-x)); s = low(.62*(2*(S((t-.06)*70)-S((t-.52)*70))-1), 7)+.10*np.sin(w*2+1)*fidget; br = np.sin(w*round(sec/4)); L = np.sqrt(L1**2+L2**2+2*L1*L2*np.cos(np.radians(knee)))
    sway, ls, px, yaw = shift*s, tilt*s, .006*np.sin(w+2)*fidget, (1.6*np.sin(w+.5)+s)*fidget; R = np.array([Ry(a)@Rz(b) for a, b in zip(yaw, ls)]); D[:, 0] = R; at = lambda i, k: R[i]@np.array([k*HX, 0, 0])+[sway[i], 0, px[i]]; foot = lambda k: np.array([k*width/2, AN, k*step/2]); H = np.zeros(n)
    for i in range(n): c = [(lambda d: d[1]+np.sqrt(L*L-d[0]**2-d[2]**2))(foot(k)-at(i, k)) for k in (1, -1)]; k = S(s[i]*9); H[i] = c[0]*k+c[1]*(1-k)
    H = low(H, 8); N = lambda a, b, c: a*np.sin(w+b)+.5*a*np.sin(2*w+c)
    for k, q in ((1, "Left"), (-1, "Right")):
        for i in range(n): d = foot(k)-at(i, k)-[0, H[i], 0]; l = min(np.linalg.norm(d), .9992*(L1+L2)); d = d/np.linalg.norm(d); fw = Ry(k*toe*.8)@FW; fw = fw-d*(fw@d); fw /= np.linalg.norm(fw); x = (L1**2-L2**2+l*l)/(2*l); th = d*x+fw*np.sqrt(max(0, L1**2-x*x)); o = Ry(k*toe*.6); D[i, IX[q+"UpLeg"]] = arc(o@DN, th)@o; D[i, IX[q+"Leg"]] = arc(o@DN, d*l-th)@o; D[i, IX[q+"Foot"]] = D[i, IX[q+"ToeBase"]] = Ry(k*toe)
    ch = np.array([Ry(a*.3)@Rz(-b*.55)@Rx(lean-.7*c) for a, b, c in zip(yaw, ls, br)]); lo = np.array([Ry(a*.6)@Rz(b*.2)@Rx(lean*.4) for a, b in zip(yaw, ls)]); D[:, 1] = lo; D[:, 2] = mean(np.stack([lo, ch])); D[:, 3] = ch; hy, hp = N(look, .7, 2.1)*fidget, N(1.6, 1.9, .3)*fidget
    D[:, 4] = [Ry(a*.45)@Rx(lean+4+b*.4)@Rz(-c*.2) for a, b, c in zip(hy, hp, ls)]; D[:, 5:8] = np.array([Ry(a)@Rx(head+b)@Rz(c) for a, b, c in zip(hy, hp, ls*.25+N(1.2, 4, 1))])[:, None]
    for k, q in ((1, "Left"), (-1, "Right")): v = N(.8, 1+k, 2-k)*fidget; D[:, IX[q+"Shoulder"]] = [c@Rz(-k*1.5+k*.9*b) for c, b in zip(ch, br)]; D[:, IX[q+"Arm"]] = [Ry(-k*turnin*.4)@Rx(back+a*.6)@Rz(-k*.4*b) for a, b in zip(v, br)]; f = np.array([Ry(-k*turnin)@Rx(-flex+back+a) for a in v]); D[:, IX[q+"ForeArm"]] = f; D[:, IX[q+"Hand"]] = f@Rx(-9)
    return D, np.stack([sway, H-1, px], 1), fps
def sit(sec=8, fps=5, car=False):
    """upright on a chair, or leaning back in the seat of a car: hands on the thighs, feet flat"""
    n = int(sec*fps); w = 2*np.pi*np.arange(n)/n; D = np.tile(np.eye(3), (n, 24, 1, 1)); h = np.zeros((n, 3)); h[:, 1] = -.47; b = 22 if car else 3
    for i in range(n):
        br = np.sin(2*w[i]); ch = Rx(-b+(7 if car else 4)-.7*br); D[i, :4] = [Rx(-b-3), Rx(-b+1), Rx(-b+3), ch]; D[i, 4] = Rx(2 if car else 7); D[i, 5:8] = Ry(4*np.sin(w[i]+.6)+2*np.sin(2*w[i]))@Rx(1.4*np.sin(w[i]+2))
        for k, q in ((1, "Left"), (-1, "Right")): f = Ry(-k*10)@Rx(-66 if car else -62)@Ry(-k*62); fo = Ry(k*8)@Rx(-22 if car else 0); D[i, IX[q+"Shoulder"]:IX[q+"Shoulder"]+4] = [ch@Rz(-k*1.5+k*.9*br), Ry(k*4)@Rx(-14 if car else -20)@Rz(k*3), f, f@Rx(2)]; D[i, IX[q+"UpLeg"]:IX[q+"UpLeg"]+4] = [Ry(k*7)@Rx(-92 if car else -86), Ry(k*5)@Rx(-38 if car else -2), fo, fo]
    return D, h, fps
# ---------------------------------------------------------------- the set
def clip(name, D, h, fps, **k): q = np.stack([Ro.from_matrix(D[:, j] if P[j] < 0 else tr(D[:, P[j]])@D[:, j]).as_quat() for j in range(24)], 1); return dict(k, name=name, n=len(D), fps=round(float(fps), 4), hy=1, kan=1, q=16000), q*np.where(q[..., 3:] < 0, -1, 1), h
def save(clips, f):
    b = []; add = lambda a: b.append(a.tobytes()+b"\0"*(-len(a.tobytes()) % 4))
    for _, q, h in clips: e = np.round(q.reshape(len(q), 96)*16000).astype(np.int64); d = e.copy(); d[1:] -= e[:-1]; d = d.astype(np.int16).T.reshape(-1).copy().view(np.uint8); add(d[0::2].copy()); add(d[1::2].copy()); add(np.round(h*5000).astype(np.int16))
    j = json.dumps(dict(names=T, par=P, men=[], clips=[c for c, _, _ in clips]), separators=(",", ":")).encode(); j += b" "*(-len(j) % 4); z = zlib.compress(struct.pack("<I", len(j))+j+b"".join(b), 9); open(f, "wb").write(z); print(f, len(z), "bytes")
WALKS = [ # name: whose steps
    ("yur", ["07_01", "07_02", "35_01", "35_02"], dict(arm=.92), dict(width=.095)), ("yur2", ["136_21", "136_22"], {}, dict(width=.10, toe=8)),        # men
    ("yurf", ["82_11", "82_08"], {}, dict(width=.07, toe=4)), ("yurf2", ["113_25"], dict(arm=1.1), dict(width=.075, toe=5)),                              # women
    ("yurk", ["16_15", "16_16"], dict(lean=7, head=3, arm=.8), dict(width=.12, toe=11)), ("tez", ["136_21", "136_22", "82_11"], dict(arm=1.25), dict(width=.08, toe=5))]   # an old man, children
STANDS = [("tur", {}), ("turf", dict(width=.17, toe=6, step=.06, shift=.032, tilt=3.4, flex=17, look=6, turnin=14, knee=6)), ("turk", dict(width=.27, toe=12, lean=5, head=2, flex=22, knee=11, shift=.02, look=4, back=1)), ("turc", dict(width=.2, toe=6, fidget=1.7, shift=.035, look=9, flex=14))]
if __name__ == "__main__":
    C = []
    for name, files, a, b in WALKS: print(name); g = clean(gait(files, **a), **b); C.append(clip(name, g["D"], g["h"], 32/g["sec"], walk=1, speed=round(g["speed"], 4), g=1))
    for name, a in STANDS: C.append(clip(name, *stand(**a), g=1))
    C += [clip("otir", *sit(), g=0), clip("otirm", *sit(car=True), g=0)]; save(C, OUT)
