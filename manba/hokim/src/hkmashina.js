// Hokim shaharchasidagi mashinalar: taksi va YPX o'yinlaridagi haqiqiy modellar (shahar-mashina.js, shahar-mashina2.js; shmashina.js chizadi).
// world.js avvalgidek ishlaydi: makeVehicle() bo'sh langar qaytaradi, harakat qismi uni map.js birligida yurgizadi, chizuvchi har kadrda langarlarni o'qiydi. Haqiqiy firma belgilari yo'q, raqamlar IMRS.uz.
import * as THREE from "three";
import { createCars, pickPaint } from "./shmashina.js";
import { openCars } from "./shmodel.js";
import { K } from "./hkreja.js";
import { fayllar } from "./yukla.js";

const FILES = ["shahar-mashina", "shahar-mashina2"];
let CD = null;
/** the files of the cars, once */
export async function loadCars(base, prog = () => {}) { if (CD) return CD; await fayllar(base, FILES, prog); CD = await openCars(window.ShMashina); CD.bus = shorter(CD.bus, BUS_CUT); return CD; }

/** the bus of the district: the 12 m one of Tashkent without two windows and the rear door, 8,3 m long like the small buses of district centres (it turns where a long one could not) */
const BUS_CUT = [[-5.35, -3.72], [-2.15, -1.15], [.75, 1.95]], BUS_L = 12.1 - BUS_CUT.reduce((a, [x, y]) => a + y - x, 0);
function shorter(c, cuts) {
  const mid = (c.L - BUS_L) / 2, f = (z) => cuts.reduce((q, [a, b]) => q + b - Math.max(a, Math.min(b, z)), z) - mid, g = c.body.clone(), P = (g.attributes.position = g.attributes.position.clone()); for (let i = 0; i < P.count; i++) P.setZ(i, f(P.getZ(i))); g.computeBoundingSphere(); return { ...c, body: g, L: BUS_L, zf: f(c.zf), zr: f(c.zr) };
}
// length and width of the models in metres; the traffic keeps its distances with them
const M = { cobalt: [4.48, 1.74], gentra: [4.52, 1.73], spark: [3.64, 1.6], damas: [3.49, 1.42], tracker: [4.27, 1.8], vaz: [4.15, 1.68], truck: [6.7, 2.2], bus: [BUS_L, 2.55], ambu: [5.98, 2.08] };
/** names of the old game -> model and its usual colours (null: any) */
const AS = { malibu: ["gentra", ["#141516", "#141516", "#27406b", "#5d6265"]], gentra: ["gentra", null], cobalt: ["cobalt", null], taxi: ["cobalt", ["#efb51e"]], nexia: ["gentra", ["#a9adae", "#dcdedd", "#3f5a4a", "#7a1f22", "#f4f5f4"]], matiz: ["spark", ["#efc33a", "#8fbf5a", "#b8231f", "#5b8cc0", "#f4f5f4", "#e08d72"]],
  zhiguli: ["vaz", ["#f0ece0", "#d9cba4", "#8fb0c8", "#8a2c28", "#54683c", "#c9c2a8"]], damas: ["damas", ["#f4f5f4", "#f4f5f4", "#d5e2e8"]], labo: ["damas", ["#f4f5f4", "#9fc0d8"]], tracker: ["tracker", null], truck: ["truck", ["#f0f0ec", "#2f5d9a", "#b8332b"]], bus: ["bus", ["#f4f6f6"]], ebus: ["bus", ["#bfe0c4"]], school: ["bus", ["#efb51e"]], police: ["cobalt", ["#f7f8f8"]] };
