// Ichki xonalar uchun asbob: devor, pol, jihozlar shu yerda yig'iladi, yorug'ligi esa oldindan hisoblangan (ichki/yorit.c). Kasb o'yinlarining xonalari shu bilan quriladi.
// The builder half runs both in the browser and in node (for the light calculation), so it must not touch the page.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/** a box with rounded edges that keeps its shared corners */
export function roundBox(w, h, d, seg, r) { seg = seg * 2 + 1; const g = new THREE.BoxGeometry(1, 1, 1, seg, seg, seg), p = g.attributes.position, n = g.attributes.normal, c = .5 / seg, k = new THREE.Vector3(), B = [w / 2 - r, h / 2 - r, d / 2 - r]; for (let i = 0; i < p.count; i++) { const q = [p.getX(i), p.getY(i), p.getZ(i)]; k.set(...q.map((v) => v - Math.sign(v) * c)).normalize(); n.setXYZ(i, k.x, k.y, k.z); p.setXYZ(i, B[0] * Math.sign(q[0]) + k.x * r, B[1] * Math.sign(q[1]) + k.y * r, B[2] * Math.sign(q[2]) + k.z * r); } g.deleteAttribute("uv"); return g; }
const V = (a) => new THREE.Vector3(a[0], a[1], a[2]), hex = (c) => { const k = new THREE.Color(c); return [k.r, k.g, k.b]; };
export const RANGE = 2.4, ATLAS = 1024; // the brightest value the light picture can hold; its width
/** mats: { id: { c: average colour, t: picture, s: metres per repeat, e: light it gives, g: gloss, lod, f0, two } } */
export function createKit(mats) {
  const Q = [], G = [], A = [], solids = [], lights = [], portals = [], clocks = [], T = [new THREE.Matrix4()]; let zone = "a", seed = 7; for (const k in mats) mats[k].rgb = hex(mats[k].c || "#ffffff");
  const top = () => T[T.length - 1], pt = (a) => V(a).applyMatrix4(top()), dir = (a) => V(a).transformDirection(top()).multiplyScalar(V(a).length());
  const K = {
    THREE, rnd: () => (seed = (seed * 16807) % 2147483647) / 2147483647, zone(z) { zone = z; }, solids,
    /** everything drawn inside f is moved to x, y, z and turned */
    at(x, y, z, ry, f) { T.push(top().clone().multiply(new THREE.Matrix4().makeRotationY(ry || 0).setPosition(x, y, z))); f(); T.pop(); },
    /** everything drawn inside f leans forward (turned about its own x axis) */
    tilt(rx, f) { T.push(top().clone().multiply(new THREE.Matrix4().makeRotationX(rx))); f(); T.pop(); },
    /** a rectangle: corner, two edges; it is seen from the side u × v points to. d: light texels per metre */
    quad(m, o, u, v, { d = 16, uv = null, off = [0, 0], cast = true } = {}) { Q.push({ m, zone, o: pt(o), u: dir(u), v: dir(v), d, uv, off, cast }); },
    /** a box by its lower middle; long sides get their own light picture, small ones are lit by corners. no: sides left out (x X y Y z Z) */
    box(m, x, y, z, w, h, d, { no = "", den = 20, big = .5, uv = null } = {}) {
      if (Math.max(w, h, d) < big || Math.min(w, d) < .03 && h < .12 || Math.min(w, h) < .06 && Math.min(d, Math.max(w, h)) < .06) return K.geo(m, new THREE.BoxGeometry(w, h, d, Math.max(1, Math.ceil(w / .4)), Math.max(1, Math.ceil(h / .4)), Math.max(1, Math.ceil(d / .4))), x, y + h / 2, z);
      const a = x - w / 2, b = x + w / 2, c = z - d / 2, e = z + d / 2, t = y + h, o = { d: den, uv };
      if (!no.includes("Z")) K.quad(m, [a, y, e], [w, 0, 0], [0, h, 0], o); if (!no.includes("z")) K.quad(m, [b, y, c], [-w, 0, 0], [0, h, 0], o); if (!no.includes("X")) K.quad(m, [b, y, e], [0, 0, -d], [0, h, 0], o); if (!no.includes("x")) K.quad(m, [a, y, c], [0, 0, d], [0, h, 0], o); if (!no.includes("Y")) K.quad(m, [a, t, e], [w, 0, 0], [0, 0, -d], o); if (!no.includes("y")) K.quad(m, [a, y, c], [w, 0, 0], [0, 0, d], o);
    },
    /** any shape; its corners carry the light */
    geo(m, g, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0) { if (!g.index) g.setIndex(Array.from({ length: g.attributes.position.count }, (_, i) => i)); g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz, "YXZ")).setPosition(x, y, z)).applyMatrix4(top()); for (const k in g.attributes) if (!["position", "normal", "uv"].includes(k)) g.deleteAttribute(k); G.push({ m, zone, g }); },
    rb(m, x, y, z, w, h, d, r = .02, ry = 0, rx = 0, rz = 0, seg = Math.max(w, h, d) > .35 ? 2 : 1) { K.geo(m, roundBox(w, h, d, seg, Math.min(r, w / 2 - .001, h / 2 - .001, d / 2 - .001)), x, y + h / 2, z, ry, rx, rz); },
    cyl(m, x, y, z, r, h, { r2 = r, n = 14, rx = 0, rz = 0, ry = 0, seg = Math.max(1, Math.ceil(h / .5)), open = false } = {}) { K.geo(m, new THREE.CylinderGeometry(r2, r, h, n, seg, open), x, y + (rx || rz ? 0 : h / 2), z, ry, rx, rz); },
    tube(m, pts, r, { n = 8, seg = 24 } = {}) { K.geo(m, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(V), false, "catmullrom", .3), seg, r, n)); },
    lathe(m, x, y, z, l, n = 28) { K.geo(m, new THREE.LatheGeometry(l.map(([a, b]) => new THREE.Vector2(a, b)), n), x, y, z); },
    /** a lamp panel: gives light and glows */
    lamp(m, o, u, v, rad) { K.quad(m, o, u, v, { d: 2, cast: false }); lights.push({ o: pt(o), u: dir(u), v: dir(v), rad }); },
    /** a window opening through which the sky shines in (edges as seen from inside) */
    portal(o, u, v) { portals.push({ o: pt(o), u: dir(u), v: dir(v) }); },
    /** a pane of glass: only its shine is drawn */
    glass(o, u, v) { A.push({ zone, o: pt(o), u: dir(u), v: dir(v) }); },
    /** a wall clock hangs here (its middle, the wall behind): the game puts moving hands on it */
    clock(r) { clocks.push({ m: top().clone(), r }); },
    /** where people cannot walk */
    solid(x0, z0, x1, z1) { const a = pt([x0, 0, z0]), b = pt([x1, 0, z1]); solids.push([Math.min(a.x, b.x), Math.min(a.z, b.z), Math.max(a.x, b.x), Math.max(a.z, b.z)]); },
    /** a wall from a to b (the room is on the left hand when walking from a to b seen from above is on the right...): p(s, y) gives points; holes: [from, to, y0, y1] along it */
    wall(m, a, b, y0, y1, holes = [], { d = 16, bands = null } = {}) {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L, xs = [...new Set([0, L, ...holes.flatMap((h) => [h[0], h[1]])])].sort((p, q) => p - q), rows = bands || [[y0, y1, m]];
      const part = (s0, s1, t0, t1) => { for (const [q0, q1, mm] of rows) { const e0 = Math.max(t0, q0), e1 = Math.min(t1, q1); if (e1 - e0 > .001) K.quad(mm, [a[0] + ux * s0, e0, a[1] + uz * s0], [ux * (s1 - s0), 0, uz * (s1 - s0)], [0, e1 - e0, 0], { d, off: [s0, e0] }); } };
      // stretches without a hole stay whole, so that the light has no seams
      let run = null; for (let i = 0; i + 1 < xs.length; i++) { const s0 = xs[i], s1 = xs[i + 1], h = holes.filter((q) => q[0] <= s0 + .001 && q[1] >= s1 - .001).sort((p, q) => p[2] - q[2]); if (!h.length) { run = run === null ? s0 : run; if (i + 2 === xs.length || holes.some((q) => Math.abs(q[0] - s1) < .001)) { part(run, s1, y0, y1); run = null; } continue; } let y = y0; for (const q of h) { if (q[2] > y) part(s0, s1, y, q[2]); y = q[3]; } if (y < y1) part(s0, s1, y, y1); }
    },
    pack() { // places for every rectangle in the light picture
      const l = Q.map((q, i) => { q.w = Math.max(2, Math.round(q.u.length() * q.d)); q.h = Math.max(2, Math.round(q.v.length() * q.d)); while (q.w > ATLAS - 2) { q.w = ATLAS - 2; } return i; }).sort((a, b) => Q[b].h - Q[a].h || Q[b].w - Q[a].w || a - b); let x = 0, y = 0, H = 0; for (const i of l) { const q = Q[i]; if (x + q.w + 2 > ATLAS) { x = 0; y += H; H = 0; } q.px = x + 1; q.py = y + 1; x += q.w + 2; H = Math.max(H, q.h + 2); } K.H = Math.ceil((y + H) / 4) * 4; return K.H;
    },
    Q, G, A, lights, portals, clocks, mats,
  };
  return K;
}

