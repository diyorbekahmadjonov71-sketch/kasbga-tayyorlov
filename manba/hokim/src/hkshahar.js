// Hokim o'yinining shahri. Bog'iston tumani taksi va YPX o'yinlaridagi Toshkent bilan bitta dvigatelda chiziladi (shahar.js): yer, yo'l, fasad, daraxt, chiroq, osmon va ob-havo o'sha,
// faqat xarita boshqa: assets/hokim/bogiston.bin (xarita/bogiston.py, reja hkreja.js da). Bu yerda tumanning o'ziga xos narsalari: mahalla hovlilari, dala, avtobus yo'lagi, tog'lar, fasllar.
// Hammasi metrda; o'yinning o'z birligi (map.js, world.js) 8 metr. Hokimiyat, bozor, teleminora va boshqa alohida binolar hkbino.js da.
import * as THREE from "three";
import { createShahar, QUALITY } from "./shahar.js";
import { YK } from "./shxarita.js";
import { addBuilding, finish, Geo } from "./shbino.js";
import { addRelief } from "./shbortma.js";
import { groundMaterial } from "./shyer.js";
import { createParking } from "./shpark.js";
import { createWeather, WX } from "./shobhavo.js";
import { cutTo } from "./shdaraxt.js";
import { Qur } from "./obida/asbob.js";
import { obidaMaterial, panjaraMaterial, Panjara, Yozuv, uT } from "./obida/modda.js";
import BOGISTON from "../assets/hokim/bogiston.bin";
import { K, HOVLI, YUZA, EKIN, BOSH, DARAXT, ZONA, h2 } from "./hkreja.js";
import { LIGHTS, LIGHT_T, lightState, BARRIERS, UTURNS } from "./map.js";
import { ASOS, ARCHA, tuman, barglar } from "./hkbino.js";
import { fasl } from "./hkfasl.js";
export { K, WX };

/** the engine's qualities for this town: all of it is built at once behind the start window (it is far smaller than Tashkent) */
export const townQuality = (low) => { const q = { ...(low ? QUALITY.low : QUALITY.high) }; return Object.assign(q, { view: 1400, relief: 1400, trees: low ? 330 : 560, near3d: low ? 46 : 105, shadowR: low ? 60 : 95 }); };
const HOUR = { day: 11.2, eve: 18.9, night: 21.3 };

// ---------------------------------------------------------------- buildings that are not in the map's own list (yards, buildings raised by the hokim's decisions)
/** list: [corners, height, kind, { shop, roof, rh, m }]; the answer looks like the map to shbino.js and shbortma.js */
export function fake(list, M = null) {
  const n = list.length, P = [], B = { n, kind: new Uint8Array(n), shop: new Uint8Array(n), roof: new Uint8Array(n), h: new Float32Array(n), rh: new Float32Array(n), m: new Float32Array(n), s: new Uint32Array(n + 1), hole: new Map(), key: new Uint32Array(n) };
  list.forEach(([p, h, k, o = {}], i) => { let a = 0; for (let j = 0, m = p.length; j < m; j += 2) { const q = (j + 2) % m; a += p[j] * p[q + 1] - p[q] * p[j + 1]; } if (a < 0) { const r = []; for (let j = p.length - 2; j >= 0; j -= 2) r.push(p[j], p[j + 1]); p = r; } B.kind[i] = k; B.h[i] = h; B.shop[i] = o.shop || 0; B.roof[i] = o.roof || 0; B.rh[i] = o.rh || 0; B.m[i] = o.m || 0; B.s[i] = P.length / 2; P.push(...p); B.key[i] = o.key ?? (Math.imul(Math.round(p[0] * 10), 73856093) ^ Math.imul(Math.round(p[1] * 10), 19349663)) >>> 12; });
  B.s[n] = P.length / 2; B.p = new Float32Array(P);
  const inside = (i, x, z) => { let c = false; for (let k = B.s[i], j = B.s[i + 1] - 1; k < B.s[i + 1]; j = k++) { const zi = P[k * 2 + 1], zj = P[j * 2 + 1]; if (zi > z !== zj > z && x < (P[j * 2] - P[k * 2]) * (z - zi) / (zj - zi) + P[k * 2]) c = !c; } return c; };
  return { B, inB: (x, z) => { for (let i = 0; i < n; i++) if (inside(i, x, z)) return i; return M ? M.inB(x, z) : -1; } };
}
/** walls and their relief as one geometry; street(x, z, nx, nz, main): how far the wall looks onto a street (99: a blind side) */
export function buildings(list, street = () => 99, M = null) { const F = fake(list, M), g = new Geo(); for (let i = 0; i < F.B.n; i++) { addBuilding(g, F, i, street); addRelief(g, F, i, street); } const f = finish(g); f.computeBoundingSphere(); return f; }