export const VDIM = Object.fromEntries(Object.entries(AS).map(([n, [t]]) => [n, [M[t][0] / K, M[t][1] / K]]));
const set = new Set(), P = (a, r) => a[Math.floor(r * a.length) % a.length];
/** an empty anchor in the units of map.js; local +z is forward */
export function makeVehicle(model, r = Math.random(), col) {
  const g = new THREE.Object3D(), [type, C] = AS[model] || AS.gentra; g.userData = { model, dim: VDIM[model] || VDIM.gentra, car: { type, L: M[type][0], W: M[type][1], col: col || (C ? P(C, r) : pickPaint(r)), plate: Math.floor(r * 640) % 64, spin: 0, steer: 0, brake: false, blink: 0, sign: model === "taxi", school: model === "school", dark: false }, px: null, h: 0, v: 0, gone: 0 }; set.add(g); return g;
}
/** which cars drive where: old cars on the outskirts, newer ones in the centre */
export function carMix(u, r) {
  const T = u > 20 ? [["zhiguli", .28], ["damas", .2], ["labo", .12], ["nexia", .15], ["matiz", .15], ["truck", .05], ["cobalt", .05]] : u > 13 ? [["nexia", .18], ["cobalt", .2], ["matiz", .14], ["gentra", .16], ["damas", .1], ["zhiguli", .07], ["taxi", .08], ["labo", .04], ["tracker", .03]] : [["gentra", .22], ["cobalt", .16], ["malibu", .14], ["tracker", .16], ["taxi", .12], ["matiz", .08], ["nexia", .08], ["damas", .04]];
  let a = 0; for (const [k, p] of T) { a += p; if (r < a) return k; } return T[0][0];
}
/** boards on the roofs of taxis and on the sides of the school buses: one drawing for all */
function boards(scene) {
  const cv = document.createElement("canvas"); cv.width = 512; cv.height = 128; const x = cv.getContext("2d"); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#f6f3e4"; x.fillRect(0, 0, 512, 64); x.fillStyle = "#17191c"; x.font = "800 50px Arial, sans-serif"; x.fillText("TAKSI", 256, 34, 300); for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) if ((i + j) % 2) { x.fillRect(8 + i * 14, 18 + j * 14, 14, 14); x.fillRect(420 + i * 14, 18 + j * 14, 14, 14); } x.fillStyle = "#efb51e"; x.fillRect(0, 64, 512, 64); x.fillStyle = "#17191c"; x.font = "800 44px Arial, sans-serif"; x.fillText("MAKTAB AVTOBUSI", 256, 98, 490);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; const g = new THREE.BoxGeometry(1, 1, 1), uv = g.attributes.uv, N = 40; for (let i = 0; i < uv.count; i++) { const f = Math.floor(i / 4); if (f === 0 || f === 1) uv.setXY(i, .02 + uv.getX(i) * .02, .52 + uv.getY(i) * .1); else if (f === 2 || f === 3) uv.setXY(i, .02, .55); else uv.setXY(i, uv.getX(i), .5 + uv.getY(i) * .5); }
  g.setAttribute("aN", new THREE.InstancedBufferAttribute(new Float32Array(N), 1)); const m = new THREE.MeshLambertMaterial({ map: t }); m.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute float aN;").replace("#include <uv_vertex>", "#include <uv_vertex>\n vMapUv.y-=aN*.5;"); }; m.customProgramCacheKey = () => "lavhacha"; const o = new THREE.InstancedMesh(g, m, N); o.count = 0; o.frustumCulled = false; o.castShadow = false; scene.add(o); return o;
}
/** draws everything that has an anchor under the scene, and the standing cars given in still() (already in metres) */
export function createFleet(S, C, { hi = true, still = () => [] } = {}) {
  const { scene, env } = S, D = createCars(scene, C, env, { hi, max: hi ? 60 : 34, shadow: hi, glow: S.furn.glow, soft: S.furn.soft }), B = boards(scene), A = new THREE.Matrix4(), W = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), p = new THREE.Vector3(), s = new THREE.Vector3(), aN = B.geometry.attributes.aN, list = [];
  const F = new THREE.Frustum(), FM = new THREE.Matrix4(), ball = new THREE.Sphere(new THREE.Vector3(), 9), seen = (x, z) => { ball.center.set(x, 1, z); return F.intersectsSphere(ball); };
  const draw = (cam, dt) => {
    F.setFromProjectionMatrix(FM.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); /* cars out of sight are not drawn */ list.length = 0; let n = 0; const board = (a, x, y, z, w, h, d, k, ry = 0) => { if (n >= 40) return; A.compose(p.set(a.x, a.y, a.z), q.setFromEuler(e.set(0, a.h, 0)), s.set(1, 1, 1)); W.compose(p.set(x, y, z), q.setFromEuler(e.set(0, ry, 0)), s.set(w, h, d)); A.multiply(W); B.setMatrixAt(n, A); aN.setX(n++, k); };
    for (const g of set) {
      const u = g.userData, a = u.car; let r = g, vis = g.visible; while (r.parent) { r = r.parent; if (!r.visible && r !== scene) vis = false; } if (r !== scene) { if (!g.parent && ++u.gone > 600) set.delete(g); continue; } u.gone = 0; if (!vis) continue;
      const x = g.position.x * K, z = g.position.z * K, h = g.rotation.y; if (u.px !== null && dt > 0) { const dx = x - u.px, dz = z - u.pz, d = Math.hypot(dx, dz); if (d < 6) { const f = dx * Math.sin(h) + dz * Math.cos(h) >= 0 ? 1 : -1, v = d / dt * f; let dh = h - u.h; dh = Math.atan2(Math.sin(dh), Math.cos(dh)); a.spin += d * f / C[a.type].R; if (d > .004) { const w = Math.max(-.6, Math.min(.6, Math.atan(dh / (d * f) * a.L * .6))); a.steer += (w - a.steer) * Math.min(1, dt * 7); } if (v < u.v - 1.2 * dt || Math.abs(v) < .2) a.brakeT = .25; else a.brakeT = (a.brakeT || 0) - dt; a.brake = a.brakeT > 0; u.v += (v - u.v) * Math.min(1, dt * 12); } }
      u.px = x; u.pz = z; u.h = h; a.x = x; a.y = g.position.y * K; a.z = z; a.h = h; a.blink = u.blink || 0; a.siren = u.siren || false; a.bt = a.siren ? a.bt : (a.bt || 0) + dt; if (!seen(x, z)) continue; { const p = cam.position, dx = p.x - x, dz = p.z - z, S = Math.sin(h), O = Math.cos(h); if (p.y < C[a.type].H + .9 && Math.abs(dx * S + dz * O) < a.L / 2 + .7 && Math.abs(dx * O - dz * S) < a.W / 2 + .6) continue; } /* the camera is in it */ list.push(a);
      const c = C[a.type]; if (a.sign) board(a, 0, c.H + .07, -.1, .5, .16, .17, 0); else if (a.school) for (const k of [-1, 1]) board(a, k * (c.W / 2 + .015), 1.02, .2, 3.6, .42, .02, 1, k * Math.PI / 2);
    }
    for (const c of still()) if (seen(c.x, c.z)) list.push(c); D.update(list, cam); B.count = n; B.visible = n > 0; B.instanceMatrix.needsUpdate = aN.needsUpdate = true;
  };
  return { draw, D, list, /** a picture without cars */ none: (cam) => { D.update([], cam); B.count = 0; B.visible = false; }, close: () => set.clear() };
}
/** what stays in memory after the game (yop.js) */
export const carsKept = () => { set.clear(); return [CD]; };
