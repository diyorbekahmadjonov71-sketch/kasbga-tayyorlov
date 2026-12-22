// City traffic (v2), shared by the taxi and the YPX games. Cars keep to their lanes, stop before the zebra, give way,
// wait until a crossing is really free, go round parked cars and never drive through each other. City buses follow one
// fixed loop in the kerb lane and stop at their stops. A fleeing car (YPX) drives fast and ignores the lights.
import { rng } from "./tkkit.js";
import { makeVehicle, carMix } from "./cars.js";
import { X, NB, P, HW, HALF, lightOf, OVER } from "./tkgrid.js";

const LANES = [1.75, 5.25], SC = 9, STOP = HW + 5.4;
export const DIRS = { E: [1, 0], W: [-1, 0], S: [0, 1], N: [0, -1] };
const RIGHT = { E: "S", S: "W", W: "N", N: "E" }, LEFT = { E: "N", N: "W", W: "S", S: "E" }, BACK = { E: "W", W: "E", N: "S", S: "N" };
export const axisOf = d => d === "E" || d === "W" ? "x" : "z";
const sg = d => DIRS[d][0] + DIRS[d][1];
// a point on a road: heading d, road line, metres to the right of the centre line, coordinate along the road
export function lanePt(d, line, off, p){ const [fx, fz] = DIRS[d]; return axisOf(d) === "x" ? [p, X(line) + fx * off] : [X(line) - fz * off, p]; }
const nodeOf = (d, line, k) => axisOf(d) === "x" ? [k, line] : [line, k];
export function nextNode(d, p){ const k = (p + HALF) / P; return sg(d) > 0 ? Math.floor(k + 1e-6) + 1 : Math.ceil(k - 1e-6) - 1; }
const inGrid = (i, j) => i >= 0 && j >= 0 && i <= NB && j <= NB;

// the curve through a crossing: from lane (d, line, o0) to heading nd with offset o1
function makeTurn(d, line, k, nd, o0, o1, big){
  const [i, j] = nodeOf(d, line, k), cx = X(i), cz = X(j), s0 = sg(d), s1 = sg(nd), nLine = axisOf(nd) === "x" ? j : i;
  const kind = nd === d ? "s" : nd === RIGHT[d] ? "r" : "l";
  const c0 = axisOf(d) === "x" ? cx : cz, c1 = axisOf(nd) === "x" ? cx : cz;
  let e0 = HW, e1 = HW;
  if(kind === "r"){ const R = big ? 9 : 3.2; e0 = o1 + R; e1 = o0 + R; }
  const p0 = c0 - s0 * e0, p1 = c1 + s1 * e1;
  const A = lanePt(d, line, o0, p0), B = lanePt(nd, nLine, o1, p1);
  let C;
  if(kind === "s") C = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
  else {
    C = axisOf(d) === "x" ? [B[0], A[1]] : [A[0], B[1]];
    if(kind === "r" && big){ const [fx, fz] = DIRS[d], [gx, gz] = DIRS[nd]; C = [C[0] + 5.7 * (fx - gx), C[1] + 5.7 * (fz - gz)]; } // a long bus swings wide
  }
  const pts = [], N = 14; let len = 0;
  for(let q = 0; q <= N; q++){
    const u = q / N, a = 1 - u, x = a * a * A[0] + 2 * a * u * C[0] + u * u * B[0], z = a * a * A[1] + 2 * a * u * C[1] + u * u * B[1];
    if(q) len += Math.hypot(x - pts[q - 1][0], z - pts[q - 1][1]); pts.push([x, z, len]);
  }
  return { d0: d, line0: line, o0, p0, d: nd, line: nLine, o1, p1, pts, len, kind, i, j, s: 0 };
}
function onTurn(t, s){
  if(s <= 0) return lanePt(t.d0, t.line0, t.o0, t.p0 + sg(t.d0) * s);
  if(s >= t.len) return lanePt(t.d, t.line, t.o1, t.p1 + sg(t.d) * (s - t.len));
  let q = 1; while(t.pts[q][2] < s) q++;
  const a = t.pts[q - 1], b = t.pts[q], u = (s - a[2]) / (b[2] - a[2] || 1); return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
}

