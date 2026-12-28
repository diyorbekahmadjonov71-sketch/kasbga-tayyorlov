// Taksi mashinasi: Chevrolet Cobalt (shahar mashinalarining o'sha modeli), tomida «TAXI» chirog'i, aylanadigan g'ildiraklar, kechki chiroqlar va haydovchi ko'zidan kabina.
// Kabina patrul mashinasining qismlaridan (panel, rul, eshik, o'rindiq, qo'llar) yig'iladi va Cobalt o'lchamiga moslanadi: eni 0,93, bo'yi 1,02, uzunligi 0,90 marta.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { carMaterial } from "./shmodel.js";
import { headlight } from "./shchiroq.js";
import { blinkLamps, lampK, beamK } from "./shradar.js";
import { createCabin, createHands, EYE, HINGE } from "./shkabina.js";

/** what the physics needs to know about the car (Cobalt 1.5, 106 o.k.) */
export const COBALT = { L: 4.48, W: 1.74, wb: 2.604, mass: 1180, power: 78e3 };
const K = new THREE.Vector3(.93, 1.02, .90), V = (x, y, z) => new THREE.Vector3(x, y, z);
const inCar = (x, y, z) => V(x * K.x, y * K.y, z * K.z);
/** where people sit, in the car's own space: the eyes of someone sitting there */
export const SEATS = { driver: inCar(EYE.x, EYE.y, EYE.z), front: inCar(-.375, 1.225, -.13), rearR: inCar(-.44, 1.18, -1.07), rearL: inCar(.44, 1.18, -1.07), rearM: inCar(0, 1.18, -1.10) };
/** the doors one gets in by, beside the car (car space) */
export const DOORS = { driver: V(1.45, 0, -.12), front: V(-1.45, 0, -.12), rearR: V(-1.45, 0, -1.0), rearL: V(1.45, 0, -1.0) };

