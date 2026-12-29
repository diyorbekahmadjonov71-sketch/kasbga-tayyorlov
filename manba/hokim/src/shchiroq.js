// Kechki ko'cha chirog'i: fonarlar yorug'ligi kamera atrofidagi kichik rasmga (yuqoridan ko'rinish) yoziladi, hamma sirtlar (yo'l, devor, daraxt, mashina, odam) shu rasmdan yorug'lik oladi.
import * as THREE from "three";
const N = 128, SIZE = 320, STEP = SIZE / N, H = 8.6, R = 26, IN = Symbol(), OUT = Symbol();
const U = { tChiroq: { value: null }, uChiroq: { value: new THREE.Vector4(0, 0, 1 / SIZE, 0) }, uChiroqC: { value: new THREE.Color("#ffd2a0") }, uFara: { value: new THREE.Vector4() }, uFaraK: { value: new THREE.Vector2() } };
/** headlights of the player's car: front bumper, heading, strength; they light the road evenly far ahead */
export const headlight = (x, y, z, h, k) => { U.uFara.value.set(x, z, Math.sin(h), Math.cos(h)); U.uFaraK.value.set(k, y); };
const DECL = "\nuniform sampler2D tChiroq; uniform vec4 uChiroq; uniform vec3 uChiroqC; uniform vec4 uFara; uniform vec2 uFaraK;\n";
const BODY = `
#if defined( RE_IndirectDiffuse )
  if (uChiroq.w > .001) { vec3 cwp = cameraPosition - vViewPosition * mat3(viewMatrix); float ce = texture2D(tChiroq, (cwp.xz - uChiroq.xy) * uChiroq.z + .5).r * uChiroq.w, cny = dot(geometryNormal, viewMatrix[1].xyz); irradiance += uChiroqC * ce * (.66 + .34 * cny) * smoothstep(17., 6., cwp.y); }
  if (uFaraK.x > .001) { vec3 cwp = cameraPosition - vViewPosition * mat3(viewMatrix); vec2 fr = cwp.xz - uFara.xy; float al = dot(fr, uFara.zw); if (al > 0. && al < 80.) { float sd = abs(fr.x * uFara.w - fr.y * uFara.z), wd = 1.5 + al * .19, y = cwp.y - uFaraK.y; vec3 nw = geometryNormal * mat3(viewMatrix); irradiance += vec3(1., .93, .80) * uFaraK.x * smoothstep(.0, 3.5, al) * exp(-al * .030) * smoothstep(80., 40., al) * exp(-pow(sd / wd, 2.6)) * mix(max(0., -dot(nw.xz, uFara.zw)), .66, max(0., nw.y)) * smoothstep(.9 + al * .06, .35 + al * .02, y); } }
#endif
`;
// every lit material of the game gets the lamp light, whatever else its own hook changes
{
  const P = THREE.Material.prototype; Object.defineProperty(P, "onBeforeCompile", { configurable: true, get() { return this[OUT] || (this[OUT] = function (s, r) { const f = this[IN]; if (f) f.call(this, s, r); if (!s.fragmentShader.includes("#include <lights_fragment_maps>") || !/vViewPosition|lights_lambert_pars_fragment/.test(s.fragmentShader)) return; Object.assign(s.uniforms, U); s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>" + DECL).replace("#include <lights_fragment_maps>", "#include <lights_fragment_maps>" + BODY); }); }, set(f) { this[IN] = f; } });
  P.customProgramCacheKey = function () { return String(this[IN] || ""); };
}
/** lamps: () => lists of [x, z, heading, scale, y] in one flat array each; extra: [x, z, strength] added by a scene, own: lamps of the famous places (src/obida) */
export function createLampLight(lamps, env, parks = () => []) {
  const data = new Uint8Array(N * N), F = new Float32Array(N * N), t = new THREE.DataTexture(data, N, N, THREE.RedFormat, THREE.UnsignedByteType); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; U.tChiroq.value = t; let cx = 1e9, cz = 1e9; const L = { extra: [], own: [], k: 1, off: false, dirty: true };
  const splat = (x, z, p) => { const u = (x - cx) / STEP + N / 2 - .5, v = (z - cz) / STEP + N / 2 - .5, r = R / STEP; if (u < -r || v < -r || u > N + r || v > N + r) return; const i0 = Math.max(1, Math.ceil(u - r)), i1 = Math.min(N - 2, Math.floor(u + r)), j0 = Math.max(1, Math.ceil(v - r)), j1 = Math.min(N - 2, Math.floor(v + r)); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const d2 = ((i - u) ** 2 + (j - v) ** 2) * STEP * STEP; if (d2 > R * R) continue; const q = 1 + d2 / (H * H), w = 1 - d2 / (R * R); F[j * N + i] += p * w / (q * Math.sqrt(q)); } };
  L.update = (x, z) => {
    const n = env.night.value; U.uChiroq.value.w = L.off ? 0 : Math.min(1, n * 1.6) * 3.3 * L.k; if (n < .02) return; const a = Math.round(x / 10) * 10, b = Math.round(z / 10) * 10; if (a === cx && b === cz && !L.dirty) return; cx = a; cz = b; L.dirty = false; F.fill(0); for (const l of lamps()) for (let i = 0; i < l.length; i += 5) splat(l[i] + Math.cos(l[i + 2]) * 2.35 * l[i + 3], l[i + 1] - Math.sin(l[i + 2]) * 2.35 * l[i + 3], l[i + 3] < 1 ? .7 : 1); for (const l of parks()) for (let i = 0; i < l.length; i += 5) splat(l[i], l[i + 1], .55); for (const e of L.extra) splat(e[0], e[1], e[2]); for (const e of L.own) splat(e[0], e[1], e[2]); for (let i = 0; i < N * N; i++) data[i] = Math.min(255, F[i] * 170); t.needsUpdate = true; U.uChiroq.value.x = cx; U.uChiroq.value.y = cz; };
  return L;
}
export const lampKept = () => [U]; // yop.js