export function createTraffic(scene, city, n, opts = {}){
  const R = rng(opts.seed || 99);
  const cars = [], obst = [];       // obst: still things on the road { x, z, r }
  const ev = opts.on || {};         // callbacks: crash(c, other), busStop(c, stop)
  let far = null;                   // spawn away from this point
  const pick = a => a[Math.floor(R() * a.length)];
  const nodeTaken = new Map();      // crossing -> cars that hold it

  function place(c){ // a random free stretch of road
    for(let q = 0; q < 80; q++){
      const d = pick(["E", "W", "S", "N"]), line = Math.floor(R() * (NB + 1)), s = Math.floor(R() * NB), lane = R() < .5 ? 0 : 1;
      const a = X(s) + STOP + 4, b = X(s + 1) - STOP - 4, p = a + R() * (b - a), [x, z] = lanePt(d, line, LANES[lane], p);
      if(far && Math.hypot(x - far.x, z - far.z) < (q < 60 ? 110 : 60)) continue;
      if(cars.some(o => o !== c && o.g && Math.hypot(o.x - x, o.z - z) < (o.len + c.len) / 2 + 5)) continue;
      if(obst.some(o => Math.hypot(o.x - x, o.z - z) < 14)) continue;
      put(c, d, line, lane, p, 5 + R() * 5); return true;
    }
    return false;
  }
  function put(c, d, line, lane, p, v = 0){ release(c); Object.assign(c, { d, line, lane, p, v, off: LANES[lane], offT: LANES[lane], turn: null, prev: null, plan: null, wait: 0, parked: false, pull: false, stuck: 0, laneT: 0, dwell: 0, lastStop: null }); pose(c); }
  function add(model, r = R(), o = {}){
    if(o.car){ const c = Object.assign({ g: o.car.group, model, len: 4.6, wid: 1.84, pace: .85, x: 0, z: 0, ry: 0, v: 0, kind: "car" }, o); cars.push(c); return c; } // a ready detailed car
    const g = makeVehicle(model, r, o.col); g.scale.setScalar(SC); scene.add(g);
    g.traverse(m => { if(m.isMesh){ m.castShadow = !opts.lowPower; m.receiveShadow = false; } });
    const c = Object.assign({ g, model, len: g.userData.dim[0] * SC, wid: g.userData.dim[1] * SC, pace: .78 + R() * .18, x: 0, z: 0, ry: 0, v: 0, kind: "car" }, o);
    if(model === "bus" || model === "ebus") c.kind = "bus";
    cars.push(c); return c;
  }
  function remove(c){ release(c); scene.remove(c.g); const k = cars.indexOf(c); if(k >= 0) cars.splice(k, 1); }
  for(let q = 0; q < n; q++) if(!place(add(carMix(R() * 18, R())))) remove(cars[cars.length - 1]);
  // buses: spread along their loops
  (city.busLoops || []).forEach((lp, li) => { for(let q = 0; q < (opts.lowPower ? 1 : 2); q++){
    const c = add(li ? "ebus" : "bus", R(), { loop: lp, pace: .72 }); const h = q ? "W" : "E", line = q ? lp.j1 : lp.j0, p = (X(lp.i0) + X(lp.i1)) / 2 + P / 2 - 6;
    for(const o of cars.slice()) if(o !== c && o.kind === "car" && o.d === h && o.line === line && Math.abs(o.p - p) < 16) place(o);
    put(c, h, line, 1, p, 5);
  } });

  const limitAt = (d, line, p) => { const s = Math.max(0, Math.min(NB - 1, Math.floor((p + HALF) / P))); const q = city.segAt(axisOf(d), line, s); return q ? q.limit : 60; };
  // centre position and heading from two points of the path (front and rear axle), so long buses bend round corners properly
  function at(c, ds){
    if(c.turn) return onTurn(c.turn, c.turn.s + ds);
    const s0 = sg(c.d), p = c.p + s0 * ds;
    if(c.prev){ const back = s0 * (p - c.prev.p1); if(back < 0) return onTurn(c.prev, c.prev.len + back); }
    return lanePt(c.d, c.line, c.off, p);
  }
  function pose(c){
    const w = c.len * .31, a = at(c, w), b = at(c, -w);
    c.x = (a[0] + b[0]) / 2; c.z = (a[1] + b[1]) / 2;
    let ry = Math.atan2(a[0] - b[0], a[1] - b[1]); if(!c.turn && c.off !== c.offT){ const k = Math.sign(c.offT - c.off) * Math.min(.12, Math.abs(c.offT - c.off) * .1) * Math.min(1, c.v / 5); ry -= k; }
    c.ry = ry; c.g.position.set(c.x, 0, c.z); c.g.rotation.y = ry;
  }

  // ---------- crossings ----------
  const key = (i, j) => j * (NB + 1) + i;
  function release(c){ if(c.hold != null){ const s = nodeTaken.get(c.hold); if(s) s.delete(c); c.hold = null; } }
  function choose(c, k){
    const [i, j] = nodeOf(c.d, c.line, k), ok = d => inGrid(i + DIRS[d][0], j + DIRS[d][1]);
    let nd;
    if(c.loop){ const lp = c.loop, corner = (c.d === "E" && i === lp.i1) || (c.d === "S" && j === lp.j1) || (c.d === "W" && i === lp.i0) || (c.d === "N" && j === lp.j0); nd = corner ? RIGHT[c.d] : c.d; }
    else if(c.kind === "flee"){
      const o = [c.d, RIGHT[c.d], LEFT[c.d]].filter(ok).map(d => { const x = X(i) + DIRS[d][0] * P, z = X(j) + DIRS[d][1] * P; const sgm = city.segAt(axisOf(d), axisOf(d) === "x" ? j : i, Math.min(axisOf(d) === "x" ? i : j, (axisOf(d) === "x" ? i : j) + (sg(d) < 0 ? -1 : 0))); return [d, Math.hypot(x - (c.from ? c.from.x : 0), z - (c.from ? c.from.z : 0)) + R() * 60 + (d === c.d ? 25 : 0) - (sgm && sgm.school ? 200 : 0)]; });
      o.sort((a, b) => b[1] - a[1]); nd = o[0][0];
    } else {
      // the inner lane goes straight or left, the kerb lane straight or right
      const side = c.lane ? RIGHT[c.d] : LEFT[c.d], S = ok(c.d), T = ok(side) && !(S && !c.lane && OVER.has(i + "," + j)); // no left turns where an officer directs
      nd = S && T ? (R() < .68 ? c.d : side) : S ? c.d : T ? side : ok(RIGHT[c.d]) ? RIGHT[c.d] : LEFT[c.d];
      if(c.pull && S) nd = c.d;
    }
    return makeTurn(c.d, c.line, k, nd, c.off, c.kind === "flee" ? (nd === c.d ? c.off : LANES[nd === RIGHT[c.d] ? 1 : 0]) : c.loop ? LANES[1] : LANES[c.lane], c.kind === "bus");
  }
  function pathsMeet(a, b, m){ // do two crossing curves come closer than m?
    for(let q = 0; q < a.pts.length; q += 1){ const pa = a.pts[q]; for(let w = 0; w < b.pts.length; w += 1){ const pb = b.pts[w]; if(b.s > pb[2] + 4) continue; const dx = pa[0] - pb[0], dz = pa[1] - pb[1]; if(dx * dx + dz * dz < m * m) return true; } }
    return false;
  }
  // may the car enter? (called near the stop line on green)
  function free(c, k, T, player){
    const t = c.plan, id = key(t.i, t.j), set = nodeTaken.get(id);
    if(set) for(const o of set){
      if(o === c) continue; const u = o.turn || o.plan; if(!u) continue;
      if(u.d0 === t.d0 && u.line0 === t.line0){ if(Math.abs(u.o0 - t.o0) < 1.8 && u.d !== t.d && o.v < 2) return false; if(Math.abs(u.o0 - t.o0) < 1.8 || (u.d === t.d && Math.abs(u.o1 - t.o1) > 2 && c.kind !== "bus" && o.kind !== "bus")) continue; }
      if(pathsMeet(t, u, (c.wid + o.wid) / 2 + (c.kind === "bus" || o.kind === "bus" ? 2.2 : 1.1))) return false;
    }
    // room behind the crossing
    const s1 = sg(t.d);
    for(const o of cars) if(o !== c && !o.turn && o.d === t.d && o.line === t.line && Math.abs(o.off - t.o1) < (c.kind === "bus" && t.kind !== "s" ? 4.5 : 2.3)){ const gap = s1 * (o.p - t.p1) - o.len / 2; if(gap > -o.len && gap < c.len + 2.5 && o.v < 4) return false; }
    // left turn: let oncoming traffic pass first
    if(t.kind === "l" && c.wait < 9){ const od = BACK[c.d]; for(const o of cars) if(!o.turn && o.d === od && o.line === c.line && nextNode(o.d, o.p) === k){ const dist = sg(od) * ((axisOf(od) === "x" ? X(t.i) : X(t.j)) - o.p); if(dist > 0 && dist < 16 + o.v * 2.2 && (!o.plan || o.plan.kind !== "l") && o.v > 1.5) return false; } }
    if(player){ for(const pt of t.pts) if(Math.hypot(pt[0] - player.x, pt[1] - player.z) < 3.4 && Math.abs(player.v || 0) < 14) return false; }
    for(const o of obst) for(const pt of t.pts) if(Math.hypot(pt[0] - o.x, pt[1] - o.z) < o.r + 1.1) return false;
    return true;
  }
  const near = (pt, x, z, r) => (pt[0] - x) * (pt[0] - x) + (pt[1] - z) * (pt[1] - z) < r * r;

  // is the other lane open next to the car?
  function laneFree(c, lane, back = 9, front = 14){
    const s0 = sg(c.d), o1 = LANES[lane];
    for(const o of cars) if(o !== c && o.d === c.d && o.line === c.line && !o.turn && (Math.abs(o.off - o1) < 2 || Math.abs(o.offT - o1) < 1)){ const a = s0 * (o.p - c.p); if(a > -back - o.len / 2 - Math.max(0, o.v - c.v) * 1.6 && a < front + o.len / 2) return false; }
    for(const o of cars) if(o.turn && o.turn.d === c.d && o.turn.line === c.line && Math.abs(o.turn.o1 - o1) < 2 && Math.abs(o.turn.p1 - c.p) < 20) return false;
    const w = blockers; for(const o of w){ const [x, z] = lanePt(c.d, c.line, o1, c.p), [fx, fz] = DIRS[c.d]; const al = fx * (o.x - x) + fz * (o.z - z), la = Math.abs(-fz * (o.x - x) + fx * (o.z - z)); if(al > -back && al < front + 6 && la < 1 + o.r) return false; }
    return true;
  }
  let blockers = [];

  function update(dt, T, player, peds){
    const cross = peds ? peds.crossing() : [];
    const pl = player ? { x: player.x, z: player.z, v: player.v || 0, r: 1.15, h: player.h || 0, me: true } : null;
    blockers = obst.slice(); if(pl) for(const k of [-1.3, 1.3]) blockers.push({ x: pl.x + Math.sin(pl.h) * k, z: pl.z + Math.cos(pl.h) * k, r: 1.1, v: pl.v, me: true });
    const siren = player && player.siren;
    for(const c of cars.slice()){
      if(c.frozen){ c.v = 0; if(!c.manual) pose(c); continue; }
      const flee = c.kind === "flee";
      let acc = flee ? 5 : c.kind === "bus" ? 1.5 : 2.6;
      if(c.turn){
        const t = c.turn, left = t.len - t.s, big = c.kind === "bus";
        let target = t.kind === "s" ? Math.min(c.vmax || 12, flee ? 20 : 13) : flee ? 9.5 : big ? 4 : t.kind === "r" ? 4.6 : 6.5;
        // the last car in the lane we are joining, and a car ahead on the same curve
        const s1 = sg(t.d);
        for(const o of cars){ if(o === c) continue;
          if(!o.turn && o.d === t.d && o.line === t.line && Math.abs(o.off - t.o1) < (o.wid + c.wid) / 2 + (big && t.kind !== "s" ? 2 : .1)){ const a = s1 * (o.p - t.p1); if(a > -6){ const gap = left + a - (o.len + c.len) / 2 - 1.6; target = Math.min(target, Math.max(0, gap)); } }
          else if(o.turn && o.turn.d0 === t.d0 && o.turn.line0 === t.line0 && Math.abs(o.turn.o0 - t.o0) < 2 && o.turn.i === t.i && o.turn.j === t.j && o.turn.s > t.s && (o.turn.d === t.d || o.turn.s < 7)){ const gap = o.turn.s - t.s - (o.len + c.len) / 2 - 1.4; target = Math.min(target, Math.max(0, gap)); }
        }
        // people on the zebra and the player ahead on the curve
        for(let q = 1; q <= 5; q++){ const ds = c.len / 2 + q * 1.3 - .6, pt = onTurn(t, t.s + ds);
          for(const pd of cross) if(near(pt, pd.x, pd.z, pd.halt ? c.wid / 2 + .35 : 1.9)) target = Math.min(target, Math.max(0, (q - 2) * 1.2));
          for(const b of blockers) if(near(pt, b.x, b.z, b.r + 1.1)) target = Math.min(target, Math.max(0, (q - 1.5) * 1.1));
        }
        c.v += Math.max(-9 * dt, Math.min(acc * dt, target - c.v)); if(c.v < 0) c.v = 0;
        t.s += c.v * dt;
        if(t.s >= t.len){ c.d = t.d; c.line = t.line; c.p = t.p1 + s1 * (t.s - t.len); c.off = c.offT = t.o1; c.lane = Math.abs(t.o1 - LANES[1]) < 1.8 ? 1 : 0; if(!c.pull) c.offT = LANES[c.lane]; c.prev = t; c.turn = null; c.plan = null; c.wait = 0; }
        else if(t.s > t.len * .55 + c.len / 2 && t.kind === "s" && c.hold != null) release(c);
        if(!c.turn) release(c);
        pose(c); continue;
      }
      // ---------- on a stretch of road ----------
      const [fx, fz] = DIRS[c.d], s0 = fx + fz, lim = limitAt(c.d, c.line, c.p) / 3.6;
      if(c.prev && s0 * (c.p - c.prev.p1) > c.len) c.prev = null;
      const vmax = c.vmax = flee ? (c.fast || 19) : lim * (c.over || c.pace); let target = vmax;
      const k = nextNode(c.d, c.p), nodeP = X(k), dist = s0 * (nodeP - c.p) - STOP - c.len / 2;   // to the stop line, from the front bumper
      const [cx, cz] = lanePt(c.d, c.line, c.off, c.p);
      // leader: the nearest car ahead that overlaps sideways
      let lead = null, gap = 1e9;
      const seen = (o, a, off) => { const need = (o.wid + c.wid) / 2 + .3; if(Math.abs(off - c.off) < need || (Math.abs(off - c.offT) < need && a > (o.len + c.len) / 2 - 1)){ const g2 = a - (o.len + c.len) / 2; if(a > 0 && g2 < gap){ gap = g2; lead = o; } } };
      for(const o of cars){ if(o === c) continue;
        if(!o.turn){ if(o.d === c.d && o.line === c.line) seen(o, s0 * (o.p - c.p), o.off); else if(flee && o.d === BACK[c.d] && o.line === c.line && c.off < .6 && s0 * (o.p - c.p) > 0) seen(o, s0 * (o.p - c.p), -o.off); }
        else if(o.turn.d === c.d && o.turn.line === c.line) seen(o, s0 * (o.turn.p1 - c.p) - (o.turn.len - o.turn.s), o.turn.o1);
        else if(o.turn.d0 === c.d && o.turn.line0 === c.line && s0 * (o.turn.p0 - c.p) > -2) seen(o, s0 * (o.turn.p0 - c.p) + o.turn.s, o.turn.o0);
      }
      // still things and the player's car
      let bl = null;
      for(const b of blockers){ const a = fx * (b.x - cx) + fz * (b.z - cz), la = Math.abs(-fz * (b.x - cx) + fx * (b.z - cz)); if(a > 0 && la < b.r + c.wid / 2 + .15){ const g2 = a - c.len / 2 - b.r; if(g2 < gap){ gap = g2; lead = null; bl = b; } } }
      if(gap < 1e8){ const lv = lead ? lead.v : bl && bl.me ? Math.max(0, bl.v) * (Math.cos(pl.h - Math.atan2(fx, fz)) > .5 ? 1 : 0) : 0; const g2 = gap - 2.2; target = Math.min(target, g2 <= 0 ? 0 : Math.sqrt(lv * lv + 2 * 3.6 * g2)); if(g2 < 3) target = Math.min(target, lv + g2 * .8); }
      // go round something that stands still
      const slowLead = (lead && (lead.parked || lead.frozen || (lead.dwell > 0) || (flee || c.over ? lead.v < vmax - 2 : lead.kind === "bus" && lead.v < 2))) || (bl && Math.abs(bl.v || 0) < 1);
      c.laneT -= dt;
      if(!flee && !c.pull && !c.parked && slowLead && gap < 24 && c.laneT <= 0 && dist > 12){
        const o = c.lane ? 0 : 1; if(laneFree(c, o, 7, Math.max(9, gap + 8))){ c.lane = o; c.offT = LANES[o]; c.plan = null; c.laneT = 4; }
      }
      if(c.kind === "bus" && c.lane === 0 && c.laneT <= 0 && laneFree(c, 1, 7, 16)){ c.lane = 1; c.offT = LANES[1]; c.plan = null; c.laneT = 2; }
      if(flee && !c.pull){ // weave to the freest of three lines
        const open = off => { let g3 = 60; for(const o of cars){ if(o === c || o.turn || o.line !== c.line) continue; const a = s0 * (o.p - c.p); if(a < -3) continue; const oo = o.d === c.d ? o.off : o.d === BACK[c.d] ? -o.off : 99; if(Math.abs(oo - off) < 2.1) g3 = Math.min(g3, a - (o.len + c.len) / 2 - (o.d === c.d ? 0 : 18)); } for(const b of blockers){ const [bx, bz] = lanePt(c.d, c.line, off, c.p); const a = fx * (b.x - bx) + fz * (b.z - bz), la = Math.abs(-fz * (b.x - bx) + fx * (b.z - bz)); if(a > 2 && la < b.r + 1.1) g3 = Math.min(g3, a - 3); } return g3; };
        if(c.laneT <= 0 && gap < 26){ const o = [LANES[0], LANES[1], -.9].map(off => [off, open(off) - (off < 0 ? 8 : 0)]).sort((a, b) => b[1] - a[1]); if(Math.abs(o[0][0] - c.offT) > .5){ c.offT = o[0][0]; c.laneT = .8; c.plan = null; } }
        else if(c.offT < 0 && c.laneT <= 0 && open(LANES[0]) > 24){ c.offT = LANES[0]; c.laneT = .8; c.plan = null; }
        c.lane = c.offT > 3.5 ? 1 : 0;
      }
      // a siren behind: open a corridor between the lanes
      let shift = 0;
      if(siren && !flee && !c.parked && !c.pull && c.kind !== "bus"){ const a = fx * (player.x - c.x) + fz * (player.z - c.z), la = Math.abs(-fz * (player.x - c.x) + fx * (player.z - c.z)); if(a < 2 && a > -42 && la < 7 && Math.cos(pl.h - Math.atan2(fx, fz)) > .5){ shift = c.lane ? .85 : -.7; target = Math.min(target, 6); } }
      // told to pull over: kerb lane, close to the kerb, away from crossings and bus stops
      if(c.pull && !c.parked){
        target = Math.min(target, 7);
        if(c.lane === 0){ if(laneFree(c, 1, 5, 9)){ c.lane = 1; c.plan = null; } } if(c.lane === 1) c.offT = 5.85;
        const fromNode = P - s0 * (nodeP - c.p), okSpot = dist > 9 && fromNode > HW + 14 && !(city.stops || []).some(st => st.d === c.d && st.line === c.line && Math.abs(st.p - c.p) < 13);
        if(okSpot && Math.abs(c.off - 5.85) < .25){ c.brk = true; } if(c.brk){ target = 0; if(c.v < .1){ c.parked = true; c.brk = false; if(ev.parked) ev.parked(c); } }
      }
      if(c.parked) target = 0;
      // people on the zebra ahead
      for(const pd of cross){ const a = fx * (pd.x - cx) + fz * (pd.z - cz) - c.len / 2, ls = -fz * (pd.x - cx) + fx * (pd.z - cz), la = Math.abs(ls), to = ls * (-fz * pd.dx + fx * pd.dz) < 0; if(pd.halt ? a > .1 && a < 18 && la < c.wid / 2 + .4 : a > -1.5 && a < 18 && la < (to ? 7 : 2.6)) target = Math.min(target, Math.max(0, (a - 2.6) * .9)); }
      // bus stops
      if(c.kind === "bus"){
        if(c.dwell > 0){ c.dwell -= dt; target = 0; }
        else for(const st of city.stops || []) if(st.d === c.d && st.line === c.line && c.lastStop !== st){ const a = s0 * (st.p - c.p); if(a > -1.5 && a < 26){ target = Math.min(target, Math.max(a < .5 ? 0 : .8, Math.sqrt(2 * 1.6 * Math.max(0, a)))); if(a < .5){ c.dwell = 5; c.lastStop = st; if(ev.busStop) ev.busStop(c, st); } } }
      }
      // the crossing
      if(!inGrid(...nodeOf(c.d, c.line, k))){ if(dist < 0){ place(c); continue; } }
      else {
        if(!c.plan && dist < 34) c.plan = choose(c, k);
        const brake = c.v * c.v / (2 * 4.2) + 1.5, st = lightOf(...nodeOf(c.d, c.line, k), axisOf(c.d), T);
        if(!c.plan && c.hold == null) c.plan = dist < 34 ? choose(c, k) : null;
        if(c.plan && c.hold == null && dist < brake + 4){
          c.plan = Math.abs(c.plan.o0 - c.off) > .15 && !c.parked ? remake(c, k) : c.plan;
          const go = flee || c.ambu || (c.jump && st === "r") || st === "g" || (st === "y" && dist < c.v * c.v / 9);
          if(flee || (go && free(c, k, T, pl))){ const id = key(c.plan.i, c.plan.j); if(!nodeTaken.has(id)) nodeTaken.set(id, new Set()); nodeTaken.get(id).add(c); c.hold = id; if(c.jump && st === "r"){ c.jump = false; if(ev.red) ev.red(c); } }
          else { target = Math.min(target, dist < .3 ? 0 : Math.sqrt(2 * 3.4 * Math.max(0, dist - .2))); if(st === "g" && c.v < .5) c.wait += dt; }
        }
        if(flee && c.plan && c.plan.kind !== "s") target = Math.min(target, Math.sqrt(9.5 * 9.5 + 2 * 6 * Math.max(0, s0 * (c.plan.p0 - c.p))));
        else if(c.hold != null && c.plan.kind !== "s") target = Math.min(target, Math.sqrt(25 + 2 * 3 * Math.max(0, s0 * (c.plan.p0 - c.p))));
      }
      c.v += Math.max((flee ? -9 : -8) * dt, Math.min(acc * dt, target - c.v)); if(c.v < 0) c.v = 0;
      const ot = c.offT + shift, rate = (flee ? 4.5 : 1.7) * dt * Math.min(1, c.v / 3); if(c.off !== ot) c.off += Math.max(-rate, Math.min(rate, ot - c.off));
      c.p += s0 * c.v * dt;
      if(c.hold != null && c.plan && s0 * (c.p - c.plan.p0) >= 0){ const t = Math.abs(c.plan.o0 - c.off) > .05 ? remake(c, k) : c.plan; t.s = Math.max(0, s0 * (c.p - t.p0)); c.turn = t; c.plan = null; }
      pose(c);
    }
    // a fleeing car that does not make it
    for(const c of cars) if(c.kind === "flee" && !c.parked && !c.frozen) for(const o of cars) if(o !== c && Math.hypot(o.x - c.x, o.z - c.z) < 6 && hits(c, o, -.12)){ if(ev.crash) ev.crash(c, o); break; }
  }
  function remake(c, k){ const o = c.plan; return makeTurn(c.d, c.line, k, o.d, c.off, o.kind === "s" ? (Math.abs(c.offT - c.off) > .1 ? c.offT : c.off) : o.o1, c.kind === "bus"); }

  // do two cars' boxes overlap? (m: extra margin)
  function hits(a, b, m = 0){
    const box = c => ({ x: c.x, z: c.z, f: [Math.sin(c.ry), Math.cos(c.ry)], l: c.len / 2 + m, w: c.wid / 2 + m });
    const A = box(a), B = box(b), dx = B.x - A.x, dz = B.z - A.z;
    for(const ax of [A.f, [-A.f[1], A.f[0]], B.f, [-B.f[1], B.f[0]]]){
      const pr = q => q.l * Math.abs(q.f[0] * ax[0] + q.f[1] * ax[1]) + q.w * Math.abs(-q.f[1] * ax[0] + q.f[0] * ax[1]);
      if(Math.abs(dx * ax[0] + dz * ax[1]) > pr(A) + pr(B)) return false;
    }
    return true;
  }
  function bodies(){ return cars.map(c => ({ c, x: c.x, z: c.z, ry: c.ry, len: c.len, wid: c.wid })); }
  return { cars, obst, update, bodies, hits, add, remove, put, place, setFar: p => { far = p; }, laneFree, LANES, setVisible: v => cars.forEach(c => c.g.visible = v), dispose: () => cars.forEach(c => scene.remove(c.g)) };
}
