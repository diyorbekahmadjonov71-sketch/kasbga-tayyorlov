// Mahalla devorlari: uylar orasidagi hovlilar ko'chadan devor va darvoza bilan ajratiladi. Yo'lak, yo'lakcha va uylarga tegmaydi.
import * as THREE from "three";
import { YK } from "./shxarita.js";
const h2 = (a, b) => { let t = (Math.imul(Math.round(a * 5) | 0, 374761393) + Math.imul(Math.round(b * 5) | 0, 668265263)) | 0; t = Math.imul(t ^ (t >>> 13), 1274126177); return ((t ^ (t >>> 16)) >>> 0) / 4294967296; };
const GATE = [[8, 492, 792, 0], [8, 180, 476, 1], [9, 208, 548, 0], [9, 204, 500, 1], [9, 504, 840, 1]], TINT = ["#ffffff", "#fff3e0", "#f3dfc2", "#e8d2b4", "#e6f0f2", "#fbeedd"].map((c) => new THREE.Color(c)), CAP = ["#7d5a48", "#6f7a80", "#8a8a86", "#57708a"].map((c) => new THREE.Color(c)), ST = 1.5, GH = 3.05,
  STRIP = [[8, 6, 82, .5, 4], [8, 778, 848, 0, 4], [9, 4, 52, .5, 4], [8, 6, 82, .5, 4]], SW = 164; // pieces of the facade pictures without windows: picture, from, to (pixels), bottom
let grid = null; const pave = (M, x, z, r) => { // distance to the pavements people use
  const K = 30, k = (a, b) => Math.floor(a / K) * 65536 + Math.floor(b / K); if (!grid) { grid = new Map(); for (const w of M.W) for (let i = 2; i < w.p.length; i += 2) { const s = [w.p[i - 2], w.p[i - 1], w.p[i], w.p[i + 1]], x0 = Math.floor((Math.min(s[0], s[2]) - 3) / K), x1 = Math.floor((Math.max(s[0], s[2]) + 3) / K), z0 = Math.floor((Math.min(s[1], s[3]) - 3) / K), z1 = Math.floor((Math.max(s[1], s[3]) + 3) / K); for (let a = x0; a <= x1; a++) for (let b = z0; b <= z1; b++) { const q = a * 65536 + b; if (!grid.has(q)) grid.set(q, []); grid.get(q).push(s); } } }
  for (const s of grid.get(k(x, z)) || []) { const vx = s[2] - s[0], vz = s[3] - s[1], L = vx * vx + vz * vz || 1; let t = ((x - s[0]) * vx + (z - s[1]) * vz) / L; t = t < 0 ? 0 : t > 1 ? 1 : t; if ((s[0] + vx * t - x) ** 2 + (s[1] + vz * t - z) ** 2 < r * r) return true; } return false; };
