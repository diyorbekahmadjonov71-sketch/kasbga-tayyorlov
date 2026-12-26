// Odamlar: har xil odam turi bitta chaqiruvda chiziladi, suyaklar teksturadan olinadi. Harakatlar: yur, yurf, yurk, tez, tur, gap, jahl, otir; ustiga qoʻl, bosh va hokazo alohida burilishi mumkin.
// Har bir harakat odamning oʻz tanasiga moslanadi (shmos.js) va oyoqlar yerga qoʻyiladi; qadam uzunligi yurish tezligiga qarab tanlanadi, shuning uchun oyoq sirpanmaydi.
import * as THREE from "three";
import { neutral, tidy, planted, levels, carry, STEPS } from "./shmos.js";

const BONE = `
uniform highp sampler2D tB; uniform highp sampler2D tD; attribute vec4 aA; attribute vec4 aB; attribute vec4 aC; attribute vec4 aJ; attribute vec4 aW; varying vec3 vT;
mat3x4 bn(float j,float r){ int x=int(j)*3; int y=int(r); if(aC.w>.5) return mat3x4(texelFetch(tD,ivec2(x,y),0),texelFetch(tD,ivec2(x+1,y),0),texelFetch(tD,ivec2(x+2,y),0)); return mat3x4(texelFetch(tB,ivec2(x,y),0),texelFetch(tB,ivec2(x+1,y),0),texelFetch(tB,ivec2(x+2,y),0)); }
mat3x4 sk(float r){ mat3x4 m=bn(aJ.x,r)*aW.x; if(aW.y>.01) m+=bn(aJ.y,r)*aW.y; if(aW.z>.01) m+=bn(aJ.z,r)*aW.z; return m; }`;
const SKIN = `mat3x4 bm=sk(aB.x); if(aB.z>.02) bm=bm*(1.-aB.z)+sk(aB.y)*aB.z; float chh=cos(aA.w), shh=sin(aA.w); mat3 hr=mat3(chh,0.,-shh,0.,1.,0.,shh,0.,chh);`;
const q0 = new THREE.Quaternion(), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), v0 = new THREE.Vector3(), v1 = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1), Y = new THREE.Vector3(0, 1, 0);

// standing gestures: the feet stay planted while the hands speak
const TALK = new Set(["gap", "jahl", "kotar", "ochiqo", "tinglar", "kassa", "yelka", "qolbel", "tasdiq", "belda", "ochiq", "jonli", "salom", "suhbat", "tel", "bosh", "qolishqa", "chaqir"]);
const TALKS = ["gap", "ochiq", "kotar", "ochiqo", "suhbat", "belda"];
// clips in which the feet are not on the ground
const AIR = new Set(["otir", "otirm", "otgap", "qarsak", "uyqu", "yiqil"]), ease = (u) => u * u * (3 - 2 * u);
const WOMAN = /^(qizr?\d?|opa\d?|ypxf|uydaf|chgf(_\w+)?|bojf(_\w+)?|ayol\d?|bankf|solf|vazf|oqif|qz\d|dokf|ham|hom|tadf|sotuv)$/, CHILD = /^(bola|qizcha)$/, OLD = /^bobo\d?$/, kindOf = (n) => (WOMAN.test(n) ? "f" : CHILD.test(n) ? "c" : OLD.test(n) ? "o" : "m");
const GAIT = { m: "yur", f: "yurf", c: "tez", o: "yurk" }, SAME = { f: { tur: "turf" }, o: { tur: "turk" }, c: { tur: "turc" } };
const UPPER = { LeftShoulder: 1, RightShoulder: 1, LeftArm: 1, RightArm: 1, LeftForeArm: 1, RightForeArm: 1, LeftHand: 1, RightHand: 1, Spine: .6, Spine01: .4, Spine02: .3, neck: .5, Head: .5 };

