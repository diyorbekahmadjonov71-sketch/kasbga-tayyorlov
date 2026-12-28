// Oldindan tayyorlash (hamma 3D o'yinlar uchun): shader dasturlari va rasmlar o'yinchi ularni ko'rishidan oldin videokartaga bo'lib-bo'lib
// yuboriladi. Aks holda yangi xona, odam yoki mashina ichi birinchi marta ko'ringan kadrda ekran bir necha soniya qotadi.
import * as THREE from "three";

const now = () => performance.now(), nap = (ms = 0) => new Promise((r) => setTimeout(r, ms));

/** waits until the card has built every program that was asked for; the page stays alive meanwhile. sec: the longest wait */
export async function programsReady(renderer, sec = 25) {
  const end = now() + sec * 1000, done = new WeakSet(); for (;;) {
    let left = 0, t = now(); for (const p of renderer.info.programs || []) {
      if (done.has(p)) continue; if (p.isReady && !p.isReady()) { left++; continue; }
      p.getUniforms(); p.getAttributes(); done.add(p); if (now() - t > 8) { await nap(); t = now(); } // asking for the names of its inputs also takes time, so it is done here
    }
    if (!left || now() > end) return; await nap(12);
  }
}

/** every picture used under root goes to the card, about ms milliseconds of work at a time. Kinds of people who are not there yet are left for later unless all is set */
export async function picturesReady(renderer, root, ms = 7, all = false) {
  const list = new Set(), add = (t) => { if (t && t.isTexture && !t.isRenderTargetTexture && t.version > 0 && t.image) list.add(t); };
  root.traverse((o) => { if (!all && o.geometry && o.geometry.instanceCount === 0) return; for (const m of o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : []) { for (const k in m) if (m[k] && m[k].isTexture) add(m[k]); const u = m.uniforms || (m.userData && m.userData.u); if (u) for (const k in u) if (u[k]) add(u[k].value); } });
  let t = now(); for (const x of list) { renderer.initTexture(x); if (now() - t > ms) { await nap(); t = now(); } }
}

/** programs and pictures of everything in the scene, also of what is hidden now. root: only this part of it brings new pictures */
export async function warm(renderer, scene, camera, { root = scene, sec = 25, ms = 7, all = false } = {}) {
  renderer.compile(scene, camera); await picturesReady(renderer, root, ms, all); await programsReady(renderer, sec);
}

/** a kind of people of whom there is nobody right now: their pictures stay in the computer's memory until the first of them comes */
export const nobody = (o) => !!o.geometry && o.geometry.instanceCount === 0;

/** one tiny drawing of everything, also of what is hidden or behind the camera: shadows, buffers and the card's own states are ready after it. Do it under a loading screen.
 * Of kinds of people left out by skip (nobody) one is drawn for every program all the same.
 * rt: into this picture instead of the screen (mirrors, televisions): the card builds what it draws with anew for every kind of picture, so the first look into a mirror would stop the game otherwise */
