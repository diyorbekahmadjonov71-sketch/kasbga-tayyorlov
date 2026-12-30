// The 3D district of Bog'iston. The town itself (ground, streets, houses, trees, sky, weather) is drawn by the city engine of the taxi and police games
// (hkshahar.js, hkbino.js, hkqurilish.js) in metres. Everything that moves, every rule of the road and every scene is here, in the units of map.js (1 unit = 8 metres):
// it hangs in the group dyn, which is 8 times larger than its contents. The camera of the rules (camera) is in units too; the one that draws (cam) follows it in metres.
import { createPace, ratioSteps, rehearse, nobody } from "./isit.js";
import { PZ } from "./pauza.js";
import { THREE, rng, ease } from "./kit.js";
import { personSpec, makePerson, animPerson, addSign, setMood, setUmbrella, setCold, drawPeople, portraitOf } from "./hkodam.js";
import { createMalibu } from "./hkmalibu.js";
import { createEye, TALK } from "./hkkamera.js";
import { createTown, townQuality } from "./hkshahar.js";
import { createSites, JOY, MUZ } from "./hkqurilish.js";
import { TUTUN, BOZOR, archa as makeArcha, ARCHA } from "./hkbino.js";
import { makeVehicle, carMix, createFleet, loadCars } from "./hkmashina.js";
import { headlight } from "./shchiroq.js";
import { Qur } from "./obida/asbob.js";
import { K, HOVLI } from "./hkreja.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { ROADS, HOUSES, MY_HOUSE, DOM, homeSite, CAR_LANE, BUS_LANE, GRAPH, LIGHTS, LIGHT_T, STOPS, MAIN, onRoad, nearestRoad, mahallaAt, route, driveRoute, stopNodes, nodesAlong, lightState, crossesBarrier } from "./map.js";

const PS = 1 / K, TALL = 1.75, UP = .15 / K; // people in metres (a grown one is 1.75 m tall); the blocks of houses lie 15 cm above the road

// p, d, h, a: the place looked at, distance, height and side of the camera. ss: [x, z, angle]: where the speakers of a scene stand and the side the camera looks from
// (nobody stands on the road or in a wall, nothing stands before the camera: test/hokim/joylar.py)
export const LOCS = {
  tuman:      { p: [0, 0, 0],      d: 33, h: .78, a: .55, name: "Bog'iston tumani", ss: [.75, 1.52, -.15] },
  hokimiyat:  { p: [0, .75, -3.3], d: 6.4, h: .36, a: .18, t: 1.2, name: "Tuman hokimligi", st: [.3, -2.3], ss: [-.62, -1.36, -.15] },
  qabul:      { p: [.3, .25, -2.35], d: 2.5, h: .26, a: .3, name: "Qabul kuni", ss: [-.62, -1.36, -.1] },
  maktab:     { p: [-2.4, .6, 3.9], d: 6.6, h: .48, a: .5, name: "14-maktab", ss: [-1.6, 4.75, -.12] },
  bogcha:     { p: [9.5, .35, 4.5], d: 5.8, h: .48, a: .35, name: "Bog'cha uchun yer", ss: [9.45, 5.3, .1] },
  park:       { p: [10.5, .3, -5.6], d: 7.2, h: .55, a: .3, name: "Istiqlol bog'i", ss: [10.5, -4.05, .06] },
  bozor:      { p: [-3.6, .35, -6.5], d: 5.4, h: .44, a: 2.85, name: "Markaziy bozor", ss: [-3.6, -7.8, 3.24] },
  poliklinika:{ p: [2.9, .5, 2.4], d: 5.2, h: .4, a: 2.7, name: "Tuman poliklinikasi", ss: [3.55, 1.52, 2.95] },
  navbahor:   { p: [-13, .2, 6.3], d: 7.6, h: .5, a: .2, name: "Navbahor mahallasi", st: [-12.6, 4.2], ss: [-12.6, 7.82, .05] },
  shorkol:    { p: [15, .2, 6.4], d: 7.6, h: .5, a: .45, name: "Sho'rko'l mahallasi", st: [15.6, 6.4], ss: [15.95, 5.84, .1] },
  oqsoy:      { p: [18.6, .2, -6.5], d: 7.6, h: .42, a: -.75, name: "Oqsoy mahallasi va daryo bo'yi", st: [17.6, -6.2], ss: [20.25, -6.98, -.85] },
  dala:       { p: [-6, .1, -19], d: 13, h: .5, a: .2, name: "Fermer dalalari va kanal", st: [-6, -16.4], ss: [-1.5, -17.35, .7] },
  zavod:      { p: [-27.3, 1.25, 30.6], d: 9, h: .27, a: 2.85, t: 2.6, name: "G'isht zavodi", st: [-27.5, 28.2], ss: [-27.9, 28.95, 3.0] },
  sanoat:     { p: [-11.6, .4, -6.6], d: 7.0, h: .44, a: -.78, name: "Sanoat zonasi", st: [-12.6, -4], ss: [-11.45, -5.6, -.15] },
  uy:         { p: [-10.5, .2, 9.85], d: 4.4, h: .34, a: Math.PI + .3, name: "Uyingiz", st: [-10.5, 8.4], ss: [3.5, 13.15, 3.09] },
  yol:        { p: [12, .1, 0], d: 9, h: .5, a: .6, name: "Sharqiy yo'l", st: [14.5, 0], ss: [12.9, -1.5, .43] },
  yangi_bozor:{ p: [-16, .3, -2.4], d: 6, h: .42, a: .35, name: "Yangi dehqon bozori", st: [-16.4, -1.2], ss: [-16.4, -1.42, .12] },
  shifoxona:  { p: [-17, .6, -10.8], d: 7.2, h: .4, a: -1.25, name: "Tuman ko'p tarmoqli shifoxonasi", st: [-18.7, -10.4], ss: [-18.45, -10.6, -1.4] },
  archa:      { p: [-1.65, .8, -2.24], d: 5, h: .3, a: .75, name: "Bosh archa, hokimlik maydoni", st: [-.2, -1.85], ss: [-.8, -1.36, .62] },
  lunapark:   { p: [4.4, .8, -17.6], d: 8, h: .4, a: -1.25, t: 1.8, name: "Lunapark", st: [1.9, -17.2], ss: [2.2, -17.6, -1.45] },
  oybarchin:  { p: [-3.2, .4, -16], d: 6, h: .4, a: 1.3, name: "«Oybarchin» muz saroyi", st: [-1.7, -15.4], ss: [-1.36, -16.05, 1.45] },
  minora:     { p: [10.4, 5.0, -11.05], d: 15, h: .16, a: .55, t: 6, name: "Bog'iston teleminorasi", ss: [10.4, -9.35, .08] }
};
/** the hokim's home: the flat in block 12 or the house in Navbahor */
const HOME = { kv: { p: [DOM.x, .5, DOM.z - .4], ss: [3.5, 13.15, 3.09], st: 12.6 }, hovli: { p: [MY_HOUSE.x, .3, MY_HOUSE.z], ss: [MY_HOUSE.x - .1, 8.98, 3.2], st: 8.4 } };

/** which files the town needs besides the people (they lie next to hokim.js): textures, cars */
export const townFiles = big => ["shahar-rasm", ...(big ? ["shahar-rasm-k1", "shahar-rasm-k2"] : ["shahar-rasm-s"]), "shahar-mashina", "shahar-mashina2"];