/** for the light calculation: triangles, lamps, windows, rectangles and corners as one list of numbers */
export function exportKit(K) {
  K.pack(); const tri = [], put = (a, b, c, m) => { const q = K.mats[m]; tri.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z, ...q.rgb, q.two ? 1 : 0); }, chart = [], vert = [];
  for (const q of K.Q) { const a = q.o, b = a.clone().add(q.u), c = b.clone().add(q.v), d = a.clone().add(q.v); if (q.cast && !K.mats[q.m].e) { put(a, b, c, q.m); put(a, c, d, q.m); } chart.push(...a.toArray(), ...q.u.toArray(), ...q.v.toArray(), q.px, q.py, q.w, q.h); }
  const a = new THREE.Vector3(), b = a.clone(), c = a.clone(); for (const { m, g } of K.G) { const p = g.attributes.position, n = g.attributes.normal; if (!K.mats[m].clear) { const x = g.index; for (let i = 0; i < x.count; i += 3) put(a.fromBufferAttribute(p, x.getX(i)), b.fromBufferAttribute(p, x.getX(i + 1)), c.fromBufferAttribute(p, x.getX(i + 2)), m); } for (let i = 0; i < p.count; i++) vert.push(p.getX(i), p.getY(i), p.getZ(i), n.getX(i), n.getY(i), n.getZ(i)); }
  const li = K.lights.flatMap((l) => [...l.o.toArray(), ...l.u.toArray(), ...l.v.toArray(), ...l.rad]), po = K.portals.flatMap((l) => [...l.o.toArray(), ...l.u.toArray(), ...l.v.toArray()]);
  const head = new Int32Array([tri.length / 13, li.length / 12, po.length / 9, chart.length / 13, vert.length / 6, ATLAS, K.H]); return [head, new Float32Array(tri), new Float32Array(li), new Float32Array(po), new Float32Array(chart), new Float32Array(vert)];
}