/** the small girl was made with a school bag on her back: here it is pressed flat onto the back of her pinafore (the shader paints it like the pinafore) */
function flatBag(g) {
  const P = g.attributes.position, N = g.attributes.normal, n = P.count, p = new Float32Array(n * 3), q = new Float32Array(n * 3), sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  for (let i = 0; i < n; i++) { let x = P.getX(i), y = P.getY(i), z = P.getZ(i), a = N.getX(i), b = N.getY(i), c = N.getZ(i); const back = .035 * sm(.8, 1, y), w = .142 - .024 * sm(.66, .95, y); if (y > .57 && y < 1.045 && z < back + .012) { z = Math.max(z, back); x = Math.min(w, Math.max(-w, x)); a *= .35; b *= .2; c = -1; const l = Math.hypot(a, b, c); a /= l; b /= l; c /= l; } p.set([x, y, z], i * 3); q.set([a, b, c], i * 3); }
  g.setAttribute("position", new THREE.BufferAttribute(p, 3)); g.setAttribute("normal", new THREE.BufferAttribute(q, 3));
}

/** the folds of a made face are cut deeper than those of a real one: on the head every normal goes k of the way to the mean of its neighbours (r metres), so the light falls softly; the shape stays.
 *  box: the place of the sharp face picture, which has the shades of the nose and the lips in it already: there the light falls as on a smooth oval, so no dark patch appears under the nose */
function softHead(g, head, k, box, r = .024) {
  if (g.userData.soft) return; g.userData.soft = true; const P = g.attributes.position, N = g.attributes.normal, J = g.attributes.aJ, W = g.attributes.aW, F = [], n = P.count, w = new Float32Array(n), cell = new Map(), key = (x, y, z) => Math.floor(x / r) + "," + Math.floor(y / r) + "," + Math.floor(z / r), out = new Float32Array(n * 3); for (let i = 0; i < n; i++) { let s = 0; for (let c = 0; c < 3; c++) if (head.includes(J.getComponent(i, c))) s += W.getComponent(i, c); w[i] = Math.min(1, Math.max(0, (s - .35) / .4)); out.set([N.getX(i), N.getY(i), N.getZ(i)], i * 3); if (s > .2) { F.push(i); const q = key(P.getX(i), P.getY(i), P.getZ(i)); if (!cell.has(q)) cell.set(q, []); cell.get(q).push(i); } }
  for (const i of F) if (w[i] > 0) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), a = N.getX(i), b = N.getY(i), c = N.getZ(i), q = [x, y, z].map((v) => Math.floor(v / r)); let sx = 0, sy = 0, sz = 0; for (let u = -1; u < 2; u++) for (let v = -1; v < 2; v++) for (let t = -1; t < 2; t++) for (const j of cell.get((q[0] + u) + "," + (q[1] + v) + "," + (q[2] + t)) || []) { const d = ((P.getX(j) - x) ** 2 + (P.getY(j) - y) ** 2 + (P.getZ(j) - z) ** 2) / (r * r); if (d >= 1) continue; const e = N.getX(j), f = N.getY(j), h = N.getZ(j); if (e * a + f * b + h * c < -.6) continue; const m = (1 - d) ** 2; sx += e * m; sy += f * m; sz += h * m; } const l = Math.hypot(sx, sy, sz) || 1, m = k * w[i]; let ox = a + (sx / l - a) * m, oy = b + (sy / l - b) * m, oz = c + (sz / l - c) * m; if (box) { const u = (x - box[0]) / box[2] * 2 - 1, v = (y - box[1]) / box[3] * 2 - 1, d = Math.min(1, Math.max(0, (Math.hypot(u, v) - .6) / .4)), t = c > -.3 ? .66 * (1 - d * d * (3 - 2 * d)) : 0, e = Math.hypot(u * .8, v * .4, 1); ox += (u * .8 / e - ox) * t; oy += (v * .4 / e - oy) * t; oz += (1 / e - oz) * t; } const L = Math.hypot(ox, oy, oz) || 1; out.set([ox / L, oy / L, oz / L], i * 3); }
  g.setAttribute("normal", new THREE.BufferAttribute(out, 3));
}

