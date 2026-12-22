// To'xtab turgan mashinalar: hovli yo'llari chetida va avtoturargohlarda. Joyi har doim bir xil (koordinatadan hisoblanadi), yo'lak va daraxtlarga tegmaydi.
import { KIND } from "./shharakat.js";
import { pickPaint } from "./shmashina.js";
const h2 = (a, b) => { let t = (Math.imul(Math.round(a * 7) | 0, 374761393) + Math.imul(Math.round(b * 7) | 0, 668265263)) | 0; t = Math.imul(t ^ (t >>> 13), 1274126177); return ((t ^ (t >>> 16)) >>> 0) / 4294967296; };
const TYPES = [["cobalt", 28], ["gentra", 22], ["spark", 15], ["damas", 13], ["tracker", 10], ["vaz", 9]], SUM = TYPES.reduce((a, t) => a + t[1], 0);
export function createParking(S, solid) {
  const { M } = S, all = new Map(), done = new Set();
  const car = (x, z, h) => { let r = h2(x + 3, z - 5) * SUM, type = "cobalt"; for (const [n, k] of TYPES) if ((r -= k) <= 0) { type = n; break; } const k = KIND[type]; return { type, x, y: M.onRoad(x, z, 0) ? 0 : .13, z, h: h2(z, x) < .3 ? h + Math.PI : h, L: k[0], W: k[1], v: 0, col: pickPaint(h2(x * 1.7, z * 2.3)), plate: Math.floor(h2(z + 9, x) * 64), dark: true, spin: 0, steer: (h2(x, z + 4) - .5) * .5 }; };
  S.onTile.push({
    build: function* (T) {
      yield; const list = (T.park = []), ox = M.tileX(T.t), oz = M.tileZ(T.t), tr = T.plants ? T.plants.trees : []; const free = (x, z, h, edge) => { const fx = Math.sin(h), fz = Math.cos(h); if (M.tileAt(x, z) !== T.t) return false; for (const f of [-1.7, 0, 1.7]) { const px = x + fx * f, pz = z + fz * f; if (M.onRoad(px, pz, edge) || M.wallD(px, pz, 1.8) < 1.25 || S.busy(px, pz)) return false; for (let i = 0; i < tr.length; i += 5) if ((tr[i] - px) ** 2 + (tr[i + 1] - pz) ** 2 < 2.6) return false; } return !list.some((c) => (c.x - x) ** 2 + (c.z - z) ** 2 < 10); };
      for (const l of T.lanes) if (l.type === 2 && l.p.length > 3) { let left = 3; for (let q = 2; q < l.p.length; q += 2) { const ax = ox + l.p[q - 2], az = oz + l.p[q - 1], dx = ox + l.p[q] - ax, dz = oz + l.p[q + 1] - az, L = Math.hypot(dx, dz); if (L < .1) continue; let s = left; for (; s < L - 2; s += 5.9) { const x0 = ax + dx / L * s, z0 = az + dz / L * s, r = h2(x0, z0); if (r > .52) continue; const sd = r < .26 ? 1 : -1, o = l.w / 2 + .75, x = x0 - dz / L * o * sd, z = z0 + dx / L * o * sd, h = Math.atan2(dx, dz) + (h2(x, z) - .5) * .06; if (list.length < 16 && free(x, z, h, 5.6)) list.push(car(x, z, h)); } left = s - L; } }
      yield;
      for (const a of M.areas(T.t)) if (a.kind === 6) { // rows of a car park: along its longest side
        const R = a.p[0]; let b = 0, dx = 1, dz = 0, x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9; for (let i = 0; i < R.length; i += 2) { const j = (i + 2) % R.length, ex = R[j] - R[i], ez = R[j + 1] - R[i + 1], L = Math.hypot(ex, ez); if (L > b) { b = L; dx = ex / L; dz = ez / L; } } if (b < 9) continue; let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9; for (let i = 0; i < R.length; i += 2) { const u = R[i] * dx + R[i + 1] * dz, v = -R[i] * dz + R[i + 1] * dx; u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
        const inn = (x, z) => { let c = false; for (const P of a.p) for (let i = 0, j = P.length - 2; i < P.length; j = i, i += 2) if (P[i + 1] > z !== P[j + 1] > z && x < (P[j] - P[i]) * (z - P[i + 1]) / (P[j + 1] - P[i + 1]) + P[i]) c = !c; return c; }; let row = 0;
        for (let v = v0 + 2.9; v < v1 - 2; v += row++ % 2 ? 11.4 : 5.6) for (let u = u0 + 1.8; u < u1 - 1.4; u += 2.75) { const x = u * dx - v * dz, z = u * dz + v * dx; if (h2(ox + x, oz + z) > .62 || !inn(x + dz * 2, z - dx * 2) || !inn(x - dz * 2, z + dx * 2)) continue; const X = ox + x, Z = oz + z, h = Math.atan2(-dz, dx); if (list.length < 46 && free(X, Z, h, 1.5)) list.push(car(X, Z, h)); } }
    },
    add: (T) => { all.set(T.t, T.park || []); if (!done.has(T.t)) { done.add(T.t); for (const c of T.park || []) for (const f of [-.31, 0, .31]) solid([[c.x + Math.sin(c.h) * c.L * f, c.z + Math.cos(c.h) * c.L * f, c.W * .5]]); } }, drop: (T) => all.delete(T.t) });
  let at = [1e9, 1e9], near = [];
  /** the nearest parked cars, looked up again every few metres */
  return { near(x, z, R, max) { if ((x - at[0]) ** 2 + (z - at[1]) ** 2 > 36 || near.k !== all.size) { at = [x, z]; const l = []; for (const p of all.values()) for (const c of p) { const d = (c.x - x) ** 2 + (c.z - z) ** 2; if (d < R * R) l.push([d, c]); } l.sort((a, b) => a[0] - b[0]); near = l.slice(0, max).map((q) => q[1]); near.k = all.size; } return near; }, all };
}
