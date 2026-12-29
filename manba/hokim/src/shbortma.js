// Oddiy binolarning bo'rtmasi: haydovchiga yaqin bo'laklardagi balkonlar, ustunlar, karnizlar, do'kon peshlavhalari, kirish eshiklari, konditsionerlar va tomdagi buyumlar haqiqiy hajmga ega
// (shahar.js: har yaqin bo'lakka bitta qo'shimcha chaqiruv, `bortma` metrgacha). Balkonning old tomoni devor rasmining o'zi: shader xuddi shu katakchani topadi (u — deraza ustuni, v — qavat),
// shuning uchun orqasidagi devorga mos keladi. Yerdan 2,5 m gacha hech narsa devordan 0,3 m dan ko'p chiqmaydi: odamlar devor yonidan yuradi.
import * as THREE from "three";
import { YK } from "./shxarita.js";
import { look, rnd } from "./shbino.js";

const col = (h) => new THREE.Color(h), CONC = col("#e6e1d6"), WHITE = col("#ffffff"), STEEL = col("#aab0b4"), DARK = col("#4c5560"), DOORS = ["#ffffff", "#b9b2aa", "#9fb0a6", "#d8c3ae", "#a7adb6"].map(col);
/** what the plain plaster must be multiplied by to match the wall in the picture of each kind */
const BASE = [[.944, .866, .747], [.62, .54, .44], [.99, .87, .68], [1, 1, 1], [1, 1, 1], [.83, .78, .70], [.97, 1, 1]].map((c) => new THREE.Color(c[0], c[1], c[2]));
/** doors cut from the pictures of old-quarter walls: layer, x from, to, y from, to (pixels of 1024) */
const LEAF = [[9, 569, 680, 735, 1008], [8, 20, 152, 762, 1010]];
const fr = (x) => x - Math.floor(x), P10 = 1 / 1024;
/** the shader's own hash: it says which row of the picture stands on floor f of bay i */
const hash12 = (x, y) => { let a = fr(x * .1031), b = fr(y * .1031), c = a; const d = a * (b + 33.33) + b * (c + 33.33) + c * (a + 33.33); a += d; b += d; c += d; return fr((a + b) * c); };
const rowOf = (kind, i, f, sd, floors) => { if (f < 1) return 0; const h = hash12(f + sd * 3.1, i + sd * 3.1); return kind === 2 || kind === 3 ? (f >= floors - 1 ? 3 : 1 + Math.floor(h * 2)) : Math.floor(h * 4); };

/** draws in the plane of a wall: u metres along it from the left as seen from the street, y up, d metres out of it */
function pen(g, w) {
  const { x1, z1, ax, az, nx, nz } = w, V = (u, y, d, a, v, o, s, t, b, c) => g.v(x1 + ax * u + nx * d, y, z1 + az * u + nz * d, ax * a + nx * o, v, az * a + nz * o, s, t, b, c, 0), F = (q) => g.i.push(q, q + 1, q + 2, q, q + 2, q + 3);
  const o = {
    front(u0, u1, ya, yb, d, b, c, s0 = 0, s1 = 1, t0 = 0, t1 = 1) { const q = V(u0, ya, d, 0, 0, 1, s0, t0, b, c); V(u1, ya, d, 0, 0, 1, s1, t0, b, c); V(u1, yb, d, 0, 0, 1, s1, t1, b, c); V(u0, yb, d, 0, 0, 1, s0, t1, b, c); F(q); },
    /** a wall across, from d0 to d1 (its picture from s0 to s1); dir -1 looks left, 1 looks right */
    side(u, ya, yb, d0, d1, dir, b, c, s0 = 0, s1 = 1, t0 = 0, t1 = 1) { const l = dir < 0, a = l ? d0 : d1, e = l ? d1 : d0, sa = l ? s0 : s1, se = l ? s1 : s0, q = V(u, ya, a, dir, 0, 0, sa, t0, b, c); V(u, ya, e, dir, 0, 0, se, t0, b, c); V(u, yb, e, dir, 0, 0, se, t1, b, c); V(u, yb, a, dir, 0, 0, sa, t1, b, c); F(q); },
    flat(u0, u1, y, d0, d1, dir, b, c) { const a = dir > 0 ? d1 : d0, e = dir > 0 ? d0 : d1, q = V(u0, y, a, 0, dir, 0, 0, 0, b, c); V(u1, y, a, 0, dir, 0, 1, 0, b, c); V(u1, y, e, 0, dir, 0, 1, 1, b, c); V(u0, y, e, 0, dir, 0, 0, 1, b, c); F(q); },
    /** a plain box standing out of the wall; under: colour of its lower side, null = not drawn */
    box(u0, u1, ya, yb, d, b, c, under = c, top = true) { o.front(u0, u1, ya, yb, d, b, c); o.side(u0, ya, yb, 0, d, -1, b, c); o.side(u1, ya, yb, 0, d, 1, b, c); if (under) o.flat(u0, u1, ya, 0, d, -1, b, under); if (top) o.flat(u0, u1, yb, 0, d, 1, b, c); },
  };
  return o;
}
/** a box standing on a roof: middle, direction, width, depth */
function crate(g, x, z, dx, dz, w, l, ya, yb, b, c) { const f = { x1: x, z1: z, ax: dx, az: dz, nx: -dz, nz: dx }, p = pen(g, f), q = pen(g, { x1: x, z1: z, ax: -dx, az: -dz, nx: dz, nz: -dx }), h = w / 2, e = l / 2; p.front(-h, h, ya, yb, e, b, c); q.front(-h, h, ya, yb, e, b, c); p.side(-h, ya, yb, -e, e, -1, b, c); p.side(h, ya, yb, -e, e, 1, b, c); p.flat(-h, h, yb, -e, e, 1, b, c); }

