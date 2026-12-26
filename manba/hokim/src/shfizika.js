// O'yinchi mashinasi: shinalar yopishishi, og'irlik ko'chishi, uzatmalar, bordyur, devor va mashinalarga urilish. Brauzersiz ham ishlaydi.
import { YK } from "./shxarita.js";
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), hyp = Math.hypot;

/** ground under a point: y, and what it is ("r" road, "g" pavement or grass). ref = height one is at now (bridges and tunnels) */
export function createGround(S) {
  const M = S.M, P = M.E.filter((e) => e.prof), pip = (r, x, z) => { let c = false; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) if (r[i + 1] > z !== r[j + 1] > z && x < ((r[j] - r[i]) * (z - r[i + 1])) / (r[j + 1] - r[i + 1]) + r[i]) c = !c; return c; };
  const G = new Map(), polys = (t) => { let g = G.get(t); if (!g) { g = M.ground(t); for (const q of g.g) { let a = 1e9, b = -1e9, c = 1e9, d = -1e9; const r = q.p[0]; for (let i = 0; i < r.length; i += 2) { a = Math.min(a, r[i]); b = Math.max(b, r[i]); c = Math.min(c, r[i + 1]); d = Math.max(d, r[i + 1]); } q.bb = [a, b, c, d]; } G.set(t, g); if (G.size > 40) G.delete(G.keys().next().value); } return g; };
  const near = []; for (const e of P) { let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (let i = 0; i < e.p.length; i += 2) { a = Math.min(a, e.p[i]); b = Math.max(b, e.p[i]); c = Math.min(c, e.p[i + 1]); d = Math.max(d, e.p[i + 1]); } near.push([e, a - e.w, b + e.w, c - e.w, d + e.w]); }
  const on = (e, x, z) => { const p = e.p, c = e.c; let bd = 1e9, s = 0, sd = 0; for (let k = 1; k < c.length; k++) { const i = k * 2, ax = p[i - 2], az = p[i - 1], vx = p[i] - ax, vz = p[i + 1] - az, L = vx * vx + vz * vz || 1; let t = ((x - ax) * vx + (z - az) * vz) / L; t = t < 0 ? 0 : t > 1 ? 1 : t; const d = hyp(ax + vx * t - x, az + vz * t - z); if (d < bd) { bd = d; const l = Math.sqrt(L); s = c[k - 1] + t * l; sd = ((x - ax) * -vz + (z - az) * vx) / l; } } return [bd, s, sd]; };
  const f = (x, z, ref = 0) => { for (const [e, a, b, c, d] of near) { if (x < a || x > b || z < c || z > d) continue; const [q, s, sd] = on(e, x, z); if (q > e.w / 2 + .35) continue; const h = M.height(e, s); if (h && Math.abs(h - ref) < 1.7) return { y: h, k: "r", e, s, sd }; } const t = M.tileAt(x, z); if (t < 0) return { y: YK, k: "g" }; const g = polys(t), lx = x - M.tileX(t), lz = z - M.tileZ(t); for (const q of g.g) { const b = q.bb; if (lx < b[0] || lx > b[1] || lz < b[2] || lz > b[3]) continue; if (pip(q.p[0], lx, lz) && !q.p.some((r, i) => i && pip(r, lx, lz))) return { y: YK, k: "g" }; } return { y: 0, k: "r" }; };
  f.polys = polys; return f;
}

