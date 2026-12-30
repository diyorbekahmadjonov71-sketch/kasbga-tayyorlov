// Hokim o'yinidagi odamlar: YPX va boshqa o'yinlardagi haqiqiy odam modellari (shahar-odam.js, talim-odam.js, idora-odam.js,
// kasb-odam.js, savdo-odam.js). people.js bilan bir xil funksiyalar: makePerson(spec) bo'sh THREE.Group (langar) qaytaradi;
// world.js, office.js, home.js uni avvalgidek joylaydi, buradi, kattalashtiradi. drawPeople(scene, camera) har kadrda
// langarlarni o'qib, odam modellarini o'sha joyga qo'yadi (bitta umumiy odamlar tizimi, qaysi sahna chizilsa o'sha yerda).
import * as THREE from "three";
import { createPeople } from "./shodam.js";
import { openPeople } from "./shmodel.js";
import { addUniforms, dyed } from "./chodam.js";
import { personSpec as baseSpec } from "./people.js";
import { textTex } from "./kit.js";
import { CHARS } from "./data.js";
import { fayl, fayllar } from "./yukla.js";

export const personSpec = baseSpec;
export const BASE = (() => { try { const s = document.currentScript && document.currentScript.src; return s ? s.slice(0, s.lastIndexOf("/") + 1) : ""; } catch (e) { return ""; } })();
const FILES = [["shahar-odam", "ShOdam"], ["talim-odam", "ShTalim"], ["idora-odam", "ShIdora"], ["kasb-odam", "ShKasb"], ["savdo-odam", "ShSavdo"]];
let PD = null;

/** the people files, once: they lie next to hokim.js (the same files the other games use) */
export async function loadPeople(prog = () => {}) {
  if (PD) return PD;
  await fayllar(BASE, FILES.map(([f]) => f), prog);
  const A0 = await openPeople(window.ShOdam), data = { ...A0, men: { ...A0.men }, clips: { ...A0.clips } };
  for (const [, w] of FILES.slice(1)) { const B = await openPeople(window[w]); Object.assign(data.men, B.men); Object.assign(data.clips, B.clips); }
  addUniforms(data); for (const t of ["chg", "chgf", "boj", "bojf"]) delete data.men[t]; // the border guards are not needed here
  if (data.men.solf) data.men.solfq = { ...data.men.solf, map: dyed(data, "solf", [["#46577c", "#23262e"]])[0] }; // Nodira in winter: the same face, dark warm clothes instead of the light shirt
  PD = data; return PD;
}

/** the pictures and furniture of the living room (the file of the other games): asked for after the start, so that nobody waits for it */
export const roomFile = () => fayl(BASE, "shahar-uy").then(() => window.ShUy);

// ---------------------------------------------------------------- who is who
const hash = (s) => { s = (s ^ 61) ^ (s >>> 16); s = (s + (s << 3)) >>> 0; s ^= s >>> 4; s = Math.imul(s, 0x27d4eb2d) >>> 0; s ^= s >>> 15; return s >>> 0; };
const hex = (c) => { const v = parseInt(String(c).slice(1), 16); return [(v >> 16 & 255) / 255, (v >> 8 & 255) / 255, (v & 255) / 255]; };
const sig = (s) => [s.seed, !!s.female, s.age, s.skin, s.shirt, !!s.suit].join("|");
// the story's people: one model each (the faces stay the same all five years)
const CAST = { nodira: "solf", viloyat: "biz", karim: "bobo", deputat: "bankf", madina: "tadf", investor: "ota", feruza: "opa", rustam: "man4", bekzod: "yigit2", sevara: "qiz1", jasur: "bola", mohinur: "qizcha",
  sherali: "tad", ilhom: "sol", davron: "biz", jahongir: "bank", hamid: "man3", bankir: "qiz4", investor2: "ota", prokuror: "sol", advokat: "bankf", ona: "sotuv", raano: "opa", dilnoza: "qiz2", sardor: "yigit3",
  qodir: "dehqon", tolqin: "bobo", malika: "tadf", sotuvchi: "sotuv", bahrom: "tad", bahodir: "man2", muqaddas: "opa", jamshid: "yigit", zarina: "qiz4", ravshan: "dehqon", zavod_egasi: "man5", saodat: "qiz3",
  talabalar: "qiz5", otaona: "qiz2", pudratchi: "usta", hamida: "opa", ulugbek: "yigit1", gulnora: "tadf", shifokor: "man1", bandlik: "bank", otabek: "yigit4", zulfiya: "sotuv", nilufar: "qiz", abdurahmon: "bobo",
  baxtiyor: "biz", akmal: "man4", kompyuterchi: "yigit2", farrux: "ota", kamola: "tadf", diler: "bank", shahnoza: "qiz5" };
