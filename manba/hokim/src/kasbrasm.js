// MyNextJobs menyusidagi kasb egalarining rasmi: o'yinlardagi haqiqiy odam modellari studiyada, to'liq gavdasi bilan, shaffof fonda.
// test/pages/kasbrasm.html ochadi, ichki/kasbrasm.py har kasb uchun chizib manba/kasb-sinovi/rasm/<id>.webp ga yozadi.
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { openPeople } from "./shmodel.js";
import { createPeople } from "./shodam.js";
import { addUniforms } from "./chodam.js";

const PACKS = ["ShKasb", "ShIdora", "ShTalim", "ShOqituvchi", "ShShifokor", "ShSavdo"];
const W = 640, H = 1280;

let o_key = 1.45;
async function setup() {
  const cv = document.createElement("canvas"); cv.width = W; cv.height = H; document.body.appendChild(cv);
  const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setSize(W, H, false); renderer.setClearColor(0x000000, 0); renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .92; renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene(), pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .45;
  // a studio: a warm key light from the front left, a cool rim from behind on each side, a soft fill
  const key = new THREE.DirectionalLight("#fff4e6", o_key); key.position.set(-2.4, 3.2, 4); scene.add(key);
  const rimL = new THREE.DirectionalLight("#cfe4ff", 1.9); rimL.position.set(-3, 2.4, -3.2); scene.add(rimL);
  const rimR = new THREE.DirectionalLight("#ffe2c4", 1.6); rimR.position.set(3.2, 2.2, -2.6); scene.add(rimR);
  scene.add(new THREE.HemisphereLight("#f2f5f8", "#8a7d70", .9));
  const A0 = await openPeople(window.ShOdam), data = { ...A0, men: { ...A0.men }, clips: { ...A0.clips } };
  for (const w of PACKS) if (window[w]) { const B = await openPeople(window[w]); Object.assign(data.men, B.men); Object.assign(data.clips, B.clips); }
  addUniforms(data);
  const P = createPeople(scene, data, {}, { hi: true, max: 2, shadow: false, R: 400, noBag: true, posed: 4 });
  const cam = new THREE.PerspectiveCamera(13.9, W / H, .1, 60);
  return { renderer, scene, P, cam, data };
}
let S = null;
/** a person standing at ease: shoulders let down, arms hanging by the sides with the palms to the thighs, head and neck halfway to level, feet under the hips.
 *  The shoulders go down first: an arm brought down from the clip's open pose alone pushes the top of the shoulder up into a hard corner. turn = the body's angle to the camera */
const ease = (o) => (t) => {
  if (o.mode === 0) return;
  const S = .7; t.spin("LeftShoulder", "z", -S); t.spin("RightShoulder", "z", S); // collarbones down
  t.aim("LeftArm", .2, -1, .04 + o.arm, 1); t.aim("RightArm", -.2, -1, .04 + o.arm, 1); t.aim("LeftForeArm", .1, -1, .16, 1); t.aim("RightForeArm", -.1, -1, .16, 1); // arms down, elbows a little bent
  t.turn("LeftArm", "y", -.8); t.turn("RightArm", "y", .8); t.turn("LeftForeArm", "y", -.4); t.turn("RightForeArm", "y", .4); // palms turned in to the thighs, not to the front
  t.aim("neck", 0, 1, .06, .5); t.aim("Head", 0, 1, .02, .5); // halfway: fully upright tips some heads back
  t.aim("LeftUpLeg", .07, -1, .02, 1); t.aim("RightUpLeg", -.07, -1, .02, 1); t.aim("LeftLeg", .03, -1, -.02, 1); t.aim("RightLeg", -.03, -1, -.02, 1); // feet under the hips, not the wide stance of the idle clip
  if (o.head) t.spin("Head", "y", o.head);
};
window.kasbTypes = async () => { S ||= await setup(); return Object.keys(S.data.men).map((k) => [k, +S.data.men[k].h.toFixed(2)]); };
/** one picture: { type, turn (radians), arm, head, tint } → a PNG with transparency */
window.kasbRasm = async (o) => {
  S ||= await setup(); const { renderer, scene, P, cam } = S;
  const p = new P.Odam(o.type, { x: 0, y: o.y || 0, z: 0, h: o.turn || 0, clip: "tur", far: false, tint: o.tint || [1, 1, 1] }); p.t = 0; p.rate = 0; p.pose = ease({ arm: o.arm || 0, head: o.head || 0, mode: o.mode ?? 2 }); if (o.clip) { p.clip = o.clip; p.t = o.t || 0; }
  // the same frame for everybody, so heights stay true: the picture shows 2.1 m from just under the feet, a person of 1.8 m fills 85% of it
  cam.position.set(0, .98, 8.6); cam.lookAt(0, .98, 0); cam.updateProjectionMatrix();
  for (let i = 0; i < 3; i++) { P.update(.016, cam); renderer.render(scene, cam); }
  const url = renderer.domElement.toDataURL("image/png"); p.remove(); P.update(0, cam); return url;
};