const done = new Set();
export function* yardWalls(S, g, t, lanes) {
  const { M } = S, B = M.B; let n = 0; for (let i = M.tileB[t]; i < M.tileB[t + 1]; i++) if (B.kind[i] === 8 || B.kind[i] === 9) n++; if (n < 7) return; const ox = M.tileX(t), oz = M.tileZ(t), T = M.T, o = {}, seg = [], first = !done.has(t), solid = []; done.add(t);
  for (const l of lanes) for (let i = 2; i < l.p.length; i += 2) seg.push(ox + l.p[i - 2], oz + l.p[i - 1], ox + l.p[i], oz + l.p[i + 1], l.w / 2);
  const lane = (x, z, m) => { for (let i = 0; i < seg.length; i += 5) { const vx = seg[i + 2] - seg[i], vz = seg[i + 3] - seg[i + 1], L = vx * vx + vz * vz || 1; let q = ((x - seg[i]) * vx + (z - seg[i + 1]) * vz) / L; q = q < 0 ? 0 : q > 1 ? 1 : q; if ((seg[i] + vx * q - x) ** 2 + (seg[i + 1] + vz * q - z) ** 2 < (seg[i + 4] + m) ** 2) return true; } return false; };
  let work = 0; for (const e of M.E) {
    if (e.cls !== 2 || e.inner || e.len < 14) continue; const a = M.N[e.a], b = M.N[e.b]; if (Math.max(a.x, b.x) < ox - 40 || Math.min(a.x, b.x) > ox + T + 40 || Math.max(a.z, b.z) < oz - 40 || Math.min(a.z, b.z) > oz + T + 40) continue; if (++work % 6 === 0) yield;
    for (const sd of [-1, 1]) {
      let run = []; const flush = () => { if (run.length > 3) wall(run); run = []; };
      for (let s = e.ca + 1; s <= e.len - e.cb - 1; s += ST) { M.at(e, s, o); const u = (e.w / 2 + 4.75) * sd, x = o.x - o.dz * u, z = o.z + o.dx * u; if (x < ox || x >= ox + T || z < oz || z >= oz + T || M.onRoad(x, z, 2.2) || M.wallD(x, z, 9.5) >= 9.5 || M.wallD(x, z, 1.2) < .7 || lane(x, z, .8) || pave(M, x, z, .75)) { flush(); continue; } run.push([x, z, -o.dz * -sd, o.dx * -sd]); } // the last two numbers point to the street
      flush();
    }
  }
  function wall(R) {
    const c = TINT[Math.floor(h2(R[0][0], R[0][1]) * TINT.length)], cap = CAP[Math.floor(h2(R[0][1], R[0][0]) * CAP.length)], sd = Math.floor(h2(R[1][0], R[1][1]) * 255), P = STRIP[Math.floor(h2(R[0][0] + 7, R[0][1]) * STRIP.length)], pu = P[1] + h2(R[0][1], R[1][0]) * (P[2] - P[1]), HT = 1.95 + Math.floor(h2(R[1][1], R[0][0]) * 4) * .15, gates = new Set(); for (let i = 1 + Math.floor(h2(R[2][0], R[2][1]) * Math.min(5, R.length - 3)); i < R.length - 2; i += 8 + Math.floor(h2(R[i][0], R[i][1]) * 9)) gates.add(i);
    const skin = (i) => (i % 2 ? [(pu + SW) / 1024, pu / 1024] : [pu / 1024, (pu + SW) / 1024]), v1 = P[3] + .004 + .488 * (HT + .2) / 4.6;
    const face = (p, q, y0, y1, u0, u1, v0, v1, L, f, cl, k = 0) => { const nx = p[2] * f, nz = p[3] * f, A = [p[0] + p[2] * k, p[1] + p[3] * k], C = [q[0] + q[2] * k, q[1] + q[3] * k], b = [L, sd, 1, L > 10 ? 0 : 1], o1 = g.v(A[0], y0, A[1], nx, 0, nz, u0, v0, b, cl, 0); g.v(C[0], y0, C[1], nx, 0, nz, u1, v0, b, cl, 0); g.v(C[0], y1, C[1], nx, 0, nz, u1, v1, b, cl, 0); g.v(A[0], y1, A[1], nx, 0, nz, u0, v1, b, cl, 0); const cr = ((C[0] - A[0]) * nz - (C[1] - A[1]) * nx) > 0; cr ? g.i.push(o1, o1 + 1, o1 + 2, o1, o1 + 2, o1 + 3) : g.i.push(o1, o1 + 2, o1 + 1, o1, o1 + 3, o1 + 2); };
    const top = (p, q, y, w, cl) => { const b = [22, sd, 1, 0], P = (r, k) => [r[0] + r[2] * k, r[1] + r[3] * k], a = P(p, w), c1 = P(q, w), d = P(q, -w), e1 = P(p, -w), o1 = g.v(a[0], y, a[1], 0, 1, 0, 0, 0, b, cl, 0); g.v(c1[0], y, c1[1], 0, 1, 0, .4, 0, b, cl, 0); g.v(d[0], y, d[1], 0, 1, 0, .4, .2, b, cl, 0); g.v(e1[0], y, e1[1], 0, 1, 0, 0, .2, b, cl, 0); const cr = (c1[0] - a[0]) * (d[1] - a[1]) - (c1[1] - a[1]) * (d[0] - a[0]) > 0; cr ? g.i.push(o1, o1 + 2, o1 + 1, o1, o1 + 3, o1 + 2) : g.i.push(o1, o1 + 1, o1 + 2, o1, o1 + 2, o1 + 3); face(p, q, y - .1, y, 0, .4, 0, .1, 22, 1, cl, w); };
    for (let i = 0; i + 1 < R.length; i++) {
      if (gates.has(i) && i + 2 < R.length) { const p = R[i], q = R[i + 2], G = GATE[Math.floor(h2(p[0], p[1]) * GATE.length)], v0 = (G[3] ? 0 : .5) + .004; let u0 = G[1] / 942, u1 = G[2] / 942; const left = (q[0] - p[0]) * p[3] - (q[1] - p[1]) * p[2] > 0; if (left) [u0, u1] = [u1, u0]; face(p, q, YK - .2, YK + GH, u0, u1, v0, v0 + .492 * GH / 4.6, G[0], 1, TINT[0], .14); face(p, q, YK - .2, YK + GH, 0, 1, 0, 1, 20, -1, c, -.12); top(p, q, YK + GH, .3, cap); for (const [r, m] of [[p, -1], [q, 1]]) { const w = { 0: r[0], 1: r[1] }, dx = (q[0] - p[0]), dz = (q[1] - p[1]), L = Math.hypot(dx, dz) || 1, A = [r[0] + r[2] * .14, r[1] + r[3] * .14, dx / L * m, dz / L * m], C = [r[0] - r[2] * .12, r[1] - r[3] * .12, dx / L * m, dz / L * m]; face(A, C, YK, YK + GH, 0, .1, 0, 1, 20, 1, c); void w; } i++; }
      else { const p = R[i], q = R[i + 1]; { const [a, b] = skin(i); face(p, q, YK - .2, YK + HT, a, b, P[3] + .004, v1, P[0], 1, c, .11); } face(p, q, YK - .2, YK + HT, i * .5, i * .5 + .5, 0, .75, 20, -1, c, -.11); top(p, q, YK + HT, .19, cap); }
    }
    if (first) for (const p of R) { S.block(p[0], p[1], 1.0); solid.push([p[0], p[1], .42]); }
  }
  if (first && solid.length) (S.wallSolid || (S.wallSolid = [])).push(...solid);
}