const BYSIG = new Map(Object.entries(CHARS).map(([id, c]) => [sig(c.spec), id]));
const pick = (a, s) => a[s % a.length];
/** which model a person of the old game's description gets: the story's people by name, the hokim in a dark suit, the rest by age, dress and seed */
export function lookOf(s = {}) {
  const h = hash((s.seed || 1) >>> 0), id = BYSIG.get(sig(s));
  let type = id && CAST[id];
  if (!type && s.suit && s.tie === "#0d6b74") type = s.female ? "ayol" : "vaz"; // the hokim (vazf has an odd face up close)
  if (!type) {
    const child = s.age === "child" || (s.h && s.h < .9);
    if (s.uniform) type = s.female ? "ypxf" : "ypx";
    else if (child) type = s.female ? "qizcha" : "bola";
    else if (s.female) type = s.age === "old" ? pick(["opa", "sotuv", "opa"], h) : s.suit ? pick(["bankf", "tadf"], h) : s.scarf ? pick(["opa", "sotuv", "qiz2", "qiz4"], h) : s.age === "young" ? pick(["qiz", "qiz1", "qiz2", "qiz3", "qiz4", "qiz5", "tadf"], h) : pick(["tadf", "qiz3", "qiz5", "bankf", "qiz1"], h); // ayol is the hokim, solf is Nodira: nobody else wears their faces
    else type = s.suit ? pick(["biz", "sol", "bank", "ota"], h) : s.age === "old" ? pick(["bobo", "dehqon", "bobo"], h) : s.hat === "doppi" ? pick(["dehqon", "man2", "bobo"], h) : s.age === "young" ? pick(["yigit", "yigit1", "yigit2", "yigit3", "yigit4", "man1"], h) : pick(["man", "man1", "man2", "man3", "man4", "man5", "tad", "usta", "ota"], h);
  }
  if (PD && !PD.men[type]) type = s.female ? "qiz" : "man";
  let tint = [1, 1, 1];
  if (s.shirt && /^(opa|sotuv|bola|qizcha)$/.test(type) && !id) { tint = hex(s.shirt); const m = Math.max(...tint, .05); tint = tint.map((v) => .55 + .45 * v / m); }
  const ks = s.h || (s.age === "child" ? .62 : s.age === "young" && /^(bola|qizcha)$/.test(type) ? .8 : 1);
  // in winter nobody walks about in a shirt, a summer dress or a skirt: those who have no name in the story put on a hoodie, a jacket or a cardigan
  const warm = id === "nodira" ? "solfq" : id || s.uniform || s.suit ? null : /^(man\d?|usta)$/.test(type) ? pick(["yigit", "yigit1", "tad", "yigit2", "ota", "yigit3", "dehqon", "yigit4"], h >>> 3) : type === "opa" ? "sotuv" : type === "bankf" ? "tadf" : null;
  return { type, warm, tint, ks, gait: /^(qiz\d*|opa|ayol|tadf|bankf|solf|vazf|sotuv|ypxf)$/.test(type) ? "yurf" : /^(bola|qizcha)$/.test(type) ? "tez" : "yur" };
}

let COLD = false;
const dress = (look) => (COLD && look.warm) || look.type;
/** winter has come or gone: people change their clothes */
export function setCold(on) { COLD = !!on; for (const g of anchors) { const u = g.userData, h = u.hk; if (h.o && h.o.type !== dress(u.look)) { h.o.remove(); h.o = null; } } }

// ---------------------------------------------------------------- the anchors (what the scenes move)
const anchors = new Set();
export function makePerson(spec, mood = "calm") {
  const g = new THREE.Group(), look = lookOf(spec), top = new THREE.Object3D(); g.add(top);
  g.userData = { spec, look, mood, ks: look.ks, anim: "idle", pose: "stand", talking: false, head: new THREE.Object3D(), top, phase: Math.random() * 6.28, baseY: 0, hk: { o: null, gone: 0, v: 0 } };
  top.position.y = 1.72 * look.ks; anchors.add(g); return g;
}
export function setMood(p, mood) { p.userData.mood = mood; }
export function setTalking(p, on) { p.userData.talking = !!on; }
export function setPose(p, pose) { p.userData.pose = pose; }
/** per frame, like people.js: the head's turn is set again by the scene after this (lookAt) */
export function animPerson(p) { p.userData.head.rotation.set(0, 0, 0); }