// ---------------------------------------------------------------- walls round the yards: pieces of the pictures of old-quarter walls (as shdevor.js does along the lanes of Tashkent)
const C = (h) => new THREE.Color(h), GATE = [[8, 492, 792, 0], [8, 180, 476, 1], [9, 208, 548, 0], [9, 204, 500, 1], [9, 504, 840, 1]], TINT = ["#ffffff", "#fff3e0", "#f3dfc2", "#e8d2b4", "#e6f0f2", "#fbeedd"].map(C), CAP = ["#7d5a48", "#6f7a80", "#8a8a86", "#57708a"].map(C), STRIP = [[8, 6, 82, .5], [8, 778, 848, 0], [9, 4, 52, .5], [8, 6, 82, .5]], SW = 164, GH = 2.95;
function devor(g, [x0, z0, x1, z1, H, nx, nz, st], gate, k) {
  const L = Math.hypot(x1 - x0, z1 - z0); if (L < .1) return; const ax = (x1 - x0) / L, az = (z1 - z0) / L, out = -az * nx + ax * nz > 0 ? 1 : -1, c = TINT[Math.floor(k * 6)], cap = CAP[Math.floor(k * 97 % 1 * 4)], sd = Math.floor(k * 255), S = STRIP[Math.floor(k * 31 % 1 * 4)], pu = S[1] + (k * 57 % 1) * (S[2] - S[1]);
  /** an upright piece from a to b metres along the wall, d metres before its middle, seen from the outside (f 1) or from the yard (f -1); the picture runs from s0 on the left to s1 */
  const face = (a, b, ya, yb, d, f, lay, s0, s1, t0, t1, col) => { const r = out * f > 0, u = r ? s0 : s1, v = r ? s1 : s0, X = (q) => x0 + ax * q + nx * d, Z = (q) => z0 + az * q + nz * d, w = [lay, sd, 1, lay > 10 ? 0 : 1], o = g.v(X(a), ya, Z(a), nx * f, 0, nz * f, u, t0, w, col, 0); g.v(X(b), ya, Z(b), nx * f, 0, nz * f, v, t0, w, col, 0); g.v(X(b), yb, Z(b), nx * f, 0, nz * f, v, t1, w, col, 0); g.v(X(a), yb, Z(a), nx * f, 0, nz * f, u, t1, w, col, 0); r ? g.i.push(o, o + 1, o + 2, o, o + 2, o + 3) : g.i.push(o, o + 2, o + 1, o, o + 3, o + 2); };
  const top = (a, b, y, w, col) => { const q = [22, sd, 1, 0], P = (s, d, u, v) => g.v(x0 + ax * s + nx * d, y, z0 + az * s + nz * d, 0, 1, 0, u, v, q, col, 0), o = P(a, w, 0, 0); P(b, w, (b - a) / 3, 0); P(b, -w, (b - a) / 3, .1); P(a, -w, 0, .1); out > 0 ? g.i.push(o, o + 1, o + 2, o, o + 2, o + 3) : g.i.push(o, o + 2, o + 1, o, o + 3, o + 2); face(a, b, y - .1, y, w, 1, 22, 0, .4, 0, .1, col); face(a, b, y - .1, y, -w, -1, 22, 0, .4, 0, .1, col); };
  const end = (s, y, m) => { const w = [20, sd, 1, 0], P = (d, h, u, v) => g.v(x0 + ax * s + nx * d, h, z0 + az * s + nz * d, ax * m, 0, az * m, u, v, w, c, 0), o = P(.13, YK - .2, 0, 0); P(-.13, YK - .2, .1, 0); P(-.13, y, .1, .7); P(.13, y, 0, .7); m * out > 0 ? g.i.push(o, o + 1, o + 2, o, o + 2, o + 3) : g.i.push(o, o + 2, o + 1, o, o + 3, o + 2); };
  const plain = (a, b) => { if (b - a < .12) return; if (st) { const n = Math.max(1, Math.round((b - a) / 1.6)), w = (b - a) / n; for (let i = 0; i < n; i++) { const e = pu / 1024, f = (pu + SW) / 1024; face(a + w * i, a + w * (i + 1), YK - .2, YK + H, .11, 1, S[0], i % 2 ? f : e, i % 2 ? e : f, S[3] + .004, S[3] + .004 + .488 * (H + .2) / 4.6, c); } } else face(a, b, YK - .2, YK + H, .1, 1, 20, 0, (b - a) / 3, 0, .7, c); face(a, b, YK - .2, YK + H, st ? -.11 : -.1, -1, 20, 0, (b - a) / 3, 0, .7, c); top(a, b, YK + H, st ? .19 : .15, cap); };
  if (!gate) { plain(0, L); end(0, YK + H, -1); end(L, YK + H, 1); return; }
  const m = Math.max(gate[4] + .05, Math.min(L - gate[4] - .05, (gate[0] - x0) * ax + (gate[1] - z0) * az)), a = m - gate[4], b = m + gate[4], G = GATE[Math.floor(k * 71 % 1 * GATE.length)], v0 = (G[3] ? 0 : .5) + .004;
  plain(0, a); plain(b, L); end(0, YK + H, -1); end(L, YK + H, 1); face(a, b, YK - .2, YK + GH, .13, 1, G[0], G[1] / 942, G[2] / 942, v0, v0 + .492 * GH / 4.6, TINT[0]); face(a, b, YK - .2, YK + GH, -.13, -1, 20, 0, 1, 0, 1, c); top(a, b, YK + GH, .3, cap); end(a, YK + GH, -1); end(b, YK + GH, 1);
}
/** houses, walls and gates of all mahallas: one mesh for every 200 m square */
function yards(S) {
  const T = new Map(), out = []; for (const o of HOVLI) { const t = S.M.tileAt(o.g[0], o.g[1]); if (!T.has(t)) T.set(t, new Geo()); const g = T.get(t), F = fake(o.b), k = h2(o.g[0] + 3, o.g[1]); for (let i = 0; i < F.B.n; i++) addBuilding(g, F, i, () => 99); for (const w of o.w) devor(g, w, w[7] ? o.g : null, w[7] ? k : h2(w[0] * 3 + 1, w[1] * 3)); }
  for (const g of T.values()) { const f = finish(g); f.computeBoundingSphere(); const m = new THREE.Mesh(f, S.wm); m.castShadow = m.receiveShadow = true; m.matrixAutoUpdate = false; S.scene.add(m); out.push(m); } return out;
}

