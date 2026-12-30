// Daraxtlar: uzoqdagilari kameraga qaragan rasm, yaqindagilari tanasi va barglari bor hajmli daraxt. Joylari har bo'lakda o'zi hisoblanadi.
import * as THREE from "three";
import { YK } from "./shxarita.js";
import { snowy } from "./shobhavo.js";

const h2 = (a, b) => { let t = Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263); t = Math.imul(t ^ (t >>> 13), 1274126177); return ((t ^ (t >>> 16)) >>> 0) / 4294967296; };
const ASP = [.886, .96, .282, .65];               // width to height: plane, oak, poplar, spruce
const pip = (r, x, z) => { let c = false; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) if (r[i + 1] > z !== r[j + 1] > z && x < ((r[j] - r[i]) * (z - r[i + 1])) / (r[j + 1] - r[i + 1]) + r[i]) c = !c; return c; };

/** what stands between the camera and the car (or the person looked at) melts away: xyz in view space, w = radius, 0 = off */
export const CUT = { value: new THREE.Vector4() };
export const cutIn = (s, leaf) => { s.uniforms.uCut = CUT; s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
uniform vec4 uCut; void cutAway(vec3 P,float leaf){ if(uCut.w<.01) return; float di=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715)))), t=dot(P,uCut.xyz)/dot(uCut.xyz,uCut.xyz); if(t>0.&&t<.93){ float d=length(P-uCut.xyz*t)/(uCut.w*(.35+.65*t)); if(d<1.&&di>=smoothstep(.6,1.,d)) discard; } if(leaf>.5&&di>=smoothstep(1.4,3.4,length(P))) discard; }`).replace("#include <clipping_planes_fragment>", `#include <clipping_planes_fragment>\n cutAway(-vViewPosition,${leaf ? "1." : "0."});`); };
const tc = new THREE.Vector3();
/** f: [x, y, z, radius] of what must stay visible, or null */
export const cutTo = (cam, f) => { if (!f) { CUT.value.w = 0; return; } tc.set(f[0], f[1], f[2]).applyMatrix4(cam.matrixWorldInverse); CUT.value.set(tc.x, tc.y, tc.z, f[3]); };