const UMB = ["#1d1f24", "#1f3a6b", "#a32b2b", "#2f6b4a", "#6b3f8e", "#c46a1a"], MATS = {};
const tmat = (k, f) => MATS[k] || (MATS[k] = f());
/** an umbrella in the left hand, over the head */
export function setUmbrella(p, on, col) {
  const u = p.userData;
  if (!on) { if (u.umb) { p.remove(u.umb); u.umb = null; } return; }
  if (u.umb) return;
  const g = new THREE.Group(), c = col || UMB[(u.spec.seed || 0) % UMB.length], ks = u.ks;
  const cm = tmat("u" + c, () => new THREE.MeshStandardMaterial({ color: c, roughness: .55, side: THREE.DoubleSide })), dark = tmat("us", () => new THREE.MeshStandardMaterial({ color: "#3a3a3a", metalness: .5, roughness: .5 }));
  const dome = new THREE.Mesh(new THREE.SphereGeometry(.5, 16, 5, 0, Math.PI * 2, 0, Math.PI * .34), cm); dome.scale.y = .6; dome.position.y = .62; g.add(dome);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, .72, 6), dark); shaft.position.y = .34; g.add(shaft);
  g.position.set(.17 * ks, 1.12 * ks, .24 * ks); g.scale.setScalar(ks); g.traverse((m) => { if (m.isMesh) m.castShadow = true; });
  p.add(g); u.umb = g;
}
/** a placard on a stick, held up with both hands */
export function addSign(p, text, color = "#c0392b") {
  const t = textTex(text, { w: 384, h: 160, fg: color, bg: "#fffaf0", border: color }), side = tmat("sb", () => new THREE.MeshStandardMaterial({ color: "#e8dcc4", roughness: .8 }));
  const board = new THREE.Mesh(new THREE.BoxGeometry(1.0, .42, .03), [side, side, side, side, new THREE.MeshStandardMaterial({ map: t, roughness: .8 }), side]); board.position.set(0, 2.2, .2);
  const stick = new THREE.Mesh(new THREE.BoxGeometry(.04, .9, .04), tmat("st", () => new THREE.MeshStandardMaterial({ color: "#8b5a2b", roughness: .8 }))); stick.position.set(0, 1.62, .2);
  p.add(board); p.add(stick); p.userData.sign = true;
}