// ---------------------------------------------------------------- fields: thin layers one over another, each showing only the plants that reach so high; upright sheets along the edges and the rows
const EKV = `attribute vec4 aE; varying vec4 vE; varying vec3 vW; varying vec2 vR;`;
const EKF = `uniform vec4 uEk[2]; uniform float uOq; uniform vec4 uKes[4]; uniform sampler2D tNz; uniform mediump sampler2DArray tYer; uniform float uSnow; varying vec4 vE; varying vec3 vW; varying vec2 vR;
float hE(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec3 ekin(){ // vE: height of the layer 0-1 (-1 the soil), crop, upright 0/1; vR: metres along the rows and across them
  for(int i=0;i<4;i++) if(vW.x>uKes[i].x&&vW.x<uKes[i].z&&vW.z>uKes[i].y&&vW.z<uKes[i].w) discard;
  vec4 E=vE.y>.5?uEk[1]:uEk[0]; vec4 nz=texture2D(tNz,vW.xz*.0061), nf=texture2D(tNz,vW.xz*.053); float fw=max(fwidth(vR.x),fwidth(vR.y)), cot=step(.5,vE.y), rf=smoothstep(.09,.28,fwidth(vR.y)); vec4 n8=texture2D(tNz,vW.xz*.0171+.3);
  vec3 so=texture(tYer,vec3(vW.xz*.19,3.)).rgb*vec3(.80,.72,.62)*(.62+nz.g*.34); float row=abs(fract(vR.y/.9)-.5)*2.; // 0 in the middle of a cotton row, 1 between two
  if(vE.x<0.){ so*=mix(1.,.80+.28*row,cot*(1.-rf)); vec3 c=mix(so,E.rgb*.55,mix(.75,.42,cot)*step(.02,E.a)*smoothstep(.1,.5,fw)); return mix(c,vec3(.86,.89,.93)*(.9+nf.r*.12),uSnow*smoothstep(.25,.6,nf.g+.35)); }
  float h=vE.x/max(.02,E.a); if(h>1.) discard; vec2 cell=cot>.5?vec2(.12,.10):vec2(.05,.05); float far=smoothstep(.06,.30,fw), a;
  if(cot>.5){ float r=hE(floor(vR/cell)), wide=(.74-.46*h*h)*(.75+.5*nf.g)+(r-.5)*.34; a=vE.z>.5?step(h,.62+.5*hE(floor(vec2(vR.x/.14,7.)))):step(row,wide); a=mix(a,vE.z>.5?1.:step(row,.62-.3*h),far); a=mix(a,vE.z>.5?0.:step(h,.34+.45*nf.b),step(.5,rf)); }
  else { float r=hE(floor(vR/cell)); a=step(h,.45+.62*r+.25*(nf.r-.5)); a=mix(a,step(h,.86),far); if(abs(fract(vR.y/18.)-.5)*18.<.22||abs(abs(fract(vR.y/18.)-.5)*18.-1.7)<.2) a*=step(h,.12); } // the tracks of the tractor
  if(a<.5) discard; float g=hE(floor(vR/cell)+17.); vec3 c=E.rgb*(.62+.55*h)*(.80+.40*mix(g,.5,far))*(.62+.50*nz.r+.34*n8.g); c=mix(c,c*vec3(1.35,1.10,.70),smoothstep(.55,.95,n8.r)*.6); if(cot>.5){ float b=step(1.-uOq*.5*smoothstep(.25,.8,h),hE(floor(vR/vec2(.13,.13))+3.)); c=mix(c,vec3(.86,.85,.80),mix(b,uOq*.34*h,far)); } return mix(c,vec3(.85,.88,.92),uSnow*(.84+.16*nf.g)); }`;
