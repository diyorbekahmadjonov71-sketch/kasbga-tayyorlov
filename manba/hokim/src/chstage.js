// Chegarachi o'yinining sahnasi: bitta renderer va kadrlar sikli; post va uy shu yerda navbat bilan ko'rsatiladi. Rasmlar
// (pasport, yuqoridagi panel, video qo'ng'iroq) shu renderer bilan kichik o'lchamda chizilib, darhol asl kadr qaytariladi.
import * as THREE from "three";
import { createPace, ratioSteps } from "./isit.js";
import { PZ } from "./pauza.js";

export function createStage(canvas, { lowPower = false, keep = false } = {}) {
  const hooks = []; let view = null, running = true, t = 0, portraitFn = null;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !lowPower, powerPreference: "high-performance", preserveDrawingBuffer: !!keep });
  const ratio = Math.min(window.devicePixelRatio || 1, lowPower ? 1.15 : 1.6); renderer.setPixelRatio(ratio);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = lowPower ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .86; renderer.outputColorSpace = THREE.SRGBColorSpace;
  const clock = new THREE.Clock();
  function resize() { const w = canvas.clientWidth, h = canvas.clientHeight; if (w && h) renderer.setSize(w, h, false); }
  const ro = new ResizeObserver(resize); ro.observe(canvas);
  /** a small picture of scene seen by cam; the canvas is drawn again at once, so nothing flickers */
  function snap(scene, cam, w, h, before) {
    const r0 = renderer.getPixelRatio(), s0 = renderer.getSize(new THREE.Vector2()); renderer.setPixelRatio(1); renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    if (before) before(); renderer.render(scene, cam); const url = renderer.domElement.toDataURL("image/jpeg", .9);
    renderer.setPixelRatio(r0); renderer.setSize(s0.x, s0.y, false); if (view) view.render(0, t); return url;
  }
  const lighter = ratioSteps(renderer, () => resize(), { min: .8 }), pace = createPace(lighter.down, lighter.up);
  function frame() { if (!running) return; requestAnimationFrame(frame); if (PZ.on) { clock.getDelta(); return; } const raw = clock.getDelta(), dt = Math.min(raw, .06); if (!keep) pace(raw); t += dt; for (const f of hooks) f(dt, t); if (view) view.render(dt, t); }
  resize(); frame();
  return {
    THREE, renderer, resize, snap,
    portrait: (spec, mood) => (portraitFn ? portraitFn(spec, mood) : ""), setPortrait: (f) => { portraitFn = f; },
    setView: (v) => { view = v; }, view: () => view, onFrame: (f) => hooks.push(f),
    pause: () => { running = false; }, resume: () => { if (!running) { running = true; clock.getDelta(); frame(); } },
    dispose: () => { running = false; ro.disconnect(); renderer.dispose(); }
  };
}