// ---------------------------------------------------------------- the page half: meshes with the ready light
const VS = `attribute vec2 uv1; attribute vec3 aL; varying vec2 vU; varying vec2 vW; varying vec3 vL; varying vec3 vP; varying vec3 vN;
void main(){ vU=uv; vP=position; vN=normal;
#ifdef LM
 vW=uv1;
#else
 vL=aL*aL*RANGE;
#endif
 gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`;
const FS = `uniform sampler2D map; uniform sampler2D lm; uniform vec3 tint; uniform float gloss; uniform float lod; uniform float f0; uniform float glow; uniform samplerCube cube; uniform vec3 bMin; uniform vec3 bMax; uniform vec3 cPos; varying vec2 vU; varying vec2 vW; varying vec3 vL; varying vec3 vP; varying vec3 vN;
void main(){ vec4 b=vec4(tint,1.);
#ifdef MAP
 b*=texture2D(map,vU);
#endif
#ifdef CUT
 if(b.a<.5) discard;
#endif
#ifdef LM
 vec3 q=texture2D(lm,vW).rgb; vec3 l=q*q*RANGE;
#else
 vec3 l=vL;
#endif
 vec3 c=b.rgb*mix(l,vec3(1.),glow);
#ifdef GLOSS
 vec3 E=normalize(vP-cameraPosition), N=normalize(gl_FrontFacing?vN:-vN), R=reflect(E,N); vec3 inv=1./(R+sign(R)*1e-5+1e-6), t=max((bMax-vP)*inv,(bMin-vP)*inv); float k=min(min(t.x,t.y),t.z); vec3 D=vP+R*max(k,.05)-cPos; float F=f0+(1.-f0)*pow(1.-clamp(dot(-E,N),0.,1.),5.); c+=textureLod(cube,D,lod).rgb*F*gloss*clamp(dot(l,vec3(.45)),.25,1.);
#endif
 c+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/300.;
 gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`;
