import * as THREE from "three";
import { openPeople } from "../../src/shmodel.js";
import { createPeople } from "../../src/shodam.js";
import { addUniforms } from "../../src/chodam.js";
window.run = async (clip = "tur", only = "") => {
  const W = 2400, H = 520, cv = document.createElement("canvas"); cv.width = W; cv.height = H; document.body.appendChild(cv);
  const r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: true }); r.toneMapping = THREE.ACESFilmicToneMapping; r.outputColorSpace = THREE.SRGBColorSpace; r.setSize(W, H, false);
  const sc = new THREE.Scene(); sc.background = new THREE.Color("#c8d0d6"); sc.add(new THREE.HemisphereLight("#fff", "#887766", 1.6)); const d = new THREE.DirectionalLight("#fff", 2.2); d.position.set(1, 3, 4); sc.add(d);
  const PD = addUniforms(await openPeople(window.ShOdam)), P = createPeople(sc, PD, {}, { hi: true, max: 4 });
  const types = Object.keys(PD.men).filter((t) => !only || t.startsWith(only)); const info = [];
  types.forEach((t, i) => { const o = new P.Odam(t, { x: i * .8, z: 0, h: 0, clip, far: true }); o.t = .2; o.h = i % 2 ? .5 : 0; info.push([t, +PD.men[t].h.toFixed(2)]); });
  const cam = new THREE.PerspectiveCamera(20, W / H, .1, 80); const cx = (types.length - 1) * .4, dist = Math.max(8, types.length * .8 / (2 * Math.tan(10 * Math.PI / 180) * W / H) * 1.05); cam.position.set(cx, 1.1, dist); cam.lookAt(cx, .95, 0);
  P.update(0, cam); r.render(sc, cam); return JSON.stringify({ info, clips: Object.keys(PD.clips) });
};