/** the relief of building i into g; street(x, z, nx, nz, main) as in shbino.js */
export function addRelief(g, M, i, street) {
  const q = look(M, i), { kind, y0, I, seed, tint, S, top, floors, shopH, rings } = q; if (q.low || kind > 6 || top < YK + 5 || M.B.m[i] > 6) return;
  const yb = shopH ? YK + shopH : y0, fh = (top - yb) / floors, Y = (v) => yb + fh * v, plain = [20, seed, 1, 0], f0 = shopH ? 0 : 1, wallc = tint.clone().multiply(BASE[kind]), dim = wallc.clone().multiplyScalar(.5), conc = kind === 3 || kind === 6 ? tint.clone().lerp(WHITE, .6) : tint.clone().lerp(CONC, .6), walls = [];
  rings.forEach((R, hole) => { const m = R.length / 2; let start = 0; for (let k = 0; k < m; k++) { const x0 = R[k * 2], z0 = R[k * 2 + 1], j = (k + 1) % m, x1 = R[j * 2], z1 = R[j * 2 + 1], L = Math.hypot(x1 - x0, z1 - z0); if (L < .15) continue; walls.push({ k, L, start, hole, x0, z0, x1, z1, ax: (x0 - x1) / L, az: (z0 - z1) / L, nx: (z1 - z0) / L, nz: -(x1 - x0) / L, xm: (x0 + x1) / 2, zm: (z0 + z1) / 2 }); start += 3; } });
  if (shopH) for (const w of walls) w.shop = w.L > 2.4 && street(w.xm, w.zm, w.nx, w.nz, true) < 30;
  // the way in: homes from the yard, offices and schools from the street
  let door = null; if (kind !== 4 && kind !== 6 && y0 < 1) { let bd = -1e9; for (const w of walls) { if (w.L < 9 || w.hole || w.shop) continue; const d = Math.min(40, street(w.xm, w.zm, w.nx, w.nz)), v = (kind === 3 ? -d : d) + Math.min(w.L, 60) * .3; if (v > bd) { bd = v; door = w; } } }
  for (const w of walls) {
    const { L, k } = w; if (L < 2.2) continue; const p = pen(g, w), bays = Math.max(1, Math.round(L / S.b)), bw = L / bays, sd = (seed + k * 37) & 255, b = [kind, sd, Math.min(255, floors), 0], off = Math.floor(sd * .37);
    const free = (u, d) => M.inB(w.x1 + w.ax * u + w.nx * d, w.z1 + w.az * u + w.nz * d) < 0;
    // ---- balconies
    if (kind < 3 || kind === 5) for (let n = 0; n < bays; n++) {
      const c = (n + off) & 3, um = (n + .5) * bw;
      if (c & 1) {
        if (floors <= f0 || !free(um, 1.2) || !free(um, 2.3)) continue; // a narrow passage has no balconies
        if (kind === 0) { // panel house: a stack of loggias between two concrete walls
          const D = .95, s0 = n + .066, s1 = n + .944, u0 = s0 * bw, u1 = s1 * bw, ya = Y(f0), t = .12; p.side(u0, ya, top, 0, D, -1, plain, wallc); p.side(u1, ya, top, 0, D, 1, plain, wallc); p.flat(u0, u1, ya, 0, D, -1, plain, dim); p.flat(u0, u1, top, 0, D, 1, plain, conc);
          for (let f = f0; f < floors; f++) {
            if (c === 3 || rowOf(kind, n, f, sd, floors) === 0) { p.front(u0, u1, Y(f), Y(f + 1), D, b, tint, s0, s1, f + .002, f + .998); continue; } // glazed
            p.front(u0, u1, Y(f), Y(f + .365), D, b, tint, s0, s1, f + .002, f + .365); p.front(u0, u0 + t, Y(f + .365), Y(f + 1), D, plain, wallc); p.front(u1 - t, u1, Y(f + .365), Y(f + 1), D, plain, wallc); p.front(u0 + t, u1 - t, Y(f + .93), Y(f + 1), D, plain, wallc);
            p.side(u0 + t, Y(f), Y(f + 1), 0, D, 1, plain, dim); p.side(u1 - t, Y(f), Y(f + 1), 0, D, -1, plain, dim); p.flat(u0, u1, Y(f + .93), 0, D, -1, plain, dim); p.flat(u0, u1, Y(f + .02), 0, D - .1, 1, plain, dim); p.flat(u0, u1, Y(f + .365), D - .1, D, 1, plain, wallc);
          }
        } else if (kind === 1) { // brick house: every balcony by itself, some of them glazed
          const D = .95, s0 = n + .068, s1 = n + .888, u0 = s0 * bw, u1 = s1 * bw, st = D / bw * .85;
          for (let f = f0; f < floors; f++) {
            const r = rowOf(kind, n, f, sd, floors), glazed = r === 0 || r === (c === 1 ? 2 : 3), v0 = f + .012, v1 = glazed ? f + .965 : f + .405, ya = Y(f - .02), y1 = Y(v1);
            p.front(u0, u1, ya, y1, D, b, tint, s0, s1, v0, v1); p.side(u0, ya, y1, 0, D, -1, b, tint, s0 + st, s0, v0, v1); p.side(u1, ya, y1, 0, D, 1, b, tint, s1 - st, s1, v0, v1); p.flat(u0, u1, ya, 0, D, -1, plain, dim);
            if (glazed) p.flat(u0, u1, y1, 0, D, 1, plain, conc); else { p.flat(u0, u1, Y(f + .03), 0, D, 1, plain, dim); if (f === floors - 1) p.box(u0 - .05, u1 + .05, Y(f + .93), Y(f + .96), D + .1, plain, conc, dim); }
          }
        } else if (kind === 2) { // old plastered house: balustrades on brackets
          const D = .85, u0 = (n + .2) * bw, u1 = (n + .81) * bw, pic = [2, sd, 1, 3];
          for (let f = 1; f < floors; f++) { const r = rowOf(kind, n, f, sd, floors), o = r === 3 ? -.137 : r === 1 ? .04 : -.043, ya = Y(f + o), y1 = Y(f + o + .255), t0 = 1 - 523 * P10, t1 = 1 - 459 * P10;
            p.box(u0 - .1, u1 + .1, ya - .17, ya, D + .08, plain, conc, dim); p.front(u0, u1, ya, y1, D, pic, tint, 307 * P10, 463 * P10, t0, t1); p.side(u0, ya, y1, 0, D, -1, pic, tint, 369 * P10, 307 * P10, t0, t1); p.side(u1, ya, y1, 0, D, 1, pic, tint, 401 * P10, 463 * P10, t0, t1); p.flat(u0, u1, y1, D - .14, D, 1, plain, conc);
            for (const a of [u0 + .06, u1 - .24]) p.box(a, a + .18, ya - .52, ya - .17, .5, plain, conc, dim, false); }
        } else for (let f = f0; f < floors; f++) { // new house: a stone slab and a glass rail
          const D = .8, s0 = n + .2, s1 = n + .797, u0 = s0 * bw, u1 = s1 * bw, st = D / bw * .5, ya = Y(f + .07), y1 = Y(f + .39);
          p.box((n + .176) * bw, (n + .83) * bw, Y(f - .03), ya, D + .06, plain, conc, dim); p.front(u0, u1, ya, y1, D, b, tint, s0, s1, f + .08, f + .39); p.side(u0, ya, y1, 0, D, -1, b, tint, s0 + st, s0, f + .08, f + .39); p.side(u1, ya, y1, 0, D, 1, b, tint, s1 - st, s1, f + .08, f + .39);
        }
      } else if (kind < 3) for (let f = 1; f < floors; f++) { // air conditioners by the windows
        if (rnd(I + k * 997 + n * 31 + f * 7) > .3) continue; const u = (n + (kind === 0 ? .5 : kind === 1 ? .785 : .735)) * bw, y = kind === 0 ? Y(f + .3) - .62 : Y(f + .45), W = .8; if (u + W > L - .1) continue;
        const pic = [0, sd, 1, 3]; p.box(u, u + W, y, y + .56, .34, plain, WHITE, dim); p.front(u, u + W, y, y + .56, .345, pic, WHITE, 560 * P10, 618 * P10, 1 - 223 * P10, 1 - 182 * P10);
      }
    }
    // ---- stone offices: pilasters, a band over every floor, a cornice
    if (kind === 3) { for (let n = 0; n <= bays; n++) { const u0 = Math.max(0, n - .075) * bw, u1 = Math.min(bays, n + .075) * bw; p.front(u0, u1, yb, top, .16, b, tint, u0 / bw + .001, u1 / bw - .001, 0, floors - .001); if (n) p.side(u0, yb, top, 0, .16, -1, plain, wallc); if (n < bays) p.side(u1, yb, top, 0, .16, 1, plain, wallc); }
      for (let f = 0; f < floors; f++) { p.front(0, L, Y(f + .89), Y(f + 1), .1, b, tint, .001, bays - .001, f + .892, f + .998); p.flat(0, L, Y(f + .89), 0, .1, -1, plain, dim); p.flat(0, L, Y(f + 1), 0, .1, 1, plain, wallc); } }
    if (kind === 2 || kind === 3 || kind === 6) { const e = .4; p.front(-e, L + e, top + .1, top + .5, e, plain, conc); p.flat(-e, L + e, top + .1, 0, e, -1, plain, dim); p.flat(-e, L + e, top + .5, 0, e, 1, plain, conc); p.side(-e, top + .1, top + .5, 0, e, -1, plain, conc); p.side(L + e, top + .1, top + .5, 0, e, 1, plain, conc); }
    // ---- glass towers: upright ribs; sun-breaker fronts: piers and slabs
    if (kind === 4) for (let n = 0; n <= bays; n++) { const u = Math.min(L - .06, Math.max(.06, n * bw)); p.front(u - .06, u + .06, yb, top, .22, plain, DARK); p.side(u - .06, yb, top, 0, .22, -1, plain, DARK); p.side(u + .06, yb, top, 0, .22, 1, plain, DARK); }
    if (kind === 6) { for (let n = 0; n <= bays; n++) { const u = Math.min(L - .1, Math.max(.1, n * bw)); p.front(u - .1, u + .1, Y(.3), top, .5, plain, WHITE); p.side(u - .1, Y(.3), top, 0, .5, -1, plain, WHITE); p.side(u + .1, Y(.3), top, 0, .5, 1, plain, WHITE); p.flat(u - .1, u + .1, Y(.3), 0, .5, -1, plain, dim); } for (let f = 1; f <= floors; f++) { p.front(0, L, Y(f - .06), Y(f), .46, plain, WHITE); p.flat(0, L, Y(f - .06), 0, .46, -1, plain, dim); p.flat(0, L, Y(f), 0, .46, 1, plain, WHITE); } }
    // ---- shops: the name boards stand out, a concrete visor runs over all of them
    if (w.shop) { const n = Math.max(1, Math.round(L / 3)), cw = L / n, bs = [10, (seed + k * 53) & 255, 1, 2], H = YK + shopH - y0, ya = y0 + H * .695, y1 = y0 + H * .893, D = .2;
      for (let j = 0; j < n; j++) { const s0 = w.start + j + .085, s1 = w.start + j + .87, u0 = (j + .085) * cw, u1 = (j + .87) * cw; p.front(u0, u1, ya, y1, D, bs, tint, s0, s1, .695, .893); p.side(u0, ya, y1, 0, D, -1, plain, DARK); p.side(u1, ya, y1, 0, D, 1, plain, DARK); p.flat(u0, u1, ya, 0, D, -1, plain, dim); p.flat(u0, u1, y1, 0, D, 1, plain, DARK); }
      if (free(L / 2, 1.3)) p.box(0, L, YK + shopH - .1, YK + shopH + .08, 1.1, plain, conc, dim); }
    // ---- doors
    if (w === door) { if (kind === 3) { const u = L / 2, W = Math.min(2, L * .2); p.front(u - W, u + W, YK - .1, YK + 3, .19, [4, sd, 1, 3], WHITE, .01, .055, .04, .22); p.side(u - W, YK - .1, YK + 3, 0, .19, -1, plain, conc); p.side(u + W, YK - .1, YK + 3, 0, .19, 1, plain, conc); for (let a = 0; a < 5; a++) p.box(u - W + a * (2 * W - .08) / 4, u - W + a * (2 * W - .08) / 4 + .08, YK - .1, YK + 3, .24, plain, DARK, null, false); for (const a of [.12, 2.3, 2.92]) p.box(u - W, u + W, YK + a, YK + a + .08, .235, plain, DARK, DARK); p.box(u - W - .5, u + W + .5, YK + 3, YK + 3.32, 2.3, plain, conc, dim); }
      else { const at = []; for (let n = 0; n < bays; n++) if (((n + off) & 3) === 0 && ((n + off) >> 2 & 1) === (seed & 1)) at.push(n); if (!at.length) for (let n = Math.floor(bays / 2); n < bays; n++) if (!((n + off) & 1)) { at.push(n); break; }
        for (const n of at) { const u = Math.min(L - 1.5, Math.max(1.5, (n + .5) * bw)), c = DOORS[(seed + n) % DOORS.length], [l, a0, a1, b0, b1] = LEAF[(seed >> 2) & 1], W = (a1 - a0) / (b1 - b0) * 1.16; p.front(u - .95, u + .95, YK - .1, YK + 2.62, .12, plain, conc); p.side(u - .95, YK - .1, YK + 2.62, 0, .12, -1, plain, conc); p.side(u + .95, YK - .1, YK + 2.62, 0, .12, 1, plain, conc); p.front(u - W, u + W, YK - .05, YK + 2.27, .14, [l, seed, 1, 1], c, a0 * P10, a1 * P10, 1 - b1 * P10, 1 - b0 * P10); if (free(u, 1.6)) p.box(u - 1.35, u + 1.35, YK + 2.62, YK + 2.78, 1.4, plain, conc, dim); } } }
  }
  // ---- on the flat roof: vents, lift rooms, aerials; big coolers on offices
  const rt = M.B.roof[i]; if ((rt === 3 && q.rh > 2) || ((rt === 1 || rt === 2) && rings.length === 1 && rings[0].length <= 16 && top - YK < 14)) return;
  let long = null, cx = 0, cz = 0; for (const w of walls) if (!w.hole) { if (!long || w.L > long.L) long = w; cx += w.x1; cz += w.z1; } if (!long || long.L < 9) return; const nw = walls.filter((w) => !w.hole).length; cx /= nw; cz /= nw;
  const on = (x, z) => M.inB(x, z) === i, n = Math.min(14, Math.floor(long.L / 8.5)), { ax, az, nx, nz } = long, home = kind < 3 || kind === 5;
  for (let j = 0; j < n; j++) { const t = (j - (n - 1) / 2) * 8.5, o = j & 1 ? 1.3 : -1.3, x = cx + ax * t + nx * o, z = cz + az * t + nz * o; if (!on(x + ax, z + az) || !on(x - ax, z - az) || !on(x, z)) continue;
    if (home && floors >= 8 && j % 3 === 1) crate(g, x, z, ax, az, 4.4, 3.2, top, top + 2.6, plain, tint); else if (home) crate(g, x, z, ax, az, .7, .5, top, top + .95 + rnd(I + j) * .4, plain, conc); else crate(g, x, z, ax, az, 2.3, 1.2, top + .2, top + 1.5, plain, STEEL);
    if (home && j % 4 === 2 && rnd(I + j * 5) < .7) { const X = x + ax * 2.4, Z = z + az * 2.4; if (on(X, Z)) { crate(g, X, Z, ax, az, .05, .05, top, top + 3.3, plain, DARK); crate(g, X, Z, ax, az, 1.1, .04, top + 3.0, top + 3.04, plain, DARK); crate(g, X, Z, ax, az, .8, .04, top + 2.7, top + 2.74, plain, DARK); } } }
}
