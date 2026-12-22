// Shahar harakati: haqiqiy ko'cha tarmog'ida bo'laklar, burilishlar, chiroqlar, yo'l berish, avtobus yo'nalishlari. Chizishdan mustaqil (node'da sinaladi).
// Mashina yo'l bo'lagida (chiziq) yoki chorraha ichidagi egri chiziqda (burilish) turadi: seg, t — old o'qning joyi.
import { pickPaint } from "./shmashina.js";

export const KIND = { cobalt: [4.48, 1.74, 2.6, 26], gentra: [4.52, 1.73, 2.52, 20], spark: [3.64, 1.6, 2.27, 13], damas: [3.49, 1.42, 1.89, 14], tracker: [4.27, 1.8, 2.54, 9], vaz: [4.15, 1.68, 2.43, 7], truck: [6.7, 2.2, 3.71, 3], bus: [12.1, 2.55, 5.98, 0], ambu: [5.98, 2.08, 3.78, 0] };
const TOT = Object.values(KIND).reduce((a, k) => a + k[3], 0), hyp = Math.hypot, wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

export function createNet(M) {
  const N = M.N, E = M.E, lanes = new Map(), o = {};
  /** lane k (0 = next to the middle) of road e in direction d */
  const lane = (e, d, k) => { const id = e.i * 32 + (d > 0 ? 0 : 16) + k; let L = lanes.get(id); if (!L) { const n = d > 0 ? e.lf : e.lb, u = d > 0 ? -e.w / 2 + (e.lb + k + .5) * e.lw : -e.w / 2 + (e.lb - 1 - k + .5) * e.lw; L = { id, lane: true, e, d, k, n, u, t0: d > 0 ? e.ca : e.cb, t1: e.len - (d > 0 ? e.cb : e.ca), len: 0, cars: [], v: e.v / 3.6 }; L.len = L.t1 - L.t0; const z = d > 0 ? e.zb : e.za; L.stop = L.len - (z ? 7.6 : 1.6); L.zebs = (e.zeb || []).map((q) => ({ z: q, t: (d > 0 ? q.s : e.len - q.s) - L.t0 })).sort((a, b) => a.t - b.t); L.end = d > 0 ? e.b : e.a; L.c = N[L.end].c >= 0 ? M.C[N[L.end].c] : null; lanes.set(id, L); } return L; };
  const lanePos = (L, t, r = {}) => { const s = L.t0 + t, e = L.e; M.at(e, L.d > 0 ? s : e.len - s, o); r.x = o.x - o.dz * L.u; r.z = o.z + o.dx * L.u; r.dx = o.dx * L.d; r.dz = o.dz * L.d; r.y = e.prof ? M.height(e, L.d > 0 ? s : e.len - s) : 0; return r; };
  // roads that can be reached from the end of road e in direction d
  const outs = new Map(), nexts = (e, d) => {
    const id = e.i * 2 + (d > 0 ? 0 : 1); if (outs.has(id)) return outs.get(id); const n = d > 0 ? e.b : e.a, seen = new Set([n]), q = [n], l = []; const a = lanePos(lane(e, d, 0), Math.max(0, lane(e, d, 0).len));
    while (q.length) { const m = q.pop(); for (const i of N[m].e) { const f = E[i]; for (const g of f.one ? [1] : [1, -1]) { if ((g > 0 ? f.a : f.b) !== m) continue; const b = g > 0 ? f.b : f.a; if (f.inner) { if (!seen.has(b)) { seen.add(b); q.push(b); } } else if (!(f === e && g === -d) && !l.some((v) => v.e === f && v.d === g)) { const p = lanePos(lane(f, g, 0), 0), ang = Math.atan2(a.dx * p.dz - a.dz * p.dx, a.dx * p.dx + a.dz * p.dz); l.push({ e: f, d: g, ang, turn: Math.abs(ang) < .55 ? "s" : Math.abs(ang) > 2.6 ? "u" : ang > 0 ? "r" : "l" }); } } } }
    // when several ways count as straight on, the straightest keeps the name
    outs.set(id, l); return l;
  };
  // ---- curves through junctions
  const curves = new Map();
  const curve = (A, B) => {
    const id = A.id + ":" + B.id; let c = curves.get(id); if (c) return c; const p = lanePos(A, A.len), q = lanePos(B, 0), D = hyp(q.x - p.x, q.z - p.z), ang = Math.abs(Math.atan2(p.dx * q.dz - p.dz * q.dx, p.dx * q.dx + p.dz * q.dz)), k = ang > 2.4 ? Math.max(D * .75, 5) : D * (.36 + .06 * ang), x1 = p.x + p.dx * k, z1 = p.z + p.dz * k, x2 = q.x - q.dx * k, z2 = q.z - q.dz * k, n = Math.max(6, Math.min(40, Math.ceil(D / 1.2))), P = new Float32Array((n + 1) * 2), C = new Float32Array(n + 1);
    for (let i = 0; i <= n; i++) { const t = i / n, s = 1 - t, a = s * s * s, b = 3 * s * s * t, g = 3 * s * t * t, h = t * t * t; P[i * 2] = p.x * a + x1 * b + x2 * g + q.x * h; P[i * 2 + 1] = p.z * a + z1 * b + z2 * g + q.z * h; if (i) C[i] = C[i - 1] + hyp(P[i * 2] - P[i * 2 - 2], P[i * 2 + 1] - P[i * 2 - 1]); }
    // the sharpest place decides the speed
    let R = 1e3; for (let i = 2; i < n - 1; i++) { const a = Math.atan2(P[i * 2] - P[i * 2 - 2], P[i * 2 + 1] - P[i * 2 - 1]), b = Math.atan2(P[i * 2 + 2] - P[i * 2], P[i * 2 + 3] - P[i * 2 + 1]), w = Math.abs(wrap(b - a)); if (w > .004) R = Math.min(R, (C[i + 1] - C[i - 1]) / 2 / w); }
    const an = Math.atan2(p.dx * q.dz - p.dz * q.dx, p.dx * q.dx + p.dz * q.dz); c = { id, lane: false, A, B, p: P, c: C, len: C[n], cars: [], v: Math.max(3.2, Math.min(19, Math.sqrt(2.6 * R))), ang: an, turn: Math.abs(an) < .55 ? "s" : Math.abs(an) > 2.6 ? "u" : an > 0 ? "r" : "l", cl: A.c, conf: new Map() }; if (A.c) (A.c.cv || (A.c.cv = [])).push(c); curves.set(id, c); return c;
  };
  const curvePos = (c, t, r = {}) => { const C = c.c, P = c.p; let i = 1; const n = C.length - 1; while (i < n && C[i] < t) i++; const l = C[i] - C[i - 1] || 1, u = (t - C[i - 1]) / l; r.dx = (P[i * 2] - P[i * 2 - 2]) / l; r.dz = (P[i * 2 + 1] - P[i * 2 - 1]) / l; r.x = P[i * 2 - 2] + (P[i * 2] - P[i * 2 - 2]) * u; r.z = P[i * 2 - 1] + (P[i * 2 + 1] - P[i * 2 - 1]) * u; r.y = 0; return r; };
  const pos = (S, t, r) => (S.lane ? lanePos(S, t, r) : curvePos(S, t, r));
  /** where two curves come too close: [from, to] on a, [from, to] on b, or null */
  const clash = (a, b) => {
    if (a.conf.has(b.id)) return a.conf.get(b.id); let r = null; const W = 2.5; let a0 = 1e9, a1 = -1, b0 = 1e9, b1 = -1; const A = a.p, B = b.p; for (let i = 0; i < a.c.length; i++) for (let j = 0; j < b.c.length; j++) if ((A[i * 2] - B[j * 2]) ** 2 + (A[i * 2 + 1] - B[j * 2 + 1]) ** 2 < W * W) { a0 = Math.min(a0, a.c[i]); a1 = Math.max(a1, a.c[i]); b0 = Math.min(b0, b.c[j]); b1 = Math.max(b1, b.c[j]); }
    if (a1 >= 0) r = [a0, a1, b0, b1]; a.conf.set(b.id, r); b.conf.set(a.id, r && [b0, b1, a0, a1]); return r;
  };
  /** which lanes of a road may take turn q: [first, last] */
  const fit = (L, turn) => { const n = L.n; if (n === 1) return [0, 0]; if (turn === "r") return [n - 1, n - 1]; if (turn === "l" || turn === "u") return [0, 0]; return n > 2 ? [0, n - 1] : [0, n - 1]; };
  const into = (L, w) => { const n = w.d > 0 ? w.e.lf : w.e.lb; let k; if (w.turn === "r") k = n - 1; else if (w.turn === "l" || w.turn === "u") k = 0; else k = L.n === n ? L.k : L.k === 0 ? 0 : L.k === L.n - 1 ? n - 1 : Math.min(n - 1, L.k); return lane(w.e, w.d, Math.max(0, Math.min(n - 1, k))); };
  /** all curves of a junction are drawn once, then the stop lines move back where a waiting car would stand in somebody's way */
  const prep = (c) => {
    if (c.ready) return; c.ready = true; const A = []; for (const [i, end] of c.x) { const e = E[i], d = end ? 1 : -1; if (!end && e.one) continue; for (let k = 0; k < (d > 0 ? e.lf : e.lb); k++) { const L = lane(e, d, k); if (L.len > 1) A.push(L); } }
    for (const L of A) for (const w of nexts(L.e, L.d)) { const [a, b] = fit(L, w.turn); if (L.k >= a && L.k <= b) { const T = into(L, w); if (T.len > 1) curve(L, T); } }
    const r = {}; for (const L of A) { let t = L.stop; const free = (q) => { lanePos(L, q, r); for (const v of c.cv || []) if (v.A !== L && !(v.A.e === L.e && v.A.d === L.d)) for (let i = 0; i < v.c.length; i++) if ((v.p[i * 2] - r.x) ** 2 + (v.p[i * 2 + 1] - r.z) ** 2 < 4.9) return false; return true; }; while (t > 4 && t > L.len - 40 && !(free(t) && free(t - 1.5) && free(t - 3.5))) t -= .75; if (t > 4 && t > L.len - 40) L.stop = t; }
  };
  return { lane, lanePos, curve, curvePos, pos, nexts, clash, fit, into, lanes, curves, prep };
}