export function rehearse(renderer, scene, camera, skip = null, rt = null) {
  const back = [], later = [], used = new Set(), progs = (o) => (o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : []).map((m) => renderer.properties.get(m).currentProgram).filter(Boolean);
  const show = (o) => {
    if (!o.visible) { o.visible = true; back.push(() => { o.visible = false; }); } if (o.frustumCulled) { o.frustumCulled = false; back.push(() => { o.frustumCulled = true; }); }
    const g = o.geometry; for (const p of progs(o)) used.add(p); // a kind of thing of which there is none right now: one is drawn, or the first of them would stop the game later
    if (o.isInstancedMesh) { if (!o.count && o.instanceMatrix.count) { o.count = 1; back.push(() => { o.count = 0; }); } } else if (g && g.isInstancedBufferGeometry && g.instanceCount === 0) { g.instanceCount = 1; back.push(() => { g.instanceCount = 0; }); }
  }, open = (o, hid) => {
    if (skip && skip(o)) { if (nobody(o)) later.push(o); return; }
    if (o.isLight) { if (hid && o.visible) { o.visible = false; back.push(() => { o.visible = true; }); } } else { hid = hid || !o.visible; show(o); } // the number of lights must stay what the player will have
    for (const c of o.children) open(c, hid);
  };
  for (const c of scene.children) open(c, false); for (const o of later) if (progs(o).some((p) => !used.has(p))) show(o);
  if (rt) { // the shadows are already there
    const q = renderer.getRenderTarget(), a = renderer.shadowMap.autoUpdate, t = rt.scissorTest, z = rt.scissor.clone(); renderer.shadowMap.autoUpdate = false; rt.scissorTest = true; rt.scissor.set(0, 0, 4, 4); renderer.setRenderTarget(rt); renderer.render(scene, camera);
    rt.scissorTest = t; rt.scissor.copy(z); renderer.setRenderTarget(q); renderer.shadowMap.autoUpdate = a; for (const f of back) f(); return;
  }
  const on = renderer.getScissorTest(); renderer.setScissorTest(true); renderer.setScissor(0, 0, 4, 4);
  renderer.render(scene, camera); if (renderer.shadowMap.enabled) renderer.render(scene, camera); // twice: the shadow pass takes the number of lights from the picture before
  renderer.setScissorTest(on); const s = renderer.getSize(new THREE.Vector2()); renderer.setScissor(0, 0, s.x, s.y); for (const f of back) f();
}

/** a picture into which the scene is drawn with the very programs of the screen (mirrors): without this the first look into a mirror builds every program again */
export function screenLike(w, h, { samples = 0 } = {}) {
  const rt = new THREE.WebGLRenderTarget(w, h, { samples, type: THREE.UnsignedByteType }); rt.texture.colorSpace = THREE.SRGBColorSpace; rt.texture.internalFormat = "RGBA8"; rt.isXRRenderTarget = true; return rt;
}
/** shows such a picture as it is: its colours are already those of the screen */
export function screenMaterial(rt, { tint = "#ffffff", side = THREE.FrontSide } = {}) {
  return new THREE.ShaderMaterial({ side, uniforms: { map: { value: rt.texture }, tint: { value: new THREE.Color(tint).convertLinearToSRGB() } }, vertexShader: "varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }", fragmentShader: "uniform sampler2D map; uniform vec3 tint; varying vec2 v; void main(){ gl_FragColor=vec4(texture2D(map,v).rgb*tint,1.); }" });
}

/**
 * keeps the picture smooth: when most frames of two seconds are slower than about 44 a second, down() makes the picture a step lighter.
 * If two steps bring nothing (the screen itself shows only 30 pictures a second, as phones do when saving power), up() gives them back and nothing is changed any more.
 * down(mean) returns false when there is nothing left to take away. Call the result with the real time between two frames, in seconds.
 */
export function createPace(down, up) {
  let n = 0, sum = 0, late = 0, wait = 1, before = 0, idle = 0, off = false; const zero = () => { n = sum = late = 0; };
  return (raw) => {
    if (off) return; if (raw > .4 || document.hidden) { zero(); wait = Math.max(wait, 1); return; } n++; sum += raw; if (raw > .0228) late++; if (sum < 2) return;
    const mean = sum / n, share = late / n; zero(); if (wait > 0) { wait--; return; }
    if (before) { idle = mean > before * .94 ? idle + 1 : 0; before = 0; if (idle >= 2) { up(); up(); off = true; return; } }
    if (share > .6) { if (down(mean)) { before = mean; wait = 1; } else off = true; }
  };
}
/** the usual steps: fewer pixels. after(): called after every change (the canvas has to be sized anew) */
export function ratioSteps(renderer, after = () => {}, { min = .8, k = .82, more = [] } = {}) {
  const was = [], left = [...more]; return { down(mean = 0) { const r = renderer.getPixelRatio(); if (r > min + .01) { was.push(() => renderer.setPixelRatio(r)); renderer.setPixelRatio(Math.max(min, r * (mean > .042 ? k * k : k))); after(); return true; } const f = left.shift(); if (!f) return false; const back = f(); was.push(typeof back === "function" ? back : () => {}); after(); return true; }, up() { const f = was.pop(); if (f) { f(); after(); } } };
}