function fields(S, low) {
  const p = [], n = [], e = [], r = [], ix = [], LAY = low ? 4 : 7, sheet = (P, N, lay, crop, up, R) => { const o = p.length / 3; P.forEach((q, i) => { p.push(...q); n.push(...N); e.push(Array.isArray(lay) ? lay[i] : lay, crop, up, 0); r.push(...R[i]); }); ix.push(o, o + 1, o + 2, o, o + 2, o + 3); };
  for (const [[x0, z0, x1, z1], crop, alongX] of EKIN) {
    const H = crop ? .95 : .85, R = (x, z) => (alongX ? [x - x0, z - z0] : [z - z0, x - x0]), Q = [[x0, z1], [x1, z1], [x1, z0], [x0, z0]]; for (let k = -1; k < LAY; k++) sheet(Q.map(([x, z]) => [x, YK + (k < 0 ? .02 : .05 + H * (k + .5) / LAY), z]), [0, 1, 0], k < 0 ? -1 : (k + .5) / LAY, crop, 0, Q.map(([x, z]) => R(x, z)));
    const wall = (a, b, c, d) => { sheet([[a, YK, b], [c, YK, d], [c, YK + H, d], [a, YK + H, b]], [0, 1, 0], [0.01, 0.01, 1, 1], crop, 1, [[...R(a, b)], [...R(c, d)], [...R(c, d)], [...R(a, b)]].map(([u, v]) => (alongX ? (Math.abs(c - a) > 1 ? [u, 0] : [v, 0]) : (Math.abs(d - b) > 1 ? [u, 0] : [v, 0])))); };
    wall(x0, z0, x1, z0); wall(x1, z1, x0, z1); wall(x0, z1, x0, z0); wall(x1, z0, x1, z1); if (crop && !low) { if (alongX) for (let z = z0 + .45; z < z1; z += .9) wall(x0, z, x1, z); else for (let x = x0 + .45; x < x1; x += .9) wall(x, z0, x, z1); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(n, 3)); g.setAttribute("aE", new THREE.Float32BufferAttribute(e, 4)); g.setAttribute("aR", new THREE.Float32BufferAttribute(r, 2)); g.setIndex(ix); g.computeBoundingSphere();
  const u = { uEk: { value: [new THREE.Vector4(), new THREE.Vector4()] }, uOq: { value: 0 }, uKes: { value: [0, 1, 2, 3].map(() => new THREE.Vector4(9e9, 9e9, 9e9, 9e9)) }, tNz: { value: S.tex.nz }, tYer: { value: S.tex.yer }, uSnow: WX.snow }, m = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide });
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute vec2 aR;" + EKV).replace("#include <begin_vertex>", "#include <begin_vertex>\n vE=aE; vW=position; vR=aR;"); s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\n" + EKF).replace("#include <map_fragment>", "diffuseColor.rgb=ekin();").replace("#include <normal_fragment_begin>", "float faceDirection=1.; vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;"); }; m.customProgramCacheKey = () => "ekin";
  const o = new THREE.Mesh(g, m); o.receiveShadow = true; o.matrixAutoUpdate = false; S.scene.add(o); o.userData.u = u; return o;
}

