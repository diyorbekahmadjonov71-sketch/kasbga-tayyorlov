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
/** how far (radians) the collarbones are let down in every clip: the models came with the shoulders pulled up into a hard corner.
 *  The upper arm is turned back by the same amount, so the arms keep their direction and the clips their movement: only the shoulders drop */
/** the collarbones of the models stood out level or even raised (in "tur" by 13 degrees, in the model at rest level): the shoulders came out square
 *  and high. Every clip gets its collarbones let down, about the body's forward axis, until on average over the clip they slope by SHOULDER_T
 *  (a clip whose collarbones already slope more, like walking, stays as it is); the turn is the same for the whole clip, so a shrug still shrugs */
const G0 = typeof globalThis !== "undefined" ? globalThis : {};
export const SHOULDER_T = G0.SH_T !== undefined ? G0.SH_T * Math.PI / 180 : -22 * Math.PI / 180;
/** how far the collarbones of the model at rest (as the room games stand people) go down to the same slope */
export const SHOULDER = G0.SH_DROP === 0 ? 0 : Math.max(0, -SHOULDER_T);
const ARM_T = (G0.SH_ARM !== undefined ? G0.SH_ARM : -79) * Math.PI / 180; // how steeply the upper arm hangs when standing still
const ARM_KEEP = .8; // the arms follow the collarbone a fifth of the way: they hang a little closer to the body
function relax(clips, names, par, men) {
  if (G0.SH_DROP === 0) return; const J = Object.fromEntries(names.map((n, i) => [n, i])), nb = names.length, G = Array.from({ length: nb }, () => new THREE.Quaternion()), q = new THREE.Quaternion(), r = new THREE.Quaternion(), P = new THREE.Quaternion(), s0 = new THREE.Quaternion(), s1 = new THREE.Quaternion(), a0 = new THREE.Quaternion(), Z = new THREE.Vector3(0, 0, 1), d = new THREE.Vector3();
  const m0 = Object.values(men)[0]; if (!m0) return;
  const sides = [["LeftShoulder", "LeftArm", -1], ["RightShoulder", "RightArm", 1]].filter(([a, b]) => J[a] !== undefined && J[b] !== undefined && par[J[b]] === J[a]).map(([a, b, sg]) => ({ S: J[a], A: J[b], F: J[b.replace("Arm", "ForeArm")], sg, bone: m0.rest[J[b]].t.clone().normalize() }));
  const globals = (c, f) => { for (let j = 0; j < nb; j++) { q.fromArray(c.q, (f * nb + j) * 4).normalize(); if (par[j] < 0) G[j].copy(q); else G[j].multiplyQuaternions(G[par[j]], q); } };
  for (const c of Object.values(clips)) {
    const drop = sides.map((s) => { let e = 0; for (let f = 0; f < c.n; f++) { globals(c, f); d.copy(s.bone).applyQuaternion(G[s.S]); e += Math.atan2(d.y, Math.hypot(d.x, d.z)); } return Math.max(0, e / c.n - SHOULDER_T); });
    if (!drop[0] && !drop[1]) continue;
    for (let f = 0; f < c.n; f++) {
      globals(c, f); const at = (j) => (f * nb + j) * 4;
      sides.forEach((s, k) => {
        if (!drop[k]) return; P.copy(G[par[s.S]]); r.setFromAxisAngle(Z, s.sg * drop[k]);
        s0.fromArray(c.q, at(s.S)).normalize(); a0.fromArray(c.q, at(s.A)).normalize();
        s1.copy(P).invert().multiply(r).multiply(P).multiply(s0); // the collarbone turned down about the body's forward axis
        const a1 = s1.clone().invert().multiply(s0).multiply(a0); a1.copy(a0.clone().slerp(a1, ARM_KEEP)); // the upper arm keeps (most of) its direction in the world
        s1.toArray(c.q, at(s.S)); a1.toArray(c.q, at(s.A));
      });
    }
  }
  // standing still ("tur") the arms were held out from the body like a shop dummy's: the upper arms come in until they hang by ARM_T on average
  const c = clips.tur; if (!c) return; const up = sides.map((s) => s.F !== undefined && par[s.F] === s.A ? m0.rest[s.F].t.clone().normalize() : null);
  const lift = sides.map((s, k) => { if (!up[k]) return 0; let e = 0; for (let f = 0; f < c.n; f++) { globals(c, f); d.copy(up[k]).applyQuaternion(G[s.A]); e += Math.atan2(d.y, Math.hypot(d.x, d.z)); } return Math.max(0, e / c.n - ARM_T); });
  for (let f = 0; f < c.n; f++) { globals(c, f); sides.forEach((s, k) => { if (!lift[k]) return; P.copy(G[s.S]); r.setFromAxisAngle(Z, s.sg * lift[k]); a0.fromArray(c.q, (f * nb + s.A) * 4).normalize(); a0.premultiply(P.clone().invert().multiply(r).multiply(P)); a0.toArray(c.q, (f * nb + s.A) * 4); }); }
}
/** a stronger build for a model (the YPX officer): wider shoulders (longer collarbones), broader and deeper chest, a flatter belly, thicker neck,
 *  rounder shoulders, thicker upper arms and forearms. The vertices move in the bind pose by how much they follow each bone and the collarbones
 *  get longer by as much, so every clip and pose still fits the body */