// ---------------------------------------------------------------- drawing
let SYS = null, cur = null;
const holder = new THREE.Group(), P_ = new THREE.Vector3(), Q_ = new THREE.Quaternion(), S_ = new THREE.Vector3(), F_ = new THREE.Vector3(), V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const LOW = typeof window !== "undefined" && (window.innerWidth < 760 || /Android|iPhone|iPad/i.test(navigator.userAgent));
const sys = () => { if (!SYS && PD) SYS = createPeople(holder, PD, {}, { hi: !LOW, max: LOW ? 80 : 140, shadow: !LOW, R: 1e5, posed: LOW ? 60 : 140, noBag: true, soft: .85 }); return SYS; };
const hipCache = {};
/** where the hips are in the sitting clip, for a model at k = 1 */
function hipsOf(o) {
  if (hipCache[o.type]) return hipCache[o.type];
  const c = [o.clip, o.old, o.f, o.pose, o.x, o.y, o.z, o.h, o.k, o.t]; o.clip = "otir"; o.old = null; o.f = 1; o.pose = null; o.x = o.y = o.z = o.h = 0; o.k = 1; o.t = 0;
  const j = o.joint("Hips", new THREE.Vector3()); [o.clip, o.old, o.f, o.pose, o.x, o.y, o.z, o.h, o.k, o.t] = c; return (hipCache[o.type] = j);
}
/** hand-made parts of the pose: the head turned to whoever speaks, both arms up for joy, the phone at the ear, the umbrella, the placard */
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
/** two-bone leg: thigh and shin turned so that the ankle comes to point p (person's own space); bend = where the knee goes */
function limb(t, side, p, bend) { const a = t.pos(side + "UpLeg"), b = t.pos(side + "Leg"), c = t.pos(side + "Foot"), l1 = a.distanceTo(b), l2 = b.distanceTo(c), d = p.clone().sub(a), L = clamp(d.length(), .08, l1 + l2 - .003); d.normalize(); const x = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - x * x)), n = bend.clone().addScaledVector(d, -bend.dot(d)).normalize(), e = a.clone().addScaledVector(d, x).addScaledVector(n, h), g = a.clone().addScaledVector(d, L); t.aim(side + "UpLeg", e.x - a.x, e.y - a.y, e.z - a.z); t.aim(side + "Leg", g.x - e.x, g.y - e.y, g.z - e.z); }
/** sitting on a chair: the feet on the floor, the hands on the thighs (joining in while talking); as in shichyur.js */
function sitting(t, p, u) {
  const fl = (u.floorY - p.y) / p.k + .09;
  for (const [side, e] of [["Left", 1], ["Right", -1]]) { const h = t.pos(side + "UpLeg"), k = t.pos(side + "Leg"), f = t.pos(side + "Foot"), l1 = h.distanceTo(k), l2 = k.distanceTo(f), y = Math.max(fl, h.y - l2 * .98), hang = y > fl + .02; limb(t, side, V3(h.x + e * .035, y, h.z + l1 * .93 + (hang ? -.03 : .03)), V3(e * .05, 1, .35)); t.foot(side, e * .13, hang ? .5 : 0); }
  for (const [side, e] of [["Left", 1], ["Right", -1]]) { const h = t.pos(side + "UpLeg"), k = t.pos(side + "Leg"); t.reach(side, V3(h.x + (k.x - h.x) * .62 + e * .015, h.y + (k.y - h.y) * .62 + .095, h.z + (k.z - h.z) * .60), V3(e, -.55, -.75)); }
  if (u.talking) t.talk(p.t, .85, u.phase);
}
function poseOf(u, mh) {
  return (t, p) => {
    const k = mh / 1.75, a = u.anim;
    if (u.pose === "sit" && p.clip === "otir") sitting(t, p, u);
    if (u.umb && u.pose !== "sit") t.reach("Left", V3(.2 * k, 1.16 * k, .2 * k), V3(1, -.5, -.4));
    if (u.sign) { t.reach("Left", V3(.06 * k, 1.36 * k, .2 * k), V3(1, -.3, -.3)); t.reach("Right", V3(-.06 * k, 1.18 * k, .2 * k), V3(-1, -.3, -.3)); }
    else if (a === "happy") { const w = Math.sin(p.t * 9) * .25; t.aim("LeftArm", .45, 1, .1 + w); t.aim("LeftForeArm", .3, 1, .05); if (!u.umb) { t.aim("RightArm", -.45, 1, .1 - w); t.aim("RightForeArm", -.3, 1, .05); } }
    else if (a === "phone") { const q = t.pos("Head"); t.reach("Left", V3(q.x + .085, q.y + .05, q.z + .04), V3(1, -.8, -.2)); } // at the ear, also when he sits
    const hy = u.head.rotation.y; if (hy) { t.spin("neck", "y", hy * .45); t.spin("Head", "y", hy * .55); }
  };
}
const needPose = (u) => !!(u.pose === "sit" || u.umb || u.sign || u.anim === "happy" || u.anim === "phone" || u.head.rotation.y);

