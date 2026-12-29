// Toshkent xaritasi: xarita.bin ni ochadi va o'yin ishlatadigan ko'rinishga keltiradi (ko'chalar, chorrahalar, binolar, bo'laklar).
// Birlik metr; x sharqqa, z janubga. Yo'nalish: x=sin h, z=cos h. O'ng tomon (dx,dz) uchun: (-dz,dx).
import { unzlibSync } from "three/examples/jsm/libs/fflate.module.js";

export const YK = .15;                            // yo'lak va maysa yo'ldan shuncha baland
const smooth = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));

export function openMap(b64) {
  let u8;
  if (typeof b64 === "string") { const s = atob(b64); u8 = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u8[i] = s.charCodeAt(i); } else u8 = b64;
  const raw = unzlibSync(u8), n = new DataView(raw.buffer, raw.byteOffset).getUint32(0, true), hd = JSON.parse(new TextDecoder().decode(raw.subarray(4, 4 + n)));
  const S = {}; let o = 4 + n; for (const [k, l] of hd.bolim) { S[k] = o; o += l; }
  const rd = (k) => { let p = S[k]; const f = () => { let r = 0, m = 1, b; do { b = raw[p++]; r += (b & 127) * m; m *= 128; } while (b & 128); return r % 2 ? -(r + 1) / 2 : r / 2; }; f.pos = () => p; f.seek = (q) => (p = q); return f; };
  const T = hd.plitka, NX = hd.nx, NZ = hd.nz, NT = NX * NZ;
  const M = { T, NX, NZ, NT, tx0: hd.tx0, tz0: hd.tz0, R0: hd.chegara, R1: hd.tashqi, rects: hd.qism || [hd.chegara], names: hd.nomlar, credit: hd.manba };
  const inAny = (x, z, m) => M.rects.some((r) => x > r[0] - m && x < r[2] + m && z > r[1] - m && z < r[3] + m);
  /** is x, z in the part of the city where one can drive, at least m metres from its edge (m < 0: or up to so far outside it) */
  M.inMap = (x, z, m = 0) => (m <= 0 ? inAny(x, z, -m) : inAny(x - m, z, 0) && inAny(x + m, z, 0) && inAny(x, z - m, 0) && inAny(x, z + m, 0));
  M.tileAt = (x, z) => { const i = Math.floor(x / T) - M.tx0, j = Math.floor(z / T) - M.tz0; return i < 0 || j < 0 || i >= NX || j >= NZ ? -1 : j * NX + i; };
  M.tileX = (t) => (t % NX + M.tx0) * T; M.tileZ = (t) => (Math.floor(t / NX) + M.tz0) * T;

  // ---- ground polygons: found again when the tile is built
  const poly = (r) => { const R = []; for (let k = r(); k > 0; k--) { const m = r(), a = new Float32Array(m * 2); let x = 0, z = 0; for (let i = 0; i < m; i++) { x += r(); z += r(); a[i * 2] = x / 10; a[i * 2 + 1] = z / 10; } R.push(a); } return R; };
  const skip = (r, m) => { while (m--) r(); }, skipPoly = (r) => { for (let k = r(); k > 0; k--) skip(r, r() * 2); };
  const yer = rd("yer"), yp = new Uint32Array(NT); for (let t = 0; t < NT; t++) { yp[t] = yer.pos(); yer(); for (let k = yer(); k > 0; k--) { yer(); skipPoly(yer); } for (let q = 0; q < 2; q++) for (let k = yer(); k > 0; k--) skipPoly(yer); }
  M.ground = (t) => { yer.seek(yp[t]); const g = { road: yer(), g: [], r: [], w: [] }; for (let k = yer(); k > 0; k--) { const kind = yer(); g.g.push({ kind, p: poly(yer) }); } for (let k = yer(); k > 0; k--) g.r.push(poly(yer)); for (let k = yer(); k > 0; k--) g.w.push(poly(yer)); return g; };
  const may = rd("maydon"), mp = new Uint32Array(NT); for (let t = 0; t < NT; t++) { mp[t] = may.pos(); for (let k = may(); k > 0; k--) { may(); skipPoly(may); } }
  M.areas = (t) => { may.seek(mp[t]); const l = []; for (let k = may(); k > 0; k--) { const kind = may(); l.push({ kind, p: poly(may) }); } return l; };
  const yol = rd("yolak"), lp = new Uint32Array(NT); for (let t = 0; t < NT; t++) { lp[t] = yol.pos(); for (let k = yol(); k > 0; k--) { yol(); yol(); skip(yol, yol() * 2); } }
  M.lanes = (t) => { yol.seek(lp[t]); const l = []; for (let k = yol(); k > 0; k--) { const type = yol(), w = yol() / 5, m = yol(), p = new Float32Array(m * 2); let x = 0, z = 0; for (let i = 0; i < m; i++) { x += yol(); z += yol(); p[i * 2] = x / 10; p[i * 2 + 1] = z / 10; } l.push({ type, w, p }); } return l; };

  // ---- what the famous places add before anything is built (src/obida): walls that are no buildings of the map, surfaces of the ground, places kept free of trees and street furniture, trees, holes in the ground. Polygons are [x, z, ...] in world metres
  const X = (M.X = { walls: [], areas: [], keep: [], trees: [], cuts: [] }), hit = (l, x, z, m = 0) => { for (const q of l) { const b = q.b; if (x < b[0] - m || x > b[1] + m || z < b[2] - m || z > b[3] + m) continue; const r = q.p; let c = false; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) if (r[i + 1] > z !== r[j + 1] > z && x < ((r[j] - r[i]) * (z - r[i + 1])) / (r[j + 1] - r[i + 1]) + r[i]) c = !c; if (c) return q; } return null; };
  M.extra = (k, p, kind = 0) => { let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (let i = 0; i < p.length; i += 2) { a = Math.min(a, p[i]); b = Math.max(b, p[i]); c = Math.min(c, p[i + 1]); d = Math.max(d, p[i + 1]); } X[k].push({ p, kind, b: [a, b, c, d] }); };
  M.free = (x, z) => !!hit(X.keep, x, z);
  { const own = M.areas; M.areas = (t) => { const l = own(t), ox = M.tileX(t), oz = M.tileZ(t); for (const q of X.areas) if (q.b[1] > ox && q.b[0] < ox + T && q.b[3] > oz && q.b[2] < oz + T) l.push({ kind: q.kind, p: [Float32Array.from(q.p, (v, i) => v - (i % 2 ? oz : ox))] }); return l; }; }

  // ---- buildings: flat arrays, footprints in world metres
  const cnt = rd("bino"), bt = rd("binot"), bp = rd("binop"), tb = (M.tileB = new Uint32Array(NT + 1)); let nb = 0; for (let t = 0; t < NT; t++) { tb[t] = nb; nb += cnt(); } tb[NT] = nb;
  const B = (M.B = { n: nb, kind: new Uint8Array(nb), shop: new Uint8Array(nb), roof: new Uint8Array(nb), h: new Float32Array(nb), rh: new Float32Array(nb), m: new Float32Array(nb), s: new Uint32Array(nb + 1), hole: new Map(), off: new Uint8Array(nb) }), P = [];
  for (let t = 0; t < NT; t++) {
    const ox = M.tileX(t), oz = M.tileZ(t); let lx = 0, lz = 0;
    for (let i = tb[t]; i < tb[t + 1]; i++) {
      const f = bt(); B.kind[i] = f & 15; B.shop[i] = f >> 4 & 1; B.roof[i] = f >> 5; B.h[i] = bt() / 2; B.rh[i] = bt() / 2; B.m[i] = bt() / 2; const q = bt(), m = q ? (q >> 2) + 2 : 3, nh = q & 3; B.s[i] = P.length / 2; let x = lx, z = lz;
      for (let k = 0; k < m; k++) { x += bp(); z += bp(); P.push(ox + x / 10, oz + z / 10); if (!k) { lx = x; lz = z; } }
      if (!q) { const s = P.length - 6; P.push(P[s] + P[s + 4] - P[s + 2], P[s + 1] + P[s + 5] - P[s + 3]); }
      for (let k = 0; k < nh; k++) { const c = bp(), a = new Float32Array(c * 2); let u = lx, v = lz; for (let j = 0; j < c; j++) { u += bp(); v += bp(); a[j * 2] = ox + u / 10; a[j * 2 + 1] = oz + v / 10; } if (!B.hole.has(i)) B.hole.set(i, []); B.hole.get(i).push(a); }
    }
  }
  B.s[nb] = P.length / 2; B.p = new Float32Array(P);
  // a steady number for the look of a building (colour, windows, roof), made of the place of its first corner: numbers of buildings change with every update of the map
  B.key = new Uint32Array(nb); for (let i = 0; i < nb; i++) { const k = B.s[i] * 2; B.key[i] = (Math.imul(Math.round(P[k] * 10), 73856093) ^ Math.imul(Math.round(P[k + 1] * 10), 19349663)) >>> 12; }

  // ---- the road graph
  const tug = rd("tugun"), nn = tug(), N = (M.N = []); { let x = 0, z = 0; for (let i = 0; i < nn; i++) { x += tug(); z += tug(); N.push({ i, x: x / 10, z: z / 10, c: tug(), e: [] }); } }
  const yo = rd("yol"), yq = rd("yolp"), ne = yo(), E = (M.E = []);
  for (let i = 0; i < ne; i++) {
    const a = yo(), b = a + yo(), f = yo(), e = { i, a, b, one: f & 1, cls: f >> 1 & 3, inner: f >> 3 & 1, za: f >> 5 & 1, zb: f >> 6 & 1, lf: yo(), lb: yo(), w: yo() / 10, v: yo(), name: yo(), ca: yo() / 10, cb: yo() / 10, prof: null }, m = yo(), p = new Float32Array(m * 2 + 4); let x = Math.round(N[a].x * 10), z = Math.round(N[a].z * 10); p[0] = N[a].x; p[1] = N[a].z;
    x = 0; z = 0; for (let k = 1; k <= m; k++) { x += yq(); z += yq(); p[k * 2] = N[a].x + x / 10; p[k * 2 + 1] = N[a].z + z / 10; } p[m * 2 + 2] = N[b].x; p[m * 2 + 3] = N[b].z;
    if (f >> 4 & 1) e.prof = { lo: yo() / 10, hi: yo() / 10, L: yo() / 10, H: yo() / 10 };
    const c = new Float32Array(m + 2); for (let k = 1; k < m + 2; k++) c[k] = c[k - 1] + Math.hypot(p[k * 2] - p[k * 2 - 2], p[k * 2 + 1] - p[k * 2 - 1]); e.p = p; e.c = c; e.len = c[m + 1]; e.lw = e.w / Math.max(1, e.one ? e.lf : e.lf + e.lb); if (!e.lf && !e.lb) e.lf = 1;
    E.push(e); N[a].e.push(i); N[b].e.push(i);
  }
  /** place on road e at s metres from its start; o gets x, z, dx, dz (direction a to b) */
  const at = (M.at = (e, s, o = {}) => {
    const c = e.c, p = e.p; let k = 1, h = c.length - 1; if (s <= 0) k = 1; else if (s >= e.len) k = h; else { let l = 1; while (l < h) { const q = (l + h) >> 1; if (c[q] < s) l = q + 1; else h = q; } k = l; }
    const l = c[k] - c[k - 1] || 1, t = (s - c[k - 1]) / l, i = k * 2; o.dx = (p[i] - p[i - 2]) / l; o.dz = (p[i + 1] - p[i - 1]) / l; o.x = p[i - 2] + (p[i] - p[i - 2]) * t; o.z = p[i - 1] + (p[i + 1] - p[i - 1]) * t; o.k = k; return o;
  });
  // the first 30 cm of a ramp stay flat: there the ordinary ground still lies around it
  M.height = (e, s) => { const q = e.prof; if (!q) return 0; const a = Math.abs(q.H), h = a * (s < q.lo ? smooth((s - q.lo + q.L) / q.L) : s > q.hi ? smooth((q.hi + q.L - s) / q.L) : 1); return h <= .3 ? 0 : Math.sign(q.H) * (h - .3) / (a - .3) * a; };
  /** lanes of the old quarters that touch a house on the map: nobody drives there (found when first asked) */
  M.shut = (e) => { if (e.shut === undefined) { e.shut = false; if (e.cls === 2) { const o = {}; for (let s = .5; s < e.len && !e.shut; s += 1) { at(e, s, o); for (const u of [-2.3, -1.2, 0, 1.2, 2.3]) if (M.inB(o.x - o.dz * u, o.z + o.dx * u) >= 0) { e.shut = true; break; } } } } return e.shut; };
  // grid of road pieces for "which road is here"
  const G = 25, gx = Math.ceil((M.R1[2] - M.R1[0]) / G) + 1, gz = Math.ceil((M.R1[3] - M.R1[1]) / G) + 1, cell = new Map(), gk = (x, z) => Math.floor((x - M.R1[0]) / G) + Math.floor((z - M.R1[1]) / G) * gx;
  for (const e of E) for (let k = 1; k < e.c.length; k++) { const p = e.p, i = k * 2, h = e.w / 2 + 6, x0 = Math.min(p[i], p[i - 2]) - h, x1 = Math.max(p[i], p[i - 2]) + h, z0 = Math.min(p[i + 1], p[i - 1]) - h, z1 = Math.max(p[i + 1], p[i - 1]) + h; for (let z = Math.floor((z0 - M.R1[1]) / G); z <= Math.floor((z1 - M.R1[1]) / G); z++) for (let x = Math.floor((x0 - M.R1[0]) / G); x <= Math.floor((x1 - M.R1[0]) / G); x++) { const q = x + z * gx; if (!cell.has(q)) cell.set(q, []); cell.get(q).push(e.i, k); } }
  /** nearest road: returns {e, s, d, side} where side is metres to the right of the middle; ok can refuse roads. y: the height of the one who asks: in a tunnel or on a bridge the street above or below is not his road */
  M.near = (x, z, max = 40, ok = null, y = null) => {
    let best = null, bd = max; const r = Math.ceil(max / G), cx = Math.floor((x - M.R1[0]) / G), cz = Math.floor((z - M.R1[1]) / G);
    for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const l = cell.get(cx + i + (cz + j) * gx); if (!l) continue; for (let q = 0; q < l.length; q += 2) { const e = E[l[q]], k = l[q + 1], p = e.p, n = k * 2; if (ok && !ok(e)) continue; const ax = p[n - 2], az = p[n - 1], vx = p[n] - ax, vz = p[n + 1] - az, L = vx * vx + vz * vz || 1; let t = ((x - ax) * vx + (z - az) * vz) / L; t = t < 0 ? 0 : t > 1 ? 1 : t; const d = Math.hypot(ax + vx * t - x, az + vz * t - z); if (d < bd) { const l2 = Math.sqrt(L); if (y !== null && (e.prof ? Math.abs(M.height(e, e.c[k - 1] + t * l2) - y) : Math.abs(y)) > 2.6) continue; bd = d; best = { e, s: e.c[k - 1] + t * l2, d, side: ((x - ax) * -vz + (z - az) * vx) / l2 }; } } }
    return best;
  };

  /** is x, z on a carriageway (or closer to one than m metres)? returns the road or null; roads that pass above or below do not count */
  M.onRoad = (x, z, m = 0) => {
    const l = cell.get(Math.floor((x - M.R1[0]) / G) + Math.floor((z - M.R1[1]) / G) * gx); if (!l) return null;
    for (let q = 0; q < l.length; q += 2) { const e = E[l[q]], k = l[q + 1], p = e.p, n = k * 2, ax = p[n - 2], az = p[n - 1], vx = p[n] - ax, vz = p[n + 1] - az, L = vx * vx + vz * vz || 1; let t = ((x - ax) * vx + (z - az) * vz) / L; t = t < 0 ? 0 : t > 1 ? 1 : t; if (Math.hypot(ax + vx * t - x, az + vz * t - z) < e.w / 2 + m && (!e.prof || M.height(e, e.c[k - 1] + t * Math.sqrt(L)) < 4)) return e; }
    return null;
  };

  /** does a bridge (or its ramp) pass over x, z or within m metres of it? Nothing tall may stand there */
  M.deck = (x, z, m = 0) => {
    const l = cell.get(Math.floor((x - M.R1[0]) / G) + Math.floor((z - M.R1[1]) / G) * gx); if (!l) return null;
    for (let q = 0; q < l.length; q += 2) { const e = E[l[q]]; if (!e.prof || e.prof.H < 0) continue; const k = l[q + 1], p = e.p, n = k * 2, ax = p[n - 2], az = p[n - 1], vx = p[n] - ax, vz = p[n + 1] - az, L = vx * vx + vz * vz || 1; let t = ((x - ax) * vx + (z - az) * vz) / L; t = t < 0 ? 0 : t > 1 ? 1 : t; if (Math.hypot(ax + vx * t - x, az + vz * t - z) < e.w / 2 + m && M.height(e, e.c[k - 1] + t * Math.sqrt(L)) > .3) return e; }
    return null;
  };

  // ---- junctions
  const ch = rd("chor"), nc = ch(), C = (M.C = []); for (let i = 0; i < nc; i++) C.push({ i, lit: ch(), n: [], x: [], cx: 0, cz: 0 });
  for (const n of N) if (n.c >= 0) C[n.c].n.push(n.i);
  for (const e of E) if (!e.inner) { if (N[e.a].c >= 0) C[N[e.a].c].x.push([e.i, 0]); if (N[e.b].c >= 0) C[N[e.b].c].x.push([e.i, 1]); }
  for (const c of C) { for (const n of c.n) { c.cx += N[n].x / c.n.length; c.cz += N[n].z / c.n.length; } c.r = 0; for (const [i, end] of c.x) { const e = E[i], q = at(e, end ? e.len - e.cb : e.ca); c.r = Math.max(c.r, Math.hypot(q.x - c.cx, q.z - c.cz)); } }
  const zb = rd("zebra"); M.mid = []; for (let k = zb(); k > 0; k--) M.mid.push({ e: zb(), s: zb() / 10, lit: zb() });
  for (const m of M.mid) (E[m.e].mid || (E[m.e].mid = [])).push(m);

  // ---- where people walk
  const pi = rd("piyoda"), pp = rd("piyodap"), W = (M.W = []); for (let k = pi(); k > 0; k--) { const e = pi(), side = pi(), m = pi(), p = new Float32Array(m * 2), c = new Float32Array(m); let x = 0, z = 0; for (let i = 0; i < m; i++) { x += pp(); z += pp(); p[i * 2] = x / 10; p[i * 2 + 1] = z / 10; if (i) c[i] = c[i - 1] + Math.hypot(p[i * 2] - p[i * 2 - 2], p[i * 2 + 1] - p[i * 2 - 1]); } W.push({ i: W.length, e, side, p, c, len: c[m - 1] }); }
  M.Z = []; for (let k = pi(); k > 0; k--) M.Z.push({ i: M.Z.length, e: pi(), s: pi() / 10, kind: pi() });
  const nw = W.length, ends = (M.ends = []); for (const w of W) { const m = w.p.length; ends.push({ t: 0, i: w.i, end: 0, x: w.p[0], z: w.p[1], l: [] }, { t: 0, i: w.i, end: 1, x: w.p[m - 2], z: w.p[m - 1], l: [] }); }
  for (const q of M.Z) { const e = E[q.e], o = at(e, q.s), h = e.w / 2 + 1.3; q.x = o.x; q.z = o.z; q.dx = o.dx; q.dz = o.dz; q.w = e.w; ends.push({ t: 1, i: q.i, end: 0, x: o.x - o.dz * h, z: o.z + o.dx * h, l: [] }, { t: 1, i: q.i, end: 1, x: o.x + o.dz * h, z: o.z - o.dx * h, l: [] }); (e.zeb || (e.zeb = [])).push(q); }
  { let a = 0; for (let k = pi(); k > 0; k--) { a += pi(); const b = a + pi(); ends[a].l.push(b); ends[b].l.push(a); } }
  for (let k = pi(); k > 0; k--) { const a = pi(), w = pi(), s = pi() / 10; ends[a].tie = { w, s }; (W[w].tie || (W[w].tie = [])).push({ s, end: a }); }

  // ---- bus stops, lines, places
  const bk = rd("bekat"); M.stops = []; for (let k = bk(); k > 0; k--) { const q = { i: M.stops.length, e: bk(), s: bk() / 10, side: bk() }; M.stops.push(q); (E[q.e].stops || (E[q.e].stops = [])).push(q); }
  M.lines = []; for (let k = bk(); k > 0; k--) { const r = []; for (let m = bk(); m > 0; m--) { const e = bk(); r.push([e, bk()]); } M.lines.push(r); }
  const jy = rd("joy"); M.places = []; for (let k = jy(); k > 0; k--) { const q = { kind: String.fromCharCode(jy()) }, n = jy(); q.name = n < 0 ? "" : hd.nomlar[n]; q.x = jy() / 10; q.z = jy() / 10; q.e = jy(); q.s = jy() / 10; q.side = jy(); M.places.push(q); }

  // ---- buildings for collisions and for keeping things out of walls
  const BG = 20, bgx = Math.ceil((M.R1[2] - M.R1[0]) / BG) + 1, bcell = new Map(), pt = B.p;
  for (let i = 0; i < nb; i++) { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let k = B.s[i]; k < B.s[i + 1]; k++) { const x = pt[k * 2], z = pt[k * 2 + 1]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (z < z0) z0 = z; if (z > z1) z1 = z; } for (let z = Math.floor((z0 - M.R1[1]) / BG); z <= Math.floor((z1 - M.R1[1]) / BG); z++) for (let x = Math.floor((x0 - M.R1[0]) / BG); x <= Math.floor((x1 - M.R1[0]) / BG); x++) { const q = x + z * bgx; if (!bcell.has(q)) bcell.set(q, []); bcell.get(q).push(i); } }
  /** building numbers change with every update of the map, so a building is named by the middle of its outline and its area: a list with the nearest one within 4 m and 20 % (and its doubles), empty if there is none */
  let mid = null; M.build = (x, z, a) => { if (!mid) { mid = new Map(); for (let i = 0; i < nb; i++) { let q = 0, u = 0, v = 0; for (let k = B.s[i], j = B.s[i + 1] - 1; k < B.s[i + 1]; j = k++) { const c = pt[j * 2] * pt[k * 2 + 1] - pt[k * 2] * pt[j * 2 + 1]; q += c; u += (pt[j * 2] + pt[k * 2]) * c; v += (pt[j * 2 + 1] + pt[k * 2 + 1]) * c; } if (!q) continue; u /= 3 * q; v /= 3 * q; const g = Math.floor(u / 8) + ":" + Math.floor(v / 8), l = mid.get(g), e = [i, u, v, Math.abs(q / 2)]; l ? l.push(e) : mid.set(g, [e]); } }
    const r = [], gx = Math.floor(x / 8), gz = Math.floor(z / 8); for (let u = -1; u < 2; u++) for (let v = -1; v < 2; v++) for (const e of mid.get(gx + u + ":" + (gz + v)) || []) { const q = Math.hypot(e[1] - x, e[2] - z) / 4 + Math.abs(e[3] - a) / a / .2; if (q < 1) r.push([q, e[0]]); } r.sort((p, q) => p[0] - q[0]); return r.filter((e) => e[0] < r[0][0] + .03).map((e) => e[1]); };
  M.bcell = (x, z) => bcell.get(Math.floor((x - M.R1[0]) / BG) + Math.floor((z - M.R1[1]) / BG) * bgx); M.BG = BG;
  const inside = (i, x, z) => { let c = false; const a = B.s[i], b = B.s[i + 1]; for (let k = a, j = b - 1; k < b; j = k++) { const zi = pt[k * 2 + 1], zj = pt[j * 2 + 1]; if (zi > z !== zj > z && x < ((pt[j * 2] - pt[k * 2]) * (z - zi)) / (zj - zi) + pt[k * 2]) c = !c; } return c; };
  /** the building that stands at x, z (or -1) */
  M.inB = (x, z) => { const l = M.bcell(x, z); if (l) for (const i of l) if (!B.off[i] && inside(i, x, z)) return i; return X.walls.length && hit(X.walls, x, z) ? nb : -1; };
  /** distance from x, z to the nearest wall within r; 0 inside a building */
  M.wallD = (x, z, r = 6, out = null) => {
    let d = r; const x0 = Math.floor((x - r - M.R1[0]) / BG), x1 = Math.floor((x + r - M.R1[0]) / BG), z0 = Math.floor((z - r - M.R1[1]) / BG), z1 = Math.floor((z + r - M.R1[1]) / BG);
    for (let v = z0; v <= z1; v++) for (let u = x0; u <= x1; u++) { const l = bcell.get(u + v * bgx); if (l) for (const i of l) { if (B.off[i]) continue; if (!out && inside(i, x, z)) return 0; for (let k = B.s[i], j = B.s[i + 1] - 1; k < B.s[i + 1]; j = k++) { const ax = pt[j * 2], az = pt[j * 2 + 1], vx = pt[k * 2] - ax, vz = pt[k * 2 + 1] - az, L = vx * vx + vz * vz || 1; let t = ((x - ax) * vx + (z - az) * vz) / L; t = t < 0 ? 0 : t > 1 ? 1 : t; const qx = ax + vx * t, qz = az + vz * t, q = Math.hypot(qx - x, qz - z); if (q < d) { d = q; if (out) { out.x = qx; out.z = qz; out.i = i; } } } } }
    for (const w of X.walls) { const b = w.b, r = w.p; if (x < b[0] - d || x > b[1] + d || z < b[2] - d || z > b[3] + d) continue; if (!out && hit([w], x, z)) return 0; for (let k = 0, j = r.length - 2; k < r.length; j = k, k += 2) { const ax = r[j], az = r[j + 1], vx = r[k] - ax, vz = r[k + 1] - az, L = vx * vx + vz * vz || 1; let t = ((x - ax) * vx + (z - az) * vz) / L; t = t < 0 ? 0 : t > 1 ? 1 : t; const qx = ax + vx * t, qz = az + vz * t, q = Math.hypot(qx - x, qz - z); if (q < d) { d = q; if (out) { out.x = qx; out.z = qz; out.i = nb; } } } }
    return d;
  };
  return M;
}