export async function createWorld(canvas, opts = {}){
  const hooks = [], tr = opts.T || (s => s); let view = null; // tr: the name of a place in the chosen language (the signs on the buildings stay Uzbek)
  const Q = townQuality(!!opts.lowPower);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: !!opts.keep });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, Q.ratio));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(36, 1, .1, 900), cam = new THREE.PerspectiveCamera(36, 1, .45, 7000);
  const C = await loadCars(opts.base || ""), town = await createTown({ scene, renderer, q: Q, tex: window.ShRasm }), M = town.M, sites = createSites(town), xmas = makeArcha(town);
  const dyn = new THREE.Group(); dyn.scale.setScalar(K); scene.add(dyn);
  const fleet = createFleet(town.S, C, { hi: Q.hi, still: () => still });
  const R = rng(42), urb = (x, z) => Math.hypot(x, z * 1.1); // how "urban" a place is: 0 in the centre, grows outwards
  const WALK = 1.5, ZEBRA = 1.475; // from the middle of a main road: where people walk along it, where its zebras lie
  /** height of the ground for people: the road, or the pavements and yards 15 cm above it */
  const gy = (x, z) => M.onRoad(x * K, z * K) ? 0 : UP;
  const len = g => (g && g.userData.dim || [.6])[0];
  // cars that stand somewhere all the time: at the works, before the blocks, at the new buildings
  const parked = l => l.map(c => { c.dark = true; return c; }); let still = parked([...town.T.cars]); // nobody is in them: no lights at night
  /** the camera that draws follows the camera of the rules */
  const camM = new THREE.PerspectiveCamera(36, 1, .45, 7000);
  function follow(to, from){ to.position.copy(from.position).multiplyScalar(K); to.quaternion.copy(from.quaternion); to.fov = from.fov; to.aspect = from.aspect; to.view = from.view ? { ...from.view } : null; to.updateProjectionMatrix(); to.updateMatrixWorld(); return to; }
  const sync = () => { camera.updateMatrixWorld(); return follow(cam, camera); };

  // ---------- what the hokim's decisions build ----------
  const venues = {};
  function venue(id, kind){ // people at a new place
    const o = venues[id]; if(o){ o.stop(); delete venues[id]; } if(!kind) return;
    const J = JOY[id], x = J.x / K, z = J.z / K;
    if(kind === "lunapark") venues[id] = { ...wanderers(12, x - 2.2, x + 2.4, z - 2, z + 2, 77, 4, [[46.2, -149.4, 8.4], [31.6, -132.2, 5.8], [49.4, -131.2, 4.6], [27.2, -154.2, 2.6], [33.4, -154.2, 2.6], [20.4, -127.2, 2.6], [26.2, -127.6, 1.4], [30.8, -140.8, .8], [44.8, -140.8, .8], [22.8, -146.8, .8], [22.8, -134.8, .8], [27.2, -144.2, 1.3], [27.2, -138.2, 1.3], [35.2, -143, 1.4], [40.2, -139.2, 1.4]]), at: [x, z], n: w => w ? 3 : 12 };
    else if(kind === "oybarchin") venues[id] = { ...skaters(9), at: [x, z], n: () => 99 };
    else if(kind === "bozor_yangi") venues[id] = { ...wanderers(9, x - 1.9, x + 1.9, z + .56, z + .78, 78, 1, [[-131.4, -14.8, 1.2], [-124.6, -14.8, 1.2], [-142.6, -14.9, 1.6], [-139.2, -14.7, 1.6], [-116.6, -14.7, 1.6], [-113.2, -14.9, 1.6]]), at: [x, z], n: w => w ? 4 : 9 };
  }
  function setSite(id, stage, kind, celebrate = false){
    if(sites.set(id, stage, kind)){ venue(id, stage === "done" ? kind || id : null); still = parked([...town.T.cars, ...sites.cars()]); eye.reset(); }
    const J = JOY[id]; if(stage === "done" && celebrate && J) burst(J.x / K, 1, J.z / K, "confetti", 70);
  }

  // ---------- crowds ----------
  const crowds = {};
  /** n people who walk about in a rectangle (units), a stop here and there; hard: circles [x, z, r] in metres that nobody walks through */
  /** the strip from the people who speak to the camera (units): those who stroll about turn back before it, who is in it already is not drawn */
  // those who wait for the hokim stand at their places all day: strollers turn back before them, passengers of the bus and people from the crossing go round them
  const hostNear = (x, z, r) => { if(WK.on) for(const id in actors){ const q = actors[id].position; if(actors[id] !== WK.fol && Math.abs(q.x - x) < r && Math.hypot(q.x - x, q.z - z) < r) return q; } return null; };
  const goRound = g => { const q = hostNear(g.position.x, g.position.z, .085); if(!q) return; const ax = g.position.x - q.x, az = g.position.z - q.z, dx = ax + az * .08 || .001, dz = az - ax * .08, L = Math.hypot(dx, dz); g.position.x = q.x + dx / L * .085; g.position.z = q.z + dz / L * .085; };
  const onStage = (x, z) => { if(hostNear(x, z, .1)) return true; const c = stageAt && stageAt.close ? stageAt.center : WK.on && WK.clearTop && WK.goal ? WK.goal : null; if(!c) return false; let dx = camera.position.x - c.x, dz = camera.position.z - c.z; const L = Math.hypot(dx, dz) || 1; dx /= L; dz /= L; const a = (x - c.x) * dx + (z - c.z) * dz; return a > -.45 && a < Math.min(L, 1.6) + .1 && Math.abs((x - c.x) * dz - (z - c.z) * dx) < .5; };
  function wanderers(n, x0, x1, z0, z1, seed, kids = 0, hard = []){
    const rr = rng(seed), out = [], g = new THREE.Group(), H = hard.map(([x, z, r]) => [x / K, z / K, r / K]); dyn.add(g);
    const off = (x, z) => H.every(([a, b, r]) => Math.hypot(a - x, b - z) > r), way = (ax, az, bx, bz) => { for(let i = 1; i <= 12; i++) if(!off(ax + (bx - ax) * i / 12, az + (bz - az) * i / 12)) return false; return true; };
    const pick = () => { let p; for(let k = 0; k < 40; k++){ p = [x0 + rr() * (x1 - x0), z0 + rr() * (z1 - z0)]; if(off(...p)) break; } return p; };
    for(let i = 0; i < n; i++){ const p = makePerson(personSpec(Math.floor(rr() * 99999), i < kids ? { age: "child" } : {}), "happy"), q = pick(); p.scale.setScalar(PS); p.position.set(q[0], UP, q[1]); p.userData.goal = null; p.userData.rest = rr() * 3; g.add(p); out.push(p); }
    return { stop: () => dyn.remove(g), step: (dt, t, show) => { for(let i = 0; i < out.length; i++){ const p = out[i], hid = onStage(p.position.x, p.position.z); p.visible = i < show && !hid; if(i >= show) continue; const u = p.userData;
      if(u.rest > 0){ u.rest -= dt; u.anim = "idle"; } else { if(!u.goal) for(let k = 0; k < 14 && !u.goal; k++){ const q = pick(); if(way(p.position.x, p.position.z, ...q)) u.goal = q; } if(!u.goal){ u.rest = 1; continue; } const dx = u.goal[0] - p.position.x, dz = u.goal[1] - p.position.z, d = Math.hypot(dx, dz);
        if(d < .03){ u.goal = null; u.rest = 1 + rr() * 4; } else { const v = Math.min(d, .15 * dt); if(!hid && onStage(p.position.x + dx / d * v, p.position.z + dz / d * v)){ u.goal = null; u.rest = .4; continue; } p.position.x += dx / d * v; p.position.z += dz / d * v; p.rotation.y = Math.atan2(dx, dz); u.anim = "walk"; } }
      animPerson(p, t, dt); } } };
  }
  /** people who walk along paths: P the corners [x, z] in metres, E which corners are joined */
  function pathWalkers(n, P, E, seed, kids = 0){
    const rr = rng(seed), out = [], g = new THREE.Group(), next = P.map(() => []); for(const [a, b] of E){ next[a].push(b); next[b].push(a); } dyn.add(g);
    for(let i = 0; i < n; i++){ const p = makePerson(personSpec(Math.floor(rr() * 99999), i < kids ? { age: "child" } : {}), "happy"), [a, b] = E[Math.floor(rr() * E.length)], k = rr(); p.scale.setScalar(PS); Object.assign(p.userData, { a, b, k, off: (rr() - .5) * 1.1, v: 1.05 + rr() * .35, rest: 0, anim: "walk" }); g.add(p); out.push(p); }
    return { stop: () => dyn.remove(g), step: (dt, t, show) => { for(let i = 0; i < out.length; i++){ const p = out[i], u = p.userData, hid = onStage(p.position.x, p.position.z); p.visible = i < show && !hid; if(i >= show) continue; const A = P[u.a], B = P[u.b], L = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, dx = (B[0] - A[0]) / L, dz = (B[1] - A[1]) / L;
      if(u.rest > 0){ u.rest -= dt; u.anim = "idle"; } else { u.anim = "walk"; u.k += u.v * dt / L; if(u.k >= 1){ const w = next[u.b].filter(q => q !== u.a), c = w.length ? w[Math.floor(rr() * w.length)] : u.a; u.a = u.b; u.b = c; u.k = 0; if(rr() < .12) u.rest = 2 + rr() * 4; continue; } }
      const x = A[0] + dx * L * u.k - dz * u.off, z = A[1] + dz * L * u.k + dx * u.off; if(!hid && u.px !== undefined && onStage(x / K, z / K)){ const c = u.a; u.a = u.b; u.b = c; u.k = 1 - u.k; continue; } u.px = u.px === undefined ? x : u.px + (x - u.px) * Math.min(1, dt * 3); u.pz = u.pz === undefined ? z : u.pz + (z - u.pz) * Math.min(1, dt * 3); p.position.set(u.px / K, UP, u.pz / K); if(u.rest <= 0) p.rotation.y = Math.atan2(dx, dz); animPerson(p, t, dt); } } };
  }
  /** the open rink of «Oybarchin»: they skate round in winter only */
  function skaters(n){
    const rr = rng(91), out = [], g = new THREE.Group(); dyn.add(g); for(let i = 0; i < n; i++){ const p = makePerson(personSpec(Math.floor(rr() * 99999), i < 3 ? { age: "child" } : {}), "happy"); p.scale.setScalar(PS); p.userData.ph = i / n * Math.PI * 2; p.userData.rad = 2.9 + (i % 3) * 1.15; g.add(p); out.push(p); }
    return { stop: () => dyn.remove(g), step: (dt, t, show) => { const win = season === "winter" && show > 0; for(let i = 0; i < out.length; i++){ const p = out[i], r = p.userData.rad, a = p.userData.ph + t * (2.1 + (i % 2) * .5) / r; p.visible = win; if(!win) continue; p.position.set((MUZ.x + Math.cos(a) * r * 1.06) / K, UP + .008, (MUZ.z + Math.sin(a) * r) / K); p.rotation.y = Math.atan2(-Math.sin(a), Math.cos(a)); p.userData.anim = "walk"; animPerson(p, t, dt); } } };
  }
  function crowd(id, locKey, mood = "angry", n = 8, sign = null, spread = 1.4){
    clearCrowd(id);
    const L = LOCS[locKey] || LOCS.hokimiyat; const g = new THREE.Group(); dyn.add(g);
    const { dir, center } = spot(L), side = [dir.z, -dir.x], rr = rng(id.length * 31 + n), people = [];
    // rows behind the speakers, each where there is free ground
    const taken = [], at = i => { for(let k = 0; k < 90; k++){ const back = .12 + ((i + Math.floor(k / 15)) % 3) * .085 + (k % 15) * .009 + rr() * .04, sd = (((i / Math.max(1, n - 1)) - .5) * spread * .62 + (rr() - .5) * .12) * (1 + Math.floor(k / 15) * .28), x = center.x - dir.x * back + side[0] * sd, z = center.z - dir.z * back + side[1] * sd; if(free1(x, z) && taken.every(q => Math.hypot(q[0] - x, q[1] - z) > .068)){ taken.push([x, z]); return [x, z]; } } return null; };
    for(let i = 0; i < n; i++){
      const p = makePerson(personSpec(Math.floor(rr() * 99999)), mood === "angry" ? "angry" : mood === "happy" ? "happy" : mood === "sad" ? "worried" : "calm");
      const q = at(i); if(!q) continue; p.scale.setScalar(PS); const [x, z] = q; p.position.set(x, gy(x, z), z);
      // an angry crowd stands before the building and looks at the speakers; the others turn to them as well
      p.rotation.set(0, Math.atan2(center.x + dir.x * .5 - x, center.z + dir.z * .5 - z), 0);
      p.userData.baseRy = p.rotation.y; p.userData.baseY = 0;
      p.userData.anim = mood === "angry" ? "angry" : mood === "happy" ? "happy" : "idle";
      if(sign && i % 3 === 0) addSign(p, sign, mood === "happy" ? "#1b7f4c" : "#c0392b");
      g.add(p); people.push(p); if(stageAt && stageAt.key === locKey) walkUp(p, .19, (x - center.x) * side[0] + (z - center.z) * side[1]);
    }
    crowds[id] = { g, people };
  }
  /** may somebody stand here: not on the road, in a wall, in a tree or in a thing of the square */
  const THINGS = [[0, -16.8, 3.3], [7.1, -19.4, 1.35], [-7.1, -19.4, 1.35], [7.1, -14.6, 1.35], [-7.1, -14.6, 1.35], [84, -44.8, 4.8]];
  function free1(x, z, m = .35){ const X = x * K, Z = z * K; if(M.onRoad(X, Z, .2) || M.inB(X, Z) >= 0 || M.wallD(X, Z, 1.2) < m || eye.solid(X, Z, Math.min(m, .3)) || town.S.furn.thing(X, Z, .22) || THINGS.some(([a, b, r]) => Math.hypot(a - X, b - Z) < r) || sites.inside(X, Z) || (police.visible && Math.abs(X - 1.4) < 3.2 && Math.abs(Z + 12.4) < 1.9) || (xmas.g.visible && Math.hypot(X - ARCHA.x, Z - ARCHA.z) < ARCHA.r + .9)) return false; const T = town.S.trunks.get(M.tileAt(X, Z)); if(T) for(let i = 0; i < T.length; i += 5) if((T[i] - X) ** 2 + (T[i + 1] - Z) ** 2 < .36) return false; return true; }
  /** nobody appears out of the air: whoever comes while the place is before our eyes walks up from beyond the edge of the picture (v: units a second, e: from which side); if no way there is free, he already stands there */
  function walkUp(p, v, e){
    if(!stageAt || performance.now() - stageAt.t0 < 1200) return; const { x, z } = p.position, ry = p.rotation.y, u = p.userData, { dir, side, center } = stageAt, half = Math.tan(camera.fov * Math.PI / 360) * camera.aspect * (stageAt.D || 1.2) + .12, off = (x - center.x) * side.x + (z - center.z) * side.z;
    for(const s of e < 0 ? [-1, 1] : [1, -1]) for(const a of [.1, .4, -.12, .75]){
      const L = (half + (s * e > 0 ? 0 : -s * off)) / Math.cos(a), dx = side.x * s * Math.cos(a) - dir.x * Math.sin(a), dz = side.z * s * Math.cos(a) - dir.z * Math.sin(a); let ok = true;
      for(let q = .1; q < L && ok; q += .05) ok = free1(x + dx * q, z + dz * q, .3) && !Object.values(actors).some(o => o !== p && Math.hypot(o.position.x - x - dx * q, o.position.z - z - dz * q) < .075);
      if(!ok) continue; u.to = { x, z, ry, v, anim: u.anim }; u.anim = "walk"; p.position.set(x + dx * L, 0, z + dz * L); p.position.y = gy(p.position.x, p.position.z); p.rotation.y = Math.atan2(-dx, -dz); return;
    }
  }
  /** one step of somebody who is on the way to his place; there he turns to the others */
  function stepTo(p, dt){
    const u = p.userData, q = u.to; if(!q) return;
    if(q.there){ let d = q.ry - p.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); p.rotation.y += d * Math.min(1, dt * 7); if(Math.abs(d) < .03){ p.rotation.y = q.ry; u.to = null; } return; }
    if(moveTo(p, q, q.v * dt, dt * 9)[1]){ q.there = true; u.anim = q.anim; } p.position.y = gy(p.position.x, p.position.z);
  }
  function clearCrowd(id){ const c = crowds[id]; if(c){ dyn.remove(c.g); delete crowds[id]; } }
  function clearCrowds(){ Object.keys(crowds).forEach(clearCrowd); }
  // queue of visitors at the reception: before the steps of the hokimiyat, beside the basin
  function queue(specs){
    clearCrowd("queue");
    const g = new THREE.Group(); dyn.add(g); const people = [];
    specs.forEach((sp0, i) => {
      const sp = personSpec(sp0.seed || i + 1, sp0);
      const p = makePerson(sp, "calm"); p.scale.setScalar(PS);
      if(i === 0){ p.position.set(.3, UP, -2.52); p.rotation.y = .3; }
      else { p.position.set(.36 + i * .105, UP, -2.555 - (i % 2) * .012); p.rotation.y = -1.25 + i * .05; }
      p.userData.baseRy = p.rotation.y; p.userData.baseY = 0; p.userData.anim = i === 0 ? "talk" : "idle";
      g.add(p); people.push(p);
    });
    crowds.queue = { g, people };
  }
  // ambient pedestrians: each walks a stretch of pavement between two crossings (the roads are crossed only on the zebras, by the pedestrians below)
  const amb = new THREE.Group(), walkers = []; dyn.add(amb);
  {
    /** how far from the middle of the road a stretch is free of trees, posts, shelters and walls */
    const lane = (ax, c, sd, a, b) => { const T = [...town.S.trunks.values()], F = town.S.furn.F, D = ["lamp", "lamp2", "signpole", "sigpole", "bin", "bench", "board"].flatMap(n => [...F[n].t.values()].map(l => [l, 5])), stops = [...F.stop.t.values()]; let best = WALK, bs = -1;
      for(let o = 1.3; o < 1.84; o += .03){ const v = (c + sd * o) * K; let s = 3; for(let q = a * K; q < b * K && s > 0; q += 1){ const X = ax === "x" ? q : v, Z = ax === "x" ? v : q; if(M.onRoad(X, Z, .2) || M.wallD(X, Z, 1) < .45) s = 0; } if(!s) continue; const near = (l, k, r) => { for(let i = 0; i < l.length; i += k){ const u = ax === "x" ? l[i] : l[i + 1], w = ax === "x" ? l[i + 1] : l[i]; if(u > a * K - 1 && u < b * K + 1) s = Math.min(s, Math.abs(w - v) - r); } }; for(const l of T) near(l, 5, .45); for(const [l, k] of D) near(l, k, .35); for(const l of stops) near(l, 5, 1.05); if(s - Math.abs(o - WALK) * .5 > bs){ bs = s - Math.abs(o - WALK) * .5; best = o; } } return best; };
    const memo = {}, L = (ax, c, sd, a, b) => memo[[ax, c, sd, a, b]] ??= c + sd * lane(ax, c, sd, a, b);
    for(let i = 0; i < 24; i++){
      const p = makePerson(personSpec(1000 + i)); p.scale.setScalar(PS); p.userData.anim = "walk";
      const k = i % 3, segX = [[-12.3, -7.7], [-4.4, 4.4], [7.7, 12.3]][i % 3], south = R() < .5, segZ = south ? [1.7, 7.6] : [-7.6, -1.7], v = (.14 + R() * .05) * (R() < .5 ? 1 : -1), e = R() < .5 ? -1 : 1;
      p.userData.path = k === 2 ? { axis: "z", x: L("z", 6 * e, e, ...segZ), from: segZ[0], to: segZ[1], v } : { axis: "x", z: L("x", 0, k ? 1 : -1, ...segX), from: segX[0], to: segX[1], v };
      const PP = p.userData.path; if(PP.axis === "x") p.position.set(PP.from + R() * (PP.to - PP.from), UP, PP.z); else p.position.set(PP.x, UP, PP.from + R() * (PP.to - PP.from));
      amb.add(p); walkers.push(p);
    }
  }
  // people strolling along the paths of Istiqlol park, on the square before the hokimiyat and between the counters of the bazaar (more in the warm months)
  const strolls = (() => {
    const P = [[84, -16.4], [84, -38.2], [79.4, -40.2], [77.4, -44.8], [79.4, -49.4], [84, -51.4], [88.6, -49.4], [90.6, -44.8], [88.6, -40.2], [84, -77.6], [59, -44.8], [70, -44.8], [107.6, -44.8], [98, -44.8], [59, -20.6], [66, -26], [70, -34], [70, -56], [64, -66], [59, -71], [107.6, -20.6], [101, -26], [98, -34], [98, -56], [103, -68], [107.6, -73.4]];
    const E = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 1], [5, 9], [3, 11], [11, 10], [7, 13], [13, 12], [14, 15], [15, 16], [16, 11], [11, 17], [17, 18], [18, 19], [20, 21], [21, 22], [22, 13], [13, 23], [23, 24], [24, 25]];
    const B = BOZOR.x / K;
    return [[pathWalkers(10, P, E, 55, 3), 10.5, -5.6, 10, () => !(sites.has("park"))], [wanderers(5, -.72, .72, -2.5, -1.6, 56, 1, THINGS), 0, -2.1, 5, () => !police.visible], [wanderers(7, B - .16, B + .16, -7.4, -5.2, 57, 1), B, -6.3, 7]];
  })();
  // ---------- traffic: cars on the main roads, stopping at red lights and behind each other ----------
  const traffic = [];
  const mainNodes = GRAPH.map((n, i) => n.main ? i : -1).filter(i => i >= 0);
  // a car keeps to its part of the district: town cars stay near the centre, village cars on the outskirts
  const pickNext = (from, prev, c) => { let a = GRAPH[from].adj.filter(j => GRAPH[j].main && j !== prev); if(c && c.zone && a.length > 1){ const f = a.filter(j => c.zone === "in" ? urb(GRAPH[j].x, GRAPH[j].z) < 22 : urb(GRAPH[j].x, GRAPH[j].z) > 13); if(f.length) a = f; } return a.length ? a[Math.floor(R() * a.length)] : prev; };
  const VMX = { malibu: 1.5, tracker: 1.45, gentra: 1.35, cobalt: 1.3, taxi: 1.4, nexia: 1.25, matiz: 1.15, zhiguli: 1.05, damas: 1.0, labo: .95, truck: .95 };
  // every car knows the node it comes from, the node it drives to and the one after (to turn properly)
  let carId = 0;
  function planSeg(c){
    c.nn = c.route && c.route.length ? c.route.shift() : pickNext(c.next, c.from, c);
    const A = GRAPH[c.from], B = GRAPH[c.next], C = GRAPH[c.nn];
    const dx = B.x - A.x, dz = B.z - A.z, L = Math.hypot(dx, dz) || 1; c.dx = dx / L; c.dz = dz / L;
    const ex = C.x - B.x, ez = C.z - B.z, L2 = Math.hypot(ex, ez) || 1, dot = c.dx * ex / L2 + c.dz * ez / L2;
    c.dead = c.nn === c.from || dot < -.7; c.turn = !c.dead && dot < .9; c.wi = 0; c.uturn = c.dead && !!c.ride; if(c.uturn){ c.dead = false; c.turn = true; }
  }
  // put a car on a free stretch of road (far from the view when it is re-used)
  function place(c, far){
    c.wait = 0;
    for(let k = 0; k < 120; k++){ if(k === 60) far = false; // nothing far enough away: any free stretch will do
      const from = mainNodes[Math.floor(R() * mainNodes.length)], next = pickNext(from, -1); if(next === from) continue;
      const A = GRAPH[from], u = urb(A.x, A.z); if(far && Math.hypot(A.x - controls.target.x, A.z - controls.target.z) < 18) continue;
      if(c.pref === "in" && u > 16) continue;
      if(c.pref === "out" && u < 14) continue;
      c.from = from; c.next = next; c.off = c.offT = c.kind === "bus" ? BUS_LANE : CAR_LANE; planSeg(c);
      const x = A.x - c.dz * c.off, z = A.z + c.dx * c.off;
      if(traffic.some(o => o !== c && o.g && o.g.parent && Math.hypot(o.g.position.x - x, o.g.position.z - z) < (o.ride ? 4 : .75 + (len(o.g) + len(c.g)) / 2))) continue;
      // the model fits the place where the car appears
      if(c.kind === "car"){ const md = carMix(u, R()); if(!c.g || c.g.userData.model !== md){ if(c.g) dyn.remove(c.g); c.g = makeVehicle(md, R()); dyn.add(c.g); c.vmax = (VMX[md] || 1.2) * (.88 + R() * .22); } c.zone = u < 16 ? "in" : "out"; }
      c.g.position.set(x, 0, z); c.g.rotation.y = Math.atan2(c.dx, c.dz); c.v = 0; c.wait = 0; c.overT = 0; return;
    }
  }
  function addCar(kind, vmax, extra = {}){
    const c = { id: carId++, g: null, v: 0, vmax, kind, ...extra };
    if(kind !== "car"){ c.g = makeVehicle(kind === "bus" ? (R() < .35 ? "ebus" : "bus") : "school", R()); dyn.add(c.g); }
    traffic.push(c); place(c, false); if(!c.g){ c.g = makeVehicle("gentra", R()); dyn.add(c.g); } return c;
  }
  // half the cars live in town, half on the outskirts (the centre has fewer roads, so it is busier)
  for(let i = 0; i < 22; i++) addCar("car", 1.2, { pref: i % 2 ? "in" : "out" });
  // more cars once the new bazaar or hospital draws people from other districts
  const extra = [];
  function setExtraTraffic(n){
    while(extra.length > n){ const c = extra.pop(); dyn.remove(c.g); traffic.splice(traffic.indexOf(c), 1); }
    while(extra.length < n) extra.push(addCar("car", 1.2, { pref: "in" }));
  }
  // yellow school buses once the district buys them
  const schoolBus = [];
  function setSchoolBuses(n){
    while(schoolBus.length > n){ const c = schoolBus.pop(); dyn.remove(c.g); traffic.splice(traffic.indexOf(c), 1); }
    while(schoolBus.length < n) schoolBus.push(addCar("school", .95));
  }
  // city buses on the bus lanes (they stop at every stop on their side)
  for(let i = 0; i < 6; i++){
    addCar("bus", 1.05, { dwell: 0, lastStop: -1 });
  }
  // ---------- what stands in the way of the cars, as turned boxes ----------
  const boxAt = (x, z, ry, L, W) => ({ x, z, s: Math.sin(ry), c: Math.cos(ry), l: L / 2, w: W / 2 });
  /** how deep two boxes are in each other (0 or less: they do not touch) */
  function depth(a, b){ const dx = b.x - a.x, dz = b.z - a.z; let m = 9; for(const [ux, uz] of [[a.s, a.c], [a.c, -a.s], [b.s, b.c], [b.c, -b.s]]){ const r = q => q.l * Math.abs(q.s * ux + q.c * uz) + q.w * Math.abs(q.c * ux - q.s * uz), d = r(a) + r(b) - Math.abs(dx * ux + dz * uz); if(d <= 0) return d; if(d < m) m = d; } return m; }
  const boxes = (a, b) => depth(a, b) > 0;
  /** every car on the road but the hokim's own */
  function bodies(){ const out = []; for(const c of traffic) if(c.g) out.push(c.g); if(WK.jam) out.push(...WK.jam.cars); if(police.visible) out.push(police); return out; }
  /** cars in whose way nobody drives: the hokim's car while it waits, the police on its way over the lanes */
  function standing(){ const out = []; if(WK.on && WK.inCar && WK.car && WK.v < .05) out.push(WK.car); if(police.visible && police.position.z > -1.2) out.push(police); return out; }

  // ---------- particles: confetti, coins, the smoke of the brick works ----------
  const bursts = [], BN = 160, burstM = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), BN);
  { const c = new THREE.Color(); for(let i = 0; i < BN; i++) burstM.setColorAt(i, c.set("#ffffff")); burstM.count = 0; burstM.frustumCulled = false; scene.add(burstM); }
  const CONF = ["#e0483e", "#f0b429", "#1b9a8a", "#4a7fb5", "#ffffff", "#8e5ea2"].map(c => new THREE.Color(c)), GOLD = ["#f5c542", "#ffd76a", "#d9a520"].map(c => new THREE.Color(c));
  /** x, y, z in units; the pieces fly in metres: paper falls slowly, coins fall fast */
  function burst(x, y, z, kind = "confetti", n = 50){
    const coin = kind === "coins", parts = [];
    for(let i = 0; i < n; i++) parts.push({ p: new THREE.Vector3(x * K, y * K, z * K), v: new THREE.Vector3((Math.random() - .5) * (coin ? 7 : 13), (coin ? 6 : 9) + Math.random() * 7, (Math.random() - .5) * (coin ? 7 : 13)), r: new THREE.Euler(Math.random() * 6, Math.random() * 6, 0), w: [Math.random() * 7, Math.random() * 7], c: (coin ? GOLD : CONF)[i % (coin ? 3 : 6)] });
    bursts.push({ parts, t: 0, life: coin ? 3 : 6, coin }); while(bursts.reduce((a, b) => a + b.parts.length, 0) > BN) bursts.shift();
  }
  const bM = new THREE.Matrix4(), bQ = new THREE.Quaternion(), bS = new THREE.Vector3();
  function burstStep(dt){
    if(!bursts.length){ burstM.count = 0; return; } let n = 0;
    for(let i = bursts.length - 1; i >= 0; i--){ const b = bursts[i]; b.t += dt; if(b.t > b.life) bursts.splice(i, 1); }
    for(const b of bursts) for(const q of b.parts){
      if(!b.coin){ const k = Math.exp(-dt * 1.7); q.v.x *= k; q.v.z *= k; q.v.y = q.v.y * k - 4.6 * dt; } else q.v.y -= 9.8 * dt;
      q.p.addScaledVector(q.v, dt); const down = q.p.y < .2; if(down){ q.p.y = .2; q.v.set(0, 0, 0); q.r.x = -Math.PI / 2; } else { q.r.x += q.w[0] * dt; q.r.y += q.w[1] * dt; }
      const s = Math.min(1, (b.life - b.t) * 2); bS.set(.32 * s, (b.coin ? .32 : .21) * s, 1); burstM.setMatrixAt(n, bM.compose(q.p, bQ.setFromEuler(q.r), bS)); burstM.setColorAt(n++, q.c);
    }
    burstM.count = n; burstM.instanceMatrix.needsUpdate = true; burstM.instanceColor.needsUpdate = true;
  }
  // smoke from the chimney of the brick works and over a fire: soft puffs that rise, drift with the wind and thin out; they move on the card
  let smokeOn = true, smokeK = 1, fireOn = false;
  const smU = { uT: { value: 0 }, uK: { value: 1 }, uL: { value: 1 }, uPx: { value: 900 }, uC: { value: new THREE.Color("#8f8b86") }, uO: { value: new THREE.Vector3(...TUTUN) }, uS: { value: 1 } }, smokeOf = smU => {
    const N = Q.hi ? 90 : 46, a = new Float32Array(N * 4), g = new THREE.BufferGeometry(); for(let i = 0; i < N; i++) a.set([i / N, Math.random(), Math.random(), Math.random()], i * 4);
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 3), 3)); g.setAttribute("a", new THREE.BufferAttribute(a, 4));
    const m = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: smU, transparent: true, depthWrite: false, fog: false, vertexShader: `attribute vec4 a; uniform float uT; uniform float uPx; uniform vec3 uO; uniform float uS; varying float vA; varying float vR; varying float vF;
      void main(){ float k=fract(a.x+uT*.045), q=pow(k,.72); vec3 p=uO+uS*vec3(46.*k*k+6.*k,20.*q,-14.*k*k); p+=vec3(sin(a.y*40.+uT*.5),sin(a.z*31.+uT*.4)*.5,cos(a.w*37.+uT*.45))*(.25+3.4*k)*.55;
        vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=clamp(uPx*uS*(1.5+12.*k)*(.8+.4*a.y)/max(1.,-v.z),1.,420.); vA=smoothstep(0.,.05,k)*pow(1.-k,1.35); vR=a.z*6.28; vF=a.w; }`,
      fragmentShader: `uniform vec3 uC; uniform float uK; uniform float uL; varying float vA; varying float vR; varying float vF; float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      void main(){ vec2 p=gl_PointCoord-.5; float r=length(p); if(r>.5) discard; vec2 q=mat2(cos(vR),sin(vR),-sin(vR),cos(vR))*p; float d=.6*n(q*5.+vF*9.)+.4*n(q*11.+vF*17.); float a=smoothstep(.5,.03,r)*smoothstep(.12,.75,d)*vA*uK*1.05; gl_FragColor=vec4(uC*(.72+.42*d-.25*p.y)*uL,a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` })); m.renderOrder = 6; const o = smU.uO.value, r = 60 * smU.uS.value; g.boundingSphere = new THREE.Sphere(new THREE.Vector3(o.x + r * .42, o.y + r * .2, o.z), r); scene.add(m); return m; }, smoke = smokeOf(smU);
  /** black smoke over the place of a fire, until the hokim has decided: "bozor" or the place of a call (behind its gate); null: it thins out */
  const fiU = { ...smU, uK: { value: 0 }, uC: { value: new THREE.Color("#4a4643") }, uO: { value: new THREE.Vector3(0, 2, 0) }, uS: { value: .62 } }, fire = smokeOf(fiU); fire.visible = fire.frustumCulled = false;
  function setFire(q){ fireOn = !!q; if(!q) return; if(q === "bozor") fiU.uO.value.set(BOZOR.x + 3, 4.6, BOZOR.z1 - 3); else { const L = Math.hypot(q.npc[0] - q.x, q.npc[1] - q.z) || 1; fiU.uO.value.set((q.x + (q.npc[0] - q.x) / L * 1.25) * K, 3.4, (q.z + (q.npc[1] - q.z) / L * 1.25) * K); } fiU.uK.value = 1; }

  // ---------- weather, lightning, the mudflow, the police ----------
  const weather = { kind: null }; let season = "spring", flash = 0, nextFlash = 14;
  const SKY = { snow: "snow", rain: "rain", fog: "fog", cloudy: "cloud" };
  function setWeather(kind){
    kind = weather.kind = SKY[kind] ? kind : null;
    for(const p of walkers) setUmbrella(p, kind === "rain" && (p.userData.spec.seed % 3 !== 0));
    if(WK.me) setUmbrella(WK.me, kind === "rain", "#1d1f24"); if(WK.fol) setUmbrella(WK.fol, kind === "rain", "#1f3a6b");
    town.weather(SKY[kind] || ""); expo = renderer.toneMappingExposure;
  }
  // brown water over the streets and yards of Oqsoy: it rises from the road first, its edge lies on the ground
  const flood = (() => {
    const [x0, z0, x1, z1] = [108, -103, 186, -7], NX = 40, NZ = 48, p = [], c = [], ix = [], rr = rng(17), W = Array.from({ length: 24 }, () => rr() * 2 - 1);
    for(let j = 0; j <= NZ; j++) for(let i = 0; i <= NX; i++){ const u = i / NX, v = j / NZ, x = x0 + (x1 - x0) * u, z = z0 + (z1 - z0) * v; const e = Math.min(u * (x1 - x0), (1 - v) * (z1 - z0), v * (z1 - z0)) + 5 * W[Math.floor(x / 9) & 7] + 4 * W[8 + (Math.floor(z / 8) & 7)] + 3 * Math.sin(x * .21 + z * .13), k = Math.max(0, Math.min(1, e / 17)); p.push(x, k * k * (3 - 2 * k), z); }
    for(let j = 0; j < NZ; j++) for(let i = 0; i < NX; i++){ const o = j * (NX + 1) + i; ix.push(o, o + NX + 1, o + 1, o + 1, o + NX + 1, o + NX + 2); } void c;
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(p.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); g.setIndex(ix);
    const u = { uT: smU.uT, tNz: { value: town.S.tex.nz } }, m = Q.hi ? new THREE.MeshStandardMaterial({ color: "#6b5138", roughness: .22, metalness: 0, envMapIntensity: .9 }) : new THREE.MeshLambertMaterial({ color: "#735a40" });
    m.onBeforeCompile = s => { Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec2 vFl;").replace("#include <begin_vertex>", "#include <begin_vertex>\n vFl=position.xz;");
      s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec2 vFl; uniform float uT; uniform sampler2D tNz;").replace("#include <map_fragment>", `vec2 fl=vFl+vec2(-uT*1.3,uT*.55); vec4 fa=texture2D(tNz,fl*.021), fb=texture2D(tNz,fl*vec2(.083,.047)+vec2(uT*.01,0.)); float fo=smoothstep(.60,.78,fa.g*.6+fb.r*.5); diffuseColor.rgb*=.78+.5*fb.g; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.56,.47,.36),fo*.55);`)
        .replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n normal=normalize(normal+(viewMatrix*vec4((fb.r-.5)*.34,0.,(fa.b-.5)*.34,0.)).xyz);"); }; m.customProgramCacheKey = () => "sel" + Q.hi;
    const o = new THREE.Mesh(g, m); o.receiveShadow = true; o.position.y = -.4; o.visible = false; scene.add(o); return o; })();
  let floodTo = 0, floodK = 0;
  function floodStep(dt){ if(!flood.visible) return; floodK += (floodTo - floodK) * Math.min(1, dt * .55); flood.scale.y = Math.max(.001, .62 * floodK); flood.position.y = -.16 + .10 * floodK; if(!floodTo && floodK < .04) flood.visible = false; }
  // the police: past the crossing in the inner lane with the siren, over the kerb between the bus stop and the lamp, and to the square before the hokimiyat; it waits when a car or a bus is in its way
  const police = makeVehicle("police", .37); Object.assign(police.userData, { v: 0, s: 0, on: false }); police.visible = false; dyn.add(police); let POL = null;
  function setPolice(on){
    const u = police.userData; if(!POL){ const pts = chaikin([[4.25, -CAR_LANE], [2.2, -CAR_LANE], [1.5, -.56], [.9, -1.1], [.55, -1.43], [.17, -1.55]], 3), S = [0]; for(let i = 1; i < pts.length; i++) S.push(S[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); POL = { pts, S, L: S[S.length - 1] }; }
    police.visible = !!on; Object.assign(u, { v: on ? 1.4 : 0, s: 0, siren: !!on, px: null }); if(!on) return; const [x, z] = POL.pts[0], A = boxAt(x - .1, z, -Math.PI / 2, 1.5, .4); police.position.set(x, 0, z); police.rotation.y = -Math.PI / 2;
    for(const c of traffic) if(boxes(A, boxAt(c.g.position.x, c.g.position.z, c.g.rotation.y, ...c.g.userData.dim))) place(c, true);
  }
  function policeStep(dt){
    const u = police.userData; if(!police.visible || u.s >= POL.L) return; const at = s => { const [x, z] = pathAt(POL, s), [a, b] = pathAt(POL, Math.max(0, s - .06)), [c, d] = pathAt(POL, Math.min(POL.L, s + .06)); return [x, z, Math.atan2(c - a, d - b)]; };
    let want = Math.min(u.s < 1.6 ? 1.6 : .7, .04 + Math.sqrt(1.1 * (POL.L - u.s)));
    for(const d of [.1, .3, .55, .85]){ const [x, z, h] = at(Math.min(POL.L, u.s + d)), A = boxAt(x, z, h, .57, .25); if(traffic.some(c => Math.abs(c.g.position.x - x) < 1.4 && Math.abs(c.g.position.z - z) < 1.4 && boxes(A, boxAt(c.g.position.x, c.g.position.z, c.g.rotation.y, ...c.g.userData.dim)))){ want = d < .2 ? 0 : Math.min(want, (d - .1) * .9); break; } }
    u.v += Math.max(-3.4 * dt, Math.min(1.3 * dt, want - u.v)); u.s = Math.min(POL.L, u.s + u.v * dt); if(u.s >= POL.L) u.v = 0; const [x, z, h] = at(u.s); police.position.set(x, police.position.y + (gy(x, z) - police.position.y) * Math.min(1, dt * 7), z); police.rotation.y = h;
  }

  // ---------- focus label ----------
  const tag = document.createElement("div"); tag.className = "w-tag"; tag.hidden = true; (opts.labelHost || canvas.parentElement).appendChild(tag);
  let tagPos = null;

  // ---------- camera control ----------
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true; controls.dampingFactor = .08; controls.maxPolarAngle = 1.32; controls.minDistance = 1.5; controls.maxDistance = 48; controls.screenSpacePanning = false;
  controls.target.set(0, 0, 0);
  let fly = null;
  function camFor(L){
    const t = new THREE.Vector3(...L.p);
    const pos = new THREE.Vector3(t.x + Math.sin(L.a) * Math.cos(L.h) * L.d, t.y + Math.sin(L.h) * L.d, t.z + Math.cos(L.a) * Math.cos(L.h) * L.d);
    return { t, pos };
  }
  function focus(key, dur = 1.6, labelText, dMul = 1){
    const L0 = LOCS[key] || LOCS.tuman; const L = { ...L0, d: L0.d * dMul }; const { t, pos } = camFor(L);
    fly = { t0: performance.now(), dur: dur * 1000, fromT: controls.target.clone(), fromP: camera.position.clone(), toT: t, toP: pos };
    tagPos = key === "tuman" ? null : new THREE.Vector3(L.p[0], L.p[1] + (L.t ?? 1.4), L.p[2]);
    tag.textContent = labelText || tr(L.name); tag.hidden = !tagPos;
  }
  { const { t, pos } = camFor(LOCS.tuman); controls.target.copy(t); camera.position.copy(pos); }

  // ---------- time of day & seasons ----------
  const IN_EXP = { day: 1.05, eve: 1.0, night: 1.15 }; // exposure of the pictures inside (office, home); the town has its own
  let tod = "day", expo = renderer.toneMappingExposure, lightTo = null;
  function setTime(k){ lightTo = null; tod = IN_EXP[k] ? k : "day"; town.time(tod); expo = renderer.toneMappingExposure; }
  // on a working day the light follows the clock of the game: the sun sets about as in Tashkent, by month (January first); at 20.1 of the sky's own clock (shosmon.js) it is on the horizon
  const SUNSET = [17.3, 17.95, 18.5, 19, 19.6, 19.95, 19.9, 19.3, 18.5, 17.7, 17.05, 16.95];
  /** min: minutes since midnight; at: at once, otherwise the hours pass before the eyes (after a visit) */
  function setClock(min, month, at){ const s = SUNSET[month % 12], h = min / 60; lightTo = h < s ? 20.1 - (s - h) * 7.7 / (s - 12.4) : Math.min(21.3, 20.1 + h - s); if(at) lightStep(9); }
  function lightStep(dt){ const q = lightTo - town.hour, a = Math.abs(q); if(a < .02) return; town.setTime(town.hour + Math.sign(q) * Math.min(a, dt * Math.max(.5, a * 1.5))); expo = renderer.toneMappingExposure; }
  /** light of the houses and lamps of a mahalla off or on; "town": of the streets outside the mahallas */
  function setBlackout(key, on){ town.dark(key, on); }
  function setSeason(s){ season = ["winter", "spring", "summer", "autumn"].includes(s) ? s : "spring"; setCold(season === "winter"); town.season(season); sites.season(season); setWeather(weather.kind === "snow" && season !== "winter" ? null : weather.kind); }

  // ---------- portraits (bust renders for the dialogue panel) ----------
  const pr = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  pr.setSize(220, 220); pr.outputColorSpace = THREE.SRGBColorSpace; pr.toneMapping = THREE.ACESFilmicToneMapping;
  const pScene = new THREE.Scene(); pScene.add(new THREE.HemisphereLight("#ffffff", "#9aa4ad", 1.4));
  const pl = new THREE.DirectionalLight("#fff2e0", 2.2); pl.position.set(1.5, 3, 4); pScene.add(pl);
  const pCam = new THREE.PerspectiveCamera(30, 1, .1, 20); pCam.position.set(.28, 1.7, 1.55); pCam.lookAt(0, 1.5, 0);
  const pCache = new Map();
  // the people are the real models (hkodam.js): the mood does not change the face, so one picture per person
  function portrait(spec0){
    const key = JSON.stringify(spec0);
    if(pCache.has(key)) return pCache.get(key);
    const url = portraitOf(pr, personSpec(spec0.seed || 1, spec0));
    if(url) pCache.set(key, url);
    return url;
  }
  void pScene; void pl; void pCam;

  // ---------- field stage: speakers standing at a location ----------
  const stageG = new THREE.Group(); dyn.add(stageG); const actors = {}; let stageAt = null;
  const spot = L => { const a = L.ss ? L.ss[2] : L.a, dir = new THREE.Vector3(Math.sin(a), 0, Math.cos(a)); return { dir, center: L.ss ? new THREE.Vector3(L.ss[0], 0, L.ss[1]) : L.st ? new THREE.Vector3(L.st[0], 0, L.st[1]) : new THREE.Vector3(L.p[0], 0, L.p[2]).addScaledVector(dir, Math.min(2.0, L.d * .26) + .8) }; };
  function stage(key, close = true){
    const L = LOCS[key] || LOCS.hokimiyat;
    const base = new THREE.Vector3(...L.p); base.y = 0;
    const { dir, center } = spot(L);
    const side = new THREE.Vector3(dir.z, 0, -dir.x);
    stageAt = { key, center, dir, side, gap: camera.aspect < 1 ? .2 : .225, t0: performance.now() }; for(const id in actors) inRow(actors[id]);
    if(close){
      stageAt.close = true; stageAt.n = 0; frameStage(1300);
      tag.textContent = tr(L.name); tagPos = new THREE.Vector3(base.x, (L.p[1] || 0) + 1.0, base.z); tag.hidden = false;
    }
  }
  // everybody who speaks is in the picture; the fewer they are, the nearer the camera comes
  function frameStage(dur){
    const { center, dir } = stageAt, n0 = stageAt.n || Object.keys(actors).length, n = Math.max(2, n0), mid = n0 && n0 % 2 === 0 ? stageAt.gap / 2 : 0, asp = canvas.clientWidth / Math.max(1, canvas.clientHeight);
    const wide = (n - 1) / 2 * (asp < 1 ? .2 : .225) + .165, D = Math.min(asp < 1 ? 3.0 : 1.36, Math.max(asp < 1 ? 1.62 : canvas.clientHeight < 500 ? .9 : 1, wide / (Math.tan(camera.fov * Math.PI / 360) * asp))), h = .3;
    if(stageAt.D && Math.abs(stageAt.D - D) < .045 && stageAt.mid === mid) return; stageAt.D = D; stageAt.mid = mid;
    const tgt = center.clone().addScaledVector(stageAt.side, mid); tgt.y = .19; const pos = tgt.clone().addScaledVector(dir, Math.cos(h) * D); pos.y += Math.sin(h) * D;
    fly = { t0: performance.now(), dur, fromT: controls.target.clone(), fromP: camera.position.clone(), toT: tgt, toP: pos };
  }
  // the row of those who speak: the first in the middle, the next ones by turns to the right and to the left of him, so nobody has to move when somebody comes
  function inRow(p){
    const i = p.userData.nth || 0, off = (i % 2 ? 1 : -1) * Math.ceil(i / 2) * stageAt.gap;
    p.position.copy(stageAt.center).addScaledVector(stageAt.side, off); p.position.y = gy(p.position.x, p.position.z);
    p.rotation.set(0, Math.atan2(stageAt.dir.x, stageAt.dir.z) - off * 1.5, 0); p.userData.to = null; return off;
  }
  function stageActor(id, spec, mood = "calm"){
    let p = actors[id];
    if(!p){ p = makePerson(personSpec(spec.seed || 1, spec), mood); p.scale.setScalar(PS); p.userData.anim = "idle"; const nth = Object.values(actors).map(a => a.userData.nth); p.userData.nth = 0; while(nth.includes(p.userData.nth)) p.userData.nth++; stageG.add(p); actors[id] = p; if(id === "hokim" || id === "nodira") setUmbrella(p, weather.kind === "rain", id === "hokim" ? "#1d1f24" : "#1f3a6b"); else rainGear(p);
      if(stageAt){ const n = Object.keys(actors).length, off = inRow(p); walkUp(p, .22, off || 1); if(stageAt.close && n !== stageAt.n){ stageAt.n = n; frameStage(1000); } } }
    else setMood(p, mood);
    return p;
  }
  function npc(id, spec, x, z, fx, fz, mood){
    let p = actors[id];
    if(!p){ p = makePerson(personSpec(spec.seed || 1, spec), mood || "calm"); p.scale.setScalar(PS); p.userData.anim = "idle"; stageG.add(rainGear(p, .8)); actors[id] = p; }
    p.position.set(x, gy(x, z), z); p.rotation.y = Math.atan2(fx - x, fz - z); return p;
  }
  function npcRemove(id){ const p = actors[id]; if(p){ stageG.remove(p); delete actors[id]; } }
  function clearStage(){ for(const id in actors){ stageG.remove(actors[id]); delete actors[id]; } stageAt = null; }
  const tmpA = new THREE.Vector3();
  function anchorOf(id, out){ const p = actors[id]; if(!p) return null; p.updateMatrixWorld(true); return p.userData.top.getWorldPosition(out || tmpA).multiplyScalar(1 / K); }
  hooks.push((dt, t) => { for(const id in actors){ const p = actors[id]; if(p === WK.fol) continue; stepTo(p, dt); animPerson(p, t, dt); } });

  // ---------- walk & drive mode: the hokim drives the service car himself, parks at the roadside and walks to people ----------
  const walkG = new THREE.Group(); dyn.add(walkG); const eye = createEye(town, sites);
  const CAR_S = .55, VMAX = 2.3, BEHIND = 1.3, ABOVE = .56; // the camera behind the car
  const STOP_AT = 1.9; // where the stop lines are, from the middle of a crossing
  const WK = { on: false, me: null, fol: null, car: null, ring: null, inCar: true, lock: false, ctl: { steer: 0, gas: 0, brake: 0 }, v: 0, camHead: 0, sites: {}, target: null, gpsPts: null, gpsLen: 0, gpsT: 0, cb: {},
    zone: undefined, zoneT: 0, nearT: 0, auto: false, revT: 0, prevGas: false, seq: null, jam: null, bus: null, zoom: 1, inBox: new Set(), avoid: null, bump: 0, stuck: 0 };
  let myCar = null;
  function makeCar(){
    // the hokim's black service sedan (hkmalibu.js, in metres): as long as a traffic Malibu (.6); the walk scales the car by CAR_S. It is built once
    if(!myCar){ const g0 = new THREE.Group(), m0 = createMalibu(renderer); m0.scale.setScalar(.6 / 4.92 / CAR_S); g0.add(m0); myCar = g0; } myCar.visible = true; return myCar;
  }
  function markerTex(color, icon){
    const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d");
    x.fillStyle = "rgba(0,0,0,.25)"; x.beginPath(); x.arc(66, 68, 52, 0, 7); x.fill();
    x.fillStyle = color; x.beginPath(); x.arc(64, 62, 52, 0, 7); x.fill(); x.lineWidth = 8; x.strokeStyle = "#fff"; x.stroke();
    x.fillStyle = "#fff"; x.font = "800 62px Rubik, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(icon, 64, 66);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  const gpsMesh = new THREE.InstancedMesh(new THREE.CircleGeometry(.038, 12).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: "#14c4cf", transparent: true, opacity: .95, depthWrite: false }), 500);
  gpsMesh.count = 0; gpsMesh.frustumCulled = false; gpsMesh.renderOrder = 3; dyn.add(gpsMesh);
  const V3 = (x, z) => new THREE.Vector3(x, 0, z);
  const fwd = ry => [Math.sin(ry), Math.cos(ry)];
  const rightOf = ry => [-Math.cos(ry), Math.sin(ry)];
  function person(spec, s){ const p = makePerson(personSpec(spec.seed || 1, spec), "calm"); p.scale.setScalar(PS * s); walkG.add(p); if(weather.kind === "rain") setUmbrella(p, true, "#1d1f24"); return p; }
  // in the rain most people walk under an umbrella (always the hokim)
  const rainGear = (p, k = .65) => { if(weather.kind === "rain" && R() < k) setUmbrella(p, true); return p; };
  function walkStart(o){
    walkStop(); WK.on = true; WK.side = BEHIND_HIM; WK.goal = WK.folWay = null; eye.reset(); fly = null; controls.enabled = false; tag.hidden = true;
    Object.assign(WK, { lock: false, v: 0, ctl: { steer: 0, gas: 0, brake: 0 }, sites: {}, target: null, gpsPts: null, gpsLen: 0, cb: o, zone: undefined, seq: null, jam: null, bus: null, inBox: new Set(), avoid: null, auto: !!o.auto, bump: 0, stuck: 0 });
    WK.me = person(o.spec, 1); WK.fol = o.follower ? person(o.follower, 1) : null;
    WK.car = makeCar(); WK.car.scale.setScalar(CAR_S); walkG.add(WK.car);
    WK.ring = new THREE.Mesh(new THREE.RingGeometry(.075, .098, 28), new THREE.MeshBasicMaterial({ color: "#14c4cf", transparent: true, opacity: .9 })); WK.ring.rotation.x = -Math.PI / 2; walkG.add(WK.ring);
    const s0 = o.start; WK.car.position.set(s0.x, 0, s0.z); WK.car.rotation.y = s0.ry; WK.camHead = s0.ry;
    WK.inCar = true; WK.me.visible = false; if(WK.fol) WK.fol.visible = false; WK.me.position.copy(WK.car.position);
    for(const h of o.sites || []) addSite(h);
    snapCam();
  }
  /** the camera straight behind the car, without a flight across the district */
  function snapCam(){ const c = WK.car, ry = c.rotation.y, [fx, fz] = fwd(ry), x = c.position.x, z = c.position.z; WK.camHead = ry; camera.position.set(x - fx * BEHIND, ABOVE, z - fz * BEHIND); controls.target.set(x + fx, .1, z + fz); }
  function addSite(h){
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: markerTex(h.color || "#e0483e", h.icon || "!"), depthTest: false, transparent: true }));
    sp.scale.setScalar(.3); sp.position.set(h.x, .62, h.z); sp.renderOrder = 10; sp.userData = { id: h.id, x: h.x, z: h.z, base: .62 };
    walkG.add(sp);
    const ring = new THREE.Mesh(new THREE.RingGeometry(.14, .18, 28), new THREE.MeshBasicMaterial({ color: h.color || "#e0483e", transparent: true, opacity: .75 })); ring.rotation.x = -Math.PI / 2; ring.position.set(h.x, UP + .008, h.z); walkG.add(ring);
    WK.sites[h.id] = { ...h, sp, ring, done: false };
  }
  function spotDone(id){ const s0 = WK.sites[id]; if(!s0) return; walkG.remove(s0.sp); walkG.remove(s0.ring); s0.done = true; if(WK.target === id){ WK.target = null; gpsMesh.count = 0; WK.gpsPts = null; } }
  function setTarget(id){ WK.target = id && WK.sites[id] && !WK.sites[id].done ? id : null; WK.gpsT = 0; WK.ap = null; if(WK.auto && WK.target){ makeAutoPath(); return WK.gpsLen; } if(!WK.target){ gpsMesh.count = 0; WK.gpsPts = null; } else computeGps(); return WK.gpsLen; }
  const gm = new THREE.Matrix4();
  // the navigator: a legal route (barrier, turning places), drawn along the right-hand lane
  // the point where the lane of segment a->b meets the lane of b->c (offsets o1, o2 to the right),
  // or an arc around b for a U-turn; used by the navigator, Hamid aka, the hokim's bus and traffic
  function corner(a, b, c, o1, o2){
    let d1x = b.x - a.x, d1z = b.z - a.z, L1 = Math.hypot(d1x, d1z) || 1; d1x /= L1; d1z /= L1;
    let d2x = c.x - b.x, d2z = c.z - b.z, L2 = Math.hypot(d2x, d2z) || 1; d2x /= L2; d2z /= L2;
    const r1x = -d1z, r1z = d1x, r2x = -d2z, r2z = d2x, cr = d1x * d2z - d1z * d2x, dot = d1x * d2x + d1z * d2z;
    if(dot < -.7 || a === c){ const out = []; for(let k = 0; k <= 6; k++){ const th = k / 6 * Math.PI; out.push([b.x + r1x * o1 * Math.cos(th) + d1x * o1 * .9 * Math.sin(th), b.z + r1z * o1 * Math.cos(th) + d1z * o1 * .9 * Math.sin(th)]); } return out; }
    if(Math.abs(cr) < .3) return [[b.x + r1x * (o1 + o2) / 2, b.z + r1z * (o1 + o2) / 2]];
    const wide = Math.min(o1, o2) > .7; if(wide) o1 = o2 = cr > 0 && b.junc ? .52 : .64; // a long bus: a little away from the kerb, on a round arc
    const qx = r2x * o2 - r1x * o1, qz = r2z * o2 - r1z * o1, sP = (qx * d2z - qz * d2x) / cr;
    const X = [b.x + r1x * o1 + d1x * sP, b.z + r1z * o1 + d1z * sP], k = wide ? (cr > 0 ? .98 - o1 : 1.05) : Math.min(.35, Math.max(o1, o2) * .6);
    if(wide) return [0, .25, .5, .75, 1].map(q => { const a = q * Math.PI / 2, u = k * (Math.sin(a) - 1), v = k * (1 - Math.cos(a)); return [X[0] + d1x * u + d2x * v, X[1] + d1z * u + d2z * v]; });
    return [[X[0] - d1x * k, X[1] - d1z * k], [X[0] + d2x * k, X[1] + d2z * k]];
  }
  function lanePath(nodes, from, to, busLane){
    const P = nodes.map(i => GRAPH[i]); const out = [[from.x, from.z]];
    const off = i => busLane ? BUS_LANE : P[i].main && (P[Math.max(0, i - 1)].main || P[Math.min(P.length - 1, i + 1)].main) ? CAR_LANE : .19;
    for(let i = 0; i < P.length; i++){
      if(i === 0 || i === P.length - 1){ const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)]; const dx = b.x - a.x, dz = b.z - a.z, L = Math.hypot(dx, dz) || 1; out.push([P[i].x - dz / L * off(i), P[i].z + dx / L * off(i)]); continue; }
      out.push(...corner(P[i - 1], P[i], P[i + 1], off(i - 1), off(i + 1)));
    }
    out.push([to.x, to.z]); return out;
  }
  function computeGps(){
    const s0 = WK.sites[WK.target]; if(!s0 || !WK.car) return;
    const from = WK.inCar ? WK.car.position : WK.me.position;
    const r = driveRoute({ x: from.x, z: from.z, ry: WK.car.rotation.y }, s0.park, WK.avoid);
    if(!r){ gpsMesh.count = 0; WK.gpsPts = null; return; }
    const pts = lanePath(r.nodes, from, s0.park);
    WK.gpsPts = pts; drawDots(pts);
  }
  function drawDots(pts){
    let n = 0, len = 0;
    for(let i = 1; i < pts.length && n < 500; i++){
      const [ax, az] = pts[i - 1], [bx, bz] = pts[i]; const L = Math.hypot(bx - ax, bz - az); len += L; if(L < 1e-4) continue;
      for(let d = (n ? .42 - ((len - L) % .42) : .4); d < L && n < 500; d += .42){ gm.makeTranslation(ax + (bx - ax) * d / L, .012, az + (bz - az) * d / L); gpsMesh.setMatrixAt(n++, gm); }
    }
    gpsMesh.count = n; gpsMesh.instanceMatrix.needsUpdate = true; WK.gpsLen = len;
  }
  // ---------- Hamid aka drives: follows the legal route exactly, keeps his distance, stops at red ----------
  function chaikin(P, it = 2){ let Q = P; for(let k = 0; k < it; k++){ const N2 = [Q[0]]; for(let i = 0; i < Q.length - 1; i++){ const a = Q[i], b = Q[i + 1]; N2.push([a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25], [a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75]); } N2.push(Q[Q.length - 1]); Q = N2; } return Q; }
  function makeAutoPath(){
    const s0 = WK.sites[WK.target], car = WK.car; WK.ap = null; if(!s0 || s0.done) return;
    const r = driveRoute({ x: car.position.x, z: car.position.z, ry: car.rotation.y }, s0.park, WK.avoid); if(!r) return;
    const pts = chaikin(lanePath(r.nodes, car.position, s0.park), 2); const S = [0];
    for(let i = 1; i < pts.length; i++) S.push(S[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    WK.ap = { pts, S, L: S[S.length - 1], s: 0, id: WK.target }; WK.gpsPts = pts; drawDots(pts);
  }
  function pathAt(ap, s){
    s = Math.max(0, Math.min(ap.L, s)); let lo = 0, hi = ap.S.length - 1; while(hi - lo > 1){ const m = (lo + hi) >> 1; if(ap.S[m] <= s) lo = m; else hi = m; }
    const L = ap.S[hi] - ap.S[lo] || 1e-6, k = (s - ap.S[lo]) / L; const a = ap.pts[lo], b = ap.pts[hi]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  }
  function chauffeur(dt, t){
    const car = WK.car; if(!WK.ap || WK.ap.id !== WK.target) makeAutoPath(); const ap = WK.ap;
    if(!ap){ WK.v = 0; // parked, waiting for the next place: the clock does not run
      if(!WK.target || WK.sites[WK.target].done){ WK.noWay = 0; return; }
      // a place was chosen but no road leads there from here: the jam is let go, and in the worst case he is taken to the place, so that the day never stops
      WK.noWay = (WK.noWay || 0) + dt; if(WK.noWay > 1.5 && (WK.jam || WK.avoid)){ clearJam(); WK.avoid = null; WK.noWay = 0; } else if(WK.noWay > 3){ WK.noWay = 0; const id = WK.target; carTo(id); snapCam(); arrive(WK.sites[id]); }
      return; }
    WK.noWay = 0;
    const [x0, z0] = pathAt(ap, ap.s), [x1, z1] = pathAt(ap, ap.s + .3), [xa, za] = pathAt(ap, ap.s + .6), [xb, zb] = pathAt(ap, ap.s + 1.3);
    const hd = Math.atan2(x1 - x0, z1 - z0); let tr = Math.atan2(xb - xa, zb - za) - hd; tr = Math.abs(Math.atan2(Math.sin(tr), Math.cos(tr)));
    const remain = ap.L - ap.s; let want = Math.min(2.0 - Math.min(1.4, tr * 1.5), .3 + remain * .9) * (weather.kind === "snow" ? .72 : weather.kind === "rain" || weather.kind === "fog" ? .85 : 1);
    const fx = Math.sin(hd), fz = Math.cos(hd);
    const hx = car.position.x + fx * .45, hz = car.position.z + fz * .45;
    for(const c of traffic){ const q = c.g.position, ox = q.x - car.position.x, oz = q.z - car.position.z, al = ox * fx + oz * fz, lat = Math.abs(-ox * fz + oz * fx); const par = Math.sin(c.g.rotation.y) * fx + Math.cos(c.g.rotation.y) * fz > .5;
      const [oL, oW] = c.g.userData.dim; if((al > 0 && al < .66 + oL / 2 + WK.v * WK.v / 8 && lat < oW / 2 + .15 && par) || (al > 0 && c.v > .15 && boxes(boxAt(hx, hz, hd, .36, .3), boxAt(q.x, q.z, c.g.rotation.y, oL, oW)))){ want = 0; break; } }
    if(want > 0) for(const o of obstacles("cars")){ const ox = o.x - car.position.x, oz = o.z - car.position.z, al = ox * fx + oz * fz, lat = Math.abs(-ox * fz + oz * fx); if(al > 0 && al < .85 && lat < .25){ want = 0; break; } }
    for(const L of LIGHTS){ const ox = L.x - car.position.x, oz = L.z - car.position.z, al = ox * fx + oz * fz, lat = Math.abs(-ox * fz + oz * fx); if(al > MAIN + .85 && al < STOP_AT + .3 + WK.v * WK.v / 7 + .04 && lat < MAIN && lightState(L, t)[Math.abs(fx) > .5 ? "x" : "z"] !== "g") want = 0; }
    WK.v += Math.max(-3.5 * dt, Math.min(1.6 * dt, want - WK.v));
    ap.s = Math.min(ap.L, ap.s + Math.max(0, WK.v) * dt);
    const [px, pz] = pathAt(ap, ap.s), [qx, qz] = pathAt(ap, ap.s + .3);
    car.position.x = px; car.position.z = pz; 
    if(Math.hypot(qx - px, qz - pz) > 1e-3){ let dr = Math.atan2(qx - px, qz - pz) - car.rotation.y; dr = Math.atan2(Math.sin(dr), Math.cos(dr)); car.rotation.y += dr * Math.min(1, dt * 7); }
    if((WK.zoneT -= dt) <= 0){ WK.zoneT = .4; const m = mahallaAt(px, pz); const id = m ? m.id : null; if(id !== WK.zone){ WK.zone = id; if(WK.cb.onZone) WK.cb.onZone(m); } }
    if(WK.jam && !WK.jam.hit && WK.jam.cars.some(g => Math.hypot(g.position.x - px, g.position.z - pz) < 1.0)){ WK.jam.hit = true; WK.v = 0; if(WK.cb.onJam) WK.cb.onJam(); return; }
    if(WK.cb.onTick) WK.cb.onTick(dt, WK.v);
    if(remain < .1){ const s0 = WK.sites[ap.id]; WK.ap = null; WK.v = 0; if(s0 && !s0.done) arrive(s0); }
  }
  function walkStop(){
    WK.on = false; while(walkG.children.length) walkG.remove(walkG.children[0]); clearJam(); dropBus(WK.busC); while(busGone.length) dropBus(busGone[0]);
    WK.sites = {}; WK.me = WK.fol = WK.car = WK.ring = null; WK.seq = null; gpsMesh.count = 0; controls.enabled = !view;
  }
  // ---------- car physics ----------
  function poseOk(x, z, ry){
    const [fx, fz] = fwd(ry), [rx, rz] = rightOf(ry);
    for(const [a, b] of [[.27, .12], [.27, -.12], [-.27, .12], [-.27, -.12]]){ const cx = x + fx * a + rx * b, cz = z + fz * a + rz * b; if(!onRoad(cx, cz, -.05) || crossesBarrier(x, z, cx, cz)) return false; }
    return true;
  }
  function obstacles(skip){
    const out = [];
    if(skip !== "cars") for(const c of traffic) if(c !== skip) out.push(c.g.position);
    if(WK.jam) for(const g of WK.jam.cars) out.push(g.position);
    if(skip !== "player") for(const p of peds) out.push(p.g.position);
    return out;
  }
  // what the car would touch at this pose: another car, a jam or a person on the road (depth > 0 = overlap)
  function contact(x, z, ry){
    const [fx, fz] = fwd(ry); let best = null;
    const take = (h, d) => { if(d > 0 && (!best || d > best.d)) best = { ...h, d }; };
    const A = boxAt(x, z, ry, .6, .24); for(const g of bodies()){ const o = g.position; if(Math.abs(o.x - x) > 1.3 || Math.abs(o.z - z) > 1.3) continue; const [oL, oW] = g.userData.dim; take({ kind: "car", o }, depth(A, boxAt(o.x, o.z, g.rotation.y, oL, oW))); }
    if(WK.jam){ const J = WK.jam; for(const k of [.27, -.27]){ const px = x + fx * k - J.x, pz = z + fz * k - J.z; const al = px * J.ux + pz * J.uz, lat = Math.abs(-px * J.uz + pz * J.ux); if(lat < MAIN) take({ kind: "car", o: J.cars[0].position }, Math.min(al + .35, J.len + .35 - al)); } }
    for(const p of peds) if(!p.down) for(const k of [.15, -.1]) take({ kind: "ped", p }, .16 - Math.hypot(p.g.position.x - (x + fx * k), p.g.position.z - (z + fz * k)));
    return best;
  }
  // a move is blocked only if it goes deeper into something than the car is now
  function hits(x, z, ry){
    const h = contact(x, z, ry); if(!h) return null;
    const now = contact(WK.car.position.x, WK.car.position.z, WK.car.rotation.y);
    return now && h.d <= now.d + 1e-4 ? null : h;
  }
  function autoCtl(){
    const car = WK.car, P = WK.gpsPts; if(!P) return { steer: 0, gas: 0, brake: 1 };
    // nearest segment of the path, then a point .7 further along it
    let bi = 0, bd = 1e9;
    for(let i = 1; i < P.length; i++){ const [ax, az] = P[i - 1], [bx, bz] = P[i]; const L = Math.hypot(bx - ax, bz - az) || 1e-6; let u = ((car.position.x - ax) * (bx - ax) + (car.position.z - az) * (bz - az)) / (L * L); u = Math.max(0, Math.min(1, u)); const d = Math.hypot(ax + (bx - ax) * u - car.position.x, az + (bz - az) * u - car.position.z); if(d < bd){ bd = d; bi = i; WK.pathU = u; } }
    let need = .75, i = bi, px = P[bi - 1][0] + (P[bi][0] - P[bi - 1][0]) * WK.pathU, pz = P[bi - 1][1] + (P[bi][1] - P[bi - 1][1]) * WK.pathU, T = P[P.length - 1];
    while(i < P.length){ const L = Math.hypot(P[i][0] - px, P[i][1] - pz); if(L >= need){ T = [px + (P[i][0] - px) * need / L, pz + (P[i][1] - pz) * need / L]; break; } need -= L; px = P[i][0]; pz = P[i][1]; i++; }
    const end = P[P.length - 1], dEnd = Math.hypot(end[0] - car.position.x, end[1] - car.position.z);
    let dr = Math.atan2(T[0] - car.position.x, T[1] - car.position.z) - car.rotation.y; dr = Math.atan2(Math.sin(dr), Math.cos(dr));
    const [fx, fz] = fwd(car.rotation.y); let stop = false;
    for(const o of obstacles(null)){ const ox = o.x - car.position.x, oz = o.z - car.position.z; const al = ox * fx + oz * fz, lat = Math.abs(-ox * fz + oz * fx); if(al > 0 && ((al < .8 && lat < .26) || Math.hypot(ox, oz) < .5)) stop = true; }
    // waiting too long behind something that does not move: back up a little and go round
    WK.waitT = stop && WK.v < .05 ? (WK.waitT || 0) + 1 / 30 : 0; if(WK.waitT > 4){ WK.waitT = 0; WK.revT = .7; }
    for(const L of LIGHTS){ const ox = L.x - car.position.x, oz = L.z - car.position.z; const al = ox * fx + oz * fz; if(al > MAIN + .85 && al < STOP_AT + .35 + WK.v * WK.v / 7 && Math.abs(-ox * fz + oz * fx) < MAIN && lightState(L, t)[Math.abs(fx) > .5 ? "x" : "z"] !== "g") stop = true; }
    if(WK.revT > 0){ WK.revT -= 1 / 30; return { steer: Math.sign(dr), gas: 0, brake: 1 }; }
    if(Math.abs(dr) > 1.0){ if(WK.v === 0 && WK.prevGas){ WK.stuck += 1 / 30; if(WK.stuck > .25){ WK.stuck = 0; WK.revT = .6; } } WK.prevGas = true; return { steer: -Math.sign(dr), gas: WK.v < .45 && !stop ? 1 : 0, brake: stop ? 1 : 0 }; }
    WK.prevGas = false;
    return { steer: Math.max(-1, Math.min(1, -dr * 2.4)), gas: !stop && dEnd > .6 && WK.v < (dEnd < 2 ? .5 : Math.abs(dr) > .4 ? .8 : 1.7) ? 1 : 0, brake: stop || (dEnd < 1.1 && WK.v > .2) || (Math.abs(dr) > .5 && WK.v > 1) ? 1 : 0 };
  }
  function drive(dt, t){
    if(WK.crashT > 0) WK.crashT -= dt;
    const car = WK.car; const c = WK.auto ? autoCtl() : WK.ctl; let v = WK.v;
    // snow and rain: weaker grip, longer braking
    const grip = weather.kind === "snow" ? .5 : weather.kind === "rain" ? .75 : 1;
    if(c.gas) v += (v < 0 ? 3.2 : 1.4) * dt * (grip < 1 ? .8 : 1);
    if(c.brake){ if(v > .04) v -= 3.8 * dt * grip; else if(!WK.auto || v > -.3) v = Math.max(-.6, v - 1.0 * dt); }
    if(!c.gas && !c.brake){ const f = .7 * dt; v = Math.abs(v) <= f ? 0 : v - Math.sign(v) * f; }
    v = Math.max(-.6, Math.min(VMAX, v));
    let ry = car.rotation.y - c.steer * Math.min(1, Math.abs(v) / .45) * 2.1 * (grip < 1 ? .85 : 1) * Math.sign(v) * dt;
    if(Math.abs(v) > .001){
      // try the move; at a kerb or the barrier, glance along it instead of stopping dead
      let moved = false, hit = null;
      for(const [dr, k] of [[0, 1], [.07, .7], [-.07, .7], [.16, .4], [-.16, .4]]){
        const r2 = ry + dr * Math.sign(v || 1), [gx, gz] = fwd(r2), x2 = car.position.x + gx * v * dt * k, z2 = car.position.z + gz * v * dt * k;
        if(!poseOk(x2, z2, r2)) continue;
        const h = hits(x2, z2, r2); if(h){ hit = hit || h; continue; }
        car.position.x = x2; car.position.z = z2; car.rotation.y = r2; if(dr) v *= .9; moved = true; break;
      }
      if(!moved){
        if(hit && WK.cb.onCrash && Math.abs(v) > .12 && !(WK.crashT > 0)){ WK.crashT = 2; crashFx(hit, Math.abs(v)); WK.v = 0; WK.cb.onCrash({ kind: hit.kind, speed: Math.abs(v) * 24 }); return; }
        if(Math.abs(v) > .9) WK.bump = .25; v = 0;
      }
    }
    WK.v = v;
    // red light: entering a crossing while the own direction is red
    for(const L of LIGHTS){
      const inside = Math.abs(car.position.x - L.x) < MAIN + .05 && Math.abs(car.position.z - L.z) < MAIN + .05;
      if(inside && !WK.inBox.has(L)){ WK.inBox.add(L); const ax = Math.abs(Math.sin(car.rotation.y)) > Math.abs(Math.cos(car.rotation.y)) ? "x" : "z"; if(lightState(L, t)[ax] === "r" && Math.abs(v) > .15 && !WK.auto && WK.cb.onRed) WK.cb.onRed(L); }
      else if(!inside) WK.inBox.delete(L);
    }
    // mahalla names on the way
    if((WK.zoneT -= dt) <= 0){ WK.zoneT = .4; const m = mahallaAt(car.position.x, car.position.z); const id = m ? m.id : null; if(id !== WK.zone){ WK.zone = id; if(WK.cb.onZone) WK.cb.onZone(m); } }
    // traffic jam ahead
    if(WK.jam && !WK.jam.hit && WK.jam.cars.some(g => Math.hypot(g.position.x - car.position.x, g.position.z - car.position.z) < .8)){ WK.jam.hit = true; WK.v = 0; if(WK.cb.onJam) WK.cb.onJam(); return; }
    // arrived: the car stops next to a place, on its side of the road
    for(const s0 of Object.values(WK.sites)){
      if(s0.done) continue; const d = Math.hypot(s0.park.x - car.position.x, s0.park.z - car.position.z);
      if(d < .72 && Math.abs(v) < .3 && !crossesBarrier(car.position.x, car.position.z, s0.park.x, s0.park.z)){ arrive(s0); return; }
      if(d < 2.4 && Math.abs(v) >= .3 && (WK.nearT -= dt) <= 0){ WK.nearT = 1.2; if(WK.cb.onNear) WK.cb.onNear(s0.id); }
    }
    if(WK.cb.onTick) WK.cb.onTick(dt, v);
  }
  // a crash is felt: hard shake, the other car stops with its hazard lights, a person falls
  function crashFx(hit, sp){
    WK.bump = Math.min(.8, .3 + sp * .25); WK.shakeK = Math.min(.07, .018 + sp * .025);
    if(hit.kind === "car" && !WK.auto && sp > .5){ const c = traffic.find(q => q.g.position === hit.o); if(c){ c.ghost = 0; c.hold = 8; } }
    if(hit.kind === "ped" && sp > .3){ const p = hit.p; p.down = true; p.g.rotation.x = -Math.PI / 2; p.g.position.y = .02; p.g.userData.anim = "idle"; }
  }
  function arrive(s0){
    WK.v = 0; WK.lock = true; WK.goal = s0; WK.side = aside(s0);
    // on a narrow street the car may come from either way: it stops at the place's kerb facing the way it came
    let to = s0.park; const [fx, fz] = fwd(WK.car.rotation.y);
    if(Math.sin(to.ry) * fx + Math.cos(to.ry) * fz < 0) to = { ...to, ry: to.ry + Math.PI };
    const steps = [{ k: "park", to, dur: .7 }];
    if(s0.lot) steps.push({ k: "park", to: s0.lot, dur: 1.1 });
    runSeq([...steps, { k: "exit", toward: [s0.x, s0.z] }, { k: "walk", pts: [V3(s0.x, s0.z)] }, { k: "face", to: s0.npc }]).then(() => { if(WK.cb.onArrive) WK.cb.onArrive(s0.id); });
  }
  // ---------- scripted moves ----------
  function runSeq(steps){ return new Promise(res => { WK.seq = { steps: [...steps, { k: "fn", f: res }] }; }); }
  function seqStep(dt){
    const S0 = WK.seq; const st = S0.steps[0]; const car = WK.car, me = WK.me;
    if(!st){ WK.seq = null; return; }
    const next = () => { S0.steps.shift(); if(!S0.steps.length) WK.seq = null; };
    if(st.k === "park"){
      if(!st.from) st.from = { x: car.position.x, z: car.position.z, ry: car.rotation.y }, st.t = 0;
      st.t += dt; const k = Math.min(1, st.t / st.dur), e = ease(k); let dr = st.to.ry - st.from.ry; dr = Math.atan2(Math.sin(dr), Math.cos(dr));
      car.position.x = st.from.x + (st.to.x - st.from.x) * e; car.position.z = st.from.z + (st.to.z - st.from.z) * e; car.rotation.y = st.from.ry + dr * e;
      if(k >= 1) next();
    } else if(st.k === "exit"){
      WK.inCar = false; let [rx, rz] = rightOf(car.rotation.y); const [fx, fz] = fwd(car.rotation.y);
      if(st.toward && (st.toward[0] - car.position.x) * rx + (st.toward[1] - car.position.z) * rz < 0){ rx = -rx; rz = -rz; } WK.exitSide = [rx, rz];
      me.position.set(car.position.x + rx * .19 + fx * .04, 0, car.position.z + rz * .19 + fz * .04); me.visible = true; me.rotation.y = Math.atan2(rx, rz);
      if(WK.fol){ WK.fol.position.set(car.position.x + rx * .19 - fx * .12, 0, car.position.z + rz * .19 - fz * .12); WK.fol.visible = true; }
      next();
    } else if(st.k === "enter"){ WK.inCar = true; me.visible = false; if(WK.fol) WK.fol.visible = false; next(); }
    else if(st.k === "walk"){
      if(!st.pts.length){ me.userData.anim = "idle"; next(); return; }
      me.userData.anim = "walk"; const [d, done] = moveTo(me, st.pts[0], (st.speed || .3) * dt, dt * 10);
      if(done){ st.pts.shift(); if(!st.pts.length){ me.userData.anim = "idle"; next(); } }
    } else if(st.k === "face"){ if(st.to) me.rotation.y = Math.atan2(st.to[0] - me.position.x, st.to[1] - me.position.z); next(); }
    else if(st.k === "wait"){ st.t = (st.t ?? st.dur) - dt; if(st.t <= 0) next(); }
    else if(st.k === "bus"){
      const c = WK.busC; if(!c){ next(); return; }
      if(!st.on){ st.on = true; c.at = null; c.goal = st.stop; }
      if(st.carry){ me.position.copy(c.g.position); if(WK.fol) WK.fol.position.copy(c.g.position); }
      if(c.at === st.stop) next();
    } else if(st.k === "fn"){ next(); st.f(); }
  }
  const wtmp = new THREE.Vector3();
  function moveTo(obj, tg, sp, turn){
    wtmp.set(tg.x - obj.position.x, 0, tg.z - obj.position.z); const d = wtmp.length();
    if(d <= sp){ obj.position.x = tg.x; obj.position.z = tg.z; return [d, true]; }
    wtmp.multiplyScalar(1 / d); obj.position.addScaledVector(wtmp, sp);
    if(turn){ const want = Math.atan2(wtmp.x, wtmp.z); let dy = want - obj.rotation.y; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); obj.rotation.y += dy * Math.min(1, turn); }
    return [sp, false];
  }
  // walls round the yards, in units, sorted by squares of 8: they are not in the map of the town (shxarita.js), so they are checked here
  const YARD = new Map(); for(const h of HOVLI) for(const w of h.w){ const q = w.slice(0, 4).map(v => v / K), x0 = Math.min(q[0], q[2]), x1 = Math.max(q[0], q[2]), z0 = Math.min(q[1], q[3]), z1 = Math.max(q[1], q[3]); for(let i = Math.floor(x0 / 8); i <= Math.floor(x1 / 8); i++) for(let j = Math.floor(z0 / 8); j <= Math.floor(z1 / 8); j++){ const k = i + "," + j; if(!YARD.has(k)) YARD.set(k, []); YARD.get(k).push(q); } }
  const inWall = (x, z) => M.inB(x * K, z * K) >= 0 || sites.inside(x * K, z * K);
  /** can one walk straight from a to b: through no house, no wall, no new building */
  const free = (a, b) => {
    const L = Math.hypot(b.x - a.x, b.z - a.z), n = Math.max(1, Math.ceil(L / .05)), seen = new Set(); for(let k = 0; k <= n; k++){ const x = a.x + (b.x - a.x) * k / n, z = a.z + (b.z - a.z) * k / n; if(inWall(x, z)) return false; seen.add(Math.floor(x / 8) + "," + Math.floor(z / 8)); }
    const dx = b.x - a.x, dz = b.z - a.z; for(const c of seen) for(const [x0, z0, x1, z1] of YARD.get(c) || []){ const ex = x1 - x0, ez = z1 - z0, q = dx * ez - dz * ex; if(Math.abs(q) < 1e-9) continue; const u = ((x0 - a.x) * ez - (z0 - a.z) * ex) / q, v = ((x0 - a.x) * dz - (z0 - a.z) * dx) / q; if(u >= 0 && u <= 1 && v >= 0 && v <= 1) return false; }
    return true;
  };
  /** the nearest place on foot that is not in a wall: towards the road */
  function beside(x, z){ if(!inWall(x, z) && M.wallD(x * K, z * K, 1) >= .5) return [x, z]; const r = nearestRoad(x, z), dx = r.fx - x, dz = r.fz - z, L = Math.hypot(dx, dz) || 1; for(let s = .03; s < L; s += .03){ const a = x + dx / L * s, b = z + dz / L * s; if(!inWall(a, b) && M.wallD(a * K, b * K, 1) >= .5) return [a, b]; } return [x, z]; }
  /** a path along the roads led round the houses that stand close to the pavement */
  function mend(x0, z0, pts){
    const out = []; let px = x0, pz = z0; for(const q of pts){ const L = Math.hypot(q.x - px, q.z - pz), n = Math.ceil(L / .15); let was = false; for(let k = 1; k <= n; k++){ const x = px + (q.x - px) * k / n, z = pz + (q.z - pz) * k / n, [a, b] = beside(x, z), off = Math.hypot(a - x, b - z) > .02; if(k === n || off || was) out.push(V3(a, b)); was = off; } px = q.x; pz = q.z; } return out;
  }
  // a walking path along the roads, on the pavement to the right of the way
  function footPath(x0, z0, x1, z1){
    const r = route(x0, z0, x1, z1); if(!r) return [V3(x1, z1)];
    const P = r.nodes.map(i => GRAPH[i]); const out = [];
    for(let i = 0; i < P.length; i++){
      const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)]; const dx = b.x - a.x, dz = b.z - a.z, L = Math.hypot(dx, dz) || 1;
      const off = P[i].main ? WALK : .75; out.push(V3(P[i].x - dz / L * off, P[i].z + dx / L * off));
    }
    out.push(V3(x1, z1));
    // drop points that make the walker step back (the nearest road node can lie behind him or past the place)
    const D0 = Math.hypot(x1 - x0, z1 - z0);
    while(out.length > 1 && out[0].distanceTo(V3(x1, z1)) > D0 + .05 && free({ x: x0, z: z0 }, out[1])) out.shift();
    while(out.length > 2 && free(out[out.length - 3], out[out.length - 1]) && Math.hypot(out[out.length - 2].x - x1, out[out.length - 2].z - z1) > Math.hypot(out[out.length - 3].x - x1, out[out.length - 3].z - z1)) out.splice(out.length - 2, 1);
    return mend(x0, z0, out);
  }
  /** where the assistant stands while he talks: beside or a step behind him, not in a wall, a lamp, a tree or his car */
  const BEHIND_HIM = [-.11, -.11];
  function aside(s0){
    if(!s0.npc) return BEHIND_HIM;
    const L = Math.hypot(s0.npc[0] - s0.x, s0.npc[1] - s0.z) || 1, dx = (s0.npc[0] - s0.x) / L, dz = (s0.npc[1] - s0.z) / L, q = s0.park, c = q && Math.cos(q.ry), s = q && Math.sin(q.ry);
    for(const [f, k] of [[-.04, .15], [-.04, -.15], [-.1, .11], [-.1, -.11], [.03, .18], [.03, -.18]]){ const a = dx * f - dz * k, b = dz * f + dx * k, x = s0.x + a, z = s0.z + b, X = q ? x - q.x : 9, Z = q ? z - q.z : 9; if(free1(x, z, .25) && !(q && Math.abs(X * c - Z * s) < .165 && Math.abs(X * s + Z * c) < .35)) return [a, b]; }
    return BEHIND_HIM;
  }
  /** the assistant has something to say herself: she walks round him to where the one who speaks stands (id: of the site); without id she follows him again */
  function speaker(id){
    WK.folWay = null; delete actors.nodira; const s0 = id && WK.sites[id], F = WK.fol; if(!s0 || !F) return; actors.nodira = F;
    const [nx, nz] = s0.npc, L = Math.hypot(nx - s0.x, nz - s0.z) || 1, dx = (nx - s0.x) / L, dz = (nz - s0.z) / L, e = Math.sign((F.position.x - s0.x) * -dz + (F.position.z - s0.z) * dx) || 1, at = (f, k) => [s0.x + dx * f - dz * k, s0.z + dz * f + dx * k];
    const k = [e, -e].find(q => free1(...at(0, q * .15), .2) && free1(...at(.12, q * .13), .2)) || e; WK.folWay = [at(0, k * .15), at(.12, k * .13), [nx, nz]];
  }
  function backToCar(){
    WK.goal = null; WK.side = BEHIND_HIM; if(WK.inCar) return Promise.resolve();
    const car = WK.car; let [rx, rz] = rightOf(car.rotation.y); const me = WK.me;
    if((me.position.x - car.position.x) * rx + (me.position.z - car.position.z) * rz < 0){ rx = -rx; rz = -rz; }
    return runSeq([{ k: "walk", pts: [V3(car.position.x + rx * .22, car.position.z + rz * .22)] }, { k: "enter" }]).then(() => { WK.lock = false; WK.v = 0; WK.ap = null; });
  }
  function carTo(id){ const s0 = WK.sites[id]; if(!s0) return; WK.car.position.set(s0.park.x, 0, s0.park.z); WK.car.rotation.y = s0.park.ry; WK.v = 0; WK.ap = null; }
  // ---------- traffic jam on the way and the bus ----------
  function placeJam(id){
    const s0 = WK.sites[id]; if(!s0 || WK.jam) return false; const car = WK.car;
    const r = driveRoute({ x: car.position.x, z: car.position.z, ry: car.rotation.y }, s0.park); if(!r) return false;
    const P = r.nodes.map(i => GRAPH[i]); let acc = Math.hypot(P[0] ? P[0].x - car.position.x : 0, P[0] ? P[0].z - car.position.z : 0), k = -1;
    for(let i = 1; i < P.length - 3; i++){
      acc += Math.hypot(P[i].x - P[i - 1].x, P[i].z - P[i - 1].z);
      const rest = r.len - acc;
      if(acc >= 3.2 && rest > 2.5 && P[i].main && P[i + 1].main && P[i + 2].main && !LIGHTS.some(L => Math.hypot(L.x - P[i].x, L.z - P[i].z) < 2)){ k = i; break; }
    }
    if(k < 0) return false;
    const dx = P[k + 1].x - P[k].x, dz = P[k + 1].z - P[k].z, L = Math.hypot(dx, dz), ux = dx / L, uz = dz / L, rx = -uz, rz = ux;
    const cars = [];
    for(let j = 0; j < 6; j++) for(const side of [1, -1]){
      if(j === 5 && side < 0) continue;
      const g = makeVehicle(carMix(urb(P[k].x, P[k].z), R()), R());
      g.position.set(P[k].x + ux * j * .68 + rx * CAR_LANE * side + (R() - .5) * .04, 0, P[k].z + uz * j * .68 + rz * CAR_LANE * side); g.rotation.y = Math.atan2(ux * side, uz * side) + (R() - .5) * .08; dyn.add(g); cars.push(g);
    }
    const nodes = new Set(); GRAPH.forEach((n, i) => { if(Math.hypot(n.x - P[k].x - ux * 1.7, n.z - P[k].z - uz * 1.7) < 2.6) nodes.add(i); });
    WK.jam = { cars, hit: false, x: P[k].x, z: P[k].z, ux, uz, len: 3.4, nodes };
    return true;
  }
  function clearJam(){ if(WK.jam){ WK.jam.cars.forEach(g => dyn.remove(g)); WK.jam = null; WK.avoid = null; } }
  // another way round the jam: from where he stands if the road allows it; if not (the barrier in the middle of the avenue), from the last side street behind him
  function wayRound(){
    const s0 = WK.sites[WK.target], car = WK.car; if(!s0 || !WK.jam) return null; const av = WK.jam.nodes, here = { x: car.position.x, z: car.position.z, ry: car.rotation.y };
    const direct = driveRoute(here, s0.park, av); if(direct) return { len: direct.len, pose: null, back: 0 };
    const [fx, fz] = fwd(here.ry); let best = null;
    GRAPH.forEach((n, u) => {
      if(av.has(u)) return; const ox = n.x - here.x, oz = n.z - here.z, al = ox * fx + oz * fz, lat = Math.abs(-ox * fz + oz * fx); if(al > -.3 || al < -11 || lat > .9) return;
      for(const v of n.adj){ if(av.has(v)) continue; const m = GRAPH[v], dx = m.x - n.x, dz = m.z - n.z, L = Math.hypot(dx, dz); if(L < .8) continue; const ux = dx / L, uz = dz / L; if(Math.abs(ux * fx + uz * fz) > .5) continue;
        const off = m.main && n.main ? CAR_LANE : .19, d = Math.min(1.5, L * .6), pose = { x: n.x + ux * d - uz * off, z: n.z + uz * d + ux * off, ry: Math.atan2(ux, uz) }, r = driveRoute(pose, s0.park, av); if(!r) continue;
        const c = r.len - al * 1.2; if(!best || c < best.c) best = { c, len: r.len, pose, back: -al }; }
    });
    return best;
  }
  /** false: there is no other way (the answer is then not offered) */
  const canDetour = () => wayRound();
  function detour(){ const w = wayRound(); if(WK.jam){ WK.avoid = WK.jam.nodes; WK.jam.hit = true; } if(w && w.pose){ for(const o of traffic) if(Math.hypot(o.g.position.x - w.pose.x, o.g.position.z - w.pose.z) < 1.3) place(o, true); WK.car.position.set(w.pose.x, 0, w.pose.z); WK.car.rotation.y = w.pose.ry; snapCam(); } else if(!w) clearJam(); WK.v = 0; computeGps(); WK.ap = null; WK.lock = false; return w; }
  // ride the bus on its own lane past the jam, all the way to the place; the bus stops next to it
  const LANE_NODES = new Set(GRAPH.map((n, i) => n.main ? -1 : i).filter(i => i >= 0));
  function takeBus(id){
    const s0 = WK.sites[id]; const car = WK.car, me = WK.me; WK.side = aside(s0);
    const from = WK.inCar ? car.position.clone() : me.position.clone();
    const byDist = (x, z) => STOPS.map((b, i) => ({ b, i, d: Math.hypot(b.x - x, b.z - z) })).sort((a, c) => a.d - c.d);
    const S1 = (byDist(from.x, from.z).find(o => !crossesBarrier(from.x, from.z, o.b.x, o.b.z)) || { b: STOPS[0] }).b;
    let S2 = null, rr = null;
    // prefer a stop on the same side of its road as the place (no crossing the road on foot)
    const sameSide = b => (s0.x - (b.x - b.nx * (MAIN + .22))) * b.nx + (s0.z - (b.z - b.nz * (MAIN + .22))) * b.nz > 0;
    for(const e of byDist(s0.x, s0.z).slice(0, 10).sort((a, c) => (a.d + (sameSide(a.b) ? 0 : 4)) - (c.d + (sameSide(c.b) ? 0 : 4)))){
      if(Math.hypot(e.b.x - S1.x, e.b.z - S1.z) < 2) continue;
      const r = driveRoute({ x: S1.bx, z: S1.bz, ry: S1.bry }, { x: e.b.bx, z: e.b.bz, ry: e.b.bry, road: e.b.road }, LANE_NODES, 80); // a bus goes round the block rather than turning back on the road
      const N = r && r.nodes; if(N && WK.jam && N.some((n, i) => i > 1 && N[i - 2] === n && WK.jam.nodes.has(N[i - 1]))) continue; // no turning back in the middle of the jam
      if(r){ S2 = e.b; rr = r; break; }
    }
    // the place is near this stop anyway: just walk
    if(!S2 || Math.hypot(S1.x - s0.x, S1.z - s0.z) < Math.hypot(S2.x - s0.x, S2.z - s0.z) + 2){ const w = walkOn(id); return { len: 0, walk: w.len, wait: 0, done: w.done }; }
    // the line of this bus: it comes along the main roads, takes the hokim from stop to stop and drives on in ordinary traffic
    const N1 = stopNodes(S1), N2 = stopNodes(S2), mid = rr.nodes.length ? [...rr.nodes] : nodesAlong(S1, S2); if(mid[0] !== N1.ahead) mid.unshift(N1.ahead); if(mid.length > 1 || N1.ahead !== N2.behind){ if(mid[mid.length - 1] !== N2.behind) mid.push(N2.behind); }
    const line = [...trailTo(N1.behind, N1.ahead, 9), ...mid, N2.ahead]; const len = rr.len;
    const front = b => [b.x - b.nx * .11, b.z - b.nz * .11]; // before the shelter, not inside its glass
    const toStop = footPath(from.x, from.z, ...front(S1));
    const ax2 = Math.sin(S2.bry), az2 = Math.cos(S2.bry), along = (s0.x - S2.x) * ax2 + (s0.z - S2.z) * az2;
    const [k2x, k2z] = front(S2), kerb = V3(k2x + ax2 * along, k2z + az2 * along);
    // straight along the pavement and then to the place, unless a house stands in between
    const straight = Math.hypot(S2.x - s0.x, S2.z - s0.z) < 12 && free(S2, kerb) && free(kerb, s0) && !crossesBarrier(S2.x, S2.z, kerb.x, kerb.z) && !crossesBarrier(kerb.x, kerb.z, s0.x, s0.z);
    const fromStop = straight ? (Math.abs(along) > .35 ? [kerb, V3(s0.x, s0.z)] : [V3(s0.x, s0.z)]) : footPath(S2.x, S2.z, s0.x, s0.z);
    const pl = pts => { let l = 0; for(let i = 1; i < pts.length; i++) l += pts[i].distanceTo(pts[i - 1]); return l; };
        const steps = []; if(WK.inCar) steps.push({ k: "exit" });
    steps.push(
      { k: "walk", pts: toStop, speed: .95 }, { k: "face", to: [S1.x - S1.nx, S1.z - S1.nz] }, { k: "wait", dur: 1.2 },
      { k: "fn", f: () => { car.position.set(9e3, 0, 9e3); WK.busC = lineBus(line); WK.bus = WK.busC.g; } },
      { k: "bus", stop: S1 }, { k: "wait", dur: .5 },
      { k: "fn", f: () => { me.visible = false; if(WK.fol) WK.fol.visible = false; } },
      { k: "bus", stop: S2, carry: true }, { k: "wait", dur: .5 },
      // off at the stop together with a few others; the bus drives on along its lane
      { k: "fn", f: () => { me.position.set(k2x, 0, k2z); me.visible = true; if(WK.fol){ WK.fol.position.set(k2x - ax2 * .12, 0, k2z - az2 * .12); WK.fol.visible = true; }
        const c = WK.busC; WK.bus = WK.busC = null; c.vmax = 1.05; busGone.push(c); } },
      { k: "wait", dur: .6 }, { k: "walk", pts: fromStop, speed: .95 }, { k: "face", to: s0.npc }
    );
    return { len, walk: pl(toStop) + pl(fromStop), wait: 6, done: runSeq(steps) };
  }
  const busGone = [];
  // the ride never hangs: a bus that has stood for long (no red light lasts so) or has lost its stop is put on its lane shortly before the stop
  function toStop(c){
    const b = c.goal, N = stopNodes(b), L = c.line, dx = Math.sin(b.bry), dz = Math.cos(b.bry), x = b.bx - dx * .9, z = b.bz - dz * .9; let i = -1; for(let k = 1; k < L.length; k++) if(L[k] === N.ahead && L[k - 1] === N.behind) i = k;
    c.from = N.behind; c.next = N.ahead; c.route = i >= 0 ? L.slice(i + 1) : []; c.off = c.offT = BUS_LANE; c.overT = 0; c.still = c.wait = c.v = 0; c.claim = undefined; c.halt = null; planSeg(c);
    for(const o of traffic) if(o !== c && Math.hypot(o.g.position.x - x, o.g.position.z - z) < 1.7) place(o, true); c.g.position.set(x, 0, z); c.g.rotation.y = b.bry; if(WK.busC === c) snapCam();
  }
  function dropBus(c){ if(!c) return; dyn.remove(c.g); let i = traffic.indexOf(c); if(i >= 0) traffic.splice(i, 1); i = busGone.indexOf(c); if(i >= 0) busGone.splice(i, 1); if(WK.busC === c) WK.bus = WK.busC = null; }
  // main-road nodes that lead to node n (the bus goes on to node "to"), about len long, straight where possible
  function trailTo(n, to, len){
    const out = [n]; let a = to, b = n, L = 0;
    while(L < len){
      const dx = GRAPH[b].x - GRAPH[a].x, dz = GRAPH[b].z - GRAPH[a].z, l = Math.hypot(dx, dz) || 1; let best = -1, bs = -.5;
      for(const j of GRAPH[b].adj){ if(j === a || !GRAPH[j].main) continue; const ex = GRAPH[j].x - GRAPH[b].x, ez = GRAPH[j].z - GRAPH[b].z, k = (dx * ex + dz * ez) / l / (Math.hypot(ex, ez) || 1); if(k > bs){ bs = k; best = j; } }
      if(best < 0) break; L += Math.hypot(GRAPH[best].x - GRAPH[b].x, GRAPH[best].z - GRAPH[b].z); out.unshift(best); a = b; b = best;
    }
    return out;
  }
  // a city bus that follows the given nodes in ordinary traffic: its own lane, red lights, right of way
  function lineBus(nodes){
    // it appears on a plain stretch, not in the middle of a crossing
    for(let k = 0; k < 7; k++){ const A = GRAPH[nodes[k]]; if(!GRAPH.some((n, i) => JUNC[i] && Math.hypot(n.x - A.x, n.z - A.z) < 2.8)){ nodes = nodes.slice(k); break; } }
    const c = { id: carId++, g: makeVehicle("bus", R()), v: 0, vmax: 2.2, kind: "bus", ride: true, line: nodes, dwell: 0, lastStop: -1, wait: 0, overT: 0, from: nodes[0], next: nodes[1], route: nodes.slice(2), off: BUS_LANE, offT: BUS_LANE };
    planSeg(c); const A = GRAPH[c.from], x = A.x - c.dz * c.off, z = A.z + c.dx * c.off;
    for(const o of traffic) if(Math.hypot(o.g.position.x - x, o.g.position.z - z) < 1.4) place(o, true);
    c.g.position.set(x, 0, z); c.g.rotation.y = Math.atan2(c.dx, c.dz); dyn.add(c.g); traffic.push(c); return c;
  }
  function walkOn(id){
    const s0 = WK.sites[id]; const me = WK.me; const car = WK.car; WK.side = aside(s0);
    const steps = []; if(WK.inCar) steps.push({ k: "exit" });
    const from = WK.inCar ? car.position : me.position; const pts = footPath(from.x, from.z, s0.x, s0.z);
    let len = 0; for(let i = 1; i < pts.length; i++) len += pts[i].distanceTo(pts[i - 1]);
    steps.push({ k: "fn", f: () => { car.position.set(9e3, 0, 9e3); } }, { k: "walk", pts, speed: .95 }, { k: "face", to: s0.npc });
    return { len, done: runSeq(steps) };
  }
  // ---------- per-frame ----------
  const turnTo = (p, x, z, dt) => { const d = Math.atan2(x - p.position.x, z - p.position.z) - p.rotation.y; p.rotation.y += Math.atan2(Math.sin(d), Math.cos(d)) * Math.min(1, dt * 7); };
  function walkStep(dt, t){
    const me = WK.me, car = WK.car; if(!me) return;
    if(WK.seq) seqStep(dt);
    else if(WK.inCar && !WK.lock){ if(WK.auto) chauffeur(dt * 1.6, t); else drive(dt, t); }
    else if(WK.inCar) WK.v = 0;
    if(WK.folWay && WK.fol && !WK.inCar){ const F = WK.fol, q = WK.folWay[0]; if(q){ F.userData.anim = "walk"; if(moveTo(F, { x: q[0], z: q[1] }, .2 * dt, dt * 9)[1]) WK.folWay.shift(); } else { F.userData.anim = "idle"; turnTo(F, me.position.x, me.position.z, dt); } }
    else if(WK.fol && WK.fol.visible && !WK.inCar){ const dx = me.position.x + WK.side[0] - WK.fol.position.x, dz = me.position.z + WK.side[1] - WK.fol.position.z; if(Math.hypot(dx, dz) > .04){ WK.fol.position.x += dx * Math.min(1, dt * 3); WK.fol.position.z += dz * Math.min(1, dt * 3); WK.fol.rotation.y = Math.atan2(dx, dz); WK.fol.userData.anim = "walk"; } else { WK.fol.userData.anim = "idle"; if(WK.goal && WK.goal.npc) turnTo(WK.fol, WK.goal.npc[0], WK.goal.npc[1], dt); } }
    animPerson(me, t, dt); me.position.y = gy(me.position.x, me.position.z); if(WK.fol){ animPerson(WK.fol, t, dt); WK.fol.position.y = gy(WK.fol.position.x, WK.fol.position.z); }
    for(const s0 of Object.values(WK.sites)) if(!s0.done){ s0.sp.position.y = s0.sp.userData.base + Math.sin(t * 3 + s0.x) * .04; s0.sp.visible = !(!WK.inCar && me.visible && Math.hypot(me.position.x - s0.x, me.position.z - s0.z) < .6); } // the sign goes away while he talks there
    for(let i = busGone.length - 1; i >= 0; i--){ const c = busGone[i], q = c.g.position; if(Math.hypot(q.x - me.position.x, q.z - me.position.z) > 16) dropBus(c); }
    if((WK.gpsT -= dt) <= 0 && WK.target && !WK.auto){ WK.gpsT = .7; computeGps(); }
    const aspect = canvas.clientWidth / Math.max(1, canvas.clientHeight); const k = WK.zoom * (aspect < 1 ? 1.5 : 1);
    const focusObj = WK.bus && WK.seq && WK.seq.steps[0] && WK.seq.steps[0].carry ? WK.bus : WK.inCar ? car : me;
    const fp = focusObj.position;
    if(focusObj !== me){
      let dh = focusObj.rotation.y - WK.camHead; dh = Math.atan2(Math.sin(dh), Math.cos(dh)); WK.camHead += dh * Math.min(1, dt * 2.6);
      const [fx, fz] = fwd(WK.camHead); const shake = WK.bump > 0 ? (WK.bump -= dt, Math.sin(t * 60) * (WK.shakeK || .018)) : (WK.shakeK = .018, 0);
      const want = new THREE.Vector3(fp.x - fx * (BEHIND + (len(focusObj) - .6) * .7) * k, (ABOVE + (len(focusObj) - .6) * .2) * k, fp.z - fz * (BEHIND + (len(focusObj) - .6) * .7) * k);
      camera.position.lerp(want, Math.min(1, dt * 4)); camera.position.x += fz * shake; camera.position.y += shake; camera.position.z -= fx * shake; controls.target.lerp(wtmp.set(fp.x + fx * 1.1, .12, fp.z + fz * 1.1), Math.min(1, dt * 5));
      WK.ring.visible = false;
    } else {
      // the side from which houses, fences and trees do not hide the people who talk
      const G = WK.goal && Math.hypot(WK.goal.x - fp.x, WK.goal.z - fp.z) < 1.6 ? WK.goal : Object.values(WK.sites).find(q => !q.done && q.npc && Math.hypot(q.x - fp.x, q.z - fp.z) < 1) || null;
      const E = eye.at(G ? G.x : fp.x, G ? G.z : fp.z, G ? G.npc : null, k, car && car.position.x < 900 ? [car.position.x, car.position.z, car.rotation.y] : null, G && WK.fol && !G.self ? [G.x + WK.side[0], G.z + WK.side[1]] : null, [camera.position.x, camera.position.z]);
      // while they talk the camera is close and looks between the two; on the way it follows him from farther off
      const y = G && G.npc && TALK.includes(E), w = y ? Math.max(0, 1 - Math.hypot(G.x - fp.x, G.z - fp.z) / .5) : 0, cx = fp.x + (y ? (G.x + G.npc[0]) / 2 - fp.x : 0) * w, cz = fp.z + (y ? (G.z + G.npc[1]) / 2 - fp.z : 0) * w, low = canvas.clientHeight < 500 && aspect > 1;
      // their heads come right under the speech (WK.clearTop, pixels), whatever the size of the screen and of the answers below
      const Hp = canvas.clientHeight, zoom = y ? k * (1 + insetCur / Hp) : k; let ty = y ? .14 : low ? .3 : .16; if(y && WK.clearTop) ty = Math.max(.08, Math.min(.42, .231 + (WK.clearTop - (Hp - insetCur) / 2) * .65 * Math.hypot(E[0], E[1] - .14, E[2]) * zoom / (Hp + insetCur)));
      orbit(cx, cz, E, zoom, dt); controls.target.lerp(wtmp.set(cx, ty, cz), Math.min(1, dt * 3)); // on a phone held sideways the people stand a little lower: the speech is above their heads
      WK.ring.visible = true; WK.ring.position.set(fp.x, fp.y + .006, fp.z); WK.ring.scale.setScalar(1 + Math.sin(t * 4) * .08);
    }
    camera.lookAt(controls.target);
  }
  /** the camera goes round him on an arc, not over his head; the way round is the one without houses, and if there is none it rises above the roof */
  function orbit(cx, cz, E, k, dt){
    const wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), x = camera.position.x - cx, z = camera.position.z - cz, a0 = Math.atan2(x, z), r0 = Math.hypot(x, z), a1 = Math.atan2(E[0], E[2]), r1 = Math.hypot(E[0], E[2]) * k, f = Math.min(1, dt * 2.6); let da = wrap(a1 - a0);
    if(WK.arcE !== E){ WK.arcE = E; const houses = d => { let n = 0; for(let i = 1; i < 9; i++){ const a = a0 + d * i / 9, R = r0 + (r1 - r0) * i / 9; if(M.inB((cx + Math.sin(a) * R) * K, (cz + Math.cos(a) * R) * K) >= 0) n++; } return n; }, other = da - Math.sign(da || 1) * Math.PI * 2; WK.arc = houses(da) > houses(other) ? Math.sign(other) : 0; }
    if(WK.arc && Math.sign(da) !== WK.arc && Math.abs(da) > .5) da += WK.arc * Math.PI * 2;
    const a = a0 + Math.sign(da) * Math.min(Math.abs(da) * f, 3.2 * dt), R = r0 + (r1 - r0) * f, px = cx + Math.sin(a) * R, pz = cz + Math.cos(a) * R, b = M.inB(px * K, pz * K), top = b >= 0 ? (M.B.h[b] + (M.B.rh ? M.B.rh[b] : 0) + 1.5) / K : 0, y = E[1] * k;
    camera.position.set(px, camera.position.y + (Math.max(y, top) - camera.position.y) * Math.min(1, dt * (top > y ? 9 : 2.6)), pz);
  }
  // ---------- people crossing the road ----------
  const peds = [];
  function addPed(x0, z0, x1, z1, v){ const g = rainGear(makePerson(personSpec(Math.floor(R() * 99999)), "calm")); g.scale.setScalar(PS); g.position.set(x0, UP, z0); g.rotation.y = Math.atan2(x1 - x0, z1 - z0); g.userData.anim = "walk"; dyn.add(g); peds.push({ g, x1, z1, v, down: false, t: 0 }); }
  let pedT = 0;
  const LP = 2 * (LIGHT_T.green + LIGHT_T.yellow), LH = LIGHT_T.green + LIGHT_T.yellow;
  // seconds of red left for the cars on axis ax at light L
  const redLeft = (L, t, ax) => { const k = ((t + L.off) % LP + LP) % LP; return ax === "x" ? (k >= LH ? LP - k : 0) : (k < LH ? LH - k : 0); };
  function pedStep(dt, t){
    if((pedT -= dt) <= 0){
      pedT = 1.2;
      for(const L of LIGHTS){
        if(R() > .45) continue;
        // people cross a road on its zebra only while its cars have red, and only if the red lasts until they are over
        for(const ax of ["x", "z"]){
          if(redLeft(L, t, ax) < 8.6) continue;
          const side = R() < .5 ? 1 : -1, d = (ZEBRA + (R() - .5) * .3) * side, w = MAIN + .2, dir = R() < .5 ? 1 : -1, v = .28 + R() * .05;
          if(ax === "x") addPed(L.x + d, L.z - w * dir, L.x + d, L.z + w * dir, v);
          else addPed(L.x - w * dir, L.z + d, L.x + w * dir, L.z + d, v);
        }
      }
    }
    for(let i = peds.length - 1; i >= 0; i--){
      const p = peds[i]; p.t += dt;
      if(p.down){ if(p.t > 40){ dyn.remove(p.g); peds.splice(i, 1); } continue; }
      const dx = p.x1 - p.g.position.x, dz = p.z1 - p.g.position.z, d = Math.hypot(dx, dz);
      if(d < .03 || p.t > 30){ dyn.remove(p.g); peds.splice(i, 1); continue; }
      // people wait if a car is right in front of them
      const blocked = WK.car && Math.hypot(WK.car.position.x - p.g.position.x - dx / d * .2, WK.car.position.z - p.g.position.z - dz / d * .2) < .24;
      if(!blocked){ p.g.position.x += dx / d * p.v * dt; p.g.position.z += dz / d * p.v * dt; goRound(p.g); p.g.userData.anim = "walk"; p.g.position.y = gy(p.g.position.x, p.g.position.z); } else p.g.userData.anim = "idle";
      animPerson(p.g, t, dt);
    }
  }
  // people waiting at the stops near the camera; passengers get off and on when a bus stops
  const pax = [], waiting = new Map(); let waitT = 0;
  function paxWalk(x, z, pts, vanish){ const g = rainGear(makePerson(personSpec(Math.floor(R() * 99999)), "calm")); g.scale.setScalar(PS); g.position.set(x, gy(x, z), z); g.userData.anim = "walk"; dyn.add(g); pax.push({ g, pts: pts.map(p => V3(p[0], p[1])), vanish }); return g; }
  function busAtStop(c, b){
    const g = c.g, [rx, rz] = [Math.cos(g.rotation.y) * -1, Math.sin(g.rotation.y)], door = [g.position.x + b.nx * .23, g.position.z + b.nz * .23];
    // one or two get off and walk away along the pavement
    const n = 1 + Math.floor(R() * 2), fx = Math.sin(b.bry), fz = Math.cos(b.bry);
    for(let k = 0; k < n; k++){ const sd = R() < .5 ? 1 : -1; paxWalk(door[0], door[1], [[b.x + fx * .26 * sd - b.nx * .1, b.z + fz * .26 * sd - b.nz * .1], ...mend(b.x + fx * .26 * sd - b.nx * .1, b.z + fz * .26 * sd - b.nz * .1, [V3(b.x + fx * .4 * sd + b.nx * .215, b.z + fz * .4 * sd + b.nz * .215), V3(b.x + fx * 2.5 * sd + b.nx * .215, b.z + fz * 2.5 * sd + b.nz * .215)]).map(v => [v.x, v.z])], true); }
    // those waiting get on
    const w = waiting.get(b); if(w){ for(const p of w){ p.userData.pose = "stand"; pax.push({ g: p, pts: [V3(b.x - b.nx * .08, b.z - b.nz * .08), V3(door[0], door[1])], vanish: true }); p.userData.anim = "walk"; } waiting.delete(b); }
  }
  function paxStep(dt, t){
    for(let i = pax.length - 1; i >= 0; i--){
      const p = pax[i]; if(!p.pts.length){ if(p.vanish){ dyn.remove(p.g); pax.splice(i, 1); } continue; }
      const [d, done] = moveTo(p.g, p.pts[0], .2 * dt, dt * 8); if(done) p.pts.shift(); goRound(p.g); p.g.position.y = gy(p.g.position.x, p.g.position.z); animPerson(p.g, t, dt);
    }
    if((waitT -= dt) > 0) { for(const w of waiting.values()) for(const p of w) animPerson(p, t, dt); return; }
    waitT = 1.5; const fx = controls.target.x, fz = controls.target.z;
    for(const b of STOPS){
      const d = Math.hypot(b.x - fx, b.z - fz);
      if(d < 11 && !waiting.has(b)){
        const n = Math.floor(R() * 4), arr = [], ax = -b.nz, az = b.nx;
        for(let k = 0; k < n; k++){
          const g = makePerson(personSpec(Math.floor(R() * 99999)), "calm"); g.scale.setScalar(PS);
          // the first two sit on the bench, the others stand under the roof
          const sit = k < 2, u = sit ? (k ? .065 : -.05) : (k === 2 ? .27 : -.25), v = sit ? .143 : .06;
          g.position.set(b.x + ax * u + b.nx * v, UP, b.z + az * u + b.nz * v); g.rotation.y = Math.atan2(-b.nx, -b.nz) + (sit ? 0 : (R() - .5) * .6);
          g.userData.anim = "idle"; g.userData.pose = sit ? "sit" : "stand"; dyn.add(g); arr.push(g);
        }
        waiting.set(b, arr);
      }
      else if(d > 15 && waiting.has(b)){ for(const g of waiting.get(b)) dyn.remove(g); waiting.delete(b); }
    }
  }
  // the light ahead of the car: its colour for this direction and the seconds left
  function nextLight(){
    if(!WK.car) return null; const car = WK.car, [fx, fz] = fwd(car.rotation.y); let best = null;
    for(const L of LIGHTS){ const ox = L.x - car.position.x, oz = L.z - car.position.z; const al = ox * fx + oz * fz; if(al < MAIN - .1 || al > 6 || Math.abs(-ox * fz + oz * fx) > MAIN + .3) continue; if(!best || al < best.al) best = { L, al }; }
    if(!best) return null; const ax = Math.abs(fx) > .5 ? "x" : "z"; const st = lightState(best.L, t)[ax];
    const P = 2 * (LIGHT_T.green + LIGHT_T.yellow), half = LIGHT_T.green + LIGHT_T.yellow; const k = ((t + best.L.off) % P + P) % P;
    let left; if(ax === "x") left = k < LIGHT_T.green ? LIGHT_T.green - k : k < half ? half - k : P - k; else left = k < half ? half - k : k < half + LIGHT_T.green ? half + LIGHT_T.green - k : P - k;
    return { st, left: Math.ceil(left), dist: best.al };
  }
  // ---------- traffic ----------
  const lightAt = new Map(); GRAPH.forEach((n, i) => { const L = LIGHTS.find(l => Math.hypot(l.x - n.x, l.z - n.z) < .2); if(L) lightAt.set(i, L); });
  const RESPAWN = { n: 0 };
  const JUNC = GRAPH.map(n => { const A = n.adj.map(j => GRAPH[j]).filter(q => q.main); return n.junc = n.main && (A.length >= 3 || A.some(q => Math.abs(q.x - n.x) > .1) && A.some(q => Math.abs(q.z - n.z) > .1)); }); // crossings and plain corners
  const DIM = { sedan: [.565, .22], me: [.62, .25] };
  // is point (x, z) inside the body of a vehicle at q with heading ry (box L x W grown by m)?
  const inBody = (x, z, q, ry, L, Wd, m) => { const fx = Math.sin(ry), fz = Math.cos(ry), ox = x - q.x, oz = z - q.z; return Math.abs(ox * fx + oz * fz) < L / 2 + m && Math.abs(-ox * fz + oz * fx) < Wd / 2 + m; };
  // the vehicle that c would newly run into when standing at (x, z) with heading r (boxes on the ground)
  const into = (c, x, z, r) => { const [L, Wd] = c.g.userData.dim, A = boxAt(x, z, r, L, Wd), p = c.g.position; let now = null; for(const o of traffic){ if(o === c) continue; const q = o.g.position; if(Math.abs(q.x - x) > 1.7 || Math.abs(q.z - z) > 1.7) continue; const [oL, oW] = o.g.userData.dim || DIM.sedan, B = boxAt(q.x, q.z, o.g.rotation.y, oL, oW); if(!boxes(A, B)) continue; if(!now) now = boxAt(p.x, p.z, c.g.rotation.y, L, Wd); if(!boxes(now, B)) return o; } return null; };
  // does this bus go straight on through junction J?
  const onward = (c, J) => { const L = [c.from, c.next, c.nn, ...(c.route || [])], i = L.indexOf(J); if(i < 1 || i > L.length - 2) return false; const A = GRAPH[L[i - 1]], B = GRAPH[J], C = GRAPH[L[i + 1]], ax = B.x - A.x, az = B.z - A.z, bx = C.x - B.x, bz = C.z - B.z; return (ax * bx + az * bz) / ((Math.hypot(ax, az) || 1) * (Math.hypot(bx, bz) || 1)) > .95; };
  function trafficStep(dt, t){
    const me = WK.on && WK.car ? WK.car : null;
    for(const c of traffic){
      const g = c.g, px = g.position.x, pz = g.position.z, B = GRAPH[c.next];
      const fx = Math.sin(g.rotation.y), fz = Math.cos(g.rotation.y), rx = -c.dz, rz = c.dx;
      let want = c.vmax, red = false; c.blk = null;
      if(c.hold > 0){ c.hold -= dt; want = 0; }
      // slow down for a turn
      const toNode = Math.hypot(B.x - px, B.z - pz);
      if(c.turn && toNode < 1.6) want = Math.min(want, .6);
      // buses: stop at the stops on their side; go round the hokim's car parked in the bus lane
      if(c.kind === "bus"){
        if(c.dwell > 0){ c.dwell -= dt; want = 0; }
        else if(c.goal){ // the hokim's bus: only the stop where he gets on or off
          const b = c.goal, ox = b.bx - px, oz = b.bz - pz, al = ox * c.dx + oz * c.dz, lat = Math.abs(ox * rx + oz * rz);
          if(lat < .9 && al < -.3 && al > -1.6 && Math.sin(b.bry) * c.dx + Math.cos(b.bry) * c.dz > .7){ toStop(c); continue; } // it went by in the other lane
          if(lat < .3 && Math.sin(b.bry) * c.dx + Math.cos(b.bry) * c.dz > .7 && al > -.3){ if(al < .06){ c.dwell = 2.6; c.lastStop = STOPS.indexOf(b); c.goal = null; c.at = b; want = 0; c.v = 0; busAtStop(c, b); } else if(al < 1.6) want = Math.min(want, .25 + al); }
        }
        else if(c.off > BUS_LANE - .05 && !c.ride) for(let si = 0; si < STOPS.length; si++){
          const b = STOPS[si]; if(si === c.lastStop) continue;
          const ox = b.bx - px, oz = b.bz - pz, al = ox * c.dx + oz * c.dz, lat = Math.abs(ox * rx + oz * rz);
          if(al > -.05 && al < .3 && lat < .3 && Math.sin(b.bry) * c.dx + Math.cos(b.bry) * c.dz > .7){ c.dwell = 2.6; c.lastStop = si; want = 0; busAtStop(c, b); break; }
        }
        for(const P of standing()){ const ox = P.position.x - px, oz = P.position.z - pz, al = ox * c.dx + oz * c.dz, lat = Math.abs(ox * rx + oz * rz - c.off * 0) ; const onLine = Math.abs((P.position.x - B.x) * rx + (P.position.z - B.z) * rz - BUS_LANE) < .3; if(al > 0 && al < 2.7 && onLine){ c.offT = CAR_LANE; c.overT = 3.4; } }
        if(c.overT > 0 && (c.overT -= dt) <= 0) c.offT = BUS_LANE;
      }
      // the junction ahead (road nodes are 1 apart, so it can be the node after the next one)
      const Jn = JUNC[c.next] || lightAt.has(c.next) ? c.next : JUNC[c.nn] || lightAt.has(c.nn) ? c.nn : c.route && c.route.length && !c.turn && (JUNC[c.route[0]] || lightAt.has(c.route[0])) ? c.route[0] : -1, brake = c.v * c.v / 5.2, JB = Jn >= 0 ? GRAPH[Jn] : null;
      const toJ = JB ? Math.hypot(JB.x - px, JB.z - pz) : 99;
      // red light ahead: stop before the stop line
      const Lt = c.ride ? LIGHTS.find(l => { const ox = l.x - px, oz = l.z - pz, al = ox * c.dx + oz * c.dz; return al > 0 && al < 4 && Math.abs(ox * rx + oz * rz) < MAIN; }) : Jn >= 0 ? lightAt.get(Jn) : null;
      if(Lt){ const along = (Lt.x - px) * c.dx + (Lt.z - pz) * c.dz; const inside = Math.abs(px - Lt.x) < MAIN + .05 && Math.abs(pz - Lt.z) < MAIN + .05; const at = STOP_AT + .06 + len(c.g) / 2, lim = MAIN + len(c.g) / 2 + .04, sg = lightState(Lt, t)[Math.abs(c.dx) > .5 ? "x" : "z"]; // at: the front at the stop line; lim: the last place before the crossing itself (somebody was in front when the light changed)
        if(!inside && sg !== "g" && along < at + brake + .06 && (along > at - .12 ? along - at + .35 > brake || c.halt === Lt : sg === "r" && along - lim > brake || c.halt === Lt && along > lim - .05)) c.halt = Lt;
        if(c.halt === Lt){ if(inside || along < lim - .08 || sg === "g") c.halt = null; else { want = 0; red = true; } } }
      // a junction is entered only when nobody crosses it the other way
      // (a car claims the junction before it enters and keeps the claim until it is through)
      if(c.claim !== undefined && c.claim !== Jn){ const J = GRAPH[c.claim]; if(Math.hypot(J.x - px, J.z - pz) > MAIN + .7) c.claim = undefined; }
      if(want > 0 && JB && c.claim !== Jn && toJ < MAIN + Math.max(1.4, .55 + len(c.g) / 2 + brake)){
        for(const o of traffic){ if(o === c) continue; const q = o.g.position; if(o.claim !== Jn && Math.hypot(q.x - JB.x, q.z - JB.z) > MAIN + .5) continue;
          const par = Math.abs(o.dx * c.dz - o.dz * c.dx) < .4 && o.dx * c.dx + o.dz * c.dz > -.2; if(c.past && par && !o.turn && o.kind !== "bus" && (o.next === Jn || o.from === Jn) && onward(c, Jn)) continue; /* both straight on, side by side: they do not meet (the queue before a jam would hold the junction for ever) */ if(!par || o.turn || c.turn || o.kind === "bus" || c.kind === "bus"){ want = 0; break; } }
        if(want > 0 && me && Math.hypot(me.position.x - JB.x, me.position.z - JB.z) < MAIN + .5){ const mx = Math.sin(me.rotation.y), mz = Math.cos(me.rotation.y); if(Math.abs(mx * c.dz - mz * c.dx) > .4) want = 0; }
        if(want > 0) c.claim = Jn;
      }
      // keep clear of everything ahead or about to be in the way; two cars facing off: the older one goes first
      if(want > 0){
        // probe points in front of the bumper (further at speed) must stay out of every other body
        const [mL, mW] = c.g.userData.dim || DIM.sedan, la = mL / 2 + .08 + Math.max(c.v * .34, brake + .05), P = [[px + fx * la, pz + fz * la], [px + fx * la - fz * mW / 2, pz + fz * la + fx * mW / 2], [px + fx * la + fz * mW / 2, pz + fz * la - fx * mW / 2]];
        const hit = (q, ry, L, Wd, m) => { const ox = q.x - px, oz = q.z - pz; if(ox * fx + oz * fz < -.05) return false; return P.some(([x, z]) => inBody(x, z, q, ry, L, Wd, m)); };
        for(const o of traffic){ if(o === c) continue; const q = o.g.position; if(Math.abs(q.x - px) > 2.6 || Math.abs(q.z - pz) > 2.6) continue; const [oL, oW] = o.g.userData.dim || DIM.sedan;
          if(hit(q, o.g.rotation.y, oL, oW, .05)){ want = 0; c.blk = o; break; } }
        if(want > 0 && me && hit(me.position, me.rotation.y, DIM.me[0], DIM.me[1], .05)) want = 0;
        if(want > 0) for(const P of standing()) if(P !== me && hit(P.position, P.rotation.y, .565, .22, .05)){ want = 0; break; }
        if(want > 0) for(const p of peds){ if(!p.down && hit(p.g.position, 0, .16, .16, .04)){ want = 0; break; } }
        if(want > 0 && WK.jam && !c.past) for(const q of WK.jam.cars){ if(hit(q.position, q.rotation.y, .565, .22, .05)){ want = 0; break; } }
      }
      // turning back: only into a free lane
      if(c.uturn && c.wi === 0 && want > 0 && toNode < 1.5){ const x = B.x - rx * BUS_LANE, z = B.z - rz * BUS_LANE; for(const o of traffic) if(o !== c && o.dx * c.dx + o.dz * c.dz < -.5 && Math.hypot(o.g.position.x - x, o.g.position.z - z) < 1.9){ want = 0; c.blk = o; break; } }
      // stuck for long (a real knot): the car leaves the road and comes back far away, never through others
      c.red = red || !!(c.blk && c.blk.red); // the queue behind a red light waits as well
      c.wait = want === 0 && c.v < .05 && !c.red && !(c.hold > 0) && !(c.dwell > 0) ? (c.wait || 0) + dt : 0;
      if(c.ride && c.wait > 6){ c.wait = 0; if(!c.blk && WK.jam) c.past = true; if(c.blk && !c.blk.ride) place(c.blk, true); else for(const o of traffic) if(!o.ride && Math.hypot(o.g.position.x - px, o.g.position.z - pz) < 2.6) place(o, true); continue; }
      if(c.ride && c.goal){ c.still = c.v < .05 && !(c.dwell > 0) ? (c.still || 0) + dt : 0; if(c.still > 40 || (!c.route.length && c.nn !== undefined && Math.hypot(c.goal.bx - px, c.goal.bz - pz) > 14)){ toStop(c); continue; } }
      if(c.wait > (Math.hypot(px - controls.target.x, pz - controls.target.z) < 10 ? 50 : 14)){ place(c, true); RESPAWN.n++; continue; } // a knot far away is undone by moving a car; before the eyes nobody vanishes so soon
      c.v += Math.sign(want - c.v) * Math.min(Math.abs(want - c.v), 2.6 * dt);
      const step = c.v * dt; c.g.userData.blink = c.turn && toNode < 2.4 ? (c.uturn || c.dx * (GRAPH[c.nn].z - B.z) - c.dz * (GRAPH[c.nn].x - B.x) < 0 ? 1 : -1) : c.dwell > 0 ? -1 : 0;
      if(step > 0 && c.off !== c.offT) c.off += Math.sign(c.offT - c.off) * Math.min(Math.abs(c.offT - c.off), step * .7);
      // waypoints past the next node: one on a straight road, two at a corner
      const W = c.dead || !c.turn ? [[B.x + rx * c.off, B.z + rz * c.off]] : corner(GRAPH[c.from], B, c.uturn ? GRAPH[c.from] : GRAPH[c.nn], c.off, c.off);
      const T = W[Math.min(c.wi, W.length - 1)], ex = T[0] - px, ez = T[1] - pz, d = Math.hypot(ex, ez);
      // a long bus swings its sides out in a turn: it waits rather than go through somebody standing there
      if(c.kind === "bus" && step > 0 && d > .001){ const k = Math.min(d, step + .03) / d; let dr = Math.atan2(ex, ez) - g.rotation.y; dr = Math.atan2(Math.sin(dr), Math.cos(dr)); const o = into(c, px + ex * k, pz + ez * k, g.rotation.y + dr * Math.min(1, dt * 9 + .05));
        if(o){ c.v = 0; c.blk = o; c.side = (c.side || 0) + dt; if(c.ride ? c.side > 5 && !o.ride : c.side > 14){ c.side = 0; place(c.ride ? o : c, true); } continue; } c.side = 0; }
      if(d <= step + .02){
        g.position.x = T[0]; g.position.z = T[1];
        if(++c.wi >= W.length){ if(c.dead){ place(c, true); continue; } c.from = c.next; c.next = c.nn; planSeg(c); }
      } else if(step > 0){ g.position.x += ex / d * step; g.position.z += ez / d * step; let dr = Math.atan2(ex, ez) - g.rotation.y; dr = Math.atan2(Math.sin(dr), Math.cos(dr)); g.rotation.y += dr * Math.min(1, dt * 9); }
    }
  }
  // clicks: a marker picks the navigator target
  const rc = new THREE.Raycaster(), rv = new THREE.Vector2(); let pdn = null;
  canvas.addEventListener("pointerdown", e => { pdn = [e.clientX, e.clientY]; });
  canvas.addEventListener("pointerup", e => {
    if(!WK.on || !pdn || Math.hypot(e.clientX - pdn[0], e.clientY - pdn[1]) > 8) return; const r = canvas.getBoundingClientRect();
    rv.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); sync(); rc.setFromCamera(rv, cam);
    const hits0 = rc.intersectObjects(Object.values(WK.sites).filter(s0 => !s0.done).map(s0 => s0.sp)); if(hits0.length && WK.cb.onPick) WK.cb.onPick(hits0[0].object.userData.id);
  });
  canvas.addEventListener("wheel", e => { if(!WK.on) return; WK.zoom = Math.max(.6, Math.min(2.4, WK.zoom * (e.deltaY > 0 ? 1.1 : .9))); }, { passive: true });

  makeCar().visible = false; dyn.add(myCar); // his car waits here, so that its programs are ready before the first drive

  // ---------- main loop ----------
  const clock = new THREE.Clock(); let running = true, resting = !!opts.rest; let t = 0;
  const tmpV = new THREE.Vector3();
  let inset = 0, insetCur = 0, lift = 0; // lift: how much higher the picture is drawn, so that the speech does not cover the heads (story scenes)
  function resize(){
    const w = canvas.clientWidth, h = canvas.clientHeight; if(!w || !h) return;
    renderer.setSize(w, h, false); applyInset();
  }
  function applyInset(){
    const w = canvas.clientWidth, h = canvas.clientHeight; if(!w || !h) return;
    const shift = insetCur / 2, fullH = h + 2 * Math.abs(shift);
    if(Math.abs(shift) > .5 || Math.abs(lift) > .5) camera.setViewOffset(w, fullH, 0, Math.abs(shift) + shift + lift, w, h); else camera.clearViewOffset();
    camera.aspect = w / fullH; camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize); ro.observe(canvas);
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // on a slow device the picture gets lighter step by step: fewer pixels first, then a smaller shadow map
  const sun = town.env.sun, lighter = ratioSteps(renderer, () => resize(), { min: .8, more: [() => { const s = sun.shadow, m = s.mapSize.x, set = n => { s.mapSize.set(n, n); if(s.map){ s.map.dispose(); s.map = null; } }; if(m <= 1024) return false; set(1024); return () => set(m); }] }), pace = createPace(lighter.down, lighter.up);
  /** what must not be hidden by leaves: the speakers, the walking hokim, the car */
  const holdAt = [0, 0, 0, 0];
  function hold(){ if(WK.on){ const o = WK.inCar && !WK.bus ? WK.car : WK.bus && WK.seq && WK.seq.steps[0] && WK.seq.steps[0].carry ? WK.bus : WK.me; if(!o) return null; holdAt[0] = o.position.x * K; holdAt[1] = 1.2; holdAt[2] = o.position.z * K; holdAt[3] = o === WK.me ? 3.2 : 4.4; return holdAt; } if(!stageAt || fly) return stageAt ? (holdAt[0] = stageAt.center.x * K, holdAt[1] = 1.2, holdAt[2] = stageAt.center.z * K, holdAt[3] = 5, holdAt) : null; holdAt[0] = stageAt.center.x * K; holdAt[1] = 1.2; holdAt[2] = stageAt.center.z * K; holdAt[3] = 5; return holdAt; }
  /** everything of the town that is drawn anew for a camera (in metres): what is near, light, cars */
  function show(c, x, z, d, dt, h, cars = true){ town.look(c, x, z, d, dt, t, h); cars ? fleet.draw(c, dt) : fleet.none(c); const nt = town.env.night.value, m = WK.on && WK.inCar && WK.car && nt > .02 ? WK.car : null; if(m){ const r = m.rotation.y; headlight(m.position.x * K + Math.sin(r) * 2.3, 0, m.position.z * K + Math.cos(r) * 2.3, r, Math.min(1, nt * 1.6) * 13); } else headlight(0, -99, 0, 0, 0); }
  function frame(){
    if(!running) return;
    requestAnimationFrame(frame); const raw = clock.getDelta();
    if(PZ.on || resting) return; // paused (pauza.js) or still loading: nothing moves
    const dt = Math.min(raw, WK.on ? .08 : .05); t += dt; if(!opts.keep) pace(raw);
    if(fly){
      const k = Math.min(1, (performance.now() - fly.t0) / (reduce ? 1 : fly.dur)), e = ease(k);
      controls.target.lerpVectors(fly.fromT, fly.toT, e); camera.position.lerpVectors(fly.fromP, fly.toP, e);
      if(k >= 1) fly = null;
    }
    if(Math.abs(inset - insetCur) > .5){ insetCur += (inset - insetCur) * Math.min(1, dt * 7); applyInset(); }
    { let y = 1e9; const H = canvas.clientHeight; if(stageAt && stageAt.close && WK.clearTop && !view && !fly) for(const id in actors){ const q = anchorOf(id).project(camera); if(q.z < 1) y = Math.min(y, (.5 - q.y * .5) * H); }
      const want = y < 1e9 ? Math.max(-.34 * H, Math.min(0, lift + y - WK.clearTop)) : 0; if(Math.abs(want - lift) > .8){ lift += (want - lift) * Math.min(1, dt * 5); applyInset(); } }
    // the ride is a time-lapse: twice as fast at first, four times on a long way, at the usual pace when the stop is near
    const sq = WK.on && WK.busC && WK.seq && WK.seq.steps[0];
    if(sq && sq.k === "bus"){ sq.rt = (sq.rt || 0) + dt; const q = WK.busC.g.position, near = Math.hypot(sq.stop.bx - q.x, sq.stop.bz - q.z) < 4; for(let k = near ? 0 : sq.carry && sq.rt > 8 ? 3 : 1; k > 0; k--){ t += dt; trafficStep(dt, t); pedStep(dt, t); paxStep(dt, t); } }
    if(WK.on) walkStep(dt, t); else if(!view) controls.update();
    // people
    for(const c of Object.values(crowds)) for(const p of c.people){ stepTo(p, dt); animPerson(p, t, dt); }
    const far = (x, z) => Math.hypot(x - controls.target.x, z - controls.target.z), cold = season === "winter" || weather.kind === "rain";
    for(const [f, cx, cz, n, on] of strolls) f.step(dt, t, far(cx, cz) < 16 && !(on && !on()) ? (cold ? Math.ceil(n / 3) : n) : 0);
    for(const v of Object.values(venues)) v.step(dt, t, far(...v.at) < 14 ? v.n(cold) : 0);
    const nearC = Math.hypot(controls.target.x, controls.target.z) < 20;
    for(const p of walkers){
      const hid = onStage(p.position.x, p.position.z); p.visible = nearC && !hid; if(!nearC) continue;
      const P = p.userData.path; const k = P.axis;
      p.position[k] += P.v * dt; if(!hid && onStage(p.position.x, p.position.z)){ P.v = -P.v; p.position[k] += P.v * dt * 2; }
      if(p.position[k] > P.to){ p.position[k] = P.to; P.v = -Math.abs(P.v); } else if(p.position[k] < P.from){ p.position[k] = P.from; P.v = Math.abs(P.v); }
      p.rotation.y = k === "x" ? (P.v > 0 ? Math.PI / 2 : -Math.PI / 2) : (P.v > 0 ? 0 : Math.PI);
      p.position.y = gy(p.position.x, p.position.z); animPerson(p, t, dt);
    }
    trafficStep(dt, t); pedStep(dt, t); paxStep(dt, t); policeStep(dt); if(lightTo !== null) lightStep(dt);
    smU.uT.value = (smU.uT.value + dt) % 2000; smokeK += ((smokeOn ? 1 : 0) - smokeK) * Math.min(1, dt * .5); smU.uK.value = smokeK; smoke.visible = smokeK > .01; if(fire.visible || fireOn){ if(!fireOn) fiU.uK.value *= Math.max(0, 1 - dt * .25); fire.visible = fiU.uK.value > .02; } smU.uL.value = (1 - town.env.night.value * .84) * (weather.kind ? .84 : 1);
    burstStep(dt); floodStep(dt); if(xmas.g.visible) xmas.tick(t, town.env.night.value, smU.uPx.value);
    if(weather.kind === "rain" && (nextFlash -= dt) < 0){ flash = .35; nextFlash = 12 + Math.random() * 22; }
    let lit = 1; if(flash > 0){ flash -= dt; lit = flash > .25 || (flash > .1 && flash < .16) ? 1.55 : 1.06; }
    for(const f of hooks) f(dt, t);
    if(view){ renderer.toneMappingExposure = IN_EXP[tod]; view.render(dt, t); return; }
    sync(); { const T = controls.target; smU.uPx.value = renderer.getDrawingBufferSize(size2).y * cam.projectionMatrix.elements[5] * .5; sites.tick(dt, t); show(cam, T.x * K, T.z * K, camera.position.distanceTo(T) * K, dt, hold()); }
    // tag
    if(tagPos && !tag.hidden){
      tmpV.copy(tagPos).project(camera);
      const w = canvas.clientWidth, h = canvas.clientHeight;
      tag.style.transform = `translate(${(tmpV.x * .5 + .5) * w}px, ${(-tmpV.y * .5 + .5) * h}px) translate(-50%, -100%)`;
      tag.style.opacity = tmpV.z < 1 ? 1 : 0;
    }
    renderer.toneMappingExposure = expo * lit; drawPeople(scene, cam, dt, { H: TALL, cull: true });
    renderer.render(scene, cam);
  }
  const size2 = new THREE.Vector2();
  // things that come and go (markers of a visit, the rides of the lunapark): one of each stays hidden in the town, so their programs are ready behind the start window and are never thrown away
  { const g = new THREE.Group(); g.visible = false; const q = new Qur(); q.set("#ffffff", 0); q.box(-.01, -9, -.01, .01, -8.98, .01, ""); const one = new THREE.InstancedMesh(q.geo(THREE), town.om, 1); one.setMatrixAt(0, new THREE.Matrix4()); one.castShadow = true;
    g.add(new THREE.Sprite(new THREE.SpriteMaterial({ map: markerTex("#e0483e", "!"), depthTest: false, transparent: true })), new THREE.Mesh(new THREE.RingGeometry(.2, .26, 3), new THREE.MeshBasicMaterial({ color: "#e0483e", transparent: true, opacity: .75 })), one); scene.add(g); }
  // the picture of the town in another picture (the television in the office): the camera given is in units
  let tvAt = "";
  function onTv(rt, c, draw, cars = true){
    c.updateMatrixWorld(); follow(camM, c); const P = camM.position, d = new THREE.Vector3(0, 0, -1).applyQuaternion(camM.quaternion), k = d.y < -.04 ? Math.min(400, -P.y / d.y) : 80, x = P.x + d.x * k, z = P.z + d.z * k, key = [Math.round(x / 4), Math.round(z / 4), town.hour.toFixed(1), season, weather.kind].join();
    sites.tick(0, t); show(camM, x, z, k, 0, null, cars); const e = renderer.toneMappingExposure, s = renderer.shadowMap, au = s.autoUpdate; renderer.toneMappingExposure = expo; s.autoUpdate = false; if(key !== tvAt){ tvAt = key; s.needsUpdate = true; } draw(); s.autoUpdate = au; renderer.toneMappingExposure = e;
  }
  resize(); setSeason("spring"); setTime("day"); frame();

  return {
    THREE, scene, camera, cam, renderer, controls, town, sites, fleet,
    /** may the hokim (x, z), the one who speaks (npc) and the assistant stand here, and are both faces seen from near */
    spotOk: (x, z, npc, park) => free1(x, z, .3) && free1(npc[0], npc[1], .3) && eye.ok(x, z, npc, canvas.clientWidth / Math.max(1, canvas.clientHeight) < 1 ? 1.5 : 1, [park.x, park.z, park.ry]),
    _actor: id => actors[id], _people: dt => { for(const f of hooks) f(dt, t); for(const c of Object.values(crowds)) for(const p of c.people) stepTo(p, dt); },
    _sim: (n, dt) => { for(let i = 0; i < n; i++){ t += dt; trafficStep(dt, t); pedStep(dt, t); paxStep(dt, t); policeStep(dt); } }, _traffic: traffic, _peds: peds, _walkers: walkers, _pax: pax, _walkStep: walkStep, _gone: busGone, _simT: () => t, _strolls: strolls, _venues: venues, _crowds: crowds, _stops: STOPS, _wk: WK, _eye: eye, _respawn: () => RESPAWN.n, _free: free1, _aside: aside, _police: police,
    setSchoolBuses, focus, setSeason, setTime, setClock, setWeather, weather: () => weather.kind, setArcha: on => { if(xmas.g.visible === !!on) return; xmas.g.visible = !!on; sites.archa(on); eye.reset(); }, setExtraTraffic, setBlackout, setSite, crowd, clearCrowd, clearCrowds, queue, burst,
    setSmoke: on => { smokeOn = !!on; }, fire: setFire,
    setFlood: on => { if(on) flood.visible = true; floodTo = on ? 1 : 0; },
    police: setPolice,
    portrait, resize, locs: LOCS,
    setInset: px => { inset = px; },
    // the hokim's home in the town (flat in the block, or the house in Navbahor) for scenes at home
    setHome: k => { const h = homeSite(k === "hovli" ? "hovli" : "kv"), H = HOME[k === "hovli" ? "hovli" : "kv"]; LOCS.uy.p = H.p; LOCS.uy.st = [h.x, H.st]; LOCS.uy.ss = H.ss; LOCS.uy.name = k === "hovli" ? "Uyingiz (hovli)" : "Uyingiz (kvartira)"; },
    setView: v => { view = v; controls.enabled = !v; if(v) tag.hidden = true; },
    onFrame: f => hooks.push(f),
    renderTo: (rt, c) => onTv(rt, c, () => { renderer.setRenderTarget(rt); renderer.render(scene, camM); renderer.setRenderTarget(null); }),
    /** a still picture of the town (the windows of the office): no cars, no falling drops */
    photo: (rt, c) => onTv(rt, c, () => { const d = town.drops.filter(m => m.visible); d.forEach(m => { m.visible = false; }); renderer.setRenderTarget(rt); renderer.render(scene, camM); renderer.setRenderTarget(null); d.forEach(m => { m.visible = true; }); }, false),
    /** the same picture once behind the start window, so that the first one does not stop the game */
    rehearseTo: (rt, c) => onTv(rt, c, () => { drawPeople(scene, camM, 0, { H: TALL }); rehearse(renderer, scene, camM, nobody, rt); }),
    camFor: (key, dMul = 1) => { const L0 = LOCS[key] || LOCS.tuman; return camFor({ ...L0, d: L0.d * dMul }); },
    stage, stageActor, clearStage, anchorOf, hasActor: id => !!actors[id], npc, npcRemove,
    actorTalk: (id, on) => { const p = actors[id]; if(p) p.userData.talking = !!on; },
    activeCam: () => camera,
    walk: { start: walkStart, stop: walkStop, on: () => WK.on, done: spotDone, add: addSite, target: setTarget, input: c => { Object.assign(WK.ctl, c); }, /** how many pixels at the top are taken by the speech (0: nobody speaks) */ clear: px => { WK.clearTop = px; }, lock: v => { WK.lock = !!v; if(v) WK.v = 0; }, auto: v => { WK.auto = !!v; WK.ap = null; WK.v = 0; if(!v && WK.target) computeGps(); },
      backToCar, speaker, carTo, placeJam, clearJam, detour, canDetour, takeBus, walkOn, nextLight, _crash: (kind, sp) => { if(WK.cb.onCrash) WK.cb.onCrash({ kind, speed: sp }); }, dist: () => WK.gpsLen, speed: () => WK.v, inCar: () => WK.inCar, busy: () => !!WK.seq,
      face: (x, z) => { if(WK.me) WK.me.rotation.y = Math.atan2(x - WK.me.position.x, z - WK.me.position.z); }, pos: () => WK.me ? [WK.me.position.x, WK.me.position.z] : null,
      anchor: (out) => { const o = WK.inCar ? WK.car : WK.me; if(!o) return null; return (out || new THREE.Vector3()).set(o.position.x, WK.inCar ? .24 : .3, o.position.z); } },
    coins: (from, to) => { const L = LOCS[from] || LOCS.hokimiyat; burst(L.p[0] + Math.sin(L.a) * 1.2, .5, L.p[2] + Math.cos(L.a) * 1.2, "coins", 26); },
    hideTag: () => { tag.hidden = true; },
    setLabel: txt => { tag.textContent = txt; },
    /** while the game is being loaded the town is not drawn: that would only slow the loading down */ rest: on => { resting = on; },
    pause: () => { running = false; }, resume: () => { if(!running){ running = true; clock.getDelta(); frame(); } },
    dispose: () => { running = false; ro.disconnect(); controls.dispose(); /* it listens to the whole page */ fleet.close(); headlight(0, -99, 0, 0, 0); for(const r of [renderer, pr]) try { r.dispose(); r.forceContextLoss(); } catch(e){} tag.remove(); }
  };
}