/** draw everybody whose anchor is in this scene; H = how tall a grown person is in the scene's own units (before the anchor's scale) */
/** shade: do shadows fall on the people (outdoors yes; in a room the lamps would draw noses and hair on the faces as beards) */
const FR = new THREE.Frustum(), FM = new THREE.Matrix4(), BALL = new THREE.Sphere(new THREE.Vector3(), 4);
export function drawPeople(scene, camera, dt, { H = 1.72, seat = .5, floor = null, shade = true, cull = false } = {}) { // cull: whoever is out of sight is not drawn (the town)
  const P = sys(); if (!P) return;
  if (holder.parent !== scene) scene.add(holder); cur = scene; for (const m of holder.children) if (m.isMesh) m.receiveShadow = shade;
  if (cull) FR.setFromProjectionMatrix(FM.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
  for (const g of anchors) {
    const u = g.userData, h = u.hk; let r = g, vis = g.visible;
    while (r.parent) { r = r.parent; if (!r.visible && r !== scene) vis = false; }
    if (r !== scene) { if (h.o) h.o.on = false; if (!g.parent && ++h.gone > 240) { if (h.o) h.o.remove(); h.o = null; anchors.delete(g); } continue; }
    h.gone = 0; if (!vis) { if (h.o) h.o.on = false; continue; }
    if (!h.o) { h.o = new P.Odam(dress(u.look), { tint: u.look.tint, gait: u.look.gait, far: true }); h.px = undefined; }
    const o = h.o, mh = PD.men[o.type].h; o.on = true;
    g.updateWorldMatrix(true, false); g.matrixWorld.decompose(P_, Q_, S_); F_.set(0, 0, 1).applyQuaternion(Q_);
    const ws = S_.y, yaw = Math.atan2(F_.x, F_.z), k = ws * H * u.ks / mh;
    if (h.px !== undefined && dt > 0) { const v = Math.hypot(P_.x - h.px, P_.z - h.pz) / dt; h.v += (Math.min(v, 6 * ws) - h.v) * Math.min(1, dt * 8); } h.px = P_.x; h.pz = P_.z;
    if (cull) { BALL.center.copy(P_); if (!FR.intersectsSphere(BALL)) o.on = false; }
    o.k = k; o.h = yaw; const a = u.anim; u.floorY = floor ?? P_.y;
    if (u.pose === "sit") {
      if (o.clip !== "otir") { o.play("otir", .01); o.old = null; o.f = 1; }
      const j = hipsOf(o), c = Math.cos(yaw), sn = Math.sin(yaw), jx = j.x * k, jz = j.z * k;
      o.x = P_.x - (jx * c + jz * sn); o.z = P_.z - (-jx * sn + jz * c); o.y = P_.y + seat * ws + .06 * k - j.y * k; o.rate = 1;
      u.top.position.y = 1.32 * u.ks * H / 1.72;
    } else {
      o.x = P_.x; o.z = P_.z; o.y = P_.y; u.top.position.y = 1.72 * u.ks * H / 1.72;
      if (a === "walk") o.walk(h.v > .05 * ws ? h.v : 0);
      else { o.play(a === "angry" ? "jahl" : u.talking || a === "happy" || a === "talk" ? "gap" : u.mood === "angry" ? "jahl" : "tur"); o.rate = 1; }
    }
    if (needPose(u)) { if (!o.pose) o.pose = poseOf(u, mh); } else if (o.pose) o.pose = null;
  }
  P.update(dt, camera);
}

// ---------------------------------------------------------------- portraits (the dialogue panel, the top bar)
let PR = null;
/** a head-and-shoulders picture of a person (PNG data URL), drawn by the given renderer in a small studio */
export function portraitOf(renderer, spec, size = 220) {
  const P = sys(); if (!P) return "";
  if (!PR) { const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight("#f4f8fb", "#b9ab98", 1.9)); const key = new THREE.DirectionalLight("#fff3e0", 1.3); key.position.set(-1.0, 1.9, 3); sc.add(key); const rim = new THREE.DirectionalLight("#cfe4ff", .8); rim.position.set(2.2, 2.4, -2.4); sc.add(rim); PR = { sc, cam: new THREE.PerspectiveCamera(24, 1, .05, 20) }; }
  const look = lookOf(spec), type = dress(look), mh = PD.men[type].h, was = holder.parent, on = [];
  for (const g of anchors) { const o = g.userData.hk.o; if (o && o.on) { on.push(o); o.on = false; } }
  const o = new P.Odam(type, { x: 0, y: 0, z: 0, h: .3, k: 1.72 * look.ks / mh, tint: look.tint, clip: "tur", far: true }); o.t = .5; o.rate = 0;
  PR.sc.add(holder); P.update(0, PR.cam); const hd = o.joint("Head", new THREE.Vector3());
  PR.cam.position.set(.18, hd.y + .06, 1.32); PR.cam.lookAt(0, hd.y + .03, 0); PR.cam.updateProjectionMatrix(); // the whole head, a hat too
  P.update(0, PR.cam); renderer.render(PR.sc, PR.cam); const url = renderer.domElement.toDataURL("image/png");
  o.remove(); for (const q of on) q.on = true; if (was) was.add(holder); else PR.sc.remove(holder); void size; return url;
}
export const peopleReady = () => !!PD;
/** the game is closed: nobody of its scenes stays behind (they were looked through at every frame of the next game); the models themselves are kept for yop.js */
export function closePeople() { for (const g of anchors) { const h = g.userData.hk; if (h.o) h.o.remove(); h.o = null; } anchors.clear(); if (holder.parent) holder.parent.remove(holder); holder.clear(); SYS = PR = cur = null; return [PD, MATS]; }
void cur;
if (typeof window !== "undefined") window.HkOdam = { anchors, get sys() { return SYS; }, lookOf };
