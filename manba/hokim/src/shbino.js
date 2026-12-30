// Binolar: haqiqiy asos va balandlik (OSM), fasadlar tekstura qatlamlaridan. Bitta bo'lak bitta chaqiruv.
import * as THREE from "three";
import { Earcut } from "three/src/extras/Earcut.js";
import { YK } from "./shxarita.js";
import { NOISE } from "./shyer.js";
import { WX } from "./shobhavo.js";

export const rnd = (n) => { let t = (n + 0x6d2b79f5) | 0; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
// size of one window bay and one floor in the picture (metres), tints
export const ST = [
  { b: 3.3, f: 2.85, c: ["#ffffff", "#f3ead8", "#e9e4da", "#f6efe6", "#e2e6e8", "#f2dfc6"] },
  { b: 3.2, f: 2.9, c: ["#ffffff", "#f1e3d2", "#e8dccb", "#fff2e0"] },
  { b: 3.5, f: 3.7, c: ["#ffffff", "#fff0d8", "#f3e2c6", "#ffe9e0", "#eef0e4", "#f7dcc0", "#e9efef"] },
  { b: 3.7, f: 3.6, c: ["#ffffff", "#f6f3ec", "#eef1f4"] },
  { b: 4.2, f: 3.6, c: ["#ffffff", "#dfeaf2", "#e8f2ee", "#d7e2ee"] },
  { b: 3.4, f: 3.1, c: ["#ffffff", "#f7ead8", "#ece6df", "#f0f0ee", "#e8d6c4"] },
  { b: 3.6, f: 3.5, c: ["#ffffff", "#f6f6f2", "#eef2f5"] },
  { b: 3.4, f: 3.3, c: ["#ffffff"] }, , , ,
];
// pieces of the two pictures of old-quarter walls: x from, to (of 942), row, width in metres; g = gate
const OLD = [[[0, 235, 0, 2.2], [3, 178, 1, 1.6, 1], [240, 492, 0, 2.5], [492, 792, 0, 2.9, 1], [796, 940, 0, 1.4], [180, 476, 1, 2.9, 1], [480, 702, 1, 2.1], [704, 940, 1, 2.2]], [[2, 206, 0, 2], [208, 548, 0, 3.2, 1], [552, 838, 0, 2.7], [2, 200, 1, 1.9], [204, 500, 1, 2.8, 1], [504, 840, 1, 3.1, 1]]];
// upper floors of the old-quarter houses: pieces with a window (the last one blank), x from, to and row in pixels of 1024, and how high each row reaches in the picture (below the gas pipe, above the plinth)
const UP = [[[262, 530, 0], [520, 765, 1], [262, 530, 0], [5, 250, 0]], [[690, 905, 0], [712, 905, 1], [5, 198, 1], [5, 225, 0]]], UPV = [[[.5645, .8535], [.0674, .359]], [[.5645, .818], [.0645, .32]]];
const ROOF = ["#8d8a84", "#7d7f80", "#9a958c", "#6f4a3c", "#87503f", "#4f6b80", "#5a7a66", "#a39f97", "#8b6b52", "#737a7e"].map((c) => new THREE.Color(c)), EAVE = new THREE.Color("#c9b49a");
const C = ST.map((s) => s && s.c.map((c) => new THREE.Color(c)));

export class Geo { constructor() { this.p = []; this.n = []; this.u = []; this.b = []; this.c = []; this.i = []; } v(x, y, z, nx, ny, nz, u, v, b, c, a) { this.p.push(x, y, z); this.n.push(nx * 127, ny * 127, nz * 127, 0); this.u.push(u, v); this.b.push(b[0], b[1], b[2], b[3]); this.c.push(c.r * 255, c.g * 255, c.b * 255, a); return this.p.length / 3 - 1; } get k() { return this.p.length / 3; } }
/** the same in steps, for big pieces made while driving */
export function* finishing(g) {
  const o = new THREE.BufferGeometry(); o.setAttribute("position", new THREE.BufferAttribute(new Float32Array(g.p), 3)); yield; o.setAttribute("normal", new THREE.BufferAttribute(new Int8Array(g.n), 4, true)); yield; o.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(g.u), 2)); yield; o.setAttribute("aB", new THREE.BufferAttribute(new Uint8Array(g.b), 4)); yield; o.setAttribute("aC", new THREE.BufferAttribute(new Uint8Array(g.c), 4)); yield; o.setIndex(new THREE.BufferAttribute(g.k > 65535 ? new Uint32Array(g.i) : new Uint16Array(g.i), 1)); return o;
}
export function finish(g) {
  const o = new THREE.BufferGeometry(); o.setAttribute("position", new THREE.BufferAttribute(new Float32Array(g.p), 3)); o.setAttribute("normal", new THREE.BufferAttribute(new Int8Array(g.n), 4, true)); o.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(g.u), 2)); o.setAttribute("aB", new THREE.BufferAttribute(new Uint8Array(g.b), 4)); o.setAttribute("aC", new THREE.BufferAttribute(new Uint8Array(g.c), 4)); o.setIndex(new THREE.BufferAttribute(g.k > 65535 ? new Uint32Array(g.i) : new Uint16Array(g.i), 1)); return o;
}
// aB: layer (0-10 picture, 20 plain, 21 flat roof, 22 tin roof), seed, floors, flags (1 picture taken as it is, 2 shop)
/** sizes, colour and outlines of building i; its relief (shbortma.js) starts from the same numbers */
export function look(M, i) {
  const B = M.B, s = B.s[i], n = B.s[i + 1] - s, p = B.p, kind = B.kind[i], h = B.h[i], y0 = B.m[i] > 0 ? B.m[i] : YK - .25, I = B.key[i], seed = (I * 7919) & 255, r = rnd(I + 1), low = kind === 8 || kind === 9, tint = low ? new THREE.Color().setHSL(.09, .1 * rnd(I + 5), .93 + .06 * rnd(I + 9)) : C[kind][Math.floor(r * C[kind].length)], S = low ? null : ST[kind];
  const top = YK + h, rh = B.rh[i], floors = low ? 0 : Math.max(1, Math.round((h - (B.shop[i] ? 4.4 : 0)) / S.f)), shopH = B.shop[i] && !low ? Math.min(4.4, h * .6) : 0;
  const rings = [[]]; for (let k = 0; k < n; k++) rings[0].push(p[(s + k) * 2], p[(s + k) * 2 + 1]); if (B.hole.has(i)) for (const a of B.hole.get(i)) rings.push(Array.from(a));
  return { kind, h, y0, I, seed, low, tint, S, top, rh, floors, shopH, rings };
}
/** one building into g. street(x,z,nx,nz) tells how far the wall looks onto a street; far = simple version */
export function addBuilding(g, M, i, street, far = false) {
  const { kind, h, y0, I, seed, low, tint, S, top, rh, floors, shopH, rings } = look(M, i);
  let gate = false; const eave = low && !far && rings.length === 1 && rings[0].length === 8 && h < 14 ? Math.min(255, Math.round(h * 18)) : 0; // a wall under eaves is darker near its top (wallc)
  for (const R of rings) {
    const m = R.length / 2; let start = 0;
    for (let k = 0; k < m; k++) {
      const x0 = R[k * 2], z0 = R[k * 2 + 1], j = (k + 1) % m, x1 = R[j * 2], z1 = R[j * 2 + 1], L = Math.hypot(x1 - x0, z1 - z0); if (L < .15) continue;
      // the inside is to the right of the way we go, the wall looks to the left; seen from the street the picture runs from the end back to the start
      const nx = (z1 - z0) / L, nz = -(x1 - x0) / L, wall = (u0, u1, ya, yb, v0, v1, b, c, a, s0 = 0, s1 = 1) => { const ax = x0 + (x1 - x0) * s0, az = z0 + (z1 - z0) * s0, bx = x0 + (x1 - x0) * s1, bz = z0 + (z1 - z0) * s1, q = g.v(ax, ya, az, nx, 0, nz, u1, v0, b, c, a); g.v(bx, ya, bz, nx, 0, nz, u0, v0, b, c, a); g.v(bx, yb, bz, nx, 0, nz, u0, v1, b, c, a); g.v(ax, yb, az, nx, 0, nz, u1, v1, b, c, a); g.i.push(q + 1, q, q + 3, q + 1, q + 3, q + 2); };
      if (low) {
        const T = OLD[kind - 8], face = !far && street ? street((x0 + x1) / 2, (z0 + z1) / 2, nx, nz) : 99, on = face < 9, two = h > 5.7, H = two ? 3.75 : h, vh = two ? .80 : 1, segs = []; let w = 0, q = Math.floor(rnd(I * 31 + k * 7) * T.length), guard = 0;
        while (w < L - .8 && guard++ < 24) { const t = T[q++ % T.length]; if (t[4] && (!on || (gate && w > 0 && rnd(q + I) < .7))) continue; segs.push(t); w += t[3]; if (t[4]) gate = true; }
        if (!segs.length) segs.push(T[0]), (w = T[0][3]); const f = 1 / w; let a = 0;
        for (const t of segs) { const b = a + t[3] * f; const u0 = t[0] / 942, u1 = t[1] / 942, v0 = t[2] ? 0 : .5; wall(u0, u1, y0, YK + H, v0 + .004, v0 + .004 + .492 * vh, [kind, seed, 1, 1], tint, eave, a, b); a = b; }
        if (two) { const n = Math.max(1, Math.round((h - H) / 2.9)), fh = (h - H) / n, c = Math.max(1, Math.round(L / 2.3)), Q = UP[kind - 8], V = UPV[kind - 8]; for (let f = 0; f < n; f++) for (let j = 0; j < c; j++) { const o = Math.floor(rnd(I * 13 + k * 5 + j * 3 + f) * 5) % 4, t = Q[L < 1.6 ? 3 : o], [va, vb] = V[t[2]]; wall(t[0] / 1024, t[1] / 1024, YK + H + f * fh, YK + H + (f + 1) * fh, va, vb, [kind, (seed + j + f * 3) & 255, 1, 1], tint, eave, j / c, (j + 1) / c); } }
      } else {
        const bays = Math.max(1, Math.round(L / S.b)), blind = L < 1.7, b = [blind ? 20 : kind, (seed + k * 37) & 255, Math.min(255, floors), 0];
        if (shopH) { const f2 = !far && street ? street((x0 + x1) / 2, (z0 + z1) / 2, nx, nz, true) : 0, c = Math.max(1, Math.round(L / 3)); if (f2 < 30 && L > 2.4) wall(start, start + c, y0, YK + shopH, 0, 1, [10, (seed + k * 53) & 255, 1, 2], tint, 0); else wall(0, bays, y0, YK + shopH, 0, 1, [kind, b[1], 1, 0], tint, 0); }
        wall(0, bays, shopH ? YK + shopH : y0, top, 0, floors, b, tint, 0); start += 3;
      }
    }
  }
  roof(g, M, i, rings, top, rh, low, kind, seed, tint, far);
}
function roof(g, M, i, rings, top, rh, low, kind, seed, tint, far) {
  const R = rings[0], m = R.length / 2, rt = M.B.roof[i], I = M.B.key[i], col = ROOF[Math.floor(rnd(I * 3 + 2) * ROOF.length)], flat = (y, c, L) => { const f = [], holes = []; let n = 0; rings.forEach((r, q) => { if (q) holes.push(n); f.push(...r); n += r.length / 2; }); const tr = Earcut.triangulate(f, holes.length ? holes : null, 2), b = g.k; for (let k = 0; k < n; k++) g.v(f[k * 2], y, f[k * 2 + 1], 0, 1, 0, f[k * 2] / 3, f[k * 2 + 1] / 3, [L, seed, 1, 0], c, 0); for (let k = 0; k < tr.length; k += 3) { const a = tr[k], c1 = tr[k + 1], d = tr[k + 2], cr = (f[c1 * 2] - f[a * 2]) * (f[d * 2 + 1] - f[a * 2 + 1]) - (f[c1 * 2 + 1] - f[a * 2 + 1]) * (f[d * 2] - f[a * 2]); cr > 0 ? g.i.push(b + a, b + d, b + c1) : g.i.push(b + a, b + c1, b + d); } };
  const pitched = (low || rt === 1 || rt === 2) && m <= 8 && rings.length === 1 && M.B.h[i] < 14;
  if (pitched && m === 4) {
    // hipped or gabled roof over a four-cornered house, with an overhang
    const e = .45, P = [0, 1, 2, 3].map((k) => [R[k * 2], R[k * 2 + 1]]), cx = (P[0][0] + P[1][0] + P[2][0] + P[3][0]) / 4, cz = (P[0][1] + P[1][1] + P[2][1] + P[3][1]) / 4, a = Math.hypot(P[1][0] - P[0][0], P[1][1] - P[0][1]), b = Math.hypot(P[2][0] - P[1][0], P[2][1] - P[1][1]); const Q = a >= b ? P : [P[1], P[2], P[3], P[0]], long = Math.max(a, b), sh = Math.min(a, b), H = rh || Math.min(3.2, sh * (.24 + .12 * rnd(I + 77)));
    const O = Q.map(([x, z]) => { const l = Math.hypot(x - cx, z - cz) || 1; return [x + (x - cx) / l * e * 1.4, z + (z - cz) / l * e * 1.4]; }), mid = (u, v) => [(u[0] + v[0]) / 2, (u[1] + v[1]) / 2], A = mid(O[0], O[3]), D = mid(O[1], O[2]), gab = rt === 2 || (rt !== 1 && rnd(I + 13) < .35), ins = gab ? 0 : Math.min(.48, sh / 2 / long), r0 = [A[0] + (D[0] - A[0]) * ins, A[1] + (D[1] - A[1]) * ins], r1 = [D[0] + (A[0] - D[0]) * ins, D[1] + (A[1] - D[1]) * ins], y = top - .08, L = [22, seed, 1, 0];
    const tri = (...v) => { const [a1, b1, c1] = v, ux = b1[0] - a1[0], uy = b1[1] - a1[1], uz = b1[2] - a1[2], vx = c1[0] - a1[0], vy = c1[1] - a1[1], vz = c1[2] - a1[2]; let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l; const f = ny < -.001 ? -1 : 1, dx = -nz * f, dz = nx * f, dl = Math.hypot(dx, dz) || 1; const q = v.map(([x, yy, z]) => g.v(x, yy, z, nx * f, ny * f, nz * f, (x * dx + z * dz) / dl, yy, L, col, 0)); for (let k = 1; k + 1 < q.length; k++) f < 0 ? g.i.push(q[0], q[k + 1], q[k]) : g.i.push(q[0], q[k], q[k + 1]); }, V = (o, yy) => [o[0], yy, o[1]];
    tri(V(O[0], y), V(O[1], y), V(r1, y + H), V(r0, y + H)); tri(V(O[2], y), V(O[3], y), V(r0, y + H), V(r1, y + H)); if (gab) { const w = (u, v, r) => { const nx = u[1] - v[1], nz = v[0] - u[0], l = Math.hypot(nx, nz) || 1, sg = ((u[0] + v[0]) / 2 - cx) * nx + ((u[1] + v[1]) / 2 - cz) * nz > 0 ? 1 : -1, q = [V(u, y), V(v, y), V(r, y + H)].map(([x, yy, z]) => g.v(x, yy, z, nx / l * sg, 0, nz / l * sg, x + z, yy, [20, seed, 1, 0], tint, 0)); g.i.push(q[0], q[1], q[2], q[0], q[2], q[1]); }; w(O[3], O[0], r0); w(O[1], O[2], r1); } else { tri(V(O[3], y), V(O[0], y), V(r0, y + H)); tri(V(O[1], y), V(O[2], y), V(r1, y + H)); }
    if (!far) { // the boards under the eaves and along their edge
      const e2 = y - .15, W = [20, seed, 1, 0], q = O.map(([x, z]) => g.v(x, e2, z, 0, -1, 0, x / 3, z / 3, W, EAVE, 0)), cr = (O[1][0] - O[0][0]) * (O[2][1] - O[0][1]) - (O[1][1] - O[0][1]) * (O[2][0] - O[0][0]); under = (q) => cr > 0 ? g.i.push(q[0], q[1], q[2], q[0], q[2], q[3]) : g.i.push(q[0], q[2], q[1], q[0], q[3], q[2]); under(q);
      const ys = y + Math.min(.09, H / (sh / 2 + e) * .35 - .012); under(Q.map(([x, z]) => { const l = Math.hypot(x - cx, z - cz) || 1; return g.v(x + (x - cx) / l * .14, ys, z + (z - cz) / l * .14, 0, -1, 0, 0, 0, W, EAVE, 0); })); // hidden in the roof: its shadow starts higher, so no light leaks in between the eaves and the wall
      for (let k = 0; k < 4; k++) { const u = O[k], v = O[(k + 1) & 3], l = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1, nx = (v[1] - u[1]) / l, nz = -(v[0] - u[0]) / l, a = g.v(v[0], e2, v[1], nx, 0, nz, 0, 0, W, col, 0); g.v(u[0], e2, u[1], nx, 0, nz, l / 3, 0, W, col, 0); g.v(u[0], y + .02, u[1], nx, 0, nz, l / 3, .05, W, col, 0); g.v(v[0], y + .02, v[1], nx, 0, nz, 0, .05, W, col, 0); g.i.push(a, a + 1, a + 2, a, a + 2, a + 3); }
    }
    return;
  }
  if (pitched && m > 4 && !far && M.B.h[i] < 8) { flat(top + .02, col, 22); return; }
  if (rt === 3 && rh > 2) { // dome
    let cx = 0, cz = 0, rr = 0; for (let k = 0; k < m; k++) { cx += R[k * 2] / m; cz += R[k * 2 + 1] / m; } for (let k = 0; k < m; k++) rr += Math.hypot(R[k * 2] - cx, R[k * 2 + 1] - cz) / m; const N = 20, K = 7, b = g.k, tq = new THREE.Color("#2f8a90"); for (let a = 0; a <= K; a++) for (let q = 0; q <= N; q++) { const t = a / K * Math.PI / 2, w = q / N * Math.PI * 2; g.v(cx + Math.cos(w) * Math.cos(t) * rr, top + Math.sin(t) * rh, cz + Math.sin(w) * Math.cos(t) * rr, Math.cos(w) * Math.cos(t), Math.sin(t), Math.sin(w) * Math.cos(t), w * 3, t * 3, [22, seed, 1, 0], tq, 0); } for (let a = 0; a < K; a++) for (let q = 0; q < N; q++) { const o = b + a * (N + 1) + q; g.i.push(o, o + N + 1, o + 1, o + 1, o + N + 1, o + N + 2); } flat(top, col, 21); return;
  }
  flat(top - (far ? 0 : .02), new THREE.Color("#8f8c86").lerp(new THREE.Color("#6d6b68"), rnd(I + 3)), 21);
  if (!far && !low) { // parapet
    const H = .55, w = .25, c = tint, b = [20, seed, 1, 0]; for (let k = 0; k < m; k++) { const j = (k + 1) % m, x0 = R[k * 2], z0 = R[k * 2 + 1], x1 = R[j * 2], z1 = R[j * 2 + 1], L = Math.hypot(x1 - x0, z1 - z0); if (L < .3) continue; const nx = (z1 - z0) / L, nz = -(x1 - x0) / L, V = (x, y, z, a, u, d, e) => g.v(x, y, z, a, 0, u, d, e, b, c, 0), q = V(x0, top, z0, nx, nz, 0, 0); V(x1, top, z1, nx, nz, L / 3, 0); V(x1, top + H, z1, nx, nz, L / 3, .2); V(x0, top + H, z0, nx, nz, 0, .2); g.i.push(q + 1, q, q + 3, q + 1, q + 3, q + 2); const o = V(x0 - nx * w, top, z0 - nz * w, -nx, -nz, 0, 0); V(x1 - nx * w, top, z1 - nz * w, -nx, -nz, L / 3, 0); V(x1 - nx * w, top + H, z1 - nz * w, -nx, -nz, L / 3, .2); V(x0 - nx * w, top + H, z0 - nz * w, -nx, -nz, 0, .2); g.i.push(o, o + 1, o + 2, o, o + 2, o + 3); const t = g.v(x0, top + H, z0, 0, 1, 0, 0, 0, b, c, 0); g.v(x1, top + H, z1, 0, 1, 0, L / 3, 0, b, c, 0); g.v(x1 - nx * w, top + H, z1 - nz * w, 0, 1, 0, L / 3, .1, b, c, 0); g.v(x0 - nx * w, top + H, z0 - nz * w, 0, 1, 0, 0, .1, b, c, 0); g.i.push(t + 1, t, t + 3, t + 1, t + 3, t + 2); }
  }
}