/** where trees stand in a tile: numbers x, z, height, kind (0 plane, 1 oak, 2 poplar, 3 spruce, 4 a round bush: the crown alone), turn */
export function plant(M, t, G, lanes, areas, busy) {
  const ox = M.tileX(t), oz = M.tileZ(t), T = M.T, out = [], bush = [], seg = [];
  for (const l of lanes) for (let i = 2; i < l.p.length; i += 2) seg.push(ox + l.p[i - 2], oz + l.p[i - 1], ox + l.p[i], oz + l.p[i + 1], l.w / 2);
  const lane = (x, z, m) => { for (let i = 0; i < seg.length; i += 5) { const vx = seg[i + 2] - seg[i], vz = seg[i + 3] - seg[i + 1], L = vx * vx + vz * vz || 1; let q = ((x - seg[i]) * vx + (z - seg[i + 1]) * vz) / L; q = q < 0 ? 0 : q > 1 ? 1 : q; if ((seg[i] + vx * q - x) ** 2 + (seg[i + 1] + vz * q - z) ** 2 < (seg[i + 4] + m) ** 2) return true; } return false; };
  // rows along the streets
  const o = {}, R1 = M.R1;
  for (const e of M.E) {
    if (e.inner || e.cls > 1) continue; const A = M.N[e.a], B = M.N[e.b]; if (Math.max(A.x, B.x) < ox - 60 || Math.min(A.x, B.x) > ox + T + 60 || Math.max(A.z, B.z) < oz - 60 || Math.min(A.z, B.z) > oz + T + 60) { let far = true; for (let k = 0; k < e.p.length; k += 2) if (e.p[k] > ox - 40 && e.p[k] < ox + T + 40 && e.p[k + 1] > oz - 40 && e.p[k + 1] < oz + T + 40) far = false; if (far) continue; }
    const s0 = e.ca + (e.za ? 12 : 7), s1 = e.len - e.cb - (e.zb ? 12 : 7), kind = h2(e.name + 5, 3) < .62 ? 0 : 1, gap = 7.6 + 2.2 * h2(e.name, 9);
    for (const sd of [-1, 1]) for (let s = s0 + h2(e.i, sd + 5) * 4, k = 0; s < s1; s += gap, k++) {
      if (h2(e.i * 31 + k, sd + 11) < .1) continue; M.at(e, s, o); const u = (e.w / 2 + 1.15) * sd, x = o.x - o.dz * u, z = o.z + o.dx * u; if (x < ox || x >= ox + T || z < oz || z >= oz + T || x < R1[0] + 3 || z < R1[1] + 3 || x > R1[2] - 3 || z > R1[3] - 3) continue;
      if (e.prof && Math.abs(M.height(e, s)) > .01) continue; if (M.onRoad(x, z, .75) || M.deck(x, z, 3.4) || lane(x, z, .9) || busy(x, z) || M.wallD(x, z, 3.2) < 3.2) continue; const r = h2(k, e.i + sd); out.push(x, z, (9 + 5 * r) * (e.cls ? .82 : 1), h2(e.i, k + sd * 7) < .06 ? 2 : kind, r * 6.28);
    }
  }
  // parks, yards, islands in the road
  const S = 5.2, n = Math.ceil(T / S);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const gi = Math.floor(ox / S) + i, gj = Math.floor(oz / S) + j, a = h2(gi, gj), x = ox + (i + .15 + .7 * h2(gi, gj + 7919)) * S, z = oz + (j + .15 + .7 * h2(gj, gi + 104729)) * S; if (x >= ox + T || z >= oz + T || x < R1[0] + 3 || z < R1[1] + 3 || x > R1[2] - 3 || z > R1[3] - 3) continue;
    const lx = x - ox, lz = z - oz; let k = -1; for (const g of G.g) if (pip(g.p[0], lx, lz) && !g.p.some((r, q) => q && pip(r, lx, lz))) { k = g.kind; break; } if (k < 0) continue;
    let ar = -1; for (const q of areas) if (pip(q.p[0], lx, lz)) { ar = q.kind; if (ar > 1) break; } if (ar === 2 || ar >= 5) continue;
    const p = ar === 1 ? .62 : ar === 0 ? .36 : ar === 3 ? .4 : ar === 4 ? .1 : k === 4 ? .85 : k === 2 ? .21 : .17; if (a > p) continue;
    if (k === 4) { if (M.onRoad(x, z, .7) || M.deck(x, z, 3) || busy(x, z) || lane(x, z, .3)) continue; if (h2(gi, gj + 3) < .3 && !M.onRoad(x, z, 1.5)) out.push(x, z, 6 + 3 * a, h2(gj, gi) < .5 ? 3 : 0, a * 6.28); else bush.push(x, z, .8 + .5 * a, a * 6.28); continue; }
    if (M.onRoad(x, z, 6.2) || M.deck(x, z, 4.5) || lane(x, z, 1.3) || busy(x, z)) continue; const w = M.wallD(x, z, 3.4); if (w < (k === 2 ? 1.1 : 3)) continue;
    const r = h2(gi + 5, gj + 11), kind = ar === 0 || ar === 1 ? (r < .45 ? 0 : r < .72 ? 1 : r < .84 ? 2 : 3) : k === 2 ? (r < .7 ? 1 : 0) : r < .5 ? 0 : r < .84 ? 1 : r < .92 ? 2 : 3, sz = k === 2 ? 5.5 + 3.5 * h2(gi, gj + 77) : kind === 2 ? 15 + 7 * h2(gi, 5) : kind === 3 ? 7 + 6 * h2(gj, 5) : 8.5 + 6 * h2(gi, gj + 77); out.push(x, z, sz, kind, r * 6.28);
  }
  for (const q of M.X.trees) if (q[0] >= ox && q[0] < ox + T && q[1] >= oz && q[1] < oz + T) out.push(...q);
  return { trees: new Float32Array(out), bush: new Float32Array(bush) };
}

