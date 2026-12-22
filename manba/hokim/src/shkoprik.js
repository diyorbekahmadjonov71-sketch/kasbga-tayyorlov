// Ko'priklar va yer osti yo'llari: yo'l usti, devorlar, to'siqlar, ustunlar, tunnel ichi.
import * as THREE from "three";
import { Mesh3, stations, ribbon } from "./shyer.js";
import { YK } from "./shxarita.js";

export function buildStructures(M) {
  const out = [], walls = [], lamps = [], groups = [];
  const list = M.E.filter((e) => e.prof), done = new Set();
  for (const e of list) { if (done.has(e)) continue; const g = [e]; done.add(e); for (let i = 0; i < g.length; i++) for (const f of list) if (!done.has(f) && [f.a, f.b].some((n) => [g[i].a, g[i].b].some((m) => Math.hypot(M.N[n].x - M.N[m].x, M.N[n].z - M.N[m].z) < 60))) { done.add(f); g.push(f); } groups.push(g); }
  for (const g of groups) {
    const m = new Mesh3(), ceil = new Mesh3();
    for (const e of g) {
      const q = e.prof, h = e.w / 2, up = q.H > 0, st = stations(M, e, 0, e.len, 4), y = st.map((s) => M.height(e, s.s));
      const at = (s, u, yy) => [s.x + s.nx * u, yy, s.z + s.nz * u];
      const strip = (A, B, u0, y0a, y0b, u1, y1a, y1b, n, k, mm = m) => { const a = mm.v(...at(A, u0, y0a), ...n, k, 0, A.s), b = mm.v(...at(A, u1, y1a), ...n, k, 1, A.s), c = mm.v(...at(B, u1, y1b), ...n, k, 1, B.s), d = mm.v(...at(B, u0, y0b), ...n, k, 0, B.s); mm.quad(a, b, c, d); };
      let run = 0, lampS = 0;
      for (let i = 1; i < st.length; i++) {
        const A = st[i - 1], B = st[i], a = y[i - 1], b = y[i]; if (Math.abs(a) < .005 && Math.abs(b) < .005) continue; run += B.s - A.s; lampS += B.s - A.s;
        ribbon(m, M, e, A, B);
        for (const sd of [-1, 1]) {
          const R = [A.nx * sd, 0, A.nz * sd], L = [-R[0], 0, -R[2]], f = (u0, a0, b0, u1, a1, b1, n, k) => (sd > 0 ? strip(A, B, u0 * sd, a0, b0, u1 * sd, a1, b1, n, k) : strip(B, A, u0 * sd, b0, a0, u1 * sd, b1, a1, n, k));
          if (up) {
            f(h, a, b, h, a + .95, b + .95, L, [7]); f(h, a + .95, b + .95, h + .3, a + .95, b + .95, [0, 1, 0], [7]); f(h + .3, a + .95, b + .95, h + .3, a - 1.05, b - 1.05, R, [7]);
            if (Math.min(a, b) < 3.1) f(h + .28, a - 1, b - 1, h + .28, -.2, -.2, R, [7]);
            walls.push({ y0: Math.min(a, b) - 1.2, y1: Math.max(a, b) + 1, ax: A.x + A.nx * sd * (h + .1), az: A.z + A.nz * sd * (h + .1), bx: B.x + B.nx * sd * (h + .1), bz: B.z + B.nz * sd * (h + .1), low: Math.min(a, b) < 3.1 });
          } else {
            const mid = (A.s + B.s) / 2, open = mid < q.lo || mid > q.hi;
            f(h, a - .1, b - .1, h, open ? YK + .9 : -.45, open ? YK + .9 : -.45, L, [open ? 7 : 8]);
            if (open) { f(h, YK + .9, YK + .9, h + .36, YK + .9, YK + .9, [0, 1, 0], [7]); f(h + .36, YK + .9, YK + .9, h + .36, -.1, -.1, R, [7]); walls.push({ y0: -6, y1: 1.2, ax: A.x + A.nx * sd * (h + .15), az: A.z + A.nz * sd * (h + .15), bx: B.x + B.nx * sd * (h + .15), bz: B.z + B.nz * sd * (h + .15), low: true }); }
            else walls.push({ y0: -6, y1: -.4, ax: A.x + A.nx * sd * h, az: A.z + A.nz * sd * h, bx: B.x + B.nx * sd * h, bz: B.z + B.nz * sd * h, low: false });
          }
        }
        if (up) { strip(B, A, -(h + .28), b - 1.05, a - 1.05, h + .28, b - 1.05, a - 1.05, [0, -1, 0], [7]); if (run > 26 && Math.min(a, b) > 3.1 && !crosses(M, e, A)) { run = 0; pier(m, A, h, a - 1.05); walls.push({ y0: -1, y1: a - 1, pier: true, x: A.x, z: A.z, r: 1.1 }); } }
        else { const mid = (A.s + B.s) / 2; if (mid > q.lo && mid < q.hi) { strip(B, A, -h - .1, -.45, -.45, h + .1, -.45, -.45, [0, -1, 0], [7], ceil); if (lampS > 9) { lampS = 0; lamps.push([A.x, -.62, A.z, Math.atan2(A.dx, A.dz)]); } } }
      }
      if (!up) for (const s of [q.lo, q.hi]) if (s > 0 && s < e.len) { // the beam over the mouth of the tunnel
        const o = M.at(e, s, {}), f = s === q.lo ? -1 : 1, nx = -o.dz, nz = o.dx, n = [o.dx * f, 0, o.dz * f], P = (u, yy) => [o.x + nx * u, yy, o.z + nz * u], w = h + .36, v = [m.v(...P(-w, -1.05), ...n, [7]), m.v(...P(w, -1.05), ...n, [7]), m.v(...P(w, YK + .9), ...n, [7]), m.v(...P(-w, YK + .9), ...n, [7])]; if (f < 0) m.quad(v[0], v[1], v[2], v[3]); else m.quad(v[1], v[0], v[3], v[2]);
        const b = [m.v(...P(-w, YK + .9), -n[0], 0, -n[2], [7]), m.v(...P(w, YK + .9), -n[0], 0, -n[2], [7]), m.v(...P(w, 0), -n[0], 0, -n[2], [7]), m.v(...P(-w, 0), -n[0], 0, -n[2], [7])]; if (f < 0) m.quad(b[0], b[1], b[2], b[3]); else m.quad(b[1], b[0], b[3], b[2]);
        walls.push({ y0: -.5, y1: 1.2, ax: P(-w, 0)[0], az: P(-w, 0)[2], bx: P(w, 0)[0], bz: P(w, 0)[2], low: true });
      }
    }
    if (m.n3) { const G = m.geometry(); G.computeBoundingSphere(); const o = { geo: G, up: g[0].prof.H > 0 }; if (ceil.n3) o.ceil = ceil.geometry(); out.push(o); }
  }
  return { list: out, walls, lamps };
}
function crosses(M, e, s) { for (const f of M.E) if (!f.prof && !f.inner && Math.abs(M.N[f.a].x - s.x) + Math.abs(M.N[f.a].z - s.z) < 900) { const q = nearOn(f, s.x, s.z); if (q < f.w / 2 + 2.4) return true; } return false; }
function nearOn(f, x, z) { let d = 1e9; const p = f.p; for (let i = 2; i < p.length; i += 2) { const vx = p[i] - p[i - 2], vz = p[i + 1] - p[i - 1], L = vx * vx + vz * vz || 1; let t = ((x - p[i - 2]) * vx + (z - p[i - 1]) * vz) / L; t = t < 0 ? 0 : t > 1 ? 1 : t; d = Math.min(d, Math.hypot(p[i - 2] + vx * t - x, p[i - 1] + vz * t - z)); } return d; }
function pier(m, s, h, top) {
  const k = [7], N = 12, r = .95, ring = (yy, rr) => { const l = []; for (let i = 0; i <= N; i++) { const a = i / N * Math.PI * 2; l.push(m.v(s.x + Math.cos(a) * rr, yy, s.z + Math.sin(a) * rr, Math.cos(a), 0, Math.sin(a), k)); } return l; };
  const a = ring(-.2, r), b = ring(top - 1.1, r), c = ring(top, Math.min(h, r * 2.6)); for (const [p, q] of [[a, b], [b, c]]) for (let i = 0; i < N; i++) m.quad(p[i + 1], p[i], q[i], q[i + 1]);
}
