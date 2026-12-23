// Odamlar: har xil odam turi bitta chaqiruvda chiziladi, suyaklar teksturadan olinadi. Harakatlar: yur, yurf, tez, tur, gap, jahl, otir; ustiga qoʻl, bosh va hokazo alohida burilishi mumkin.
import * as THREE from "three";

const BONE = `
uniform highp sampler2D tB; uniform highp sampler2D tD; attribute vec4 aA; attribute vec4 aB; attribute vec4 aC; attribute vec4 aJ; attribute vec4 aW; varying vec3 vT;
mat3x4 bn(float j,float r){ int x=int(j)*3; int y=int(r); if(aC.w>.5) return mat3x4(texelFetch(tD,ivec2(x,y),0),texelFetch(tD,ivec2(x+1,y),0),texelFetch(tD,ivec2(x+2,y),0)); return mat3x4(texelFetch(tB,ivec2(x,y),0),texelFetch(tB,ivec2(x+1,y),0),texelFetch(tB,ivec2(x+2,y),0)); }
mat3x4 sk(float r){ mat3x4 m=bn(aJ.x,r)*aW.x; if(aW.y>.01) m+=bn(aJ.y,r)*aW.y; if(aW.z>.01) m+=bn(aJ.z,r)*aW.z; return m; }`;
const SKIN = `mat3x4 bm=sk(aB.x); if(aB.z>.02) bm=bm*(1.-aB.z)+sk(aB.y)*aB.z; float chh=cos(aA.w), shh=sin(aA.w); mat3 hr=mat3(chh,0.,-shh,0.,1.,0.,shh,0.,chh);`;
const q0 = new THREE.Quaternion(), q1 = new THREE.Quaternion(), v0 = new THREE.Vector3(), v1 = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1), Y = new THREE.Vector3(0, 1, 0);

/** the small girl was made with a school bag on her back: here it is pressed flat onto the back of her pinafore (the shader paints it like the pinafore) */
function flatBag(g) {
  const P = g.attributes.position, N = g.attributes.normal, n = P.count, p = new Float32Array(n * 3), q = new Float32Array(n * 3), sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  for (let i = 0; i < n; i++) { let x = P.getX(i), y = P.getY(i), z = P.getZ(i), a = N.getX(i), b = N.getY(i), c = N.getZ(i); const back = .035 * sm(.8, 1, y), w = .142 - .024 * sm(.66, .95, y); if (y > .57 && y < 1.045 && z < back + .012) { z = Math.max(z, back); x = Math.min(w, Math.max(-w, x)); a *= .35; b *= .2; c = -1; const l = Math.hypot(a, b, c); a /= l; b /= l; c /= l; } p.set([x, y, z], i * 3); q.set([a, b, c], i * 3); }
  g.setAttribute("position", new THREE.BufferAttribute(p, 3)); g.setAttribute("normal", new THREE.BufferAttribute(q, 3));
}

/** the folds of a made face are cut deeper than those of a real one: on the head every normal goes k of the way to the mean of its neighbours (r metres), so the light falls softly; the shape stays */
function softHead(g, head, k, r = .024) {
  if (g.userData.soft) return; g.userData.soft = true; const P = g.attributes.position, N = g.attributes.normal, J = g.attributes.aJ, W = g.attributes.aW, F = [], n = P.count, w = new Float32Array(n), cell = new Map(), key = (x, y, z) => Math.floor(x / r) + "," + Math.floor(y / r) + "," + Math.floor(z / r), out = new Float32Array(n * 3); for (let i = 0; i < n; i++) { let s = 0; for (let c = 0; c < 3; c++) if (head.includes(J.getComponent(i, c))) s += W.getComponent(i, c); w[i] = Math.min(1, Math.max(0, (s - .35) / .4)); out.set([N.getX(i), N.getY(i), N.getZ(i)], i * 3); if (s > .2) { F.push(i); const q = key(P.getX(i), P.getY(i), P.getZ(i)); if (!cell.has(q)) cell.set(q, []); cell.get(q).push(i); } }
  for (const i of F) if (w[i] > 0) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), a = N.getX(i), b = N.getY(i), c = N.getZ(i), q = [x, y, z].map((v) => Math.floor(v / r)); let sx = 0, sy = 0, sz = 0; for (let u = -1; u < 2; u++) for (let v = -1; v < 2; v++) for (let t = -1; t < 2; t++) for (const j of cell.get((q[0] + u) + "," + (q[1] + v) + "," + (q[2] + t)) || []) { const d = ((P.getX(j) - x) ** 2 + (P.getY(j) - y) ** 2 + (P.getZ(j) - z) ** 2) / (r * r); if (d >= 1) continue; const e = N.getX(j), f = N.getY(j), h = N.getZ(j); if (e * a + f * b + h * c < -.6) continue; const m = (1 - d) ** 2; sx += e * m; sy += f * m; sz += h * m; } const l = Math.hypot(sx, sy, sz) || 1, m = k * w[i]; let ox = a + (sx / l - a) * m, oy = b + (sy / l - b) * m, oz = c + (sz / l - c) * m; const L = Math.hypot(ox, oy, oz) || 1; out.set([ox / L, oy / L, oz / L], i * 3); }
  g.setAttribute("normal", new THREE.BufferAttribute(out, 3));
}

