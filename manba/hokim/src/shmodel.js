// Mashina va odam modellarini ochish. Mashinalar: tanasi va g'ildiragi alohida, rangi har nusxada boshqa. Odamlar: suyak matritsalari teksturada, hammasi nusxali.
import * as THREE from "three";
import { unzlibSync } from "three/examples/jsm/libs/fflate.module.js";
import { loadImage } from "./shtex.js";

const bytes = (b) => { const s = atob(b), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; };
function opener(b64) {
  const raw = unzlibSync(typeof b64 === "string" ? bytes(b64) : b64), n = new DataView(raw.buffer, raw.byteOffset).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(raw.subarray(4, 4 + n))); let p = 4 + n;
  const u8 = (k) => { const a = raw.subarray(p, p + k); p += k + ((4 - k % 4) % 4); return a; }, i16 = (k) => { const lo = u8(k), hi = u8(k), a = new Int16Array(k); for (let i = 0; i < k; i++) a[i] = lo[i] | hi[i] << 8; return a; };
  // values were stored axis after axis as steps
  const undo = (a, m, k) => { const o = new a.constructor(m * k); for (let c = 0; c < k; c++) { let v = 0; for (let i = 0; i < m; i++) { v = v + a[c * m + i]; o[i * k + c] = v; } } return o; };
  const mesh = (m, t, S) => { const P = undo(i16(m * 3), m, 3), N = undo(new Int8Array(u8(m * 3)), m, 3), U = undo(new Uint16Array(i16(m * 2)), m, 2), T = new Uint16Array(i16(t)), pos = new Float32Array(m * 3), nor = new Int8Array(m * 4), uv = new Float32Array(m * 2); for (let i = 1; i < t; i++) T[i] += T[i - 1]; for (let i = 0; i < m; i++) { for (let c = 0; c < 3; c++) { pos[i * 3 + c] = P[i * 3 + c] / 4095 * S; nor[i * 4 + c] = Math.max(-127, Math.min(127, N[i * 3 + c] * 4)); } uv[i * 2] = U[i * 2] / 2047; uv[i * 2 + 1] = U[i * 2 + 1] / 2047; } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.BufferAttribute(nor, 4, true)); g.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); g.setIndex(new THREE.BufferAttribute(T, 1)); return g; };
  return { h, mesh, u8, i16, f32: (k) => new Float32Array(raw.slice(p, (p += k * 4)).buffer), i16r: (k) => { const a = new Int16Array(raw.slice(p, p + k * 2).buffer); p += k * 2 + ((4 - k * 2 % 4) % 4); return a; } };
}
const tx = (im, srgb = true) => { const t = new THREE.Texture(im); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.flipY = true; t.anisotropy = 4; t.needsUpdate = true; return t; };

// ---------------------------------------------------------------- cars
export async function openCars(P) {
  const o = opener(P.bin), C = {}; for (const h of o.h) { const [a, b] = h.n; C[h.name] = { ...h, body: o.mesh(a[0], a[1], h.S), wheel: o.mesh(b[0], b[1], h.S) }; }
  await Promise.all(Object.values(C).map(async (c) => { c.map = tx(await loadImage(P[c.name])); })); return C;
}
/** the patrol car: body, wheel, dashboard, steering wheel */
export async function openPatrol(P) {
  const o = opener(P.bin), C = {}; for (const h of o.h) C[h.name] = { ...h, body: o.mesh(h.n[0][0], h.n[0][1], h.S), wheel: h.n[1] ? o.mesh(h.n[1][0], h.n[1][1], h.S) : null, door: h.n[2] ? o.mesh(h.n[2][0], h.n[2][1], h.S) : null };
  await Promise.all(Object.values(C).map(async (c) => { c.map = tx(await loadImage(P[c.name])); c.map.anisotropy = 8; })); return C;
}
/** paint, glass and lamps of a car. Instances carry: colour, and lamps (brake, tail, head, blink) */
export function carMaterial(c, env, hi, inst = true) {
  const m = hi ? new THREE.MeshStandardMaterial({ map: c.map, roughness: .5, metalness: .0, envMapIntensity: 1 }) : new THREE.MeshLambertMaterial({ map: c.map }), u = { uNight: env.night, uDirt: { value: .22 }, uLen: { value: new THREE.Vector2(c.L, c.W) } };
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\n" + (inst ? "attribute vec4 aL; attribute vec3 aC;" : "uniform vec4 aL; uniform vec3 aC;") + " varying vec4 vL; varying vec3 vCc; varying vec3 vO;").replace("#include <begin_vertex>", "#include <begin_vertex>\n vL=aL; vCc=aC; vO=position;"); if (!inst) { s.uniforms.aL = m.userData.aL; s.uniforms.aC = m.userData.aC; }
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform vec2 uLen; uniform float uNight; uniform float uDirt; varying vec4 vL; varying vec3 vCc; varying vec3 vO;").replace("#include <map_fragment>", "#include <map_fragment>\n vec3 base=diffuseColor.rgb; vec3 sq=sqrt(base); float mx=max(sq.r,max(sq.g,sq.b)), mn=min(sq.r,min(sq.g,sq.b)), sat=mx>0.?(mx-mn)/mx:0.; vec3 mk=vec3(smoothstep(.40,.60,(sq.r+sq.g+sq.b)/3.)*(1.-smoothstep(.10,.20,sat))*step(vMapUv.x,.838),0.,smoothstep(.16,.34,sq.r-max(sq.g,sq.b))*step(vO.z,-uLen.x*.36)*smoothstep(uLen.y*.18,uLen.y*.24,abs(vO.x))); float dark=1.-smoothstep(.10,.32,(sq.r+sq.g+sq.b)/3.); mk.g=max(mk.r*.86,dark*step(.62,vO.y)*step(vMapUv.x,.838)*.9); float lum=dot(base,vec3(.33)); vec3 pc=vCc*(.10+lum*1.18); diffuseColor.rgb=mix(base,pc,mk.r); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.72+vec3(.10,.09,.075),uDirt*smoothstep(.95,.2,vO.y));")
      .replace("#include <roughnessmap_fragment>", "float roughnessFactor=mix(.62,.16,mk.g*(1.-uDirt*.5*smoothstep(.9,.2,vO.y)));").replace("#include <metalnessmap_fragment>", "float metalnessFactor=.12*mk.r;")
      .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n totalEmissiveRadiance+=vec3(1.,.05,.03)*mk.b*(vL.x*2.6+vL.y*.55);");
  };
  if (!inst) m.userData = { aL: { value: new THREE.Vector4() }, aC: { value: new THREE.Color("#fff") } }; m.customProgramCacheKey = () => "mashina" + hi + inst; return m;
}