// ---------------------------------------------------------------- what lies beyond the map: fields, roads and belts of poplars in the haze, mountains in the north
const FAR = 3200;
function beyond(S, q) {
  const { M, tex, env } = S, cv = document.createElement("canvas"), N = q.hi ? 1024 : 512; cv.width = cv.height = N; const c = cv.getContext("2d"), z = N / (FAR * 2), X = (v) => (v + FAR) * z; c.fillStyle = "#00004a"; c.fillRect(0, 0, N, N);
  for (let i = -16; i < 16; i++) for (let j = -16; j < 16; j++) { const r = h2(i * 3 + 1, j * 5 + 2), x = i * 200, y = j * 200, two = h2(i, j + 9) < .5; for (let k = 0; k < 2; k++) { const b = Math.floor([18, 40, 110, 165, 210, 235][Math.floor(h2(i * 2 + k, j * 2 + k * 3) * 6)]); c.fillStyle = `rgb(0,0,${b})`; two ? c.fillRect(X(x + k * 100 + 3), X(y + 3), 94 * z, 194 * z) : c.fillRect(X(x + 3), X(y + k * 100 + 3), 194 * z, 94 * z); } if (r < .1) { c.fillStyle = "rgb(0,0,120)"; c.fillRect(X(x), X(y), 200 * z, 200 * z); } }
  c.fillStyle = "#00ff00"; for (const [a, b, w, h] of [[-FAR, -8, FAR * 2, 16], [-8, -FAR, 16, FAR * 2], [280, -FAR, 16, FAR * 2], [-168, 0, 16, FAR], [-FAR, -216, FAR, 16]]) c.fillRect(X(a), X(b), w * z, h * z);
  const mask = new THREE.CanvasTexture(cv); mask.flipY = false; mask.colorSpace = THREE.NoColorSpace; mask.anisotropy = 4; const gm = groundMaterial(tex, q.hi); gm.userData.u.tMask.value = mask; gm.userData.u.uTile.value.set(-FAR, -FAR, FAR * 2, 0);
  const p = [], n = [], k = [], t = [], ix = []; for (const [x0, z0, x1, z1] of [[-FAR, -FAR, FAR, -400], [-FAR, 400, FAR, FAR], [-FAR, -400, -400, 400], [400, -400, FAR, 400]]) { const o = p.length / 3; for (const [x, w] of [[x0, z1], [x1, z1], [x1, z0], [x0, z0]]) { p.push(x, YK - .02, w); n.push(0, 127, 0, 0); k.push(0, 0, 0, 0); t.push(0, 0); } ix.push(o, o + 1, o + 2, o, o + 2, o + 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("normal", new THREE.BufferAttribute(new Int8Array(n), 4, true)); g.setAttribute("aK", new THREE.BufferAttribute(new Uint8Array(k), 4)); g.setAttribute("aT", new THREE.Float32BufferAttribute(t, 2)); g.setIndex(ix); const m = new THREE.Mesh(g, gm); m.frustumCulled = false; m.receiveShadow = false; m.matrixAutoUpdate = false; S.scene.add(m);
  { const w = new THREE.Mesh(new THREE.PlaneGeometry(24, FAR * 2).rotateX(-Math.PI / 2), S.waterMat); for (const s of [-1, 1]) { const r = new THREE.Mesh(new THREE.PlaneGeometry(24, FAR - 400).rotateX(-Math.PI / 2), S.waterMat); r.position.set(196, YK + .01, s * (400 + (FAR - 400) / 2)); r.updateMatrix(); r.matrixAutoUpdate = false; S.scene.add(r); } w.geometry.dispose(); }
  // belts of trees between the fields: the far trees of the engine with places of their own
  const L = []; for (let i = -10; i <= 10; i++) for (let j = -10; j <= 10; j++) { const x = i * 200, w = j * 200; for (const [dx, dz] of [[1, 0], [0, 1]]) { if (h2(i * 7 + dx, j * 11 + dz) > .44) continue; for (let s = 4; s < 200; s += 7.4) { const a = x + dx * s, b = w + dz * s; if (Math.abs(a) < 404 && Math.abs(b) < 404 || Math.hypot(a, b) > 2100 || Math.abs(a - 196) < 22 || Math.abs(b) < 14 || Math.abs(a) < 14) continue; const r = h2(a, b); L.push([a + (r - .5) * 3, b + (h2(b, a) - .5) * 3, r < .68 ? 13 + 7 * r : 8 + 5 * r, r < .68 ? 2 : r < .86 ? 0 : 1, r]); } } }
  const fg = S.trees.far.geometry, tg = new THREE.InstancedBufferGeometry(); for (const a of ["position", "normal", "uv"]) tg.setAttribute(a, fg.getAttribute(a)); tg.setIndex(fg.index); const aP = new Float32Array(L.length * 4), aQ = new Float32Array(L.length * 4), ASP = [.886, .96, .282, .65]; L.forEach(([x, w, h, kd, r], i) => { aP.set([x, YK - .05, w, h], i * 4); aQ.set([kd, ASP[kd], r > .5 ? 1 : 0, .84 + .28 * (r * 7.3 % 1)], i * 4); }); tg.setAttribute("aP", new THREE.InstancedBufferAttribute(aP, 4)); tg.setAttribute("aQ", new THREE.InstancedBufferAttribute(aQ, 4)); tg.instanceCount = L.length;
  const tm = new THREE.Mesh(tg, S.trees.far.material); tm.frustumCulled = false; S.scene.add(tm); return { ground: m, belts: tm };
}
function mountains(S) {
  let s = 4711; const rn = () => ((s = (s * 16807) % 2147483647) / 2147483647), NZ = Array.from({ length: 512 }, rn), n1 = (x) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return NZ[i & 511] * (1 - u) + NZ[(i + 1) & 511] * u; }, n2 = (x, y) => { const j = Math.floor(y), f = y - j, u = f * f * (3 - 2 * f); return n1(x + j * 57.3) * (1 - u) + n1(x + (j + 1) * 57.3) * u; };
  const ridge = (x, y) => { let a = 0, w = .55, q = 1; for (let k = 0; k < 6; k++) { const v = 1 - Math.abs(2 * n2(x * q + k * 31, y * q + k * 17) - 1); a += w * v * v; w *= .5; q *= 2.07; } return a; };
  const A = 300, B = 22, p = [], ix = [], R0 = 2500, R1 = 5200, at = (i, j) => { const a = Math.PI + (i / A - .5) * 3.5, t = j / B, r = R0 + (R1 - R0) * t, x = Math.sin(a) * r, z = Math.cos(a) * r, e = Math.max(0, 1 - Math.abs(i / A - .47) * 2.05), env = Math.pow(e, .55) * Math.pow(Math.sin(Math.min(1, t * 1.02) * Math.PI * .5), 1.25); return [x, Math.max(-6, ridge(x * .00062 + 9, z * .00062 + 4) * 980 * env - 16), z]; };
  for (let j = 0; j <= B; j++) for (let i = 0; i <= A; i++) p.push(...at(i, j)); for (let j = 0; j < B; j++) for (let i = 0; i < A; i++) { const o = j * (A + 1) + i; ix.push(o, o + A + 1, o + 1, o + 1, o + A + 1, o + A + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); { const N = g.attributes.normal; let up = 0; for (let i = 0; i < N.count; i++) up += N.getY(i); if (up < 0) { for (let i = 0; i < N.array.length; i++) N.array[i] *= -1; } }
  const u = { haze: { value: S.env.haze }, sun: { value: S.env.dir }, sc: { value: S.env.sun.color }, night: S.env.night, k: S.env.skyK, line: { value: 420 }, ov: { value: 0 }, tNz: { value: S.tex.nz } };
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: u, side: THREE.DoubleSide, fog: false, vertexShader: "varying vec3 n; varying vec3 w; void main(){ n=normal; w=position; gl_Position=projectionMatrix*viewMatrix*vec4(position+vec3(cameraPosition.x,0.,cameraPosition.z)*.86,1.); }",
    fragmentShader: `uniform vec3 haze; uniform vec3 sun; uniform vec3 sc; uniform float night; uniform float k; uniform float line; uniform float ov; uniform sampler2D tNz; varying vec3 n; varying vec3 w;
      void main(){ vec3 N=normalize(n); float a=texture2D(tNz,w.xz*.0011).r, b=texture2D(tNz,w.xz*.0043+w.y*.003).g; float d=max(0.,dot(N,sun)); vec3 c=mix(vec3(.17,.20,.12),vec3(.33,.30,.27),smoothstep(70.,330.,w.y+(a-.5)*160.)); c*=.75+.5*b; float sn=smoothstep(line-60.,line+70.,w.y+(a-.5)*260.+(b-.5)*120.)*smoothstep(.30,.62,N.y+(b-.5)*.25); c=mix(c,vec3(.80,.84,.90),sn);
        vec3 l=c*(vec3(.34,.40,.52)+sc*d*1.05*(1.-ov*.75))*min(1.,k)*(1.-night*.86); float h=mix(.80,.50,smoothstep(0.,520.,w.y)); h=mix(h,1.,ov*.8); gl_FragColor=vec4(mix(l,haze,h),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` })); m.frustumCulled = false; m.renderOrder = -5; m.matrixAutoUpdate = false; S.scene.add(m); m.userData.u = u; return m;
}

