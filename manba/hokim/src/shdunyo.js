// Dunyo: shahar, harakat, piyodalar, patrul mashinasi va kamerani birga yig'adi. YPX va taksi o'yinlari shu yerdan foydalanadi.
// car: o'yinchi mashinasining o'lchami va kuchi (createDrive uchun); patrol: false bo'lsa patrul mashinalari qurilmaydi (kabina qismlari W.PC da qoladi).
// fast: tezkor patrul mashinasini quradigan funksiya va uning kuchi ({ make, spec }, YPX beradi). W.useCar("fast" | "std") mashinani almashtiradi; W.patrol doim hozirgi mashinani ko'rsatadi.
import * as THREE from "three";
import { createShahar, QUALITY } from "./shahar.js";
import { openCars, openPeople, openPatrol } from "./shmodel.js";
import { createCars } from "./shmashina.js";
import { createPeople } from "./shodam.js";
import { createTraffic, KIND } from "./shharakat.js";
import { createWalkers } from "./shpiyoda.js";
import { createGround, createDrive } from "./shfizika.js";
import { createPatrolCar } from "./shpatrul.js";
import { createParking } from "./shpark.js";
import { addStatue } from "./shjoy.js";
import { cutTo } from "./shdaraxt.js";
import { createWeather } from "./shobhavo.js";
export { QUALITY, KIND };

