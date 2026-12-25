// YPX xodimining uyi: xona shxona.js dan, odamlar esa shahardagi kabi haqiqiy ko'rinishda. O'tirish, gapirish, boshni burish, eshikdan kirish.
import * as THREE from "three";
import { createRoom, SEATS as HOME_SEATS } from "./shxona.js";
import { createPeople } from "./shodam.js";
import { headlight } from "./shchiroq.js";
import { warm, rehearse } from "./isit.js";
const V = (x, y, z) => new THREE.Vector3(x, y, z), ease = (u) => u * u * (3 - 2 * u), wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const LOOK = { wife: ["qiz", 1], husband: ["man", 1], son: ["yigit", .93], girl: ["qizcha", 1], mother: ["opa", 1] }, OUT = V(5.6, 0, 2.6), IN = V(3.8, 0, 2.6);

export async function createHome(renderer, cv, files, data, { lowPower = false, look = {} } = {}) {
  const WHO = { ...LOOK, ...look }; // look: { son: ["model", size] } — a profession may show its own family
  const H = await createRoom(renderer, files, { hi: !lowPower }), { scene, camera } = H, had = new Set(scene.children), P = createPeople(scene, data, {}, { hi: !lowPower, max: 3, R: 90, noBag: true, soft: .85 }), A = {}, tmp = V(0, 0, 0); for (const o of scene.children) if (!had.has(o)) o.receiveShadow = false; // no hard shadows of noses and hair on the faces
  const pose = (a) => (t, p) => { // at the table: a little forward, the forearms by the edge of it; the head turns to whoever speaks, the hands join in while talking
    const on = a.state === "seated", b = on ? ease(Math.min(1, a.sit)) : 0; if (b > .01) { t.spin("Spine02", "x", .05 * b); t.spin("Spine01", "x", .04 * b); for (const [s, e] of [["Left", 1], ["Right", -1]]) { t.aim(s + "Arm", e * .20, -.93, .32, .9 * b); t.aim(s + "ForeArm", -e * .22, .02, 1, .9 * b); } t.talk(a.t, a.g * b * .8, a.no); }
    t.spin("Head", "y", a.yaw * .75); t.spin("neck", "y", a.yaw * .25); if (a.sad > .01) t.spin("Head", "x", .34 * a.sad); if (on && a.g > .05) t.spin("Head", "x", Math.sin(a.t * 5.2) * .035 * a.g); };
  const type = (k) => (data.men[WHO[k] ? WHO[k][0] : k] ? (WHO[k] ? WHO[k][0] : k) : "bola");
  const make = (id, kind, o) => { const p = new P.Odam(type(kind), { k: WHO[kind] ? WHO[kind][1] : 1, far: true, ...o }), a = { id, p, yaw: 0, want: null, sad: 0, sadT: 0, g: 0, gT: 0, t: Math.random() * 9, no: Math.random(), state: "idle", path: null }; p.pose = pose(a); A[id] = a; return a; };
  const sit = (a) => { const S = HOME_SEATS[a.seat], p = a.p; p.play("otir", .5); a.state = "seated"; a.sit = 0; const c = p.clip, o = p.old, f = p.f, pz = p.pose; p.clip = "otir"; p.old = null; p.f = 1; p.pose = null; const x = p.x, y = p.y, z = p.z, h = p.h; p.x = p.y = p.z = p.h = 0; const j = p.joint("Hips", V(0, 0, 0)); Object.assign(p, { x, y, z, h, clip: c, old: o, f, pose: pz }); const s = Math.sin(S.ry), k = Math.cos(S.ry); a.from = [x, y, z, h]; a.to = [S.p[0] - (j.x * k + j.z * s), .565 - j.y, S.p[2] - (-j.x * s + j.z * k), S.ry]; };
  const S = {
    /** everything of the evening goes to the card while the day report is still open: the curtain then opens without a stop */
    async warm() { if (!cur) S.shot("wide", null, .01); await warm(renderer, scene, camera); if (renderer.shadowMap.enabled) rehearse(renderer, scene, camera, (o) => o.geometry && o.geometry.instanceCount === 0); },
    clear() { headlight(0, -99, 0, 0, 0); for (const k in A) { A[k].p.remove(); delete A[k]; } },
    setActor(id, kind, seat) { if (A[id]) A[id].p.remove(); const a = make(id, kind); a.seat = seat; sit(a); a.sit = 1; [a.p.x, a.p.y, a.p.z, a.p.h] = a.to; a.p.old = null; a.p.clip = "otir"; a.p.f = 1; },
    /** o: tint and other settings of the person */ enter(id, kind, seat, o = {}) { const a = make(id, kind, o), q = HOME_SEATS[seat]; a.seat = seat; a.state = "walk"; a.p.x = OUT.x; a.p.z = OUT.z; a.p.h = -Math.PI / 2; a.path = [IN, V(2.2, 0, 2.2), V(q.p[0] - Math.sin(q.ry) * .15, 0, q.p[2] + 1.15), V(q.p[0] + Math.sin(q.ry) * .02, 0, q.p[2] + .5)]; return new Promise((r) => { a.res = r; }); },
    talk(id, on, how) { const a = A[id]; if (!a) return; a.gT = on ? 1 : 0; if (on) a.sadT = how === "sad" ? 1 : 0; }, lookAll(id) { for (const k in A) A[k].want = k === id ? (id === "me" ? null : "me") : id; }, setBottomInset(v) { insetT = v; }, /** a panel stands at the left (a phone held sideways): the picture moves into the free part */ setSideInset(v) { sideT = v; },
    shot(k = "wide", who = null, sec = 1) { const s = compute(k, who); if (!cur) cur = s; from = { p: cur.p.clone(), l: cur.l.clone(), fov: cur.fov }; key = [k, who]; sT = 0; sD = sec; },
    render(dt, t, show = true) { step(dt, t); if (!cur) S.shot("wide", null, .01); const w = cv.clientWidth, h = cv.clientHeight; aspect = w / h || 1; const g = compute(...key); sT = Math.min(1, sT + dt / Math.max(.01, sD)); const e = ease(sT); cur = { p: from.p.clone().lerp(g.p, e), l: from.l.clone().lerp(g.l, e), fov: from.fov + (g.fov - from.fov) * e }; inset += (insetT - inset) * Math.min(1, dt * 7); side += (sideT - side) * Math.min(1, dt * 7);
      camera.fov = cur.fov; camera.position.set(cur.p.x + Math.sin(t * .23) * .03, cur.p.y + Math.sin(t * .31) * .02, cur.p.z); camera.lookAt(cur.l); const q = inset / 2, F = h + 2 * q, W = w + side; camera.aspect = W / F; if (q > .5 || side > .5) camera.setViewOffset(W, F, 0, q * 2, w, h); else camera.clearViewOffset(); camera.updateProjectionMatrix(); camera.updateMatrixWorld(); H.front.position.copy(camera.position); H.front.position.y += .5; H.front.target.position.copy(cur.l); H.front.target.updateMatrixWorld(); P.update(dt, camera); if (show) renderer.render(scene, camera); } };
  let aspect = 1.7, inset = 0, insetT = 0, side = 0, sideT = 0, key = ["wide", null], cur = null, from = null, sT = 1, sD = 1;
  const head = (id) => { const p = A[id].p; return p.joint("Head", V(0, 0, 0)); };
  function compute(k, who) { const tall = aspect < 1; if (k === "who" && A[who]) { const s = head(who), ry = A[who].p.h, f = V(Math.sin(ry) * .62, 0, Math.cos(ry) * .62 + 1).normalize(), D = tall ? 2.05 : 2.1, p = s.clone().addScaledVector(f, D); p.y = s.y + .30; p.x = Math.max(-4.3, Math.min(4.3, p.x)); p.z = Math.max(-2.8, Math.min(4.8, p.z)); return { p, l: V(s.x, s.y - .03, s.z), fov: tall ? 46 : 36 }; } const fov = tall ? 54 : 40, tn = Math.tan(fov * Math.PI / 360), l = V(0, .92, .05), n = Math.max(1.75 / tn, (tall ? 1.9 : 2.8) / (tn * aspect)); return { p: l.clone().addScaledVector(V(0, .40, .92).normalize(), n), l, fov }; }
  function step(dt, t) {
    let near = false; for (const k in A) { const a = A[k], p = a.p; a.t += dt; a.g += (a.gT - a.g) * Math.min(1, dt * 5); a.sad += (a.sadT - a.sad) * Math.min(1, dt * 3);
      if (a.path && a.path.length) { const g = a.path[0], dx = g.x - p.x, dz = g.z - p.z, d = Math.hypot(dx, dz), s = 1.35 * dt; if (d <= s) { p.x = g.x; p.z = g.z; a.path.shift(); } else { p.x += dx / d * s; p.z += dz / d * s; p.h += wrap(Math.atan2(dx, dz) - p.h) * Math.min(1, dt * 8); } p.walk(1.35); if (!a.path.length) { sit(a); } }
      if (a.state === "seated" && a.sit < 1) { a.sit = Math.min(1, a.sit + dt / .8); const e = ease(a.sit); p.x = a.from[0] + (a.to[0] - a.from[0]) * e; p.y = a.from[1] + (a.to[1] - a.from[1]) * e; p.z = a.from[2] + (a.to[2] - a.from[2]) * e; p.h = a.from[3] + wrap(a.to[3] - a.from[3]) * e; if (a.sit >= 1 && a.res) { a.res(); a.res = null; } }
      if (p.x > 3.4) near = true; let y = 0; if (a.want && A[a.want] && a.state === "seated") { const o = A[a.want].p; y = Math.max(-1.25, Math.min(1.25, wrap(Math.atan2(o.x - p.x, o.z - p.z) - p.h))); } a.yaw += (y - a.yaw) * Math.min(1, dt * 4); }
    H.door.rotation.y += ((near ? -1.3 : 0) - H.door.rotation.y) * Math.min(1, dt * 5); }
  return S;
}
