// Shahar: xarita bo'laklarini o'yinchi atrofida quradi va olib tashlaydi, osmon, daraxt va jihozlarni birga boshqaradi.
import * as THREE from "three";
import { createLampLight } from "./shchiroq.js";
import { openMap, YK } from "./shxarita.js";
import { groundMaterial, buildGround, paintMask, layRoads, fill, Mesh3 } from "./shyer.js";
import { buildStructures } from "./shkoprik.js";
import { addBuilding, finish, finishing, wallMaterial } from "./shbino.js"; import { addRelief } from "./shbortma.js";
import { loadTextures } from "./shtex.js";
import { createSky } from "./shosmon.js";
import { createTrees } from "./shdaraxt.js";
import { createFurniture } from "./shjihoz.js";
import { yardWalls } from "./shdevor.js";
import { prepareJoy, blockJoy, createJoy } from "./shjoy.js";

class Geo { constructor() { this.p = []; this.n = []; this.u = []; this.b = []; this.c = []; this.i = []; } v(x, y, z, nx, ny, nz, u, v, b, c, a) { this.p.push(x, y, z); this.n.push(nx * 127, ny * 127, nz * 127, 0); this.u.push(u, v); this.b.push(b[0], b[1], b[2], b[3]); this.c.push(c.r * 255, c.g * 255, c.b * 255, a); return this.p.length / 3 - 1; } get k() { return this.p.length / 3; } }