function plateTex(text) {
  const cv = document.createElement("canvas"); cv.width = 512; cv.height = 116; const x = cv.getContext("2d"), [reg, ...rest] = text.split(" ");
  x.fillStyle = "#111"; x.fillRect(0, 0, 512, 116); x.fillStyle = "#fbfbf8"; x.fillRect(5, 5, 502, 106); x.fillStyle = "#111"; x.fillRect(104, 5, 6, 106);
  x.textAlign = "center"; x.textBaseline = "middle"; if (rest.length) { x.font = "700 78px 'Arial Narrow',Arial,sans-serif"; x.fillText(reg, 56, 62); x.font = "700 86px 'Arial Narrow',Arial,sans-serif"; x.fillText(rest.join(" "), 290, 62, 330); } else { x.fillStyle = "#fbfbf8"; x.fillRect(104, 5, 6, 106); x.fillStyle = "#111"; x.font = "700 84px 'Arial Narrow',Arial,sans-serif"; x.fillText(text, 228, 62, 410); }
  x.fillStyle = "#1a8fd0"; x.fillRect(462, 20, 34, 14); x.fillStyle = "#1da04b"; x.fillRect(462, 48, 34, 14); x.fillStyle = "#111"; x.font = "700 26px Arial"; x.fillText("UZ", 479, 88);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
/** the roof sign: yellow box with black squares and the word TAXI on both ends */
function roofSign(hi) {
  const cv = document.createElement("canvas"); cv.width = 512; cv.height = 128; const x = cv.getContext("2d");
  x.fillStyle = "#ffcf1f"; x.fillRect(0, 0, 512, 128); for (let i = 0; i < 16; i++) for (let j = 0; j < 2; j++) if ((i + j) % 2) { x.fillStyle = "#14161a"; x.fillRect(i * 32, 96 + j * 16, 32, 16); }
  x.fillStyle = "#14161a"; x.font = "800 78px Rubik,Arial,sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("TAXI", 256, 50);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const g = new THREE.Group(), side = hi ? new THREE.MeshStandardMaterial({ color: "#ffcf1f", roughness: .35, emissive: "#ffb800", emissiveIntensity: 0 }) : new THREE.MeshLambertMaterial({ color: "#ffcf1f", emissive: "#ffb800", emissiveIntensity: 0 });
  const face = hi ? new THREE.MeshStandardMaterial({ map: t, roughness: .35, emissive: "#fff", emissiveMap: t, emissiveIntensity: 0 }) : new THREE.MeshLambertMaterial({ map: t, emissive: "#fff", emissiveMap: t, emissiveIntensity: 0 });
  const box = new THREE.Mesh(new RoundedBoxGeometry(.56, .15, .22, 3, .035), side); box.position.y = .085; box.castShadow = true; g.add(box);
  for (const s of [1, -1]) { const f = new THREE.Mesh(new THREE.PlaneGeometry(.52, .13), face); f.position.set(0, .085, s * .1115); f.rotation.y = s > 0 ? 0 : Math.PI; g.add(f); }
  const foot = new THREE.Mesh(new THREE.BoxGeometry(.44, .02, .16), new THREE.MeshLambertMaterial({ color: "#1b1c1e" })); foot.position.y = .006; g.add(foot);
  return { g, set(on, night) { const k = on ? .25 + night * 1.1 : 0; side.emissiveIntensity = k * .55; face.emissiveIntensity = k; } };
}

/** planes [nx, ny, nz, d]: a point is inside when n·p < d */
const DOOR = [[-1, 0, 0, -.52], [0, -1, 0, -.30], [0, 1, 0, 1.47], [0, 0, -1, .24], [0, 0, 1, .845], [0, 1.7, 1, .845 + 1.7 * 1.05]];
const MIRROR = [[-1, 0, 0, -.74], [0, -1, 0, -.97], [0, 1, 0, 1.32], [0, 0, -1, -.50]];
/** cuts the driver's door out of the one-piece body: triangles are clipped on the door's edges, so the cut is straight */
function cutDoor(geo) {
  const g = geo.index ? geo.toNonIndexed() : geo, names = Object.keys(g.attributes), at = names.map((n) => g.attributes[n]), size = at.reduce((a, b) => a + b.itemSize, 0), pos = g.attributes.position, N = pos.count;
  const vert = (i) => { const v = []; for (const a of at) for (let k = 0; k < a.itemSize; k++) v.push(a.array[i * a.itemSize + k]); return v; }, P0 = names.indexOf("position"), off = at.slice(0, P0).reduce((a, b) => a + b.itemSize, 0);
  const side = (v, q) => q[0] * v[off] + q[1] * v[off + 1] + q[2] * v[off + 2] - q[3];
  const split = (poly, q) => { const a = [], b = []; for (let i = 0; i < poly.length; i++) { const u = poly[i], w = poly[(i + 1) % poly.length], su = side(u, q), sw = side(w, q); (su <= 0 ? a : b).push(u); if ((su < 0 && sw > 0) || (su > 0 && sw < 0)) { const t = su / (su - sw), m = u.map((x, k) => x + (w[k] - x) * t); a.push(m); b.push(m); } } return [a.length > 2 ? a : null, b.length > 2 ? b : null]; };
  const body = [], door = [], put = (out, poly) => { for (let i = 1; i + 1 < poly.length; i++) out.push(poly[0], poly[i], poly[i + 1]); };
  const cut = (poly, planes, inside, outside) => { let p = poly; for (const q of planes) { const [a, b] = split(p, q); if (b) outside(b); p = a; if (!p) return; } inside(p); };
  for (let i = 0; i < N; i += 3) { const tri = [vert(i), vert(i + 1), vert(i + 2)]; cut(tri, MIRROR, (p) => put(body, p), (p) => cut(p, DOOR, (q) => put(door, q), (q) => put(body, q))); }
  const make = (list) => { const o = new THREE.BufferGeometry(); let k = 0; at.forEach((a, j) => { const arr = new Float32Array(list.length * a.itemSize); list.forEach((v, i) => { for (let c = 0; c < a.itemSize; c++) arr[i * a.itemSize + c] = v[k + c]; }); o.setAttribute(names[j], new THREE.BufferAttribute(arr, a.itemSize, a.normalized)); k += a.itemSize; }); o.computeBoundingSphere(); return o; };
  void size; return { body: make(body), door: make(door) };
}

/**
 * C: the city's car models (W.cars.C), PC: the patrol pack (for the cabin parts), env: sky and light.
 * The returned object follows the patrol car's: update(d, dt, t) from the physics, inside_(on), gauges(), setMap(), mirror().
 */
export function createTaxiCar(scene, C, PC, env, { hi = true, glow, soft, plate = "IMRS.uz", paint = "#f2f3f1" } = {}) {
  const c = C.cobalt, g = new THREE.Group(); g.rotation.order = "YXZ"; scene.add(g);
  const bodyM = carMaterial(c, env, hi, false); bodyM.userData.aC.value.set(paint);
  // the driver's door is its own piece and turns on a hinge at its front edge, where the cabin's inner door lining turns too
  const parts = cutDoor(c.body), H = V(HINGE.x * K.x, 0, HINGE.z * K.z);
  const body = new THREE.Mesh(parts.body, bodyM); body.castShadow = body.receiveShadow = true; g.add(body);
  const doorG = new THREE.Group(), door = new THREE.Mesh(parts.door, bodyM); doorG.position.copy(H); door.position.copy(H).negate(); door.castShadow = door.receiveShadow = true; doorG.add(door); g.add(doorG);
  const wm = hi ? new THREE.MeshStandardMaterial({ map: c.map, roughness: .55, metalness: .05 }) : new THREE.MeshLambertMaterial({ map: c.map }), wheels = [];
  for (let i = 0; i < 4; i++) { const f = i < 2, sd = i % 2 ? -1 : 1, p = new THREE.Group(), m = new THREE.Mesh(c.wheel, wm); p.position.set(c.wx * sd, c.R, f ? c.zf : c.zr); p.add(m); m.castShadow = true; g.add(p); wheels.push({ p, m, f, sd }); }
  { const pm = new THREE.MeshLambertMaterial({ map: plateTex(plate) }), pg = new THREE.PlaneGeometry(.5, .113); for (const [y, z, r] of [[.50, c.L / 2 + .018, 0], [.53, -c.L / 2 + .012, Math.PI]]) { const m = new THREE.Mesh(pg, pm); m.position.set(0, y, z); m.rotation.y = r; g.add(m); } }
  // the roof sign stands on the highest part of the roof
  let top = 0, zs = 0, n = 0; { const p = c.body.attributes.position; for (let i = 0; i < p.count; i++) top = Math.max(top, p.getY(i)); for (let i = 0; i < p.count; i++) if (p.getY(i) > top - .03 && Math.abs(p.getX(i)) < .3) { zs += p.getZ(i); n++; } zs = n ? zs / n : -.35; }
  const sign = roofSign(hi); sign.g.position.set(0, top - .012, zs); g.add(sign.g);
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(c.W * .86, c.L * 1.1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ alphaMap: soft, color: "#000", transparent: true, opacity: .6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 })); sh.position.y = .03; sh.renderOrder = 1; g.add(sh);
  const heads = [-1, 1].map((s) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: "#fff1d6", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); m.position.set(s * .62, .70, c.L / 2 - .08); m.scale.set(.85, .85, 1); g.add(m); return m; });
  const bl = blinkLamps(g, [body], { f: [.74, .76], r: [.72, .88], L: c.L, hi, glow });
  // ---- the cabin, drawn only when one looks from inside
  const cabin = createCabin(PC, { hi }), cab = cabin.cab; cab.scale.copy(K); cab.visible = false; g.add(cab); if (cabin.rc) g.add(cabin.rc); const hands = createHands(PC, cabin, { hi }); hands.g.visible = false;
  // the side mirrors' glass goes onto the back of the Cobalt's own mirror housings (x .83–1.06, y 1.10–1.23, z .55)
  cab.traverse((m) => { if (m.isMesh && m.userData.mirror && Math.abs(m.position.x) > .9 && !m.userData.done) { m.userData.done = 1; m.position.set(Math.sign(m.position.x) * .945 / K.x, 1.165 / K.y, .532 / K.z); m.scale.set(1.5, 1.05, 1);
    // a dark rim behind the glass hides the housing's own rough back
    const sh = new THREE.Shape(), w = .26 / (K.x * 1.5) / 2, h = .15 / (K.y * 1.05) / 2, r = .03; sh.moveTo(-w + r, -h); sh.lineTo(w - r, -h); sh.quadraticCurveTo(w, -h, w, -h + r); sh.lineTo(w, h - r); sh.quadraticCurveTo(w, h, w - r, h); sh.lineTo(-w + r, h); sh.quadraticCurveTo(-w, h, -w, h - r); sh.lineTo(-w, -h + r); sh.quadraticCurveTo(-w, -h, -w + r, -h);
    const rim = new THREE.Mesh(new THREE.ShapeGeometry(sh, 4), new THREE.MeshLambertMaterial({ color: "#191b1d", side: THREE.DoubleSide })); rim.position.z = -.007; m.add(rim); } });
    const hide = [body, doorG, cab, sh, sign.g, ...heads, ...bl.list, ...wheels.map((w) => w.p)];
  let free = true;
  const S = { group: g, body, cab, cabin, hands, wheels, C: c, eye: SEATS.driver, dim: 1, screen: cabin.screen, get inside() { return !!S.eyes; }, setMap: cabin.setMap, gauges: cabin.gauges,
    /** the roof sign is lit while the taxi is free */
    set free(v) { free = v; }, get free() { return free; },
    inside_(on) { S.eyes = on; hands.g.visible = on; cab.visible = on || S.open > .01; sh.visible = !on; for (const q of heads) q.visible = !on; },
    /** 0 shut … 1 wide open; from outside the seats and the wheel show through the gap */
    open: 0, setDoor(u) { S.open = u; doorG.rotation.y = cabin.pivot.rotation.y = -1.12 * u; if (!S.eyes) { cab.visible = u > .01; hands.g.visible = false; } },
    /** a point of the car's own space in the world */
    world(x, y, z) { return V(x, y, z).applyMatrix4(g.matrixWorld); },
    update(d, dt, t) { // d: the physics
      g.position.set(d.x, d.y, d.z); g.rotation.set(d.pitch, d.h, d.roll); for (let i = 0; i < 4; i++) { const w = wheels[i]; w.p.position.y = c.R + d.sus[i]; w.p.rotation.set(0, (w.f ? d.steer : 0) + (w.sd < 0 ? Math.PI : 0), 0); w.m.rotation.x = d.spin * w.sd % 6.2832; } cabin.update(d, dt);
      const nt = env.night.value, lk = lampK(d, nt), brk = d.brk > .05 && d.u > -.3 ? 1 : 0, lit = lk > .25 ? 1 : 0; bodyM.userData.aL.value.set(brk, lit, lit, 0); for (const h of heads) h.material.opacity = lk * .9; bl.set(d, nt); sign.set(free, nt);
      const f = c.L / 2 - .15; headlight(d.x + Math.sin(d.h) * f, d.y, d.z + Math.cos(d.h) * f, d.h, beamK(d, nt) * 14 * (S.dim ?? 1)); if (S.eyes) hands.update(); g.updateMatrixWorld(true); },
    mirror(r, sc, dt) { if (S.eyes) cabin.mirrors(r, sc, dt, hide); }, ready(r, sc) { if (cabin.ready) cabin.ready(r, sc, hide); } };
  return S;
}