const CARD = `
attribute vec4 aP; attribute vec4 aQ; varying vec2 vU; varying float vS; varying float vH; `;
export function createTrees(S, scene) {
  const { M, tex, env, q } = S, MAX = q.name === "high" ? 6000 : q.name === "mid" ? 3600 : 2000, NEAR = q.name === "high" ? 90 : q.name === "mid" ? 46 : 16;
  // --- far: one card per tree, turned to whoever looks (also to the sun when the shadow is drawn)
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array([-.5, 0, 0, .5, 0, 0, .5, 1, 0, -.5, 1, 0]), 3)); g.setAttribute("normal", new THREE.BufferAttribute(new Float32Array([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0]), 3)); g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]), 2)); g.setIndex([0, 1, 2, 0, 2, 3]);
  const aP = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4), aQ = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4); aP.setUsage(THREE.DynamicDrawUsage); aQ.setUsage(THREE.DynamicDrawUsage); g.setAttribute("aP", aP); g.setAttribute("aQ", aQ); g.instanceCount = 0;
  const TURN = "vec3 rt=vec3(viewMatrix[0][0],0.,viewMatrix[2][0]); rt/=max(length(rt),1e-3); transformed=aP.xyz+rt*position.x*aP.w*aQ.y+vec3(0.,position.y*aP.w,0.); transformed.x+=sin(uT*1.1+aP.x*.3)*position.y*position.y*.06; transformed.z+=cos(uT*.9+aP.z*.3)*position.y*position.y*.05; vU=vec2((clamp(uv.x,.004,.996)*(aQ.z>.5?-1.:1.)+(aQ.z>.5?1.:0.)+aQ.x)*.25,uv.y); vS=aQ.w; vH=position.y;";
  const uT = { value: 0 }, cardMat = new THREE.MeshLambertMaterial({ map: tex.daraxt, side: THREE.DoubleSide });
  cardMat.onBeforeCompile = snowy(cardMat, (s) => { s.uniforms.uT = uT; s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nuniform float uT;" + CARD).replace("#include <begin_vertex>", "vec3 transformed; " + TURN); s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec2 vU; varying float vS; varying float vH;").replace("#include <map_fragment>", "vec4 td=texture2D(map,vU); if(td.a<.42) discard; diffuseColor.rgb=td.rgb*vS*mix(.74,1.1,smoothstep(.25,.95,vH))*1.22;"); });
  const uD = { value: tex.daraxt }, cardDepth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide }); cardDepth.onBeforeCompile = (s) => { s.uniforms.uT = uT; s.uniforms.tD = uD; s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nuniform float uT;" + CARD).replace("#include <begin_vertex>", "vec3 transformed; " + TURN); s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform sampler2D tD; varying vec2 vU;").replace("#include <map_fragment>", "if(texture2D(tD,vU).a<.42) discard;"); };
  const far = new THREE.Mesh(g, cardMat); far.customDepthMaterial = cardDepth; far.frustumCulled = false; far.castShadow = true; scene.add(far);

  // --- near: trunk, branches and a crown of leaf cards
  const near = [], leafMat = new THREE.MeshLambertMaterial({ map: tex.barg, alphaTest: .4, shadowSide: THREE.DoubleSide }), barkMat = new THREE.MeshLambertMaterial({ vertexColors: true });
  // every bunch of leaves faces the one who looks, so the crown is full from all sides
  const LV = "#include <common>\nuniform float uT; attribute vec4 aS; varying float vS;", LB = "vec3 transformed=position; vS=aS.w; float w0=instanceMatrix[3][0]*.7+instanceMatrix[3][2]*.5;", LP = "#include <project_vertex>\n float sz=aS.z*length(instanceMatrix[1].xyz), an=aS.x*6.283+sin(uT*1.6+w0+position.y*1.3)*.07, ca=cos(an), sa=sin(an); vec2 cr=(uv-.5)*sz; mvPosition.xy+=vec2(cr.x*ca-cr.y*sa,cr.x*sa+cr.y*ca)+vec2(sin(uT*1.1+w0+position.x),cos(uT*1.3+w0))*.035; mvPosition.z+=aS.y; gl_Position=projectionMatrix*mvPosition;";
  barkMat.onBeforeCompile = (s) => cutIn(s, false); leafMat.onBeforeCompile = snowy(leafMat, (s) => { s.uniforms.uT = uT; cutIn(s, true); s.vertexShader = s.vertexShader.replace("#include <common>", LV).replace("#include <begin_vertex>", LB).replace("#include <project_vertex>", LP); s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vS;").replace("#include <alphatest_fragment>", "#include <alphatest_fragment>\n diffuseColor.rgb*=vS;").replace("#include <opaque_fragment>", "outgoingLight+=diffuseColor.rgb*ambientLightColor*.0+diffuseColor.rgb*.10*hemisphereLights[0].skyColor;\n#include <opaque_fragment>"); });
  const leafDepth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex.barg, alphaTest: .4 }); leafDepth.onBeforeCompile = (s) => { s.uniforms.uT = uT; s.vertexShader = s.vertexShader.replace("#include <common>", LV).replace("#include <begin_vertex>", LB).replace("#include <project_vertex>", LP); };
  for (let v = 0; v < 3; v++) { const { leaf, bark } = treeGeometry(v), L = new THREE.InstancedMesh(leaf, leafMat, NEAR), T = new THREE.InstancedMesh(bark, barkMat, NEAR); L.customDepthMaterial = leafDepth; for (const m of [L, T]) { m.castShadow = true; m.receiveShadow = m === T; m.count = 0; m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(m); } L.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(NEAR * 3).fill(1), 3); near.push({ L, T }); }

  // --- bushes on the islands
  const bg = new THREE.InstancedBufferGeometry(); { const p = [], n = [], u = [], ix = []; for (let k = 0; k < 2; k++) { const a = k * Math.PI / 2, c = Math.cos(a), s = Math.sin(a), b = p.length / 3; for (const [x, y] of [[-.5, 0], [.5, 0], [.5, 1], [-.5, 1]]) { p.push(x * c, y, x * s); n.push(0, 1, 0); u.push(x + .5, y); } ix.push(b, b + 1, b + 2, b, b + 2, b + 3); } bg.setAttribute("position", new THREE.BufferAttribute(new Float32Array(p), 3)); bg.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(n), 3)); bg.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(u), 2)); bg.setIndex(ix); }
  const bP = new THREE.InstancedBufferAttribute(new Float32Array(900 * 4), 4); bP.setUsage(THREE.DynamicDrawUsage); bg.setAttribute("aP", bP); bg.instanceCount = 0; const bm = new THREE.MeshLambertMaterial({ map: tex.buta, side: THREE.DoubleSide, alphaTest: .4 }); bm.onBeforeCompile = (s) => { cutIn(s, false); s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute vec4 aP;").replace("#include <begin_vertex>", "float ca=cos(aP.w),sa=sin(aP.w); vec3 transformed=vec3((position.x*ca-position.z*sa)*2.6,position.y,position.x*sa*2.6+position.z*ca*2.6)*aP.y*.8+vec3(aP.x," + YK.toFixed(2) + ",aP.z);"); }; const bushes = new THREE.Mesh(bg, bm); bushes.frustumCulled = false; bushes.receiveShadow = true; scene.add(bushes);

  const busy = (x, z) => !!S.zebraNear(x, z, 5) || M.free(x, z) || (S.busy ? S.busy(x, z) : false), all = new Map(); let lx = 1e9, lz = 1e9, dirty = true; const mt = new THREE.Matrix4(), qq = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), pos = new THREE.Vector3(), sc = new THREE.Vector3();
  S.onTile.push({ build: function* (T) { yield; T.plants = plant(M, T.t, T.G, T.lanes, M.areas(T.t), busy); }, add: (T) => { all.set(T.t, T.plants); dirty = true; S.trunks.set(T.t, T.plants.trees); }, drop: (T) => { all.delete(T.t); S.trunks.delete(T.t); dirty = true; } });
  S.trunks = new Map();
  const update = (x, z, t) => {
    uT.value = t; if (!dirty && (x - lx) ** 2 + (z - lz) ** 2 < 20) return; lx = x; lz = z; dirty = false; const R2 = q.trees * q.trees, N2 = q.near3d * q.near3d, P = aP.array, Q = aQ.array; let n = 0; const nr = []; let b = 0;
    for (const { trees: a, bush } of all.values()) { for (let i = 0; i < a.length; i += 5) { const d = (a[i] - x) ** 2 + (a[i + 1] - z) ** 2; if (d > R2) continue; if (d < N2 && (a[i + 3] < 2 || a[i + 3] === 4)) { nr.push([d, a, i]); continue; } if (n >= MAX) continue; put(a, i); } for (let i = 0; i < bush.length && b < 900; i += 4) if ((bush[i] - x) ** 2 + (bush[i + 1] - z) ** 2 < 150 * 150) { bP.setXYZW(b++, bush[i], bush[i + 2], bush[i + 1], bush[i + 3]); } }
    function put(a, i) { const o = n * 4, B = a[i + 3] === 4, k = B ? 1 : a[i + 3], h = a[i + 2]; P[o] = a[i]; P[o + 1] = YK - (B ? h * .34 : .04); P[o + 2] = a[i + 1]; P[o + 3] = h; Q[o] = k; Q[o + 1] = ASP[k]; Q[o + 2] = a[i + 4] > 3.14 ? 1 : 0; Q[o + 3] = .86 + .28 * ((a[i + 4] * 7.3) % 1); n++; }
    nr.sort((u, v) => u[0] - v[0]); const cnt = [0, 0, 0]; let used = 0; for (const [, a, i] of nr) { const v = Math.floor(a[i + 4] * 5.7) % 3, w = near[v]; if (used >= NEAR || cnt[v] >= NEAR) { if (n < MAX) put(a, i); continue; } used++; const h = a[i + 2] / 11; pos.set(a[i], YK - (a[i + 3] === 4 ? h * 3.7 : .05), a[i + 1]); qq.setFromAxisAngle(up, a[i + 4] * 3); sc.set(h, h, h); mt.compose(pos, qq, sc); w.L.setMatrixAt(cnt[v], mt); w.T.setMatrixAt(cnt[v], mt); const c = .86 + .26 * ((a[i + 4] * 7.3) % 1), k = a[i + 3]; w.L.instanceColor.setXYZ(cnt[v], c * (k ? .92 : 1), c * (k ? .9 : 1), c * (k ? .8 : .95)); cnt[v]++; }
    near.forEach((w, v) => { w.L.count = w.T.count = cnt[v]; w.L.instanceMatrix.needsUpdate = w.T.instanceMatrix.needsUpdate = w.L.instanceColor.needsUpdate = true; w.L.visible = w.T.visible = cnt[v] > 0; });
    g.instanceCount = n; aP.clearUpdateRanges(); aQ.clearUpdateRanges(); aP.addUpdateRange(0, n * 4); aQ.addUpdateRange(0, n * 4); aP.needsUpdate = aQ.needsUpdate = true; bg.instanceCount = b; bushes.visible = b > 0; bP.needsUpdate = true;
  };
  /** the pictures of another season: leaves (near trees) and whole trees (far ones); null = as in summer. refresh: the lists of trees have been changed by hand */
  const season = (leaf, card) => { leafMat.map = leafDepth.map = leaf || tex.barg; cardMat.map = uD.value = card || tex.daraxt; };
  return { update, far, near, bushes, season, refresh: () => { dirty = true; }, all };
}
/** a broad-leaved street tree 11 m high */
function treeGeometry(v) {
  let s = 17 + v * 101; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647), P = [], N = [], C = [], I = [], bark = (a, b, ra, rb, col0, col1, seg = 7) => { const d = new THREE.Vector3().subVectors(b, a), l = d.length(); d.divideScalar(l); const u = new THREE.Vector3(1, 0, 0).cross(d).normalize(), w = new THREE.Vector3().crossVectors(d, u), o = P.length / 3; for (let i = 0; i <= seg; i++) { const t = i / seg * Math.PI * 2, x = Math.cos(t), y = Math.sin(t), n = new THREE.Vector3().addScaledVector(u, x).addScaledVector(w, y); for (const [p, q, c] of [[a, ra, col0], [b, rb, col1]]) { P.push(p.x + n.x * q, p.y + n.y * q, p.z + n.z * q); N.push(n.x, n.y, n.z); C.push(...c); } } for (let i = 0; i < seg; i++) { const k = o + i * 2; I.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } };
  const V = (x, y, z) => new THREE.Vector3(x, y, z), white = [.86, .86, .84], brown = [.36, .31, .25], dark = [.27, .23, .19], top = V((r() - .5) * .5, 4.2, (r() - .5) * .5); bark(V(0, -.1, 0), V(top.x * .1, 1.15, top.z * .1), .24, .19, white, white, 9); bark(V(top.x * .1, 1.15, top.z * .1), top, .19, .13, brown, brown, 9);
  const tips = []; for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2 + r(), y0 = 3.1 + r() * 1.1, st = V(top.x * y0 / 4.2, y0, top.z * y0 / 4.2), l = 2.2 + r() * 1.7, en = V(st.x + Math.cos(a) * l * .72, y0 + 1.5 + r() * 2.7, st.z + Math.sin(a) * l * .72); bark(st, V(st.x + (en.x - st.x) * .8, st.y + (en.y - st.y) * .8, st.z + (en.z - st.z) * .8), .075, .03, brown, dark, 5); tips.push(en); } bark(top, V(top.x, 8.4, top.z), .12, .04, brown, dark, 6);
  const b = new THREE.BufferGeometry(); b.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); b.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); b.setIndex(I);
  const p = [], n = [], u = [], a = [], ix = [], cy = 6.9, rx = 3.3, ry = 3.7;
  // bunches gather round the ends of the branches, so the crown has lobes and gaps
  const lobes = [...tips.map((t, i) => [t, 1.75 + r() * .5]), ...tips.filter((t, i) => i % 2 === 0).map((t) => [V(top.x + (t.x - top.x) * .62, Math.max(4.5, t.y - 1.35), top.z + (t.z - top.z) * .62), 1.35]), [V(top.x, 8.7, top.z), 1.9], [V(top.x + r() - .5, 6.6, top.z + r() - .5), 2.1]]; let k = 0;
  for (const [L, R] of lobes) { const J = R < 1.4 ? 5 : 8; for (let j = 0; j < J; j++, k++) { const f = 1 - (j + .5) / J * 2, th = k * 2.39996 + v, rr = Math.sqrt(1 - f * f), dep = .55 + r() * .5, c = V(L.x + Math.cos(th) * rr * R * dep, L.y + f * R * dep * .85, L.z + Math.sin(th) * rr * R * dep), sz = 1.9 + r() * 1.0, o = p.length / 3, out = Math.min(1, Math.hypot(c.x - top.x, (c.y - cy) * .85, c.z - top.z) / 3.4), sh = (.52 + .42 * out) * (.76 + .32 * (c.y - 3) / 8), w = V((c.x - top.x) / rx, (c.y - cy + 1.9) / ry, (c.z - top.z) / rx).normalize(), rot = r(); for (const [x, y] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { p.push(c.x, c.y, c.z); n.push(w.x, w.y, w.z); u.push(x, y); a.push(rot, 0, sz, sh); } ix.push(o, o + 1, o + 2, o, o + 2, o + 3); } }
  const l = new THREE.BufferGeometry(); l.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); l.setAttribute("normal", new THREE.Float32BufferAttribute(n, 3)); l.setAttribute("uv", new THREE.Float32BufferAttribute(u, 2)); l.setAttribute("aS", new THREE.Float32BufferAttribute(a, 4)); l.setIndex(ix); return { leaf: l, bark: b };
}