/** pics: { id: texture }, light: { im: picture, v: bytes of the corners }, zones: { id: { box: [[min],[max]], cam: [x, y, z] } } */
export function buildKit(K, { pics, light, zones, gloss = true }) {
  K.pack(); const group = new THREE.Group(), lm = light.tex, by = new Map(), take = (z, m, l) => { const k = z + "|" + m + "|" + (l ? 1 : 0); if (!by.has(k)) by.set(k, { z, m, l, a: [] }); return by.get(k).a; }, W = ATLAS, H = K.H, uni = {}, Z = {};
  for (const z in zones) uni[z] = { cube: { value: null }, bMin: { value: V(zones[z].box[0]) }, bMax: { value: V(zones[z].box[1]) }, cPos: { value: V(zones[z].cam) } };
  for (const q of K.Q) { const m = K.mats[q.m], n = q.u.clone().cross(q.v).normalize(), g = new THREE.BufferGeometry(), P = [], N = [], U = [], L = [], s = m.s || 1, lu = q.u.length(), lv = q.v.length(); for (const [a, b] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { P.push(q.o.x + q.u.x * a + q.v.x * b, q.o.y + q.u.y * a + q.v.y * b, q.o.z + q.u.z * a + q.v.z * b); N.push(n.x, n.y, n.z); if (q.uv) U.push(q.uv[0] + (q.uv[2] - q.uv[0]) * a, q.uv[1] + (q.uv[3] - q.uv[1]) * b); else U.push((q.off[0] + lu * a) / s, (q.off[1] + lv * b) / s); L.push((q.px + q.w * a) / W, (q.py + q.h * b) / H); } g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setAttribute("uv1", new THREE.Float32BufferAttribute(L, 2)); g.setIndex([0, 1, 2, 0, 2, 3]); take(q.zone, q.m, true).push(g); }
  let o = 0; for (const { m, zone, g } of K.G) { const n = g.attributes.position.count; g.setAttribute("aL", new THREE.BufferAttribute(light.v.slice(o, o + n * 3), 3, true)); o += n * 3; if (!g.attributes.uv) g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(n * 2), 2)); take(zone, m, false).push(g); }
  if (o !== light.v.length || (lm.image && (lm.image.width !== W || lm.image.height !== H))) console.warn(`Xona shakli yorug'lik hisoblangandan keyin o'zgargan (${o / 3} va ${light.v.length / 3} uch, ${H} va ${lm.image && lm.image.height} qator): yorug'likni qayta hisoblang, HOLAT.md`);
  for (const { z, m, l, a } of by.values()) { const q = K.mats[m], df = {}; if (l) df.LM = 1; if (q.t) df.MAP = 1; if (q.cut) df.CUT = 1; if (gloss && q.g) df.GLOSS = 1; df.RANGE = RANGE.toFixed(2);
    const t = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, defines: df, side: q.two ? THREE.DoubleSide : THREE.FrontSide, uniforms: { map: { value: q.t ? pics[q.t] : null }, lm: { value: lm }, tint: { value: new THREE.Color(q.tint || (q.t ? "#ffffff" : q.c)) }, gloss: { value: q.g || 0 }, lod: { value: q.lod ?? 3 }, f0: { value: q.f0 ?? .04 }, glow: { value: q.glow ? 1 : 0 }, ...uni[z] } }); if (q.glow) t.uniforms.tint.value.multiplyScalar(q.glow);
    const me = new THREE.Mesh(mergeGeometries(a, false), t); me.matrixAutoUpdate = false; me.name = z + ":" + m; group.add(me); (Z[z] = Z[z] || []).push(me); }
  return { group, uni, Z, zones };
}
/** what the shiny floor mirrors: one picture round about from the middle of each room */
export function shootCubes(renderer, scene, R, size = 256) {
  const tm = renderer.toneMapping; renderer.toneMapping = THREE.NoToneMapping; for (const z in R.zones) { const rt = new THREE.WebGLCubeRenderTarget(size, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }), c = new THREE.CubeCamera(.05, 60, rt); c.position.copy(R.uni[z].cPos.value); scene.add(c); c.update(renderer, scene); scene.remove(c); R.uni[z].next = rt.texture; } for (const z in R.zones) R.uni[z].cube.value = R.uni[z].next; renderer.toneMapping = tm;
}
export { mergeGeometries };