export async function createWorld({ scene, renderer, q = QUALITY.high, packs, on = {}, car = {}, patrol: withPatrol = true, fast = null }) {
  const S = await createShahar({ scene, renderer, map: packs.map, pack: packs.tex, q }), M = S.M, env = S.env, hi = q.hi, glow = S.furn.glow, soft = S.furn.soft, W = { S, M, env, q, THREE };
  const PC = (W.PC = await openPatrol(packs.patrol)), std = withPatrol ? createPatrolCar(scene, PC, env, { hi, glow, soft }) : null, quick = std && fast ? fast.make(scene, PC, env, { hi, glow, soft }) : null; let cur = std;
  // the car the player drives now, seen through one object: the game keeps it from the start
  const pat = std && { get group() { return cur.group; }, get eye() { return cur.eye; }, get screen() { return cur.screen; }, get inside() { return cur.inside; }, get open() { return cur.open; }, get C() { return cur.C; }, get siren() { return cur.siren; }, set siren(v) { std.siren = v; if (quick) quick.siren = v; }, get dim() { return cur.dim; }, set dim(v) { std.dim = v; if (quick) quick.dim = v; },
    setDoor: (u) => cur.setDoor(u), inside_: (v) => cur.inside_(v), setMap: (cv) => { std.setMap(cv); if (quick) quick.setMap(cv); }, gauges: (d) => cur.gauges(d), update: (d, dt, t) => cur.update(d, dt, t), mirror: (r, sc, dt) => cur.mirror(r, sc, dt), ready: (r, sc) => cur.ready(r, sc) };
  W.patrol = pat; W.fast = false; if (PC.haykal) addStatue(S, { geo: PC.haykal.body, map: PC.haykal.map }, hi);
  // the second crew: stands where the game puts it
  const mate = (W.mate = withPatrol ? createPatrolCar(scene, PC, env, { hi, glow, soft, plate: "UZ 117 YPX", cabin: false }) : null), mateP = (W.mateAt = { on: false, x: 0, y: 0, z: 0, h: 0, pitch: 0, roll: 0, sus: [0, 0, 0, 0], steer: .35, spin: 0, brk: 1, u: 0, L: 4.92, W: 1.85, v: 0 }); if (mate) mate.group.visible = false;
  // the crews that join a chase: traffic cars with cop = true, drawn as patrol cars
  const cops = (W.cops = withPatrol ? ["UZ 214 YPX", "UZ 305 YPX"].map((plate) => createPatrolCar(scene, PC, env, { hi, glow, soft, plate, cabin: false })) : []), copP = cops.map(() => ({ x: 0, y: 0, z: 0, h: 0, pitch: 0, roll: 0, sus: [0, 0, 0, 0], steer: 0, spin: 0, brk: 0, u: 0 })); for (const m of cops) m.group.visible = false;
  const ground = (W.ground = createGround(S)), drive = (W.drive = createDrive(S, ground, car));
  W.useCar = (k) => { const nx = k === "fast" && quick ? quick : std; if (!nx || nx === cur) return; const ins = cur.inside; cur.inside_(false); cur.setDoor(0); cur.group.visible = false; cur = nx; cur.group.visible = true; cur.setDoor(0); cur.inside_(ins); W.fast = cur === quick; drive.setSpec(W.fast ? fast.spec : undefined); drive.rpm = drive.spec().idle; };
  const traffic = (W.traffic = createTraffic(M, S.signals, { max: q.name === "high" ? 64 : q.name === "mid" ? 42 : 26, ring: [130, Math.min(340, q.view * .8)], on })); W.cars = null; W.people = null;
  W.extraCars = []; // cars of the current scene: drawn, but not part of the traffic
  W.self = []; // drawn with the city's cars, but neither the physics nor the traffic see them
  const pv = { x: 0, z: 0, h: 0, v: 0, car: true, r: 1.5 }; // the player as the others see him
  const plObs = [{ x: 0, z: 0, r: 1.15, v: 0, vx: 0, vz: 0 }, { x: 0, z: 0, r: 1.15, v: 0, vx: 0, vz: 0 }, { x: 0, z: 0, r: 1.15, v: 0, vx: 0, vz: 0 }]; traffic.obst.push(...plObs); W.plObs = plObs;
  W.walkers = createWalkers(M, S.signals, traffic, { max: q.name === "high" ? 40 : q.name === "mid" ? 26 : 13, make: null });
  /** cars and people may come later than the city itself */
  W.addModels = async (P) => { if (P.cars) { W.cars = createCars(scene, await openCars(P.cars), env, { hi, glow, soft, shadow: hi, max: q.name === "high" ? 40 : 24 }); } if (P.people) { const PD = await openPeople(P.people); W.people = createPeople(scene, PD, env, { soft: .85, hi, shadow: hi, max: q.name === "high" ? 46 : 26, R: q.name === "high" ? 170 : 110 }); W.people.data = PD; const w = createWalkers(M, S.signals, traffic, { max: W.walkers.max, make: (p) => { const r = Math.random(), t = p.type === "bola" || p.type === "qizcha" || p.type === "opa" ? [1, 1, 1] : [[1, 1, 1], [.72, .78, .9], [.95, .8, .7], [.7, .85, .75], [.85, .72, .8], [.6, .6, .65]][Math.floor(r * 6)]; return new W.people.Odam(p.type, { x: p.x, y: .15, z: p.z, h: p.h, tint: t, k: .96 + Math.random() * .08 }); } }); W.walkers = w; } };
  W.setTime = (h) => { env.set(h); scene.environmentIntensity = (hi ? .55 : 0) * Math.max(.12, 1 - env.night.value * .85) * (1 - env.dusk * .3); renderer.toneMappingExposure = .82 + env.night.value * .35; W.hour = h; };
  // where posts stand, for the physics
  { const g = new Map(), K = 16, k = (x, z) => Math.floor(x / K) + ":" + Math.floor(z / K), add = (x, z, r) => { const q = k(x, z); if (!g.has(q)) g.set(q, []); g.get(q).push([x, z, r]); }; for (let i = 0; i < S.spots.length; i += 2) add(S.spots[i], S.spots[i + 1], .16); W.addSolids = (l) => { for (const p of l) add(...p); }; const none = []; S.posts = (x, z) => { const a = Math.floor(x / K), b = Math.floor(z / K), l = []; for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const q = g.get(a + i + ":" + (b + j)); if (q) l.push(...q); } return l.length ? l : none; }; }
  S.onTile.push({ add: () => { if (S.wallSolid && S.wallSolid.length) W.addSolids(S.wallSolid.splice(0)); } });
  W.parking = createParking(S, W.addSolids); const PARK = { high: [115, 34], mid: [85, 18], low: [60, 9] }[q.name];
  let fdt = 0;
  /** one moment of the game: inp = what the player presses (null while he is on foot) */
  W.step = (dt, T, inp) => {
    const d = drive, list = traffic.cars; if (inp) d.update(dt, inp, W.extraCars.length ? list.concat(W.extraCars) : list); else { d.u *= Math.exp(-dt * 6); d.v = d.r = 0; d.brk = 1; d.skid = 0; d.hit = 0; }
    pv.x = d.x; pv.z = d.z; pv.h = d.h; pv.v = d.u; pv.y = d.y; pv.siren = !!pat && pat.siren && !!inp; const fx = Math.sin(d.h), fz = Math.cos(d.h); plObs.forEach((o, i) => { const f = (1 - i) * 1.55; o.x = Math.abs(d.y) > 1.5 ? 1e6 : d.x + fx * f; o.z = d.z + fz * f; o.v = Math.abs(d.u); o.vx = fx * Math.sign(d.u); o.vz = fz * Math.sign(d.u); });
    W.walkers.update(dt, T, pv); traffic.update(dt, T, pv); fdt = dt; };
  /** draws everything that moves; call once per frame before rendering */
  const drawn = []; W.draw = (cam, dt, t, T) => {
    S.stream(cam.position.x, cam.position.z, W.budget ?? 4, Math.sin(drive.h) * Math.min(1, Math.abs(drive.u) / 12), Math.cos(drive.h) * Math.min(1, Math.abs(drive.u) / 12)); S.look(cam, T, t); cutTo(cam, W.focus || null); env.follow(cam); drawn.length = 0; for (const c of traffic.cars) if (!c.cop) drawn.push(c); for (const c of W.extraCars) drawn.push(c); for (const c of W.self) drawn.push(c); for (const c of W.parking.near(cam.position.x, cam.position.z, ...PARK)) drawn.push(c); if (W.cars) W.cars.update(drawn, cam); if (W.people) W.people.update(dt, cam); W.wx.update(cam, dt, t, renderer); };
  /** patrol cars take their places; before the camera is set */
  W.pose = (dt, t) => { if (!pat) return; pat.update(drive, dt, t); mate.group.visible = mateP.on; if (mateP.on) { mate.siren = true; mate.update(mateP, dt, t + .3); } let k = 0; for (const c of traffic.cars) if (c.cop && k < cops.length) { const q = copP[k], m = cops[k++]; Object.assign(q, { x: c.x, y: c.y, z: c.z, h: c.h, pitch: c.pitch || 0, roll: c.roll || 0, steer: c.steer || 0, spin: c.spin || 0, brk: c.brake || 0, u: c.v }); m.group.visible = true; m.siren = true; m.update(q, dt, t + .2 * k); } for (; k < cops.length; k++) cops[k].group.visible = false; };
  W.wx = createWeather(W, scene, q); // rain and snow: W.wx.set("rain" | "snow" | "")
  W.pv = pv; return W;
}
/** the camera behind the car: heavy, a little late, wider at speed; never inside a house */
export function createChase(M) {
  const p = new THREE.Vector3(), l = new THREE.Vector3(), C = { yaw: 0, first: true, p, l, fov: 58, look: 0, tilt: 0, shake: 0 }; let vy = 0, vp = 0;
  C.update = (d, dt, orbit = 0, tilt = 0, low = 1) => {
    const sp = Math.abs(d.u), dir = sp > 2.5 && d.u > 0 ? Math.atan2(Math.sin(d.h) * d.u + Math.cos(d.h) * d.v, Math.cos(d.h) * d.u - Math.sin(d.h) * d.v) : d.h, want = d.u < -1.5 ? d.h : dir; let e = want - C.yaw; e = Math.atan2(Math.sin(e), Math.cos(e)); if (C.first) { C.yaw = want; vy = 0; C.first = false; } else { vy += (e * 26 - vy * 8.4) * dt; C.yaw += vy * dt; if (Math.abs(e) > 1.6) C.yaw += e * dt * 3; }
    const back = 6.1 + Math.min(2.3, sp * .06) + d.lon * -.07 * -1, a = C.yaw + orbit, up = 2.15 + tilt * 5 + sp * .006, h = d.y; let r = back; const fx = Math.sin(a), fz = Math.cos(a); for (let q = 2.2; q <= back; q += .45) if (M.inB(d.x - fx * q, d.z - fz * q) >= 0 && Math.abs(h) < 2) { r = Math.max(1.9, q - .7); break; }
    C.r = C.r === undefined ? r : r < C.r ? r : C.r + (r - C.r) * Math.min(1, dt * 2.5); p.set(d.x - fx * C.r, h + Math.max(.6, up * Math.min(1, C.r / 4)), d.z - fz * C.r); C.py = C.py === undefined ? p.y : C.py + (p.y - C.py) * Math.min(1, dt * 7); p.y = C.py; const f = orbit ? .6 : 3.2 + sp * .1; l.set(d.x + Math.sin(C.yaw) * f, h + 1.18 - tilt * 1.2, d.z + Math.cos(C.yaw) * f); C.fov = 56 + Math.min(16, sp * .42); C.shake = Math.max(0, C.shake - dt * 2.2); const s = C.shake * .16 + Math.max(0, sp - 22) * .0009 + d.bump * .05; if (s > .001) { p.x += (Math.random() - .5) * s; p.y += (Math.random() - .5) * s; } return C; };
  return C;
}