// ---------------------------------------------------------------- the road: fence in the middle, bus lanes, turning places
function roads(G, D, F) {
  for (const b of BARRIERS) { const L = Math.hypot(b.x1 - b.x0, b.z1 - b.z0) * K; if (L < 5) continue; const A = [b.x0 * K, b.z0 * K], B = [b.x1 * K, b.z1 * K], u = b.ux, v = b.uz; G.at(A[0], A[1], Math.atan2(u, v)); G.set("#a9a69e", 15); G.box(-.24, -.02, .3, .24, .17, L - .3, "d"); for (let s = .3; s < L - .8; s += 1) { G.set(Math.floor(s) % 2 ? "#24262a" : "#e6e6e2", 0); for (const e of [-1, 1]) { const q = e * .245; e > 0 ? G.quad([q, 0, s + 1], [q, 0, s], [q, .17, s], [q, .17, s + 1]) : G.quad([q, 0, s], [q, 0, s + 1], [q, .17, s + 1], [q, .17, s]); } } G.at(0, 0, 0);
    F.line([[A[0] + u * .4, .17, A[1] + v * .4], [B[0] - u * .4, .17, B[1] - v * .4]], .92, "#e9ece9", { step: .22, w: .011 }); G.set("#2f7a52", 0); for (let s = .4; s <= L - .3; s += 2.5) G.bar([A[0] + u * s, .15, A[1] + v * s], [A[0] + u * s, 1.16, A[1] + v * s], .035, .035, 5);
    // on both sides: the lane of the buses in worn red, a white line, the letter A
    for (const e of [1, -1]) { const h = Math.atan2(u * e, v * e), o = e > 0 ? A : B; D.at(o[0], o[1], h); const a = -7.9, c = -4.05; D.set("#e58c77", 7, 0, 31); D.floor([[a, .2, c, .2, c, L - .2, a, L - .2]], .012); D.set("#e4e4df", 0); D.floor([[c - .08, .2, c + .08, .2, c + .08, L - .2, c - .08, L - .2]], .02);
      for (let s = 6; s < L - 5; s += 42) letterA(D, -6, s); D.at(0, 0, 0); } }
  for (const t of UTURNS) { const X = t.road === "av" || t.road === "n1" || t.road === "s1", x = t.x * K, z = t.z * K; for (const s of [-1, 1]) { G.at(x + (X ? s * 7.6 : 0), z + (X ? 0 : s * 7.6), X ? s * Math.PI / 2 : s > 0 ? 0 : Math.PI); G.set("#8d9296", 0); G.bar([0, .15, 0], [0, 2.9, 0], .035, .035, 6); sign(G, 2.55); G.at(0, 0, 0); } }
}
function letterA(D, x, z) { D.set("#dcdcd6", 0); const y = .022, P = (...a) => D.floor([a.map((v, i) => (i % 2 ? z + v : x - v))], y); P(-.75, 0, -.45, 0, .1, 3.2, -.1, 3.2); P(.45, 0, .75, 0, .1, 3.2, -.1, 3.2); P(-.45, .95, .45, .95, .36, 1.35, -.36, 1.35); }
/** a blue sign with a white arrow that turns back */
function sign(G, y) { G.set("#8d9296", 0); G.box(-.36, y - .36, 0, .36, y + .36, .032, ""); G.set("#1454a4", 0); G.box(-.36, y - .36, .03, .36, y + .36, .06, ""); G.set("#f4f5f4", 0); const z = .066, q = []; for (let i = 0; i <= 8; i++) { const a = Math.PI * i / 8; q.push([Math.cos(a), Math.sin(a)]); } for (let i = 0; i < 8; i++) { const [a, b] = [q[i], q[i + 1]]; G.quad([a[0] * .11, y + .04 + a[1] * .11, z], [a[0] * .19, y + .04 + a[1] * .19, z], [b[0] * .19, y + .04 + b[1] * .19, z], [b[0] * .11, y + .04 + b[1] * .11, z]); } G.rect(.11, y - .25, .19, y + .04, z); G.rect(-.19, y - .06, -.11, y + .04, z); G.tri([-.28, y - .05, z], [-.15, y - .23, z], [-.02, y - .05, z]); }

