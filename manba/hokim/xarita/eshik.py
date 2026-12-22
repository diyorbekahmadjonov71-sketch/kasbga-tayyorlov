"""Patrul mashinasining haydovchi eshigini tanasidan kesib oladi (eshik chizig'i bo'yicha), shunda u o'yinda ochiladi."""
import numpy as np
from shapely.geometry import Polygon
from shapely.ops import triangulate
# door outline seen from the left: z (forward), y (up)
LINE = [(.945, 1.03), (.935, .60), (.905, .285), (-.135, .285), (-.155, .70), (-.165, 1.07), (-.255, 1.475), (-.05, 1.475), (.15, 1.445), (.35, 1.375), (.55, 1.285), (.75, 1.165), (.88, 1.07)]
def cut(p, n, u, i):
    D = Polygon(LINE); T = i.reshape(-1, 3).astype(int); A = [[], []]          # 0 = stays, 1 = door
    V = [list(p), list(n), list(u)]
    def add(q, w, t, side):
        b = len(V[0]); V[0].append(w@p[t]); m = w@n[t]; V[1].append(m/(np.linalg.norm(m)+1e-9)); V[2].append(w@u[t]); return b
    for t in T:
        a = p[t]; c = a.mean(0)
        if c[0] < .42: A[0].append(t); continue
        if c[0] > .93 and c[1] > .97 and .45 < c[2] < 1.02: A[1].append(t); continue      # the outside mirror goes with the door
        P = Polygon(a[:, [2, 1]])
        if P.area < 1e-9: A[1 if D.contains(P.centroid) else 0].append(t); continue
        if D.contains(P): A[1].append(t); continue
        if not D.intersects(P): A[0].append(t); continue
        M = np.array([[a[0, 2], a[1, 2], a[2, 2]], [a[0, 1], a[1, 1], a[2, 1]], [1, 1, 1]]); Mi = np.linalg.inv(M); s0 = np.cross(a[1]-a[0], a[2]-a[0])[0]
        for side, G in ((1, P.intersection(D)), (0, P.difference(D))):
            for g in getattr(G, "geoms", [G]):
                if g.geom_type != "Polygon" or g.area < 1e-8: continue
                for k in triangulate(g):
                    if not g.buffer(1e-6).contains(k.centroid) or k.area < 1e-9: continue
                    q = np.array(k.exterior.coords)[:3]; w = [np.clip(Mi@[x, y, 1], 0, 1) for x, y in q]; ix = [add(None, e/e.sum(), t, side) for e in w]; r = [V[0][e] for e in ix]
                    if np.cross(r[1]-r[0], r[2]-r[0])[0]*s0 < 0: ix = [ix[0], ix[2], ix[1]]
                    A[side].append(np.array(ix))
    p, n, u = (np.array(v, np.float32) for v in V); out = []
    for L in A: j = np.array(L).reshape(-1); q, inv = np.unique(j, return_inverse=True); out.append((p[q], n[q], u[q], inv.astype(np.uint32)))
    return out