export function createTraffic(M, sig, { max = 60, net = createNet(M), rnd = Math.random, ring = [130, 330], on = {} } = {}) {
  const cars = [], obst = [], E = M.E, o1 = {}, o2 = {}, B = 3.2; let uid = 0; const R0 = M.R0, now = { t: 0 };
  // weights for choosing a road to appear on: the wide ones carry more
  const roads = E.filter((e) => !e.inner && e.len - e.ca - e.cb > 24), near = (x, z, r) => { const l = []; for (const e of roads) { const m = (e.p.length >> 2) * 2, d = hyp(e.p[m] - x, e.p[m + 1] - z); if (d < r + e.len / 2) l.push(e); } return l; };
  const insert = (S, c) => { const l = S.cars; let i = l.length; while (i > 0 && l[i - 1].t > c.t) i--; l.splice(i, 0, c); }, leave = (S, c) => { const i = S.cars.indexOf(c); if (i >= 0) S.cars.splice(i, 1); };
  const plan = (c) => { // which way to go at the end of this road
    const L = c.seg; if (!L.lane) return; if (L.c) net.prep(L.c); c.way = null; const l = net.nexts(L.e, L.d); if (!l.length) return; let w;
    if (c.line) { const q = c.line[c.li + 1]; if (q) w = l.find((v) => v.e.i === q[0] && v.d === q[1]); if (!w) { c.gone = true; return; } }
    else if (c.want) w = c.want(c, l); if (!w) { let s = 0; const g = l.map((v) => { let p = v.turn === "s" ? 5 : v.turn === "u" ? .02 : 1.1; if (v.e.cls > L.e.cls) p *= .35; if (v.e.cls < L.e.cls) p *= 1.6; if (c.type === "truck" && v.e.cls) p *= .2; const [a, b] = net.fit(L, v.turn); if (L.k < a || L.k > b) p *= L.len < 60 ? 0 : .5; s += p; return p; }); if (s <= 0) { const f = l.find((v) => { const [a, b] = net.fit(L, v.turn); return L.k >= a && L.k <= b; }); w = f || l[0]; } else { let r = rnd() * s; for (let i = 0; i < l.length; i++) if ((r -= g[i]) <= 0) { w = l[i]; break; } w = w || l[0]; } }
    c.way = w; const [a, b] = net.fit(L, w.turn); c.aim = c.line ? (w.turn === "l" ? 0 : L.n - 1) : L.k < a ? a : L.k > b ? b : L.k; if (c.aim !== L.k && L.len < 30 && !c.line) c.aim = L.k; };
  const add = (type, d = {}) => { const k = KIND[type], c = { id: ++uid, type, kind: "car", L: k[0], W: k[1], wb: k[2], x: 0, y: 0, z: 0, h: 0, v: 0, pace: .82 + rnd() * .3, col: type === "bus" || type === "ambu" ? "#ffffff" : type === "truck" ? (rnd() < .7 ? "#f4f5f4" : "#c7d3da") : pickPaint(rnd()), plate: Math.floor(rnd() * 64), seg: null, t: 0, off: 0, spin: 0, steer: 0, brake: 0, pitch: 0, roll: 0, wait: 0, stay: 0, ...d }; cars.push(c); return c; };
  const detach = (c) => { if (c.seg) leave(c.seg, c); if (c.seg2) leave(c.seg2, c); c.seg = c.seg2 = null; };
  const remove = (c) => { detach(c); const i = cars.indexOf(c); if (i >= 0) cars.splice(i, 1); };
  const pose = (c, first) => { // front axle on the path, rear axle is pulled behind it
    const p = net.pos(c.seg, c.t, o1); let fx = p.x - p.dz * c.off, fz = p.z + p.dx * c.off; if (first) { c.rx = fx - p.dx * c.wb; c.rz = fz - p.dz * c.wb; } let dx = fx - c.rx, dz = fz - c.rz, l = hyp(dx, dz) || 1; dx /= l; dz /= l; if (l > c.wb) { c.rx = fx - dx * c.wb; c.rz = fz - dz * c.wb; } const h = Math.atan2(dx, dz); c.steer += (Math.max(-.6, Math.min(.6, wrap(Math.atan2(p.dx, p.dz) - h))) - c.steer) * .3; c.h = h; const f = (c.L - c.wb) * .47; c.x = fx + dx * (f - c.L / 2); c.z = fz + dz * (f - c.L / 2); c.fx = fx; c.fz = fz; c.y = p.y; };
  const freeAt = (S, t, a, b) => { for (const q of S.cars) if (q.t - q.L < t + a && q.t > t - b) return false; return true; };
  /** puts car c on lane L at t metres with speed v */
  const put = (c, L, t, v = 0) => { detach(c); c.seg = L; c.t = t; c.v = v; c.off = 0; c.way = null; c.st = null; c.go = false; insert(L, c); plan(c); pose(c, true); return c; };
  const clearOf = (x, z, r, ex) => cars.every((q) => q === ex || hyp(q.x - x, q.z - z) > r + q.L / 2) && obst.every((q) => hyp(q.x - x, q.z - z) > r + (q.r || 1));
  const kindOf = () => { let r = rnd() * TOT; for (const k in KIND) if ((r -= KIND[k][3]) <= 0) return k; return "cobalt"; };
  const inPlay = (x, z) => x > R0[0] - 60 && x < R0[2] + 60 && z > R0[1] - 60 && z < R0[3] + 60;
  /** a place out of sight for a new car */
  const spawn = (px, pz, hx, hz, r0 = ring[0], r1 = ring[1], quick = false) => {
    const l = near(px, pz, r1); if (!l.length) return false; for (let q = 0; q < 14; q++) {
      const e = l[Math.floor(rnd() * l.length)]; if (rnd() > (e.cls ? .3 : 1) * Math.min(1, e.w / 9)) continue; const d = e.one || rnd() < .5 ? 1 : -1, n = d > 0 ? e.lf : e.lb; if (!n) continue; const L = net.lane(e, d, Math.floor(rnd() * n)), t = 6 + rnd() * (L.len - 16); if (L.len < 24) continue; const p = net.lanePos(L, t, o2), D = hyp(p.x - px, p.z - pz); if (D < r0 || D > r1 || !inPlay(p.x, p.z)) continue; if (!quick && D < 215 && (p.x - px) * hx + (p.z - pz) * hz > D * .45) continue; if (!freeAt(L, t, 14, 16) || !clearOf(p.x, p.z, 8)) continue;
      put(add(kindOf()), L, t, L.v * .7); return true; } return false; };
  const buses = M.lines.map((l) => ({ l, n: 0 })), spawnBus = (px, pz, hx, hz) => { const c = []; for (const b of buses) if (b.n < 2) b.l.forEach(([i, d], k) => { const e = E[i], m = (e.p.length >> 2) * 2, D = hyp(e.p[m] - px, e.p[m + 1] - pz); if (D > 150 && D < 420 && k < b.l.length - 2 && e.len > 60) c.push([b, k, e, d, D]); }); if (!c.length) return false; const [b, k, e, d] = c[Math.floor(rnd() * c.length)], n = d > 0 ? e.lf : e.lb, L = net.lane(e, d, n - 1), t = 16 + rnd() * (L.len - 34); if (L.len < 50) return false; const p = net.lanePos(L, t, o2), D = hyp(p.x - px, p.z - pz); if (D < 150 || (D < 240 && (p.x - px) * hx + (p.z - pz) * hz > D * .45) || !freeAt(L, t, 22, 24) || !clearOf(p.x, p.z, 14)) return false; const c2 = add("bus", { kind: "bus", line: b.l, li: k, pace: .82, lineNo: b }); b.n++; put(c2, L, t, 7); return true; };

  // ---- who goes first
  const rank = (L) => (L.e.cls ? 0 : 10) + L.e.w * .2;
  const arriving = (L, dist, T) => { // the first car on lane L that will reach the junction within T seconds
    for (let i = L.cars.length - 1; i >= 0; i--) { const q = L.cars[i], d = L.len - q.t; if (d > dist) return null; if (q.v > .6 ? d / q.v < T : false) return q; if (q.v <= .6 && d < 3 && q.go) return q; } return null; };
  const signalOf = (L) => { const c = L.c; if (!c || !c.lit) return null; if (L.app === undefined) L.app = (c.app || []).find((a) => a.e === L.e && a.dir === L.d) || null; if (!L.app) return null; if (c.over !== undefined && c.over !== null) return { c: c.over === L.app.g ? "g" : "r", left: 9 }; return c.dead ? null : sig.state(c, L.app.g, now.t); };
  const no = (c, w) => { c.why = w; return false; };
  const mayGo = (c, L, cv, d) => {
    const cl = L.c; if (!cl) return true; const s = signalOf(L), T = now.t; if (cl.hold) return no(c, 1); // somebody (the inspector) holds everybody
    if (s) { if (c.jump || c.kind === "flee") { /* does not care */ } else if (s.c === "r" || s.c === "x") return no(c, 2); else if (s.c === "y" && d > c.v * c.v / 7 - .5) return no(c, 3); else if (s.c === "y" && c.v < 3 && !(cv.turn === "l" && c.wait > 5 && d < 3.4 && s.left > .8)) return no(c, 4); }
    // room behind the junction
    const X = cv.B, f = X.cars[0]; if (f && f.v < 4 && c.kind !== "flee") { let room = f.t - f.L; if (cl.cv) for (const q of cl.cv) if (q.B === X) for (const b of q.cars) if (b !== c) room -= b.L + 1.9; if (room < c.L + 1.6) return no(c, 5); } if (X.zebs[0] && X.zebs[0].t < 9 && people(X.zebs[0].z, X.u)) return no(c, 6);
    // those already inside
    if (cl.cv) for (const q of cl.cv) if (q.cars.length && q !== cv) { const k = net.clash(cv, q); if (!k) continue; for (const b of q.cars) { if (b === c) continue; if (b.t - b.L < k[3] + .6 && !(q.A === cv.A && b.t > c.t + b.L + 2 && b.t > k[3])) return no(c, 7); } }
    if (cl.sim) { /* scene */ }
    if (c.kind === "flee") return true;
    // the others who have the right of way
    const mine = rank(L); for (const [i, end] of cl.x) { const e = E[i], g = end ? 1 : -1; if (!end && e.one) continue; const own = e === L.e && g === L.d, n = g > 0 ? e.lf : e.lb; for (let k = 0; k < n; k++) { const Y = net.lane(e, g, k); if (own) { if (k === L.k || !Y.cars.length) continue; const b = Y.cars[Y.cars.length - 1]; if (b.cv && Y.len - b.t < 34 && net.clash(cv, b.cv) && (b.go || (b.v > .5 && Y.len - b.t < L.len - c.t - .5) || (Math.abs(Y.len - b.t - L.len + c.t) <= .5 && b.id < c.id && b.v > .5))) return no(c, 20); continue; } if (!Y.cars.length) continue; const a = arriving(Y, 46, 4.6); if (!a || !a.cv || a.cv === cv) continue; if (a.go && a.v > .4) { if (net.clash(cv, a.cv)) return no(c, 8); continue; } if (!s && c.wait > 3 && a.v < .6 && (a.wait < c.wait - .3 || (Math.abs(a.wait - c.wait) <= .3 && a.id > c.id))) continue; // whoever has waited longer goes const sy = signalOf(Y); if (sy && sy.c !== "g" && sy.c !== "b") continue; const kk = net.clash(cv, a.cv); if (!kk) continue;
      if (s || cl.over !== undefined && cl.over !== null) { if (cv.turn === "l" || cv.turn === "u") { if (a.cv.turn !== "l" && a.cv.turn !== "u") return no(c, 9); } else if (cv.turn === "r" && a.cv.turn === "s" && a.cv.B.e === cv.B.e) return no(c, 10); continue; }
      const his = rank(Y); if (his > mine + .4) return no(c, 11); if (his < mine - .4) { if (cv.turn === "l" && a.cv.turn === "s" && his > mine - 3) return no(c, 12); continue; } const l1 = L.len - c.t, l2 = Y.len - a.t; if (cv.turn === "l" && a.cv.turn !== "l") return no(c, 13); if (cv.turn !== "l" && a.cv.turn === "l") continue; if (c.wait < 5 && (l2 < l1 - .5 || (Math.abs(l2 - l1) <= .5 && a.id < c.id))) return no(c, 14); } }
    return true;
  };
  // ---- people on crossings: filled in by the walkers
  let walkers = null; const people = (z, u, back = 1.1) => { const l = z.on; if (!l || !l.length) return false; for (const p of l) if (Math.abs(p.u - u) < 2.6 || (p.du && Math.abs(p.u + p.du * 1.6 - u) < 2.2)) return true; return false; };

  // ---- one step
  const look = (c, px, pz) => { // free distance ahead and the speed of what is there
    let d = 1e3, v = 0, S = c.seg, t = c.t, base = 0, lead = null; const reach = Math.max(26, c.v * 4 + 12); let i = S.cars.indexOf(c); const head = (c.L - c.wb) * .47;
    for (let q = i + 1; q < S.cars.length; q++) { const b = S.cars[q]; if (b.t <= t + .01 && b.id > c.id) continue; d = b.t - (b.L - (b.L - b.wb) * .47) - t - head; v = b.v; lead = b; break; } if (c.seg2) { for (const b of c.seg2.cars) if (b !== c && b.t > c.t && b.t - b.L - c.t < d) { const q = b.t - (b.L - (b.L - b.wb) * .47) - c.t - head; if (q < d) { d = q; v = b.v; lead = b; } } }
    let hop = 0; while (!lead && base + S.len - t < reach && hop++ < 3) { base += S.len - t; t = 0; const n = S.lane ? (S === c.seg ? c.cv : null) || null : S.B; if (!n) break; for (const b of n.cars) { if (b === c) continue; const q = base + b.t - (b.L - (b.L - b.wb) * .47) - head; if (q < d) { d = q; v = b.v; lead = b; } break; } // cars from the same lane that turn elsewhere
      if (S.lane && S.c && S.c.cv) for (const q of S.c.cv) if (q !== n && q.A === S && q.cars.length) { const b = q.cars[0], k = net.clash(n, q); if (k && b.t - b.L < k[3]) { const w = base + b.t - (b.L - (b.L - b.wb) * .47) - head; if (w < d) { d = w; v = b.v; lead = b; } } } S = n; }
    // things in the road: the player, stopped cars, cones, people
    if ((c.x - px) ** 2 + (c.z - pz) ** 2 < 14400 && c.kind !== "flee") for (const b of obst) { const bx = b.x - c.fx, bz = b.z - c.fz; if (bx * bx + bz * bz > reach * reach + 60) continue; const R = (b.r || 1) + c.W / 2 + .12; let s = c.seg, u = c.t, w = 0; for (let q = 0; q < reach; q += 1.4) { let tt = u + q - w; while (tt > s.len) { w += s.len - u; u = 0; const n = s.lane ? (s === c.seg ? c.cv : null) : s.B; if (!n) { s = null; break; } s = n; tt = q - w; } if (!s) break; const p = net.pos(s, tt, o2), off = c.off; if ((p.x - p.dz * off - b.x) ** 2 + (p.z + p.dx * off - b.z) ** 2 < R * R) { const g = q - head - .5; if (g < d) { d = g; v = Math.max(0, (b.v || 0) * ((b.vx || 0) * p.dx + (b.vz || 0) * p.dz)); lead = b; } break; } } }
    return [d, v, lead]; };
  const near2 = (S, c, t) => { for (const q of S.cars) if (q !== c && q.t - q.L - 3.5 - Math.max(0, c.v - q.v) * 1.6 < t && q.t + 2.5 + Math.max(0, q.v - c.v) * 2.2 > t - c.L) return false; return true; };
  let T1 = 0, T2 = 0;
  const update = (dt, t, pl) => {
    now.t = t; const px = pl.x, pz = pl.z, hx = Math.sin(pl.h), hz = Math.cos(pl.h);
    if ((T1 -= dt) <= 0) { T1 = .22; const n = cars.filter((c) => c.kind === "car" && !c.keep).length; if (n < max) spawn(px, pz, hx, hz); for (let i = cars.length - 1; i >= 0; i--) { const c = cars[i]; if (c.keep || c.manual) continue; const D = hyp(c.x - px, c.z - pz); if (D > ring[1] + 130 || c.gone || !inPlay(c.x, c.z) || (c.wait > 45 && D > 120 && (c.x - px) * hx + (c.z - pz) * hz < 0)) { if (c.gone && D < 130 && !(D > 60 && (c.x - px) * hx + (c.z - pz) * hz < 0)) continue; if (c.lineNo) c.lineNo.n--; remove(c); } } }
    if ((T2 -= dt) <= 0) { T2 = 2.1; if (cars.filter((c) => c.kind === "bus").length < Math.max(2, max / 14)) spawnBus(px, pz, hx, hz); }
    for (const c of cars) {
      if (c.manual || !c.seg) continue; if (c.frozen) { c.v = 0; c.brake = 1; continue; }
      let S = c.seg; const vm = c.fast || S.v * c.pace; let lim = vm, d, v, lead; if (S.lane && !c.way && !c.gone) plan(c); if (S.lane && c.way && (!c.cv || c.cv.A !== S)) c.cv = net.curve(S, net.into(S, c.way));
      [d, v, lead] = look(c, px, pz); const flee = c.kind === "flee";
      if (S.lane) {
        // bends of the road itself
        for (const q of [6, 16]) { const p = net.lanePos(S, Math.min(S.len, c.t + q), o2), w = Math.abs(wrap(Math.atan2(p.dx, p.dz) - c.h)); if (w > .12) lim = Math.min(lim, Math.max(4, Math.sqrt((flee ? 6 : 3) * q * 1.3 / w))); }
        // slow down for the turn, stop at the line if one may not go
        if (c.cv) { const e = S.len - c.t, cvV = c.cv.v * (flee ? 1.5 : 1); lim = Math.min(lim, Math.sqrt(cvV * cvV + 2 * 2.1 * Math.max(0, e - 1))); const st = S.stop - c.t - (c.L - c.wb) * .47; if (e < 60 && !c.go) { if (st < Math.max(5, c.v * c.v / 5 + c.v * .6)) { if (mayGo(c, S, c.cv, st)) c.go = st < Math.max(2.5, c.v * .9); else if (st > -2.6 || c.v < 1) { if (st - .4 < d) { d = Math.max(0, st - .1); v = 0; lead = null; } } else c.go = true; } } }
        else if (c.gone && S.len - c.t < 3) lim = 0;
        // people on crossings along the road
        for (const q of S.zebs) { const g = q.t - 2.9 - c.t - (c.L - c.wb) * .47; if (g < -1.5 || g > 40 || flee) continue; const lit = q.z.kind === 2 ? sig.mid(q.z.m || (q.z.m = M.mid.find((m) => m.e === q.z.e && Math.abs(m.s - q.z.s) < 1.5) || { e: q.z.e }), t) : null; if (((lit && (lit.c === "r" || (lit.c === "y" && g > c.v * c.v / 7))) && !c.jump) || q.z.hold || (people(q.z, S.u) && g > c.v * c.v / 11 - .5)) { if (g < d) { d = Math.max(0, g); v = 0; lead = null; } } }
        // bus stops
        if (c.kind === "bus" && S.e.stops) for (const b of S.e.stops) if (b.side === S.d && c.done !== b.i) { const g = (S.d > 0 ? b.s : S.e.len - b.s) - S.t0 + 3 - c.t; if (g > -2 && g < 40) { if (g < 1.1 && c.v < .5) { c.stay = c.stay || 7 + rnd() * 4; c.stay -= dt; c.door = 1; if (c.stay <= .05) { c.done = b.i; c.stay = 0; c.door = 0; if (on.busStop) on.busStop(c, b); } } if (g + 1.5 < d) { d = Math.max(0, g + 1.5); v = 0; } } }
        // pulled over by the police
        if (c.pull) { const g = c.pullT ?? (c.pullT = Math.min(S.len - (S.stop < S.len - 3 ? 16 : 10), c.t + Math.max(12, c.v * c.v / 5 + 8))); c.aim = S.n - 1; if (S.k === S.n - 1) c.offT = S.e.w / 2 - Math.abs(S.u) > 0 ? Math.min(1.1, S.e.lw / 2 - c.W / 2 - .12) : 0; if (g - c.t + 1.5 < d) { d = Math.max(0, g - c.t + 1.5); v = 0; } if (g - c.t < 1.2 && c.v < .3) { if (!c.parked) { c.parked = true; c.v = 0; if (on.parked) on.parked(c); } } }
        // changing lane: only where there is room and well before the junction
        if (c.aim === undefined || c.aim > S.n - 1) c.aim = S.k; const stuck = lead && !lead.seg && v < .3 && c.v < .6 && d < 5; if (stuck) c.block = (c.block || 0) + dt; else c.block = 0; let to = c.aim; if (c.block > 1.4 && S.n > 1) to = S.k ? S.k - 1 : 1; else if (flee && lead && d < 26 && S.n > 1) to = S.k ? S.k - 1 : S.k + 1;
        if (!c.seg2 && to !== S.k && c.t > c.L && (c.v > 1.2 || c.block > 1.4) && S.len - c.t > (flee ? 14 : 22)) { const k = S.k + Math.sign(to - S.k), Q = net.lane(S.e, S.d, k); if (near2(Q, c, c.t)) { c.seg2 = S; leave(S, c); c.off += (S.u - Q.u) * S.d; c.seg = S = Q; insert(Q, c); insert(c.seg2, c); c.offT = 0; c.cv = null; c.go = false; if (c.block > 1.4) { c.way = null; c.block = 0; c.aim = k; plan(c); } c.blink = to > S.k || k > (c.seg2.k) ? -1 : 1; c.bt = 0; } }
      } else { lim = Math.min(lim, S.v * (flee ? 1.5 : 1) + c.t * .0); const X = S.B, z = X.zebs[0]; if (z && z.t < 9 && !flee && people(z.z, X.u)) { const g = S.len - c.t + z.t - 2.9 - (c.L - c.wb) * .47; if (g > -.5 && g < d) { d = Math.max(0, g); v = 0; } } lim = Math.min(lim, Math.max(S.v, X.v * c.pace * (S.turn === "s" ? 1 : .6))); }
      // paths that cross inside the junction: whoever is nearer to the crossing point goes first
      const Q = S.lane ? (c.go ? c.cv : null) : S; if (Q && Q.cl && Q.cl.cv && !flee) { const off = S.lane ? S.len - c.t : -c.t, hd = (c.L - c.wb) * .47; for (const q of Q.cl.cv) { if (q === Q || !q.cars.length) continue; const k = net.clash(Q, q); if (!k) continue; const dc = off + k[0] - hd; if (dc <= .1) continue; for (const b of q.cars) { if (b === c || b.t - b.L - .4 > k[3]) continue; const db = k[2] - b.t - (b.L - b.wb) * .47, tc = dc / Math.max(1.5, c.v), tb = db / Math.max(1.5, b.v); if (db <= .1 || tb < tc - .15 || (tb < tc + .15 && b.id < c.id)) { if (c.wait > 7 && b.wait > 3 && db > .1 && c.id < b.id) continue; if (dc + 1.1 < d) { d = Math.max(0, dc + 1.1); v = 0; } } } } }
      // IDM: keeps a safe distance
      const a0 = flee ? 4.2 : c.type === "bus" || c.type === "truck" ? 1.1 : 1.9, s0 = 1.9, dv = c.v - v, ss = s0 + Math.max(0, c.v * (flee ? .7 : 1.15) + c.v * dv / (2 * Math.sqrt(a0 * B))), vr = c.v / Math.max(.5, lim); let a = a0 * (1 - (vr < 1 ? vr ** 4 : vr * vr * 1.6) - (d < 900 ? (ss / Math.max(.25, d)) ** 2 : 0)); a = Math.max(-8.5, Math.min(a0, a)); let nv = Math.max(0, c.v + a * dt); if (d < .35) nv = 0; if (nv < .12 && d < 2.6) nv = 0;
      c.gap = d; c.lim = lim; c.ld = lead; c.acc = (nv - c.v) / Math.max(dt, 1e-3); c.v = nv; c.brake = c.acc < -.9 || (nv < .3 && d < 6) ? 1 : 0; c.wait = nv < .3 ? c.wait + dt : 0; const st = nv * dt; c.spin += st / .31; c.pitch += (-c.acc * .0042 - c.pitch) * Math.min(1, dt * 5);
      // never into another car, whatever the rules above decided
      if (st > 0 && !flee && hits(c, st)) { c.v = 0; c.brake = 1; c.wait += dt; if (c.wait > 14 && c.seg.lane === false) c.wait = 0; continue; }
      c.t += st; if (c.seg2) { const r = Math.sign(c.off) * Math.min(Math.abs(c.off), dt * Math.min(1.6, .25 + c.v * .16)); c.off -= r; if (Math.abs(c.off) < .06) { leave(c.seg2, c); c.seg2 = null; if (!c.pull) c.blink = 0; } } else { const w = c.offT || 0; if (c.off !== w) { const r = w - c.off; c.off += Math.sign(r) * Math.min(Math.abs(r), dt * Math.min(1.2, .1 + c.v * .12)); } }
      const l = c.seg.cars, i = l.indexOf(c); if (i < l.length - 1 && l[i + 1].t < c.t) { l.splice(i, 1); insert(c.seg, c); }
      if (c.t >= c.seg.len) { const over = c.t - c.seg.len; if (c.seg.lane) { if (c.seg2) { leave(c.seg2, c); c.seg2 = null; c.off = 0; } const cv = c.cv; if (!cv) { c.t = c.seg.len; c.v = 0; c.gone = true; } else { if (c.type !== "bus" && cv.turn !== "s") c.blink = cv.turn === "r" ? -1 : 1; leave(c.seg, c); c.seg = cv; c.t = over; insert(cv, c); c.offK = c.off; } } else { const n = c.seg.B; leave(c.seg, c); c.seg = n; c.t = over; insert(n, c); if (c.line) c.li++; c.cv = null; c.way = null; c.go = false; c.blink = 0; c.pullT = undefined; plan(c); } }
      if (c.seg.lane && c.way && !c.blink && !c.seg2 && c.way.turn !== "s" && c.seg.len - c.t < 38) c.blink = c.way.turn === "r" ? -1 : 1; if (c.pull) c.blink = c.parked ? 2 : -1; c.bt = (c.bt || 0) + dt; pose(c);
    }
  };
  // two cars as rows of circles: would c touch someone when it moves on by st?
  const grid = new Map(), cell = 14; const touch = (c, q, ax, az) => { const fx = Math.sin(c.h), fz = Math.cos(c.h), gx = Math.sin(q.h), gz = Math.cos(q.h), r = c.W / 2 + q.W / 2 - .12, n = Math.max(2, Math.ceil(c.L / 1.7)), m = Math.max(2, Math.ceil(q.L / 1.7)); for (let i = 0; i < n; i++) { const u = -c.L / 2 + c.W / 2 + (c.L - c.W) * i / (n - 1), x = c.x + ax + fx * u, z = c.z + az + fz * u; for (let j = 0; j < m; j++) { const w = -q.L / 2 + q.W / 2 + (q.L - q.W) * j / (m - 1), dx = q.x + gx * w - x, dz = q.z + gz * w - z; if (dx * dx + dz * dz < r * r) return [dx, dz]; } } return null; };
  // the one behind waits for the one ahead; side by side the older one goes first
  const hits = (c, st) => { const fx = Math.sin(c.h), fz = Math.cos(c.h); for (const q of cars) { if (q === c || Math.abs(q.x - c.x) > 16 || Math.abs(q.z - c.z) > 16 || Math.abs((q.y || 0) - (c.y || 0)) > 2.5) continue; const R = (c.L + q.L) / 2 + .6; if ((q.x - c.x) ** 2 + (q.z - c.z) ** 2 > R * R) continue; const a = touch(c, q, fx * (st + .14), fz * (st + .14)); if (!a) continue; const r = (a[0] * fx + a[1] * fz) / (hyp(a[0], a[1]) || 1); if (touch(c, q, 0, 0)) { if (r > -.25 && c.id > q.id && !q.frozen) return true; continue; } if (r > .3 || (r > -.3 && c.id > q.id)) return true; } return false; };
  const fill = (px, pz, h, n = max) => { let k = 0; for (let i = 0; i < n * 12 && k < n; i++) if (spawn(px, pz, Math.sin(h), Math.cos(h), 28, ring[1], true)) k++; return k; };
  return { cars, obst, net, add, remove, put, update, fill, clearOf, spawn, touch, freeAt, near, detach, pose: (c) => pose(c, true), plan, set walkers(w) { walkers = w; }, get max() { return max; }, set max(v) { max = v; } };
}