/** material for all buildings. far: the skyline version that hides where near tiles are loaded. zona: { tZona: a small picture of the town (0 = no light there), uZona: its place } or null */
export function wallMaterial(tex, env, hi, far = null, zona = null) {
  const m = hi ? new THREE.MeshStandardMaterial({ roughness: .9, metalness: 0, envMapIntensity: .45 }) : new THREE.MeshLambertMaterial();
  const u = { tF: { value: tex.fasad }, tNz: { value: tex.nz }, tSky: { value: env.sky }, uNight: env.night, uSkyK: env.skyK, uSnow: WX.snow, ...(far || {}), ...(zona || {}) };
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute vec4 aB; attribute vec4 aC; flat varying vec4 vB; flat varying vec4 vC; varying vec2 vU; varying vec3 vW;" + (far ? "\nuniform sampler2D tOn; uniform vec4 uGrid; attribute vec2 aO;" : "")).replace("#include <begin_vertex>", "#include <begin_vertex>\n vB=aB; vC=aC/255.; vU=uv; vW=position;" + (far ? " if(texture2D(tOn,(aO-uGrid.xy)*uGrid.zw).r>.5) transformed=vec3(0.,-900.,0.);" : ""));
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\n" + NOISE + `
uniform mediump sampler2DArray tF; uniform sampler2D tNz; uniform sampler2D tSky; uniform float uNight; uniform float uSkyK; uniform float uSnow; flat varying vec4 vB; flat varying vec4 vC; varying vec2 vU; varying vec3 vW; float gGlass; vec3 gLit;
vec3 wallc(){ gGlass=0.; gLit=vec3(0.); float L=vB.x, sd=vB.y; vec2 dx=dFdx(vU), dy=dFdy(vU); vec4 n1=texture2D(tNz,vec2(vW.x+vW.z,vW.y*1.7)*.021); vec3 c;
  if(vB.w>2.5&&L<7.5){ vec4 t=textureGrad(tF,vec3(vU,L),dx,dy); c=t.rgb; gGlass=t.a; } // a piece of the relief: the picture as it is
  else if(L<7.5||(L>9.5&&L<12.5)){ vec2 id=floor(vU), f=vU-id; float h=hash12(id+sd*1.7), h2=hash12(id.yx+sd*3.1); vec4 t;
    if(L>9.5&&L<10.5){ float q8=mod(id.x*3.+floor(sd*.31),8.); vec2 o=vec2(mod(q8,4.),floor(q8*.25)); // eight different shops in a row
      t=textureGrad(tF,vec3((o+f)*vec2(.25,.5),L),dx*vec2(.25,.5),dy*vec2(.25,.5)); }
    else { float top=vB.z-1.; float col=mod(id.x+floor(sd*.37),4.); if(L>3.5&&L<4.5||L>6.5) col=floor(h*4.); float row=id.y<.5?0.:id.y>top-.5?3.:1.+floor(h2*2.); if(L<1.5||L>3.5) row=id.y<.5?0.:floor(h2*4.); if(L>10.5){ col=mod(id.x,4.); row=L<11.5?mod(id.y,4.):id.y>top-.5?3.:id.y<.5?0.:1.+mod(id.y,2.); } vec2 o=vec2(col,row); t=textureGrad(tF,vec3((o+f)*.25,L),dx*.25,dy*.25); }
    c=t.rgb; gGlass=t.a; bool sh=L>9.5&&L<10.5; float on=step(1.-uNight*(sh?.92:.52),hash12(id*1.37+sd)); vec3 warm=mix(vec3(1.,.72,.38),vec3(.92,.94,1.),step(.72,h2)); gLit=warm*gGlass*on*uNight*(sh?1.7:1.15)*(.5+.5*h)*(L>3.5&&L<4.5?.5:1.);
    if(sh) gLit=(c*c*2.5+c*.55+.05)*mix(vec3(1.,.90,.74),vec3(.95,.98,1.),step(.6,h2))*gGlass*on*uNight*(.75+.4*h)+c*uNight*.5*step(.72,f.y); else gLit*=.42+1.5*dot(c,vec3(.3,.59,.11)); if(L>10.5) gLit+=c*uNight*(L>11.5?.20:.09);
  } else if(L<9.5){ vec4 t=textureGrad(tF,vec3(vU,L),dx,dy); c=t.rgb; gGlass=t.a; gLit=vec3(1.,.72,.4)*gGlass*step(.45,hash12(vec2(sd,floor(vU.y*2.))))*uNight; }
  else if(L<20.5) c=vec3(.76,.735,.69)*(.86+n1.r*.24);
  else if(L<21.5){ vec4 q=texture2D(tNz,vW.xz*.03); c=vec3(1.)*(.62+q.g*.3); float ln=smoothstep(.0,.06,abs(fract(vW.x*.33)-.5)); c*=.9+.1*ln; }
  else { float w=abs(fract(vU.x*3.2)-.5)*2.; float fw=fwidth(vU.x*3.2); c=vec3(1.)*mix(.80+.28*w,.94,clamp(fw*1.4,0.,1.))*(.78+n1.g*.34); }
  c*=vC.rgb; if(L>20.5&&L<21.5) c=mix(c,vec3(.88,.9,.93)*(.92+n1.r*.1),uSnow*.85); if(L<20.5){ float y=vW.y; c*=mix(.62,1.,smoothstep(-.1,1.1,y)); c*=.9+.16*n1.b; c=mix(c,c*vec3(.83,.79,.73),smoothstep(.56,.9,texture2D(tNz,vec2((vW.x+vW.z)*.09,vW.y*.006)).r)*.5); if(vC.a>.01) c*=mix(.46,1.,smoothstep(.02,.8,vC.a*14.1667+.15-y)); } return c; }
`).replace("#include <map_fragment>", "diffuseColor.rgb=wallc();").replace("#include <roughnessmap_fragment>", "float roughnessFactor=mix(.92,.25,gGlass);").replace("#include <opaque_fragment>", `
 { vec3 vv=normalize(vW-cameraPosition); vec3 nn=normalize((vec4(normal,0.)*viewMatrix).xyz); vec3 rr=reflect(vv,nn); float fr=.10+.75*pow(1.-max(0.,dot(-vv,nn)),3.); rr.xz+=(texture2D(tNz,vW.xz*.11+vW.y*.13).rg-.5)*.03; vec2 suv=vec2(atan(rr.x,rr.z)*.15915+.5,clamp(rr.y*.98,.02,.98)); vec3 sk=texture2D(tSky,suv).rgb*uSkyK; sk*=mix(.35,1.,smoothstep(-.10,.14,rr.y)); outgoingLight=mix(outgoingLight,outgoingLight*.55+sk*.85,gGlass*fr); outgoingLight+=gLit; }
#include <opaque_fragment>`);
    if (zona) s.fragmentShader = s.fragmentShader.replace(/uNight/g, "gTun").replace("uniform float gTun;", "uniform float uNight; uniform sampler2D tZona; uniform vec4 uZona; float gTun;").replace("vec3 wallc(){", "vec3 wallc(){ gTun=uNight*texture2D(tZona,(vW.xz-uZona.xy)*uZona.zw).r;").replace("c*=vC.rgb;", "c*=vC.rgb; if(L>21.5&&uSnow>.01){ vec3 gn=normalize(cross(dFdx(vW),dFdy(vW))); c=mix(c,vec3(.86,.89,.93)*(.9+n1.r*.14),uSnow*smoothstep(.45,.8,abs(gn.y))*smoothstep(.12,.42,n1.g+.22)*.96); }");
  };
  m.customProgramCacheKey = () => "bino" + hi + !!far + (zona ? "z" : ""); m.userData.u = u; return m;
}