const GEAR = [3.9, 2.35, 1.55, 1.12, .86, .69], FIN = 3.2, RW = .335;
/** the default car (the patrol sedan): gears, final drive, wheel radius, shift points, idle, accel limit, top speed (m/s) */
const SPEC = { gears: GEAR, fin: FIN, rw: RW, up: 5900, up0: 2600, down: 3300, down0: 1350, idle: 800, cap: 5.1, vmax: 62, sub: false };
export function createDrive(S, ground, { L = 4.92, W = 1.85, wb = 2.77, mass = 1480, power = 132e3, ...more } = {}) {
  const M = S.M, c = { x: 0, z: 0, y: 0, h: 0, u: 0, v: 0, r: 0, steer: 0, rpm: 800, gear: 1, thr: 0, brk: 0, hb: 0, pitch: 0, roll: 0, vy: 0, spin: 0, slip: 0, skid: 0, sus: [0, 0, 0, 0], on: "r", bump: 0, hit: 0, g: null, wb, L, W, lat: 0, lon: 0, get speed() { return hyp(this.u, this.v) * Math.sign(this.u || 1); } };
  let a = wb * .47, b = wb - a, Iz = mass * 1.75, P = { ...SPEC, ...more }, shift = 0, susV = [0, 0, 0, 0]; const BASE = { L, W, wb, mass, power, ...more };
  /** another car under the same driver: size, mass, power and the gearbox (the faster patrol car) */
  c.setSpec = (o = BASE) => { ({ L, W, wb, mass, power } = { ...BASE, ...o }); P = { ...SPEC, ...BASE, ...o }; a = wb * .47; b = wb - a; Iz = mass * 1.75; Object.assign(c, { L, W, wb }); wheels[0][1] = wheels[1][1] = a; wheels[2][1] = wheels[3][1] = -b; c.gear = Math.min(c.gear, P.gears.length); }; c.spec = () => P;
  const tyre = (al, N, mu) => mu * N * Math.sin(1.45 * Math.atan(9.5 * al));
  const step = (dt, inp) => {
    const gas = inp.gas || 0, brake = inp.brake || 0, hb = inp.hand || 0; c.thr += (gas - c.thr) * Math.min(1, dt * (gas > c.thr ? 5 : 9)); c.brk += (brake - c.brk) * Math.min(1, dt * (brake > c.brk ? 7 : 12)); c.hb = hb;
    const u = c.u, sp = Math.abs(u), mxs = .60 / (1 + sp * sp / 190 + sp / 22), want = clamp(inp.steer || 0, -1, 1) * mxs, rate = (inp.steer ? 1.15 : 2.1) * (sp < 6 ? 1.35 : 1); c.steer += clamp(want - c.steer, -rate * dt, rate * dt);
    const mu0 = (c.on === "r" ? 1.02 : .66) * (c.mu || 1), g = 9.81, Nf = mass * g * (b / wb) - mass * c.lon * .5 / wb, Nr = mass * g * (a / wb) + mass * c.lon * .5 / wb;
    // engine, gears
    const rev = u < -.3 || (sp < .4 && brake > .1 && gas < .1), k = P.gears[c.gear - 1] * P.fin, rp = Math.max(P.idle, sp / P.rw * k * 9.549); if (shift > 0) shift -= dt; else if (rp > (c.thr > .8 ? P.up : P.up0 + 2600 * c.thr) && c.gear < P.gears.length) { c.gear++; shift = .22; c.shifted = (c.shifted || 0) + 1; } else if (c.gear > 1 && rp < (c.thr > .8 ? P.down : P.down0)) { c.gear--; shift = .12; } c.rpm += (Math.max(P.idle, rp + (sp < 4 ? c.thr * 1500 * (1 - sp / 4) : 0)) - c.rpm) * Math.min(1, dt * 9);
    let Fx = 0; if (rev) { if (u > .3) Fx = -c.brk * mass * 9.4; else { Fx = -c.brk * mass * 3.1 * (sp < 7 ? 1 : 0); if (gas) Fx = gas * mass * 8; } } else { const Fe = Math.min(mass * P.cap, power * .9 / Math.max(5, sp)) * c.thr * (shift > 0 ? .25 : 1) * (P.sub ? clamp((P.vmax + .2 - sp) / .3, 0, 1) : 1); Fx = Fe - c.brk * mass * 9.4 * Math.sign(u || 1) * Math.min(1, sp * 2); }
    if (!gas && !brake && sp > .1) Fx -= Math.sign(u) * mass * (.32 + (c.gear < 3 ? .35 : .12)); Fx -= Math.sign(u) * (150 + (c.on === "r" ? 0 : 900)) * Math.min(1, sp) + .42 * u * sp; if (c.y > .3 || c.y < -.3) Fx -= mass * g * Math.sin(c.slope || 0);
    const Flim = mu0 * (Nf + Nr) * .98; Fx = clamp(Fx, -Flim, Flim); const use = Math.abs(Fx) / Flim, gripF = Math.sqrt(Math.max(.12, 1 - (c.brk > .1 ? use * use * .85 : use * use * .55))), gripR = Math.sqrt(Math.max(.1, 1 - use * use * .35)) * (hb ? .42 : 1); if (hb && sp > .5) Fx -= Math.sign(u) * mass * 3.3;
    if (sp < 3.2) { // at walking pace the wheels simply roll
      const r = u / wb * Math.tan(c.steer); c.r += (r - c.r) * Math.min(1, dt * 14); c.v += (0 - c.v) * Math.min(1, dt * 12); let nu = u + Fx / mass * dt; if (!gas && !brake && Math.abs(nu) < .12) nu = 0; if (brake && u > 0 && nu < 0) nu = 0; if (gas && u < 0 && nu > 0) nu = .01; c.u = nu; c.lon += (Fx / mass - c.lon) * Math.min(1, dt * 6); c.lat += (c.u * c.r - c.lat) * Math.min(1, dt * 6); c.slip = 0;
    } else {
      const s = Math.sign(u), af = c.steer * s - Math.atan((c.v + a * c.r) / sp), ar = -Math.atan((c.v - b * c.r) / sp), Fyf = tyre(af, Nf, mu0 * 1.0) * gripF, Fyr = tyre(ar, Nr, mu0 * 1.06) * gripR;
      const du = Fx / mass + c.v * c.r - Fyf * Math.sin(c.steer) / mass * .7, dv = (Fyf * Math.cos(c.steer) + Fyr) / mass - u * c.r, dr = (a * Fyf * Math.cos(c.steer) - b * Fyr) / Iz - c.r * .55; let nu = u + du * dt; if (brake && u > 0 && nu < 0) nu = 0; c.u = clamp(nu, -9, P.vmax); c.v += dv * dt; c.r = clamp(c.r + dr * dt, -2.2, 2.2); c.lon += (du - c.v * c.r - c.lon) * Math.min(1, dt * 7); c.lat += (dv + u * c.r - c.lat) * Math.min(1, dt * 7); c.slip = Math.max(Math.abs(ar), Math.abs(af) * .8);
    }
    c.skid = c.on === "r" ? clamp((c.slip - .13) * 5, 0, 1) * (sp > 4 ? 1 : 0) + (use > .93 && c.brk > .6 && sp > 5 ? .5 : 0) + (hb && sp > 4 ? .5 : 0) : 0;
    c.h += c.r * dt; const fx = Math.sin(c.h), fz = Math.cos(c.h); c.x += (fx * c.u + fz * c.v) * dt; c.z += (fz * c.u - fx * c.v) * dt; c.spin += c.u / P.rw * dt;
  };
  // v > 0 means to the left (+x of the car): world left = (cos h, -sin h)
  const wheels = [[.81, a], [-.81, a], [.81, -b], [-.81, -b]];
  const settle = (dt) => {
    const fx = Math.sin(c.h), fz = Math.cos(c.h), y = []; let road = 0; for (let i = 0; i < 4; i++) { const [lx, lz] = wheels[i], q = ground(c.x + fz * lx + fx * lz, c.z - fx * lx + fz * lz, c.y); y.push(q.y); if (q.k === "r") road++; if (i === 0) c.g = q; } c.on = road >= 2 ? "r" : "g"; const m = (y[0] + y[1] + y[2] + y[3]) / 4, up = m - c.y; if (Math.abs(up) > .035 && Math.abs(c.u) > 2) c.bump = Math.max(c.bump, Math.min(1, Math.abs(up) * 9 * Math.min(1, Math.abs(c.u) / 9)));
    c.y += up * Math.min(1, dt * (Math.abs(m) > .3 ? 30 : 13)); const pg = Math.atan(((y[2] + y[3]) - (y[0] + y[1])) / 2 / wb), rg = Math.atan(((y[0] + y[2]) - (y[1] + y[3])) / 2 / 1.62); c.slope = -pg; const tp = pg - c.lon * .0062, tr = rg + c.lat * .0085; c.pitch += (tp - c.pitch) * Math.min(1, dt * 7); c.roll += (tr - c.roll) * Math.min(1, dt * 6); c.bump *= Math.exp(-dt * 6);
    for (let i = 0; i < 4; i++) { const t = clamp(y[i] - c.y, -.09, .09); susV[i] += (t - c.sus[i]) * 260 * dt - susV[i] * 17 * dt; c.sus[i] += susV[i] * dt; }
  };
  const circles = [L / 2 - W / 2, 0, -(L / 2 - W / 2)], R = W / 2 + .02;
  const push = (nx, nz, d, rest = .12) => { c.x += nx * d; c.z += nz * d; const fx = Math.sin(c.h), fz = Math.cos(c.h); let vx = fx * c.u + fz * c.v, vz = fz * c.u - fx * c.v; const vn = vx * nx + vz * nz; if (vn < 0) { vx -= nx * vn * (1 + rest); vz -= nz * vn * (1 + rest); vx *= .985; vz *= .985; c.u = vx * fx + vz * fz; c.v = vx * fz - vz * fx; } return vn < 0 ? -vn : 0; };
  const o = {}; let hits = [];
  /** walls, trunks, posts, barriers */
  const solid = () => {
    let imp = 0; const fx = Math.sin(c.h), fz = Math.cos(c.h); for (const f of circles) { let x = c.x + fx * f, z = c.z + fz * f; const kick = (nx, nz, d, rst) => { const v = push(nx, nz, d, rst), lever = (nx * fz - nz * fx) * f; c.r += lever * v * .05; imp = Math.max(imp, v); x += nx * d; z += nz * d; };
      if (Math.abs(c.y) < 1.2) { if (M.inB(x, z) >= 0) { o.x = undefined; M.wallD(x, z, 6, o); if (o.x !== undefined) { const dx = o.x - x, dz = o.z - z, d = hyp(dx, dz) || 1; kick(dx / d, dz / d, d + R); } } else { o.x = undefined; const d = M.wallD(x, z, R, o); if (d < R && o.x !== undefined) kick((x - o.x) / (d || 1), (z - o.z) / (d || 1), R - d); }
        const t = M.tileAt(x, z), T = S.trunks && S.trunks.get(t); if (T) { const a = T; for (let i = 0; i < a.length; i += 5) { const dx = x - a[i], dz = z - a[i + 1], q = R + .2 * a[i + 2] / 11; if (Math.abs(dx) < q && Math.abs(dz) < q) { const d = hyp(dx, dz) || .01; if (d < q) kick(dx / d, dz / d, q - d, .05); } } }
        if (S.posts) for (const p of S.posts(x, z)) { const dx = x - p[0], dz = z - p[1], q = R + p[2], d = hyp(dx, dz) || .01; if (d < q) kick(dx / d, dz / d, q - d, .1); } }
      for (const w of S.structures.walls) { if (c.y < w.y0 || c.y > w.y1) continue; if (w.pier) { const dx = x - w.x, dz = z - w.z, d = hyp(dx, dz) || .01, q = R + w.r; if (d < q && c.y < 1) kick(dx / d, dz / d, q - d); continue; } if (Math.abs(w.ax - x) > 9 || Math.abs(w.az - z) > 9) continue; const vx = w.bx - w.ax, vz = w.bz - w.az, l = vx * vx + vz * vz || 1; let t = ((x - w.ax) * vx + (z - w.az) * vz) / l; t = t < 0 ? 0 : t > 1 ? 1 : t; const dx = x - w.ax - vx * t, dz = z - w.az - vz * t, d = hyp(dx, dz) || .01; if (d < R) kick(dx / d, dz / d, R - d, .05); } }
    return imp; };
  /** other cars: list of {x,z,h,L,W,v} */
  const cars = (list) => { let imp = 0, who = null; const fx = Math.sin(c.h), fz = Math.cos(c.h); for (const q of list) { if (Math.abs(q.x - c.x) > 12 || Math.abs(q.z - c.z) > 12 || Math.abs((q.y || 0) - c.y) > 2.2) continue; const gx = Math.sin(q.h), gz = Math.cos(q.h), n = Math.max(2, Math.ceil(q.L / 1.6)), rr = R + q.W / 2; for (const f of circles) for (let j = 0; j < n; j++) { const w = -q.L / 2 + q.W / 2 + (q.L - q.W) * j / (n - 1), dx = c.x + fx * f - q.x - gx * w, dz = c.z + fz * f - q.z - gz * w, d = hyp(dx, dz) || .01; if (d >= rr) continue; const nx = dx / d, nz = dz / d, vb = (q.v || 0) * (gx * nx + gz * nz), va = (fx * c.u + fz * c.v) * nx + (fz * c.u - fx * c.v) * nz, rel = vb - va; c.x += nx * (rr - d); c.z += nz * (rr - d); if (rel > 0) { const vx = fx * c.u + fz * c.v + nx * rel * .62, vz = fz * c.u - fx * c.v + nz * rel * .62; c.u = vx * fx + vz * fz; c.v = vx * fz - vz * fx; c.r += (nx * fz - nz * fx) * f * rel * .05; if (rel > imp) { imp = rel; who = q; } } } } return [imp, who]; };
  c.update = (dt, inp, others = []) => { const n = Math.max(1, P.sub ? Math.min(12, Math.ceil(dt / .0045)) : Math.min(6, Math.ceil(dt / .009))), h = dt / n; let hit = 0; let ci = 0, who = null; for (let i = 0; i < n; i++) { step(h, inp); hit = Math.max(hit, solid()); if (P.sub) { const [q, w] = cars(others); if (q > ci) { ci = q; who = w; } } } if (!P.sub) [ci, who] = cars(others); settle(dt); c.hit = Math.max(hit, ci); c.hitWho = who; c.hitWall = hit; return c; };
  c.set = (x, z, h, y = 0) => { Object.assign(c, { x, z, h, y, u: 0, v: 0, r: 0, steer: 0, lon: 0, lat: 0, pitch: 0, roll: 0, slip: 0, skid: 0, thr: 0, brk: 0, gear: 1, rpm: P.idle }); c.y = ground(x, z, y).y; settle(.5); };
  c.world = (lx, ly, lz) => { const fx = Math.sin(c.h), fz = Math.cos(c.h); return [c.x + fz * lx + fx * lz, c.y + ly, c.z - fx * lx + fz * lz]; };
  return c;
}
