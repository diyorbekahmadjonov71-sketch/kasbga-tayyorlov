// Light 3D stage for the minister mode: one renderer and loop; the ministry floor, the cabinet and the home are views on it.
import { THREE } from "./kit.js";
import { personSpec, makePerson } from "./people.js";

export function createStage(canvas, opts = {}){
  const hooks = []; let view = null, running = true, t = 0;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: !!opts.keep });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, opts.lowPower ? 1.25 : 1.75));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const clock = new THREE.Clock();

  // portraits for the top bar and video calls
  const pr = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); pr.setSize(160, 160);
  const pScene = new THREE.Scene(); pScene.add(new THREE.HemisphereLight("#ffffff", "#9aa4ad", 1.4));
  const pl = new THREE.DirectionalLight("#fff2e0", 2.2); pl.position.set(1.5, 3, 4); pScene.add(pl);
  const pCam = new THREE.PerspectiveCamera(30, 1, .1, 20); pCam.position.set(.28, 1.7, 1.55); pCam.lookAt(0, 1.5, 0);
  const pCache = new Map(); let refTop = null;
  function portrait(spec0, mood = "calm"){
    const key = JSON.stringify(spec0) + mood;
    if(pCache.has(key)) return pCache.get(key);
    const spec = personSpec(spec0.seed || 1, spec0);
    const p = makePerson(spec, mood); p.rotation.y = .25; pScene.add(p);
    // children are shorter: lower the camera to the head
    const topY = q => { q.updateMatrixWorld(true); return q.userData.top ? q.userData.top.getWorldPosition(new THREE.Vector3()).y : 0; };
    if(refTop == null){ const r0 = makePerson(personSpec(1, { female: !!spec0.female, age: "adult" }), "calm"); refTop = topY(r0); }
    const hy = topY(p); const k = hy && refTop ? Math.max(.45, Math.min(1, hy / refTop)) : 1;
    pCam.position.set(.28 * k, 1.7 * k, 1.55 * k); pCam.lookAt(0, 1.5 * k, 0);
    pr.render(pScene, pCam);
    const url = pr.domElement.toDataURL("image/png");
    pScene.remove(p); pCache.set(key, url);
    return url;
  }
  function resize(){ const w = canvas.clientWidth, h = canvas.clientHeight; if(!w || !h) return; renderer.setSize(w, h, false); }
  const ro = new ResizeObserver(resize); ro.observe(canvas);
  function frame(){
    if(!running) return;
    requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), .06); t += dt;
    for(const f of hooks) f(dt, t);
    if(view) view.render(dt, t);
  }
  resize(); frame();
  return {
    THREE, renderer, portrait, resize,
    setView: v => { view = v; },
    view: () => view,
    onFrame: f => hooks.push(f),
    pause: () => { running = false; }, resume: () => { if(!running){ running = true; clock.getDelta(); frame(); } },
    dispose: () => { running = false; ro.disconnect(); renderer.dispose(); pr.dispose(); }
  };
}