export function createPeople(scene, D, env, { hi = true, max = 46, shadow = true, R = 170, noBag = false, posed = 40, soft = 0 } = {}) {
  /** people without a sharp face picture; made for each game: a shared one would keep the renderer of a closed game in memory */
  const NOFACE = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); NOFACE.colorSpace = THREE.SRGBColorSpace; NOFACE.needsUpdate = true;
  const { men, clips, names, par, nb } = D, J = Object.fromEntries(names.map((n, i) => [n, i]));
  const G = Array.from({ length: nb }, () => new THREE.Matrix4()), L = new THREE.Matrix4(), M = new THREE.Matrix4();
  const chain = (rest, get, hip, inv, out, o) => { for (let j = 0; j < nb; j++) { const r = rest[j]; L.compose(j ? r.t : hip, get(j), one); if (par[j] < 0) G[j].copy(L); else G[j].multiplyMatrices(G[par[j]], L); } if (out) for (let j = 0; j < nb; j++) { M.multiplyMatrices(G[j], inv[j]); const e = M.elements, k = o + j * 12; out[k] = e[0]; out[k + 1] = e[4]; out[k + 2] = e[8]; out[k + 3] = e[12]; out[k + 4] = e[1]; out[k + 5] = e[5]; out[k + 6] = e[9]; out[k + 7] = e[13]; out[k + 8] = e[2]; out[k + 9] = e[6]; out[k + 10] = e[10]; out[k + 11] = e[14]; } };
  const DYN = posed, dyn = new Float32Array(DYN * nb * 12), tD = new THREE.DataTexture(dyn, nb * 3, DYN, THREE.RGBAFormat, THREE.FloatType); tD.needsUpdate = true; const freeRow = Array.from({ length: DYN }, (_, i) => DYN - 1 - i);
  const T = {}, all = new Set(), bodies = new Map(), Bt = Array.from({ length: nb }, () => new THREE.Quaternion());
  /** one body (people who differ only in their clothes share it): its clips are worked out when they are first needed */
  const bodyOf = (m) => { let b = bodies.get(m.geo); if (!b) { b = { m, N: neutral(m, names, par), rows: {}, used: 0, cap: 96, d: null, u: { value: null } }; b.leg = b.N.leg; b.d = new Float32Array(b.cap * nb * 12); b.u.value = table(b); bodies.set(m.geo, b); } return b; };
  const table = (b) => { const t = new THREE.DataTexture(b.d, nb * 3, b.cap, THREE.RGBAFormat, THREE.FloatType); t.needsUpdate = true; return t; };
  const local = (r, f, j, out) => out.fromArray(r.q, (f * nb + j) * 4);
  /** clips are made ready when somebody first needs them: "yur:3" = the walk with steps of the 4th length, "gap.turf" = speaking over the quiet stand of women */
  const clipOf = (c) => {
    let k = clips[c]; if (k && !k.kan) k = clips[c] = tidy(k, c, neutral(k.src, names, par), par, J); if (k) return k; const i = c.indexOf(":"), p = c.indexOf(".");
    if (i > 0) { const g = c.slice(0, i); if (clips[g]) levels(clips, g, clipOf(g), par, J); } else if (p > 0) { const g = clipOf(c.slice(0, p)), st = clipOf(c.slice(p + 1)); clips[c] = planted(g, st, par, J); }
    return clips[c] || (clips[c] = clipOf(clips.tur && c !== "tur" ? "tur" : Object.keys(clips)[0]));
  };
  const rowsOf = (b, c) => {
    let r = b.rows[c]; if (r) return r; const k = clipOf(c), n = k.n, v = new THREE.Vector3(), { q, hip } = carry(k, b.m, b.N, par, J, k.g !== undefined ? k.g : c === "yugur" ? 2 : AIR.has(c) ? 0 : 1);
    if (b.used + n > b.cap) { while (b.used + n > b.cap) b.cap *= 2; const d = new Float32Array(b.cap * nb * 12); d.set(b.d); b.d = d; b.u.value.dispose(); b.u.value = table(b); }
    r = b.rows[c] = { row: b.used, hip, q, k, n }; for (let f = 0; f < n; f++) { for (let j = 0; j < nb; j++) local(r, f, j, Bt[j]).normalize(); chain(b.m.rest, (j) => Bt[j], v.fromArray(hip, f * 3), b.m.inv, b.d, (b.used + f) * nb * 12); }
    b.used += n; b.u.value.needsUpdate = true; return r;
  };
  const addType = (n) => {
    const m = men[n], rest = m.rest, inv = []; if (soft) softHead(m.geo, [J.Head, J.head_end, J.headfront, J.neck], soft, m.face && m.face.box); chain(rest, (j) => rest[j].q, rest[0].t, null, null, 0); for (let j = 0; j < nb; j++) inv.push(G[j].clone().invert()); m.inv = inv; m.G0 = G.map((g) => g.clone());
    const b = bodyOf(m), sort = kindOf(n);
    const g = new THREE.InstancedBufferGeometry(); for (const k in m.geo.attributes) g.setAttribute(k, m.geo.attributes[k]); g.setIndex(m.geo.index); const bag = noBag && (n === "qizcha" || n === "bola") ? n : ""; if (bag === "qizcha") flatBag(g); const A = {}; for (const k of ["aA", "aB", "aC"]) { A[k] = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4); A[k].setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, A[k]); } g.instanceCount = 0;
    const mt = hi ? new THREE.MeshStandardMaterial({ map: m.map, roughness: .82, envMapIntensity: .5 }) : new THREE.MeshLambertMaterial({ map: m.map }), un = { tB: b.u, tD: { value: tD } }, F = m.face, face = { tF: { value: F ? F.map : NOFACE }, uF: { value: F ? new THREE.Vector4(F.box[0], F.box[1], 1 / F.box[2], 1 / F.box[3]) : new THREE.Vector4() } };
    const vs = (s, nrm) => { Object.assign(s.uniforms, un); s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\n" + BONE).replace("#include <beginnormal_vertex>", SKIN + " vec3 objectNormal=hr*(normal*mat3(bm[0].xyz,bm[1].xyz,bm[2].xyz));").replace("#include <begin_vertex>", (nrm ? "" : SKIN) + " vec3 transformed=hr*((vec4(position,1.)*bm)*aB.w)+aA.xyz; vT=aC.rgb;"); };
    mt.onBeforeCompile = (s) => { vs(s, true); Object.assign(s.uniforms, face); if (bag) { s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying float vRy;").replace("vT=aC.rgb;", "vT=aC.rgb; vRy=position.y;"); s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vRy;").replace("#include <map_fragment>", "#include <map_fragment>\n { vec3 b=sqrt(diffuseColor.rgb); float bag=step(vRy,1.06)*" + (bag === "bola" ? "smoothstep(.20,.30,b.r-max(b.g,b.b))" : "smoothstep(.02,.05,min(b.r,b.b)-b.g)") + "; diffuseColor.rgb=mix(diffuseColor.rgb," + (bag === "bola" ? "vec3(.03,.035,.06)" : "vec3(.018,.0225,.034)") + ",bag); }"); } s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vT;").replace("#include <map_fragment>", "#include <map_fragment>\n { vec3 b=diffuseColor.rgb; float mx=max(b.r,max(b.g,b.b)), mn=min(b.r,min(b.g,b.b)); float skin=smoothstep(.02,.10,b.r-b.b)*step(b.b,b.g)*smoothstep(.12,.3,mx); diffuseColor.rgb=mix(b*vT,b,skin); qora=1.-smoothstep(.004,.05,mx); diffuseColor.rgb+=vec3(.0095,.0078,.0070)*qora; }").replace("#include <common>", "#include <common>\nfloat qora=0.;").replace("#include <lights_physical_fragment>", "#include <lights_physical_fragment>\n material.specularColor*=1.-.8*qora; material.specularF90*=1.-.8*qora;");
      // the sharp face: a picture of the front of the head, laid on the whole middle of the face (under the nose and the chin too), further out only on what looks ahead; towards the sides it goes over into the ordinary texture
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vRs;").replace("vT=aC.rgb;", "vT=aC.rgb; vRs=vec3(position.xy,normal.z);");
      s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vRs; uniform sampler2D tF; uniform vec4 uF;").replace("#include <map_fragment>", "#include <map_fragment>\n { vec2 fu=(vRs.xy-uF.xy)*uF.zw, fd=fu*2.-1.; float fr=length(fd); vec3 fc=texture2D(tF,clamp(fu,0.,1.)).rgb; diffuseColor.rgb=mix(diffuseColor.rgb,fc,(1.-smoothstep(.72,.98,fr))*mix(smoothstep(-.5,-.3,vRs.z),smoothstep(.12,.52,vRs.z),smoothstep(.42,.78,fr))*step(.0001,uF.z)); }"); };
    mt.customProgramCacheKey = () => "odam" + hi + bag; // the children without school bags have a shader of their own
    const dp = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); dp.onBeforeCompile = (s) => vs(s, false); dp.customProgramCacheKey = () => "odam soyasi";
    const mesh = new THREE.Mesh(g, mt); mesh.customDepthMaterial = dp; mesh.frustumCulled = false; mesh.castShadow = shadow; mesh.receiveShadow = true; mesh.visible = false; scene.add(mesh); T[n] = { m, mesh, g, A, n: 0, b, sort, same: SAME[sort] || {} };
  };
  for (const n in men) addType(n);
  /** more people come while the game runs: B = openPeople(...) */
  const add = (B) => { for (const c in B.clips) if (!clips[c]) clips[c] = B.clips[c]; for (const n in B.men) if (!T[n]) { men[n] = B.men[n]; addType(n); } };
  /** the clip a person really uses: women and children stand in their own way */
  const own = (t, c) => { const o = t.same[c]; if (o && clips[o]) return o; if (!TALK.has(c) || !clips[c]) return c; const s = t.same.tur; return c + "." + (s && clips[s] ? s : "tur"); };
  // ---- one person
  class Odam {
    constructor(type, o = {}) { this.type = type; this.x = this.y = this.z = this.h = 0; this.k = 1; this.clip = "tur"; this.t = Math.random() * 9; this.rate = 1; this.v = 0; this.tint = [1, 1, 1]; this.on = true; this.old = null; this.f = 1; this.pose = null; this.row = -1; this.sh = true; Object.assign(this, o); all.add(this); }
    play(c, fade = .28) { if (c === this.clip) return; this.old = [this.clip, this.t]; this.f = 0; this.fd = fade; this.clip = c; const k = clipOf(own(T[this.type], c)), d = k.n / k.fps; this.t = k.walk ? d * (Math.random() < .5 ? .3 : .8) : Math.random() * d; }
    /** walking speed in metres a second: the length of the steps and their number grow together with it, as people really walk */
    walk(v) {
      if (v < .08) { this.v = 0; this.play(this.still || "tur"); this.rate = 1; return; }
      const t = T[this.type]; let g = this.gait || GAIT[t.sort]; if (!clips[g]) g = "yur"; const u = v / (t.b.leg * this.k), was = this.clip.startsWith(g + ":") ? this.clip : null; let c = was; this.v = v;
      if (!was || Math.abs(Math.log(u / clipOf(was).speed)) > .19) { let best = 9; for (let i = 0; i < STEPS.length; i++) { const e = Math.abs(Math.log(u / clipOf(g + ":" + i).speed)); if (e < best) { best = e; c = g + ":" + i; } } }
      const k = clipOf(c); if (c !== was) { if (was) { const w = clipOf(was); this.t = ((this.t * w.fps / w.n) % 1) * k.n / k.fps; this.clip = c; } else this.play(c, .3); } this.rate = Math.min(1.5, Math.max(.6, u / k.speed));
    }
    remove() { all.delete(this); if (this.row >= 0) { freeRow.push(this.row); this.row = -1; } }
    get height() { return T[this.type].m.h * this.k; }
    /** where a joint is now (world), from the last pose or clip */
    joint(name, out = new THREE.Vector3()) { solve(this); return out.setFromMatrixPosition(G[J[name]]).multiplyScalar(this.k).applyAxisAngle(Y, this.h).add(v1.set(this.x, this.y, this.z)); }
    /** how a joint has moved from the model at rest: takes a point of that model to its place in the world */
    frame(name, out = new THREE.Matrix4()) { solve(this); return out.makeRotationY(this.h).scale(v1.setScalar(this.k)).setPosition(this.x, this.y, this.z).multiply(G[J[name]]).multiply(T[this.type].m.inv[J[name]]); }
  }
  // tools for hand-made poses: directions are in the person's own space (x left hand, y up, z forward)
  const cur = Array.from({ length: nb }, () => new THREE.Quaternion()), hipN = new THREE.Vector3(), GQ = Array.from({ length: nb }, () => new THREE.Quaternion());
  const base = (p) => {
    const t = T[p.type], r = rowsOf(t.b, own(t, p.clip)), k = r.k, f = ((p.t * k.fps) % r.n + r.n) % r.n, a = Math.floor(f), b = (a + 1) % r.n, u = f - a; for (let j = 0; j < nb; j++) { local(r, a, j, cur[j]).slerp(local(r, b, j, q1), u); } hipN.fromArray(r.hip, a * 3).lerp(v0.fromArray(r.hip, b * 3), u);
    if (p.old && p.f < 1) { const o = rowsOf(t.b, own(t, p.old[0])), g = Math.floor(((p.old[1] * o.k.fps) % o.n + o.n) % o.n), w = 1 - ease(p.f); for (let j = 0; j < nb; j++) cur[j].slerp(local(o, g, j, q1), w); hipN.lerp(v0.fromArray(o.hip, g * 3), w); }
  };
  const globalQ = (j) => { GQ[j].copy(cur[j]); for (let k = par[j]; k >= 0; k = par[k]) GQ[j].premultiply(cur[k]); return GQ[j]; };
  const tool = { J, cur, hip: hipN, aim(n, x, y, z, w = 1) { const j = J[n], g = globalQ(j).clone(), d = v0.set(0, 1, 0).applyQuaternion(g), q = q1.setFromUnitVectors(d, v1.set(x, y, z).normalize()); g.premultiply(q); const pq = par[j] >= 0 ? globalQ(par[j]).clone().invert() : q0.identity(); cur[j].slerp(pq.multiply(g), w); }, turn(n, ax, a) { cur[J[n]].multiply(q0.setFromAxisAngle(v0.set(ax === "x" ? 1 : 0, ax === "y" ? 1 : 0, ax === "z" ? 1 : 0), a)); }, spin(n, ax, a) { const j = J[n], p = par[j] >= 0 ? globalQ(par[j]).clone() : new THREE.Quaternion(), r = q0.setFromAxisAngle(v0.set(ax === "x" ? 1 : 0, ax === "y" ? 1 : 0, ax === "z" ? 1 : 0), a); cur[j].premultiply(p.clone().invert().multiply(r.clone()).multiply(p)); } };
  /** reach(side, point, elbow): hand to a point in the person's own space */
  tool.reach = (side, p, bend) => reach(tool, { G, J, pose: () => chain(T[tool.type].m.rest, (j) => cur[j], hipN, null, null, 0) }, side, p, bend); tool.hide = new Set();
  /** another clip laid over the pose: over(clip, seconds, weight, joints), by default only the arms, the chest and the head (speaking with the hands) */
  tool.over = (c, sec, w, part = UPPER) => { const t = T[tool.type], r = rowsOf(t.b, c), k = r.k, f = ((sec * k.fps) % r.n + r.n) % r.n, a = Math.floor(f), b = (a + 1) % r.n; for (const n in part) { const j = J[n]; local(r, a, j, q1).slerp(local(r, b, j, q2), f - a); cur[j].slerp(q1, w * part[n]); } };
  /** speaking with the hands: one gesture clip after another, no two people the same (who: a number of the person's own) */
  tool.talk = (sec, w, who = 0) => { if (w < .01) return; const L = TALKS.filter((c) => clips[c]); if (!L.length) return; const D = 5.2, i = Math.floor(sec / D), u = sec - i * D, at = (k) => L[Math.abs(Math.floor(who * 7.3) + k * 3) % L.length], f = ease(Math.min(1, u / .7)); if (f < 1) tool.over(at(i - 1), sec, w); tool.over(at(i), sec, f < 1 ? w * f : w); };
  /** a foot standing flat (or turned up by pitch) and pointing yaw away from straight ahead, whatever the leg does */
  tool.foot = (side, yaw = 0, pitch = 0) => { const j = J[side + "Foot"], N = T[tool.type].b.N, g = q2.setFromAxisAngle(Y, yaw).multiply(q0.setFromAxisAngle(v0.set(1, 0, 0), pitch)).multiply(N.K[j]).clone(); cur[j].copy(globalQ(par[j]).clone().invert().multiply(g)); const b = J[side + "ToeBase"]; cur[b].copy(N.K[j]).invert().multiply(N.K[b]); };
  /** where a joint of the pose being made is, in the person's own space */
  tool.pos = (n, out = new THREE.Vector3()) => { chain(T[tool.type].m.rest, (j) => cur[j], hipN, null, null, 0); return out.setFromMatrixPosition(G[J[n]]); };
  /** a small child: the head is bigger than on the model it was made from (p.big = 1.2) */
  const HEAD = [...Array(nb).keys()].filter((j) => { for (let k = j; k >= 0; k = par[k]) if (k === J.Head) return true; return false; }), grow = (p) => { const o = p.row * nb * 12, e = G[J.Head].elements, c = [e[12], e[13], e[14]], k = p.big; for (const j of HEAD) for (let r = 0; r < 3; r++) { const i = o + j * 12 + r * 4; dyn[i] *= k; dyn[i + 1] *= k; dyn[i + 2] *= k; dyn[i + 3] = dyn[i + 3] * k + c[r] * (1 - k); } };
  const solve = (p) => { base(p); tool.type = p.type; tool.hide.clear(); if (p.pose) p.pose(tool, p); chain(T[p.type].m.rest, (j) => cur[j], hipN, T[p.type].m.inv, p.row >= 0 ? dyn : null, p.row * nb * 12); if (p.big && p.row >= 0) grow(p); if (p.row >= 0) for (const n of tool.hide) { const o = p.row * nb * 12 + J[n] * 12, e = G[J[n]].elements; for (let k = 0; k < 12; k++) dyn[o + k] = 0; dyn[o + 3] = e[12]; dyn[o + 7] = e[13]; dyn[o + 11] = e[14]; } };
  let cam = null, tick = 0;
  const update = (dt, camera) => {
    cam = camera; tick++; const cx = camera.position.x, cz = camera.position.z; for (const n in T) T[n].n = 0; let dirty = false;
    for (const p of all) {
      p.t += dt * p.rate; if (p.f < 1) { p.f += dt / p.fd; if (p.f >= 1) p.old = null; } if (!p.on) { if (p.row >= 0) { freeRow.push(p.row); p.row = -1; } continue; } // a hidden person gives the bone row back
      const d = (p.x - cx) ** 2 + (p.z - cz) ** 2; if (d > R * R && !p.far) continue; const t = T[p.type]; if (t.n >= max) continue; const i = t.n++ * 4;
      t.A.aA.array.set([p.x, p.y, p.z, p.h], i); let a, b, u, dy = 0; if (p.pose) { let nw = false; if (p.row < 0) { p.row = freeRow.length ? freeRow.pop() : -1; nw = true; } if (p.row >= 0) { /* p.every: a person who hardly moves is worked out once in so many frames */ if (nw || !p.every || (tick + p.row) % p.every === 0) { solve(p); dirty = true; } a = b = p.row; u = 0; dy = 1; } } else if (p.row >= 0) { freeRow.push(p.row); p.row = -1; }
      if (!dy) { const r = rowsOf(t.b, own(t, p.clip)), f = ((p.t * r.k.fps) % r.n + r.n) % r.n; if (p.old && p.f < 1) { const o = rowsOf(t.b, own(t, p.old[0])); a = o.row + Math.floor(((p.old[1] * o.k.fps) % o.n + o.n) % o.n); b = r.row + Math.floor(f); u = ease(p.f); } else { a = r.row + Math.floor(f); b = r.row + (Math.floor(f) + 1) % r.n; u = hi || d < 900 ? f - Math.floor(f) : 0; } }
      t.A.aB.array.set([a, b, u, p.k], i); t.A.aC.array.set([p.tint[0], p.tint[1], p.tint[2], dy], i);
    }
    for (const n in T) { const t = T[n]; t.g.instanceCount = t.n; t.mesh.visible = t.n > 0; if (t.n) for (const k in t.A) { t.A[k].clearUpdateRanges(); t.A[k].addUpdateRange(0, t.n * 4); t.A[k].needsUpdate = true; } } if (dirty) tD.needsUpdate = true;
  };
  return { Odam, all, update, add, get types() { return Object.keys(T); }, J, clips };
}

/** two-bone reach: turns upper arm and forearm so that the hand comes to point p (person's own space); bend = where the elbow goes */
export function reach(tool, T, side, p, bend) {
  const v = (n) => T.G[T.J[n]], A = side + "Arm", F = side + "ForeArm", H = side + "Hand"; T.pose(); const a = new THREE.Vector3().setFromMatrixPosition(v(A)), b = new THREE.Vector3().setFromMatrixPosition(v(F)), c = new THREE.Vector3().setFromMatrixPosition(v(H)), l1 = a.distanceTo(b), l2 = b.distanceTo(c), d = new THREE.Vector3().subVectors(p, a), L = Math.min(l1 + l2 - .002, Math.max(.05, d.length())); d.normalize(); const x = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - x * x)), n = bend.clone().addScaledVector(d, -bend.dot(d)).normalize(), e = a.clone().addScaledVector(d, x).addScaledVector(n, h), t = a.clone().addScaledVector(d, L);
  tool.aim(A, e.x - a.x, e.y - a.y, e.z - a.z); tool.aim(F, t.x - e.x, t.y - e.y, t.z - e.z);
}