/** one geometry as several that share its points, a square of c metres each: what is out of sight is not drawn */
function pieces(g, c) {
  const P = g.attributes.position, I = g.index, T = new Map(); for (let i = 0; i < I.count; i += 3) { const a = I.getX(i), b = I.getX(i + 1), d = I.getX(i + 2), k = Math.floor((P.getX(a) + P.getX(b) + P.getX(d)) / 3 / c) + "," + Math.floor((P.getZ(a) + P.getZ(b) + P.getZ(d)) / 3 / c); let l = T.get(k); if (!l) T.set(k, (l = [])); l.push(a, b, d); }
  const v = new THREE.Vector3(); return [...T.values()].map((l) => { const q = new THREE.BufferGeometry(); for (const k in g.attributes) q.setAttribute(k, g.attributes[k]); q.setIndex(l); const b = new THREE.Box3(); for (const i of l) b.expandByPoint(v.fromBufferAttribute(P, i)); q.boundingBox = b; q.boundingSphere = b.getBoundingSphere(new THREE.Sphere()); return q; });
}

// ----------------------------------------------------------------
export async function createTown({ scene, renderer, q, tex }) {
  const ZN = 80, zd = new Uint8Array(ZN * ZN * 4).fill(255), tZona = new THREE.DataTexture(zd, ZN, ZN); tZona.magFilter = tZona.minFilter = THREE.LinearFilter; tZona.needsUpdate = true; const zona = { tZona: { value: tZona }, uZona: { value: new THREE.Vector4(-400, -400, 1 / 800, 1 / 800) } };
  const S = await createShahar({ scene, renderer, map: BOGISTON, pack: tex, q, own: { zona, prep(M) {
    for (let i = 0; i < M.B.n; i++) if (M.B.kind[i] > 7) M.B.hid[i] = 1; // drawn below, with their walls
    for (const [k, p] of YUZA) M.extra("areas", p, k); for (const p of BOSH) M.extra("keep", p); for (const p of ASOS) M.extra("walls", p); for (const [x, z, h, k] of DARAXT) M.X.trees.push([x, z, h, k, h2(x, z) * 6.28]); M.X.trees.push([ARCHA.x, ARCHA.z, ARCHA.h, 3, 1.1]); // the New Year tree: hidden for the rest of the year (hkqurilish.js)
  } } }), { M, env } = S;
  S.furn.near.value = 15; S.parking = createParking(S, () => {}); S.fill(0, 0);
  // the lights at the crossings follow the clock of the game (map.js)
  { const ax = new Map(); for (const c of M.C) { if (!c.lit) continue; const L = LIGHTS.find((l) => Math.hypot(l.x * K - c.cx, l.z * K - c.cz) < 4), a0 = c.app.find((a) => a.g === 0); if (L) ax.set(c, [L, Math.abs(a0.dx) > .5 ? "x" : "z"]); }
    const half = LIGHT_T.green + LIGHT_T.yellow, P = half * 2; S.signals.state = (c, g, t) => { const q2 = ax.get(c); if (!q2) return { c: "r", left: 9 }; const [L, a0] = q2, a = g ? (a0 === "x" ? "z" : "x") : a0, st = lightState(L, t)[a], k = (((t + L.off) % P) + P) % P, u = a === "x" ? k : (k + half) % P; return { c: st, left: st === "g" ? LIGHT_T.green - u : st === "y" ? half - u : P - u }; }; }
  const walls = yards(S), ek = fields(S, !q.hi), far = beyond(S, q), mt = mountains(S);
  // ---- everything made by hand: one mesh for solid things, one for flat paint on the ground, one for railings, one for writings
  const G = new Qur(), D = new Qur(), DL = new Qur(), F = new Panjara(), Y = new Yozuv(1024), om = obidaMaterial(THREE, { tex: S.tex, env, WX, hi: q.hi, lit: .34 }), dm = obidaMaterial(THREE, { tex: S.tex, env, WX, hi: q.hi, lit: .34 }), pm = panjaraMaterial(THREE, { env, tex: S.tex }); dm.polygonOffset = true; dm.polygonOffsetFactor = -2; dm.polygonOffsetUnits = -2;
  roads(G, DL, F); const T = tuman({ THREE, S, G, D, F, Y, om, pm, zona });
  const add = (m, o = {}) => { m.matrixAutoUpdate = false; Object.assign(m, o); scene.add(m); return m; }, solid = pieces(G.geo(THREE), 130).map((g) => add(new THREE.Mesh(g, om), { castShadow: true, receiveShadow: true })), paint = add(new THREE.Mesh(D.geo(THREE), dm), { receiveShadow: true, renderOrder: 1 }), lane = add(new THREE.Mesh(DL.geo(THREE), dm), { receiveShadow: true, renderOrder: 1 }) /* bus lanes: under snow there is only the road's own snow with the tracks of the wheels */, rail = add(F.mesh(THREE, pm), { renderOrder: 3 }), text = add(Y.mesh(THREE, env), { renderOrder: 4 });
  
  const vines = barglar(S), FS = fasl(S, { ek, mt, vines, q, renderer });
  // words on the buildings of the sites come from the same sheet
  const yoz = () => Object.assign(Object.create(Y), { p: [], n: [], u: [], g: [], i: [] }), yozMesh = (y) => { const g = new THREE.BufferGeometry(); for (const [n, l, k] of [["position", y.p, 3], ["normal", y.n, 3], ["uv", y.u, 2], ["aG", y.g, 1]]) g.setAttribute(n, new THREE.Float32BufferAttribute(l, k)); g.setIndex(y.i); g.computeBoundingSphere(); return new THREE.Mesh(g, text.material); };
  const W = { S, M, env, q, om, pm, walls, solid, rail, text, fields: ek, T, yoz, yozMesh, hour: HOUR.day, raw: { p: G.p, i: G.i } /* for the camera (hkkamera.js), which lets go of it */ };
  W.setTime = (h) => { W.hour = h; env.set(h); const nt = env.night.value; scene.environmentIntensity = (q.hi ? .55 : 0) * Math.max(.12, 1 - nt * .85) * (1 - env.dusk * .3); renderer.toneMappingExposure = .84 + nt * (.62 - WX.snow.value * .44); /* snow gives back the light of the lamps */ env.hemi.intensity *= 1 + nt * .35; if (WX.kind === "fog") scene.fog.density *= 2.1; mt.userData.u.ov.value = WX.ov * .9; T.night(nt); };
  { const was = new Set(scene.children); W.wx = createWeather(W, scene, q); W.drops = scene.children.filter((m) => !was.has(m)); }
  W.time = (k) => W.setTime(HOUR[k] ?? HOUR.day);
  /** k: "" rain snow fog cloud; the snow on the ground stays all winter */
  W.weather = (k) => { W.wx.set(k || "", true); WX.snow.value = Math.max(WX.snow.value, FS.snow); lane.visible = WX.snow.value < .35; W.setTime(W.hour); };
  W.season = (s) => { FS.set(s); for (const m of T.jets) m.visible = s !== "winter"; W.weather(WX.kind); };
  /** turns the light of a district off (blackout) or on again */
  const dark = new Set(), IN = (x, z, b) => x > b[0] && x < b[2] && z > b[1] && z < b[3], own = [...G.lamps, ...T.parkLamps]; let sites = []; const lamps = () => { S.lampLight.own = [...own, ...sites].filter((l) => !(S.dark && S.dark(l[0], l[1]))); S.lampLight.dirty = true; }; W.siteLamps = (l) => { sites = l; lamps(); };
  W.dark = (key, on) => { on ? dark.add(key) : dark.delete(key); const all = Object.values(ZONA).flat(), off = [...dark].flatMap((k) => ZONA[k] || []), rest = dark.has("town"), no = (x, z) => off.some((b) => IN(x, z, b)) || rest && !all.some((b) => IN(x, z, b)); S.dark = dark.size ? no : null; lamps(); S.furn.again(); for (let j = 0; j < ZN; j++) for (let i = 0; i < ZN; i++) zd[(j * ZN + i) * 4] = no((i + .5) * 800 / ZN - 400, (j + .5) * 800 / ZN - 400) ? 0 : 255; tZona.needsUpdate = true;
    const X = (S.lampLight.extra = []); if (dark.size) { for (const l of S.furn.F.lamp.t.values()) for (let i = 0; i < l.length; i += 5) if (no(l[i], l[i + 1])) X.push([l[i] + Math.cos(l[i + 2]) * 2.35 * l[i + 3], l[i + 1] - Math.sin(l[i + 2]) * 2.35 * l[i + 3], l[i + 3] < 1 ? -.7 : -1]); } S.lampLight.dirty = true; };
  // ---- light and what follows the view
  const sun = env.sun, cam0 = sun.shadow.camera; let R = 0; sun.castShadow = true; sun.shadow.mapSize.set(q.shadow, q.shadow); cam0.near = 1; cam0.far = 620; sun.shadow.bias = -.00012;
  W.light = (x, z, r) => { r = Math.max(26, Math.min(q.hi ? 230 : 130, r)); if (Math.abs(r - R) > R * .12) { R = r; cam0.left = cam0.bottom = -r; cam0.right = cam0.top = r; cam0.updateProjectionMatrix(); sun.shadow.normalBias = .02 + r * .0011; } const px = R * 2 / sun.shadow.mapSize.x * 8, a = Math.round(x / px) * px, b = Math.round(z / px) * px; sun.target.position.set(a, 0, b); sun.position.copy(env.dir).multiplyScalar(300).add(sun.target.position); sun.target.updateMatrixWorld(); };
  /** once in a frame: camera, the place looked at, how far it is, seconds of the frame and of the game; hold: what must stay visible [x, y, z, radius] */
  W.look = (cam, x, z, d, dt, t, hold = null) => { uT.value = t % 600; S.trees.update(x, z, t); S.furn.update(x, z, t); S.lampLight.update(x, z); cutTo(cam, hold); env.follow(cam); W.light(x, z, d * .95); W.wx.update(cam, dt, t, renderer); if (WX.kind === "snow") WX.light.value = 1 - env.night.value * .3; /* flakes in the light of the lamps, over white ground */ T.tick(dt, t, x, z); };
  lamps(); W.weather(""); W.season("spring"); W.time("day"); return W;
}