export const BUILD = { ypx: { span: .042, chest: 1.2, depth: 1.14, belly: .88, neck: 1.2, delt: .04, arm: 1.36, fore: 1.22 } };
function strong(m, names, par, o) {
  const nb = names.length, J = Object.fromEntries(names.map((n, i) => [n, i])), L = new THREE.Matrix4(), one = new THREE.Vector3(1, 1, 1);
  const where = () => { const G = [], at = []; for (let j = 0; j < nb; j++) { L.compose(m.rest[j].t, m.rest[j].q, one); G[j] = par[j] < 0 ? L.clone() : G[par[j]].clone().multiply(L); at[j] = new THREE.Vector3().setFromMatrixPosition(G[j]); } return at; };
  const P = m.geo.attributes.position, A = m.geo.attributes.aJ.array, W = m.geo.attributes.aW.array, sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const v = new THREE.Vector3(), q = new THREE.Vector3(), d = new THREE.Vector3(), wOf = (i) => { const w = {}; for (let c = 0; c < 3; c++) { const k = W[i * 4 + c] / 255; if (k > 0) w[A[i * 4 + c]] = (w[A[i * 4 + c]] || 0) + k; } return w; };
  // wider shoulders: each collarbone gets longer by o.span, and what hangs on the arm moves out with it
  let at = where(); const SIDES = ["Left", "Right"].map((s) => { const sh = J[s + "Shoulder"], a = J[s + "Arm"], dv = new THREE.Vector3().subVectors(at[a], at[sh]); dv.y = 0; dv.normalize().multiplyScalar(o.span); return { s, sh, a, dv, arm: [a, J[s + "ForeArm"], J[s + "Hand"]] }; });
  for (let i = 0; i < P.count; i++) { const w = wOf(i); v.set(P.getX(i), P.getY(i), P.getZ(i)); for (const S of SIDES) { let k = .45 * (w[S.sh] || 0); for (const j of S.arm) k += w[j] || 0; if (k > 0) v.addScaledVector(S.dv, Math.min(1, k)); } P.setXYZ(i, v.x, v.y, v.z); }
  for (const S of SIDES) { const r = m.rest[S.a], len = r.t.length(); r.t.multiplyScalar((len + o.span) / len); }
  at = where();
  const yb = at[J.Spine01].y - .04, y1 = at[J.Spine].y + (at[J.neck].y - at[J.Spine].y) * .3, yh = at[J.Hips].y + .03, z0 = at[J.Spine01].z;
  const seg = (p, a, b) => { const ab = d.subVectors(b, a), t = Math.min(1, Math.max(0, q.subVectors(p, a).dot(ab) / ab.lengthSq())); return q.copy(a).addScaledVector(ab, t); };
  const TORSO = [J.Hips, J.Spine02, J.Spine01, J.Spine, J.LeftShoulder, J.RightShoulder];
  for (let i = 0; i < P.count; i++) {
    v.set(P.getX(i), P.getY(i), P.getZ(i)); const w = wOf(i);
    let wt = 0; for (const j of TORSO) wt += w[j] || 0; wt = Math.min(1, wt);
    if (wt > 0) {
      const t = sm(yb, y1, v.y) * wt; v.x *= 1 + (o.chest - 1) * t; v.z = z0 + (v.z - z0) * (1 + (o.depth - 1) * t); // the chest and the back
      const b = sm(yh, yh + .08, v.y) * (1 - sm(yb - .02, yb + .08, v.y)) * wt; if (b > 0 && v.z > z0) v.z = z0 + (v.z - z0) * (1 + (o.belly - 1) * b); // a flatter belly
    }
    const wn = (w[J.neck] || 0); if (wn > 0) { const c = at[J.neck]; v.x = c.x + (v.x - c.x) * (1 + (o.neck - 1) * wn); v.z = c.z + (v.z - c.z) * (1 + (o.neck - 1) * wn); }
    for (const S of SIDES) {
      const a = at[S.a], f = at[S.arm[1]], h = at[S.arm[2]], wa = w[S.a] || 0, wf = w[S.arm[1]] || 0, ws = w[S.sh] || 0;
      if (wa > 0) { const c = seg(v, a, f); v.addScaledVector(d.subVectors(v, c), (o.arm - 1) * wa); }
      if (wf > 0) { const c = seg(v, f, h); v.addScaledVector(d.subVectors(v, c), (o.fore - 1) * wf); }
      const r = v.distanceTo(a); if (r < .15 && wa + ws > 0) v.addScaledVector(d.subVectors(v, a).normalize(), o.delt * (1 - r / .15) * Math.min(1, wa + ws)); // the round of the shoulder
    }
    P.setXYZ(i, v.x, v.y, v.z);
  }
  P.needsUpdate = true; m.geo.computeBoundingSphere();
}
/** the same person in other clothes: only the picture differs */
export const dressed = async (m, name, src) => ({ ...m, name, like: m.name, map: tx(await loadImage(src)) });
export async function openPeople(P) {
  const o = opener(P.bin), H = o.h, nb = H.names.length, men = {};
  for (const h of H.men) { const g = o.mesh(h.n[0], h.n[1], h.S), m = h.n[0], ji = new Uint8Array(m * 4), jw = new Uint8Array(m * 4); for (const t of [ji, jw]) for (let c = 0; c < 3; c++) { const a = o.u8(m); for (let i = 0; i < m; i++) t[i * 4 + c] = a[i]; } g.setAttribute("aJ", new THREE.BufferAttribute(ji, 4)); g.setAttribute("aW", new THREE.BufferAttribute(jw, 4, true)); const r = o.f32(nb * 7); men[h.name] = { ...h, geo: g, rest: Array.from({ length: nb }, (_, i) => ({ t: new THREE.Vector3(r[i * 7], r[i * 7 + 1], r[i * 7 + 2]), q: new THREE.Quaternion(r[i * 7 + 3], r[i * 7 + 4], r[i * 7 + 5], r[i * 7 + 6]).normalize() })) }; }
  const clips = {}; for (const c of H.clips) { const k = c.n * nb * 4, a = o.i16(k), q = new Float32Array(k); for (let j = 0; j < nb * 4; j++) { let v = 0; for (let f = 0; f < c.n; f++) { v += a[j * c.n + f]; q[f * nb * 4 + j] = v / 2047; } } const p = o.i16r(c.n * 3), hp = new Float32Array(c.n * 3); for (let i = 0; i < hp.length; i++) hp[i] = p[i] / 5000; clips[c.name] = { ...c, q, hp }; }
  relax(clips, H.names, H.par, men); if (G0.SH_BULK !== 0) for (const n in men) if (BUILD[n]) strong(men[n], H.names, H.par, BUILD[n]);
  await Promise.all(Object.values(men).map(async (m) => { m.map = tx(await loadImage(P[m.name])); }));
  return { men, clips, names: H.names, par: H.par, nb };
}