// ---------------------------------------------------------------- people
// every clip was recorded on one of the models; the others get it through shmos.js
const MADE = { yur: "ypx", tur: "ypxf", gap: "biz", yurf: "qiz", otir: "bobo", jahl: "yigit", tez: "bola", tel: "dok", otgap: "dokf", bosh: "ham", turt: "tez", yiqil: "hom", ochiq: "oqi", jonli: "oqif", uyqu: "ob1", itar: "ob2", yugur: "ob3", qarsak: "qz1", salom: "qz2", suhbat: "qz3", kotar: "ota", ochiqo: "ayol", tinglar: "bank", kassa: "bankf", yelka: "sol", qolbel: "solf", qolishqa: "tad", hayr: "tadf", sugur: "dehqon", chaqir: "sotuv", egil: "usta", tasdiq: "vaz", belda: "vazf" };
const readClips = (o, H, nb, men) => { const clips = {}; for (const c of H.clips) { const k = c.n * nb * 4, a = o.i16(k), q = new Float32Array(k); for (let j = 0; j < nb * 4; j++) { let v = 0; for (let f = 0; f < c.n; f++) { v += a[j * c.n + f]; q[f * nb * 4 + j] = v / (c.q || 2047); } } const p = o.i16r(c.n * 3), hp = new Float32Array(c.n * 3); for (let i = 0; i < hp.length; i++) hp[i] = p[i] / 5000; clips[c.name] = { ...c, q, hp, src: men[MADE[c.name]] || null }; } return clips; };
/** the same person in other clothes: only the picture differs */
export const dressed = async (m, name, src) => ({ ...m, name, like: m.name, map: tx(await loadImage(src)) });
export async function openPeople(P) {
  const o = opener(P.bin), H = o.h, nb = H.names.length, men = {};
  for (const h of H.men) { const g = o.mesh(h.n[0], h.n[1], h.S), m = h.n[0], ji = new Uint8Array(m * 4), jw = new Uint8Array(m * 4); for (const t of [ji, jw]) for (let c = 0; c < 3; c++) { const a = o.u8(m); for (let i = 0; i < m; i++) t[i * 4 + c] = a[i]; } g.setAttribute("aJ", new THREE.BufferAttribute(ji, 4)); g.setAttribute("aW", new THREE.BufferAttribute(jw, 4, true)); const r = o.f32(nb * 7); men[h.name] = { ...h, geo: g, rest: Array.from({ length: nb }, (_, i) => ({ t: new THREE.Vector3(r[i * 7], r[i * 7 + 1], r[i * 7 + 2]), q: new THREE.Quaternion(r[i * 7 + 3], r[i * 7 + 4], r[i * 7 + 5], r[i * 7 + 6]).normalize() })) }; }
  const clips = readClips(o, H, nb, men); if (P.har) { const h = opener(P.har); Object.assign(clips, readClips(h, h.h, nb, {})); } // har: walking and standing taken from real people (xarita/yurish.py), they replace the old ones
  await Promise.all(Object.values(men).map(async (m) => { m.map = tx(await loadImage(P[m.name])); }));
  return { men, clips, names: H.names, par: H.par, nb };
}