export const QUALITY = {
  high: { name: "high", view: 620, relief: 230, mask: 512, hi: true, tex: true, trees: 420, near3d: 70, shadow: 2048, shadowR: 95, ratio: 1.75 },
  mid: { name: "mid", view: 460, relief: 150, mask: 384, hi: true, tex: false, trees: 300, near3d: 45, shadow: 1536, shadowR: 70, ratio: 1.4 },
  low: { name: "low", view: 330, relief: 80, mask: 256, hi: false, tex: false, trees: 200, near3d: 24, shadow: 1024, shadowR: 48, ratio: 1.1 },
};
/** own: another town than Tashkent (the governor's district, hkshahar.js): own.prep(M) instead of the famous places, own.zona: parts of the town where the light can go out (shbino.js) */
export async function createShahar({ scene, renderer, map, pack, q = QUALITY.high, own = null }) {
  const M = openMap(map), tex = await loadTextures(pack, q.tex, Math.min(q.hi ? 8 : 2, renderer.capabilities.getMaxAnisotropy())), env = createSky(scene, tex, q.hi), S = { M, tex, env, q, THREE, scene }; if (own) { M.B.hid = new Uint8Array(M.B.n); own.prep(M); } else prepareJoy(M);
  const pm = new THREE.PMREMGenerator(renderer); { const eq = tex.osmon.clone(); eq.mapping = THREE.EquirectangularReflectionMapping; const s2 = new THREE.Scene(), dm = new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { a: { value: tex.osmon } }, vertexShader: "varying vec3 v; void main(){ v=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }", fragmentShader: "uniform sampler2D a; varying vec3 v; void main(){ vec3 d=normalize(v); float el=asin(clamp(d.y,-1.,1.))/1.5708; vec3 c=textureLod(a,vec2(atan(d.x,d.z)*.15915+.5,clamp(el*.97+.012,.012,.985)),0.).rgb; c=d.y<0.?mix(vec3(.42,.40,.36),c*.6,exp(d.y*9.)):c*1.25; gl_FragColor=vec4(c,1.); }" })); s2.add(dm); S.envMap = pm.fromScene(s2, 0, .1, 100).texture; dm.geometry.dispose(); dm.material.dispose(); }
  scene.environment = q.hi ? S.envMap : null; scene.environmentIntensity = .55;
  // the lowest quality has no light from the picture of the sky: its hemisphere light makes up for it, otherwise walls in the shade are nearly black
  if (!q.hi) { const set = env.set; env.set = (h) => { set(h); const e = Math.max(.12, 1 - env.night.value * .85) * (1 - env.dusk * .3); env.hemi.intensity *= 1 + e; env.hemi.groundColor.multiplyScalar(1 + 2.2 * e); }; }

  const zebraNear = (() => { const g = new Map(), K = 30, k = (x, z) => Math.floor(x / K) + "," + Math.floor(z / K); for (const z of M.Z) { const q = k(z.x, z.z); if (!g.has(q)) g.set(q, []); g.get(q).push(z); } return (x, z, r) => { const a = Math.floor(x / K), b = Math.floor(z / K); for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const q of g.get(a + i + "," + (b + j)) || []) if ((q.x - x) ** 2 + (q.z - z) ** 2 < r * r) return q; return null; }; })();
  S.zebraNear = zebraNear;
  const roads = layRoads(M), wm = wallMaterial(tex, env, q.hi, null, own ? own.zona : null), tiles = new Map(), free = [];
  S.wm = wm;

  // ---- bridges and tunnels stand all the time
  const st = (S.structures = buildStructures(M)); const ceilMat = new THREE.MeshBasicMaterial({ color: "#6e6b63" }), black = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); black.needsUpdate = true; const sm = groundMaterial(tex, q.hi); sm.userData.u.tMask.value = black;
  for (const s of st.list) { const m = new THREE.Mesh(s.geo, sm); m.castShadow = s.up; m.receiveShadow = true; scene.add(m); if (s.ceil) scene.add(new THREE.Mesh(s.ceil, ceilMat)); }
  { const g = new THREE.BoxGeometry(.5, .06, 1.6), l = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ color: "#fff3d0" }), st.lamps.length), o = new THREE.Object3D(); st.lamps.forEach(([x, y, z, h], i) => { o.position.set(x, y, z); o.rotation.y = h; o.updateMatrix(); l.setMatrixAt(i, o.matrix); }); l.frustumCulled = false; if (st.lamps.length) scene.add(l); }

  // ---- far towers: one mesh; the parts whose tile is loaded hide themselves
  const on = new Uint8Array(M.NT * 4), tOn = new THREE.DataTexture(on, M.NX, M.NZ); tOn.magFilter = tOn.minFilter = THREE.NearestFilter; tOn.needsUpdate = true;
  const buildFar = () => { const g = new Geo(), o = [], B = M.B; for (let i = 0; i < B.n; i++) { if (B.off[i] || B.hid[i] || B.h[i] < 14) continue; const k = g.k; addBuilding(g, M, i, null, true); const s = B.s[i]; for (let j = k; j < g.k; j++) o.push(B.p[s * 2], B.p[s * 2 + 1]); } const f = finish(g); f.setAttribute("aO", new THREE.BufferAttribute(new Float32Array(o), 2)); f.computeBoundingSphere(); const m = new THREE.Mesh(f, wallMaterial(tex, env, false, { tOn: { value: tOn }, uGrid: { value: new THREE.Vector4(M.tx0 * M.T, M.tz0 * M.T, 1 / (M.NX * M.T), 1 / (M.NZ * M.T)) } })); m.frustumCulled = false; scene.add(m); S.far = m; };

  const water = (S.waterMat = q.hi ? new THREE.MeshStandardMaterial({ color: "#35564f", roughness: .12, metalness: .1, envMapIntensity: 1.3 }) : new THREE.MeshLambertMaterial({ color: "#466b66" }));
  const painted = (x, z) => !!zebraNear(x, z, 17);
  /** tells how far the wall at x, z looks onto a street (99 = none); main: only onto a real street, for shops */
  const looker = (lanes, ox, oz) => { const seg = []; for (const l of lanes) if (l.type === 2 || l.type === 3) for (let i = 2; i < l.p.length; i += 2) seg.push(ox + l.p[i - 2], oz + l.p[i - 1], ox + l.p[i], oz + l.p[i + 1], l.w / 2);
    return (x, z, nx, nz, main) => { let d = 99; if (!main) for (let i = 0; i < seg.length; i += 5) { const vx = seg[i + 2] - seg[i], vz = seg[i + 3] - seg[i + 1], L = vx * vx + vz * vz || 1; let q = ((x - seg[i]) * vx + (z - seg[i + 1]) * vz) / L; q = q < 0 ? 0 : q > 1 ? 1 : q; const px = seg[i] + vx * q - x, pz = seg[i + 1] + vz * q - z, dd = Math.hypot(px, pz); if (dd - seg[i + 4] < d && (px * nx + pz * nz) / (dd || 1) > .45) d = dd - seg[i + 4]; } const e = M.near(x, z, main ? 42 : 22, (f) => !f.prof); if (e) { const o = M.at(e.e, e.s), px = o.x - x, pz = o.z - z, dd = Math.hypot(px, pz) || 1; if ((px * nx + pz * nz) / dd > (main ? .8 : .45)) d = Math.min(d, e.d - e.e.w / 2); } return d; }; };
  // ---- one tile
  const build = function* (t) {
    const G = M.ground(t), ox = M.tileX(t), oz = M.tileZ(t), group = new THREE.Group(), T = { t, group, geos: [], mask: null, cx: ox + M.T / 2, cz: oz + M.T / 2 };
    const geo = buildGround(M, t, G, roads[t], painted); geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(T.cx, 0, T.cz), M.T * .74); T.geos.push(geo); yield;
    const cv = document.createElement("canvas"); const lanes = paintMask(cv, M, t, G, q.mask), tx = new THREE.CanvasTexture(cv); tx.anisotropy = q.hi ? 4 : 1; tx.flipY = false; tx.generateMipmaps = true; tx.minFilter = THREE.LinearMipmapLinearFilter; tx.colorSpace = THREE.NoColorSpace; T.mask = tx; T.lanes = lanes; T.G = G; yield;
    const gm = (T.mat = groundMaterial(tex, q.hi)); gm.userData.u.tMask.value = tx; gm.userData.u.uTile.value.set(ox, oz, M.T, 3); const m = new THREE.Mesh(geo, gm); m.receiveShadow = true; m.renderOrder = -2; m.matrixAutoUpdate = false; group.add(m);
    if (G.w.length) { const w = new Mesh3(); for (const r of G.w) fill(w, r, -1.5, [0], ox, oz); const wg = new THREE.BufferGeometry(); wg.setAttribute("position", new THREE.BufferAttribute(new Float32Array(w.p), 3)); wg.setAttribute("normal", new THREE.BufferAttribute(new Int8Array(w.n), 4, true)); wg.setIndex(w.i); T.geos.push(wg); const wm2 = new THREE.Mesh(wg, water); wm2.receiveShadow = true; group.add(wm2); }
    const g = new Geo(), a = M.tileB[t], b = M.tileB[t + 1]; let n = 0;
    const street = looker(lanes, ox, oz);
    for (let i = a; i < b; i++) { if (M.B.off[i] || M.B.hid[i]) continue; addBuilding(g, M, i, street); if (++n % 24 === 0) yield; }
    yield* yardWalls(S, g, t, lanes);
    if (g.k) { const f = finish(g); f.computeBoundingSphere(); T.geos.push(f); const w = new THREE.Mesh(f, wm); w.castShadow = w.receiveShadow = true; w.matrixAutoUpdate = false; T.walls = w; group.add(w); yield; }
    for (const h of S.onTile) { const r = h.build && h.build(T); if (r && r.next) yield* r; }
    return T;
  };
  S.onTile = [];
  const drop = (T) => { if (carved === T) carving = carved = null; smooth(T); scene.remove(T.group); for (const g of T.geos) g.dispose(); if (T.mask) T.mask.dispose(); if (T.mat) T.mat.dispose(); for (const h of S.onTile) if (h.drop) h.drop(T); on[T.t * 4] = 0; tOn.needsUpdate = true; tiles.delete(T.t); };
  let job = null, jobT = -1;
  // ---- the relief of the nearest tiles: a second mesh, made after the tile itself. T.rel: undefined = not made yet, null = nothing to show
  const carve = function* (T) { const g = new Geo(), street = looker(T.lanes, M.tileX(T.t), M.tileZ(T.t)); let n = 0; for (let i = M.tileB[T.t]; i < M.tileB[T.t + 1]; i++) { if (M.B.off[i] || M.B.hid[i]) continue; addRelief(g, M, i, street); if (g.k > n + 1500) { n = g.k; yield; } } if (!g.k) return null; yield; const f = yield* finishing(g); f.boundingSphere = new THREE.Sphere(new THREE.Vector3(T.cx, 30, T.cz), M.T * .74 + 80); const w = new THREE.Mesh(f, wm); w.castShadow = w.receiveShadow = true; w.matrixAutoUpdate = false; return w; };
  const smooth = (T) => { if (T.rel) { T.group.remove(T.rel); T.rel.geometry.dispose(); } T.rel = undefined; }, gap = (T, x, z) => Math.hypot(Math.max(0, Math.abs(T.cx - x) - M.T / 2), Math.max(0, Math.abs(T.cz - z) - M.T / 2));
  let carving = null, carved = null;
  const want = (x, z) => { const l = [], R = q.view, r = Math.ceil(R / M.T); const i0 = Math.floor(x / M.T), j0 = Math.floor(z / M.T); for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const t = M.tileAt((i0 + i + .5) * M.T, (j0 + j + .5) * M.T); if (t < 0) continue; const dx = Math.max(0, Math.abs((i0 + i + .5) * M.T - x) - M.T / 2), dz = Math.max(0, Math.abs((j0 + j + .5) * M.T - z) - M.T / 2), d = Math.hypot(dx, dz); if (d < R) l.push([d, t]); } return l.sort((a, b) => a[0] - b[0]); };
  const finishJob = (T) => { scene.add(T.group); tiles.set(T.t, T); on[T.t * 4] = 255; tOn.needsUpdate = true; for (const h of S.onTile) if (h.add) h.add(T); job = null; jobT = -1; };
  S.tiles = tiles; S.at = new THREE.Vector3();
  /** builds what is missing around (x,z); ms = how long it may work now. Returns the number of tiles still missing */
  S.stream = (x, z, ms = 4, dx = 0, dz = 0) => {
    const end = performance.now() + ms, w = want(x + dx * 60, z + dz * 60); let miss = 0; for (const [, t] of w) if (!tiles.has(t)) miss++;
    for (const T of [...tiles.values()]) { const d = gap(T, x, z); if (d > q.view + 90) drop(T); else if (T.rel) { T.rel.visible = d < q.relief + 30; if (d > q.relief + 170) smooth(T); } }
    let raw, rd, rn; const plain = () => { raw = null; rd = q.relief; rn = 0; for (const T of tiles.values()) if (T.rel === undefined) { const d = gap(T, x, z); if (d < q.relief) rn++; if (d < rd) { rd = d; raw = T; } } };
    while (performance.now() < end) {
      if (!job && !carving) { const n = w.find(([, t]) => !tiles.has(t)); plain(); if (raw && (!n || rd + 120 < n[0])) { carved = raw; carving = carve(raw); } else if (n) { jobT = n[1]; job = build(jobT); } else break; }
      if (carving) { const r = carving.next(); if (r.done) { carved.rel = r.value; if (r.value) carved.group.add(r.value); carving = carved = null; } continue; }
      const r = job.next(); if (r.done) { finishJob(r.value); miss--; }
    }
    plain(); return miss + rn;
  };
  S.fill = (x, z) => { let k = 0; while (S.stream(x, z, 1000) > 0 && k++ < 200); };
  S.start = () => { buildFar(); };
  // ---- light that goes with the player
  const sun = env.sun; sun.castShadow = true; sun.shadow.mapSize.set(q.shadow, q.shadow); { const c = sun.shadow.camera, r = q.shadowR; c.left = -r; c.right = r; c.top = r; c.bottom = -r; c.near = 1; c.far = 420; } sun.shadow.bias = -.0001; sun.shadow.normalBias = .03;
  S.light = (x, z, fx = 0, fz = 0) => { const r = q.shadowR, px = r * 2 / q.shadow; let cx = x + fx * r * .55, cz = z + fz * r * .55; cx = Math.round(cx / px / 8) * px * 8; cz = Math.round(cz / px / 8) * px * 8; sun.target.position.set(cx, 0, cz); sun.position.copy(env.dir).multiplyScalar(210).add(sun.target.position); sun.target.updateMatrixWorld(); };
  S.furn = createFurniture(S, scene); S.trees = createTrees(S, scene); if (own) S.joyLook = () => {}; else { blockJoy(S); createJoy(S, q.hi); }
  /** things that depend on where one looks from; t = seconds of the game world */
  S.lampLight = createLampLight(() => S.furn.F.lamp.t.values(), env, () => S.furn.F.lamp2.t.values()); if (S.obLamps) S.lampLight.own = S.obLamps; S.onTile.push({ add: () => { S.lampLight.dirty = true; } });
  S.look = (cam, t = 0) => { S.trees.update(cam.position.x, cam.position.z, t); S.furn.update(cam.position.x, cam.position.z, t); S.lampLight.update(cam.position.x, cam.position.z); S.joyLook(cam.position.x, cam.position.z, t); };
  S.names = (i) => (i < 0 ? "" : M.names[i].replace(/([oOgG])['’ʻ‘`]/g, "$1ʻ").replace(/['’‘`]/g, "ʼ"));
  return S;
}
export { YK };