export function createPeople(scene, D, env, { hi = true, max = 46, shadow = true, R = 170, noBag = false, posed = 40, soft = 0 } = {}) {
  const { men, clips, names, par, nb } = D, J = Object.fromEntries(names.map((n, i) => [n, i])), rows = {}; let total = 0; for (const n in clips) { rows[n] = total; total += clips[n].n; }
  const G = Array.from({ length: nb }, () => new THREE.Matrix4()), L = new THREE.Matrix4(), M = new THREE.Matrix4();
  const chain = (rest, get, hip, inv, out, o) => { for (let j = 0; j < nb; j++) { const r = rest[j]; L.compose(j ? r.t : hip, get(j), one); if (par[j] < 0) G[j].copy(L); else G[j].multiplyMatrices(G[par[j]], L); } if (out) for (let j = 0; j < nb; j++) { M.multiplyMatrices(G[j], inv[j]); const e = M.elements, k = o + j * 12; out[k] = e[0]; out[k + 1] = e[4]; out[k + 2] = e[8]; out[k + 3] = e[12]; out[k + 4] = e[1]; out[k + 5] = e[5]; out[k + 6] = e[9]; out[k + 7] = e[13]; out[k + 8] = e[2]; out[k + 9] = e[6]; out[k + 10] = e[10]; out[k + 11] = e[14]; } };
  const DYN = posed, dyn = new Float32Array(DYN * nb * 12), tD = new THREE.DataTexture(dyn, nb * 3, DYN, THREE.RGBAFormat, THREE.FloatType); tD.needsUpdate = true; const freeRow = Array.from({ length: DYN }, (_, i) => DYN - 1 - i);
  const T = {}, all = new Set();
  const addType = (n) => {
    const m = men[n], rest = m.rest, inv = []; if (soft) softHead(m.geo, [J.Head, J.head_end, J.headfront, J.neck], soft); chain(rest, (j) => rest[j].q, rest[0].t, null, null, 0); for (let j = 0; j < nb; j++) inv.push(G[j].clone().invert()); m.inv = inv; m.G0 = G.map((g) => g.clone());
    const same = m.like && T[m.like], d = same ? null : new Float32Array(total * nb * 12), hip = new THREE.Vector3(); if (!same) for (const c in clips) { const k = clips[c], s = rest[0].t.y / k.hy; for (let f = 0; f < k.n; f++) { hip.set(k.hp[f * 3] * s, rest[0].t.y + k.hp[f * 3 + 1] * s, k.hp[f * 3 + 2] * s); chain(rest, (j) => q0.set(k.q[(f * nb + j) * 4], k.q[(f * nb + j) * 4 + 1], k.q[(f * nb + j) * 4 + 2], k.q[(f * nb + j) * 4 + 3]).normalize(), hip, inv, d, (rows[c] + f) * nb * 12); } }
    const tB = same ? same.tB : new THREE.DataTexture(d, nb * 3, total, THREE.RGBAFormat, THREE.FloatType); if (!same) tB.needsUpdate = true; // m.like: the same body in other clothes
    const g = new THREE.InstancedBufferGeometry(); for (const k in m.geo.attributes) g.setAttribute(k, m.geo.attributes[k]); g.setIndex(m.geo.index); const bag = noBag && (n === "qizcha" || n === "bola") ? n : ""; if (bag === "qizcha") flatBag(g); const A = {}; for (const k of ["aA", "aB", "aC"]) { A[k] = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4); A[k].setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, A[k]); } g.instanceCount = 0;
    const mt = hi ? new THREE.MeshStandardMaterial({ map: m.map, roughness: .82, envMapIntensity: .5 }) : new THREE.MeshLambertMaterial({ map: m.map }), un = { tB: { value: tB }, tD: { value: tD } };
    const vs = (s, nrm) => { Object.assign(s.uniforms, un); s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\n" + BONE).replace("#include <beginnormal_vertex>", SKIN + " vec3 objectNormal=hr*(normal*mat3(bm[0].xyz,bm[1].xyz,bm[2].xyz));").replace("#include <begin_vertex>", (nrm ? "" : SKIN) + " vec3 transformed=hr*((vec4(position,1.)*bm)*aB.w)+aA.xyz; vT=aC.rgb;"); };
    mt.onBeforeCompile = (s) => { vs(s, true); if (bag) { s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying float vRy;").replace("vT=aC.rgb;", "vT=aC.rgb; vRy=position.y;"); s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vRy;").replace("#include <map_fragment>", "#include <map_fragment>\n { vec3 b=sqrt(diffuseColor.rgb); float bag=step(vRy,1.06)*" + (bag === "bola" ? "smoothstep(.20,.30,b.r-max(b.g,b.b))" : "smoothstep(.02,.05,min(b.r,b.b)-b.g)") + "; diffuseColor.rgb=mix(diffuseColor.rgb," + (bag === "bola" ? "vec3(.03,.035,.06)" : "vec3(.018,.0225,.034)") + ",bag); }"); } s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vT;").replace("#include <map_fragment>", "#include <map_fragment>\n { vec3 b=diffuseColor.rgb; float mx=max(b.r,max(b.g,b.b)), mn=min(b.r,min(b.g,b.b)); float skin=smoothstep(.02,.10,b.r-b.b)*step(b.b,b.g)*smoothstep(.12,.3,mx); diffuseColor.rgb=mix(b*vT,b,skin); qora=1.-smoothstep(.004,.05,mx); diffuseColor.rgb+=vec3(.0095,.0078,.0070)*qora; }").replace("#include <common>", "#include <common>\nfloat qora=0.;").replace("#include <lights_physical_fragment>", "#include <lights_physical_fragment>\n material.specularColor*=1.-.8*qora; material.specularF90*=1.-.8*qora;"); };
    mt.customProgramCacheKey = () => "odam" + hi + bag; // the children without school bags have a shader of their own
    const dp = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); dp.onBeforeCompile = (s) => vs(s, false); dp.customProgramCacheKey = () => "odam soyasi";
    const mesh = new THREE.Mesh(g, mt); mesh.customDepthMaterial = dp; mesh.frustumCulled = false; mesh.castShadow = shadow; mesh.receiveShadow = true; mesh.visible = false; scene.add(mesh); T[n] = { m, mesh, g, A, n: 0, tB };
  };
  for (const n in men) addType(n);
  /** more people come while the game runs: B = openPeople(...). Their own new clips are for them only: those who came before do not know them */
  const add = (B) => { for (const c in B.clips) if (rows[c] === undefined) { clips[c] = B.clips[c]; rows[c] = total; total += B.clips[c].n; } for (const n in B.men) if (!T[n]) { men[n] = B.men[n]; addType(n); } };
  // ---- one person
  class Odam {
    constructor(type, o = {}) { this.type = type; this.x = this.y = this.z = this.h = 0; this.k = 1; this.clip = "tur"; this.t = Math.random() * 3; this.rate = 1; this.v = 0; this.tint = [1, 1, 1]; this.on = true; this.old = null; this.f = 1; this.pose = null; this.row = -1; this.sh = true; Object.assign(this, o); all.add(this); }
    play(c, fade = .28) { if (c === this.clip) return; this.old = [this.clip, this.t]; this.f = 0; this.fd = fade; this.clip = c; this.t = Math.random() * (clips[c].n / clips[c].fps); }
    /** walking speed in metres a second; the steps keep up with it */
    walk(v) { const c = v < .08 ? this.still || "tur" : this.gait || (this.type === "qiz" || this.type === "opa" || this.type === "ypxf" ? "yurf" : this.type === "bola" || this.type === "qizcha" ? "tez" : "yur"); this.play(c); this.v = v; const st = { yur: 1.28, yurf: 1.32, tez: 1.05 }[c]; this.rate = st ? Math.max(.55, v / (st * this.k * T[this.type].m.h / 1.75)) : 1; }
    remove() { all.delete(this); if (this.row >= 0) { freeRow.push(this.row); this.row = -1; } }
    get height() { return T[this.type].m.h * this.k; }
    /** where a joint is now (world), from the last pose or clip */
    joint(name, out = new THREE.Vector3()) { solve(this); return out.setFromMatrixPosition(G[J[name]]).multiplyScalar(this.k).applyAxisAngle(Y, this.h).add(v1.set(this.x, this.y, this.z)); }
    /** how a joint has moved from the model at rest: takes a point of that model to its place in the world */
    frame(name, out = new THREE.Matrix4()) { solve(this); return out.makeRotationY(this.h).scale(v1.setScalar(this.k)).setPosition(this.x, this.y, this.z).multiply(G[J[name]]).multiply(T[this.type].m.inv[J[name]]); }
  }
  // tools for hand-made poses: directions are in the person's own space (x left hand, y up, z forward)
  const cur = Array.from({ length: nb }, () => new THREE.Quaternion()), hipN = new THREE.Vector3(), GQ = Array.from({ length: nb }, () => new THREE.Quaternion());
  const base = (p) => { const c = clips[p.clip], m = T[p.type].m, f = (p.t * c.fps) % c.n, a = Math.floor(f), b = (a + 1) % c.n, u = f - a, s = m.rest[0].t.y / c.hy; for (let j = 0; j < nb; j++) { q0.fromArray(c.q, (a * nb + j) * 4); q1.fromArray(c.q, (b * nb + j) * 4); cur[j].copy(q0).slerp(q1, u).normalize(); } hipN.set(c.hp[a * 3] * s, m.rest[0].t.y + c.hp[a * 3 + 1] * s, c.hp[a * 3 + 2] * s); if (p.old && p.f < 1) { const o = clips[p.old[0]], g = Math.floor((p.old[1] * o.fps) % o.n), w = 1 - p.f; for (let j = 0; j < nb; j++) { q0.fromArray(o.q, (g * nb + j) * 4).normalize(); cur[j].slerp(q0, w); } const s2 = m.rest[0].t.y / o.hy; hipN.lerp(v0.set(o.hp[g * 3] * s2, m.rest[0].t.y + o.hp[g * 3 + 1] * s2, o.hp[g * 3 + 2] * s2), w); } };
  const globalQ = (j) => { GQ[j].copy(cur[j]); for (let k = par[j]; k >= 0; k = par[k]) GQ[j].premultiply(cur[k]); return GQ[j]; };
  const tool = { J, cur, hip: hipN, aim(n, x, y, z, w = 1) { const j = J[n], g = globalQ(j).clone(), d = v0.set(0, 1, 0).applyQuaternion(g), q = q1.setFromUnitVectors(d, v1.set(x, y, z).normalize()); g.premultiply(q); const pq = par[j] >= 0 ? globalQ(par[j]).clone().invert() : q0.identity(); cur[j].slerp(pq.multiply(g), w); }, turn(n, ax, a) { cur[J[n]].multiply(q0.setFromAxisAngle(v0.set(ax === "x" ? 1 : 0, ax === "y" ? 1 : 0, ax === "z" ? 1 : 0), a)); }, spin(n, ax, a) { const j = J[n], p = par[j] >= 0 ? globalQ(par[j]).clone() : new THREE.Quaternion(), r = q0.setFromAxisAngle(v0.set(ax === "x" ? 1 : 0, ax === "y" ? 1 : 0, ax === "z" ? 1 : 0), a); cur[j].premultiply(p.clone().invert().multiply(r.clone()).multiply(p)); } };
  /** reach(side, point, elbow): hand to a point in the person's own space */
  tool.reach = (side, p, bend) => reach(tool, { G, J, pose: () => chain(T[tool.type].m.rest, (j) => cur[j], hipN, null, null, 0) }, side, p, bend); tool.hide = new Set();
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
      const d = (p.x - cx) ** 2 + (p.z - cz) ** 2; if (d > R * R && !p.far) continue; const t = T[p.type]; if (t.n >= max) continue; const i = t.n++ * 4, c = clips[p.clip];
      t.A.aA.array.set([p.x, p.y, p.z, p.h], i); let a, b, u, dy = 0; if (p.pose) { let nw = false; if (p.row < 0) { p.row = freeRow.length ? freeRow.pop() : -1; nw = true; } if (p.row >= 0) { /* p.every: a person who hardly moves is worked out once in so many frames */ if (nw || !p.every || (tick + p.row) % p.every === 0) { solve(p); dirty = true; } a = b = p.row; u = 0; dy = 1; } } else if (p.row >= 0) { freeRow.push(p.row); p.row = -1; }
      if (!dy) { const f = ((p.t * c.fps) % c.n + c.n) % c.n; if (p.old && p.f < 1) { const o = clips[p.old[0]]; a = rows[p.old[0]] + Math.floor((p.old[1] * o.fps) % o.n); b = rows[p.clip] + Math.floor(f); u = p.f; } else { a = rows[p.clip] + Math.floor(f); b = rows[p.clip] + (Math.floor(f) + 1) % c.n; u = hi || d < 900 ? f - Math.floor(f) : 0; } }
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
