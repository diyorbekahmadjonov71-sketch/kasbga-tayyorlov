// Chegarachining uyi: YPX o'yinidagi mehmonxona (shxona.js) va odamlar (shodam.js). Qoraqalpog'iston yilida inspektor postdagi
// yotoqxonada yashaydi, oila esa Nukusda: u yerda xona boshqa, oila bilan planshetda video qo'ng'iroq.
import { warm, rehearse } from "./isit.js";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { createRoom, SEATS as HOME_SEATS } from "./shxona.js";
import { createPeople } from "./shodam.js";
import { lookOf } from "./chodam.js";
import { loadImage } from "./shtex.js";
const V = (x, y, z) => new THREE.Vector3(x, y, z), ease = (u) => u * u * (3 - 2 * u), wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const OUT = V(5.6, 0, 2.6), IN = V(3.8, 0, 2.6), DX = 24; // the dormitory room stands 24 m away in the same scene
const FONT = "Rubik, Inter, system-ui, sans-serif";

export async function createHome(renderer, cv, files, data, { lowPower = false, T: tr = (s) => s } = {}) {
  const hi = !lowPower, H = await createRoom(renderer, files, { hi }), { scene } = H, had = new Set(scene.children), P = createPeople(scene, data, {}, { hi, max: 3, R: 90, noBag: true, soft: .85 }), A = {}; for (const o of scene.children) if (!had.has(o)) o.receiveShadow = false; // no hard shadows of noses and hair on the faces
  const camera = H.camera; let style = "kv";
  const M = (o) => (hi ? new THREE.MeshStandardMaterial({ roughness: .8, ...o }) : new THREE.MeshLambertMaterial({ color: o.color ?? "#fff", map: o.map || null, emissive: o.emissive ?? "#000", emissiveMap: o.emissiveMap || null, emissiveIntensity: o.emissiveIntensity ?? 1 }));
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d), add = (g, m, x, y, z, ry = 0, cast = true) => { const k = new THREE.Mesh(g, m); k.position.set(x, y, z); k.rotation.y = ry; k.castShadow = cast; k.receiveShadow = true; scene.add(k); return k; };
  const tx = (img, rep = 1) => { const t = new THREE.Texture(img); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); t.anisotropy = 8; t.needsUpdate = true; return t; };
  // ---- the dormitory room at the post: a bed, a table with the tablet, a locker, a window
  const dorm = new THREE.Group(); scene.add(dorm); dorm.visible = false;
  { const I = {}; await Promise.all(["pol", "deraza"].map(async (n) => { I[n] = await loadImage(files[n]); }));
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 5.2).rotateX(-Math.PI / 2), M({ map: tx(I.pol, 2), color: "#cbb79c", roughness: .5 })); fl.position.set(DX, 0, 0); fl.receiveShadow = true; dorm.add(fl);
    const paint = M({ color: "#cfd8cf", roughness: .95 }), white = M({ color: "#efefea", roughness: .6 });
    for (const [w, x, z, ry] of [[4.6, 0, -2.6, 0], [5.2, -2.3, 0, Math.PI / 2], [5.2, 2.3, 0, -Math.PI / 2], [4.6, 0, 2.6, Math.PI]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 2.8), paint); m.position.set(DX + x, 1.4, z); m.rotation.y = ry; m.receiveShadow = true; dorm.add(m); }
    const c = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 5.2).rotateX(Math.PI / 2), white); c.position.set(DX, 2.8, 0); dorm.add(c);
    const win = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.55), M({ map: tx(I.deraza), emissive: "#fff", emissiveMap: tx(I.deraza), emissiveIntensity: .14, roughness: .9 })); win.position.set(DX + .2, 1.45, -2.585); dorm.add(win);
    const metal = M({ color: "#5d6a72", roughness: .45, metalness: .6 }), wood = M({ color: "#7a5a3c", roughness: .55 }), cloth = M({ color: "#47607a", roughness: .95 }), sheet = M({ color: "#ecebe4", roughness: .95 });
    const g = (o) => ({ position: { set: (x, y, z) => { o.position.set(DX + x, y, z); o.castShadow = o.receiveShadow = true; dorm.add(o); } } }); // furniture: positions are given in the room, the room stands DX away
    g(new THREE.Mesh(box(.95, .06, 2.0), metal)).position.set(-1.7, .42, .6); for (const [x, z] of [[-2.15, -.38], [-1.25, -.38], [-2.15, 1.58], [-1.25, 1.58]]) g(new THREE.Mesh(box(.04, .45, .04), metal)).position.set(x, .22, z); g(new THREE.Mesh(box(.95, .5, .04), metal)).position.set(-1.7, .67, -.4);
    g(new THREE.Mesh(new RoundedBoxGeometry(.9, .16, 1.95, 3, .05), sheet)).position.set(-1.7, .53, .6); g(new THREE.Mesh(new RoundedBoxGeometry(.92, .07, 1.3, 3, .03), cloth)).position.set(-1.7, .64, .9); g(new THREE.Mesh(new RoundedBoxGeometry(.6, .12, .38, 3, .05), sheet)).position.set(-1.7, .66, -.15);
    g(new THREE.Mesh(box(1.1, .04, .7), wood)).position.set(.9, .74, -1.95); for (const [x, z] of [[.4, -2.24], [1.4, -2.24], [.4, -1.66], [1.4, -1.66]]) g(new THREE.Mesh(box(.04, .72, .04), metal)).position.set(x, .36, z);
    g(new THREE.Mesh(box(.44, .05, .42), wood)).position.set(.9, .47, -1.25); g(new THREE.Mesh(box(.44, .45, .04), wood)).position.set(.9, .72, -1.04); for (const [x, z] of [[.7, -1.44], [1.1, -1.44], [.7, -1.06], [1.1, -1.06]]) g(new THREE.Mesh(box(.03, .45, .03), metal)).position.set(x, .22, z);
    g(new THREE.Mesh(box(.8, 1.9, .55), metal)).position.set(1.85, .95, 1.6); g(new THREE.Mesh(box(.02, .5, .02), white)).position.set(1.43, 1.1, 1.42);
    const cal = document.createElement("canvas"); cal.width = 256; cal.height = 320; const q = cal.getContext("2d"); q.fillStyle = "#fbfaf5"; q.fillRect(0, 0, 256, 320); q.fillStyle = "#1f4a2e"; q.fillRect(0, 0, 256, 60); q.fillStyle = "#fff"; q.font = `700 30px ${FONT}`; q.textAlign = "center"; q.fillText("2031", 128, 42); q.fillStyle = "#333"; q.font = `500 20px ${FONT}`; for (let i = 0; i < 30; i++) q.fillText(String(i + 1), 30 + (i % 7) * 33, 100 + Math.floor(i / 7) * 42); const ct = new THREE.CanvasTexture(cal); ct.colorSpace = THREE.SRGBColorSpace;
    const cm = new THREE.Mesh(new THREE.PlaneGeometry(.34, .42), M({ map: ct })); cm.position.set(DX + 2.285, 1.6, -1.2); cm.rotation.y = -Math.PI / 2; dorm.add(cm);
    const lamp = new THREE.PointLight("#ffe2b8", 6, 8, 1.6); lamp.position.set(DX, 2.55, -.2); dorm.add(lamp); const bulb = new THREE.Mesh(new THREE.SphereGeometry(.12, 16, 12), new THREE.MeshBasicMaterial({ color: "#fff3dc" })); bulb.position.set(DX, 2.6, -.2); dorm.add(bulb);
    const fillL = new THREE.SpotLight("#fff0dc", 16, 9, 1.0, .8, 1.4); fillL.position.set(DX + .5, 2.6, 1.6); fillL.target.position.set(DX + .9, .9, -1.5); dorm.add(fillL, fillL.target); }
  const DSEAT = { p: [DX + .9, 0, -1.25], ry: Math.PI };
  // ---- the tablet: on the table of whichever room, its screen shows the call
  const tabCv = document.createElement("canvas"); tabCv.width = 512; tabCv.height = 360; const tabX = tabCv.getContext("2d"), tabT = new THREE.CanvasTexture(tabCv); tabT.colorSpace = THREE.SRGBColorSpace;
  const tablet = new THREE.Group(); { const b = new THREE.Mesh(new RoundedBoxGeometry(.3, .21, .012, 3, .01), M({ color: "#1a1c20", roughness: .3 })), s = new THREE.Mesh(new THREE.PlaneGeometry(.28, .19), new THREE.MeshBasicMaterial({ map: tabT, toneMapped: false })); s.position.z = .0065; tablet.add(b, s); const st = new THREE.Mesh(box(.12, .012, .1), M({ color: "#2a2c30" })); st.position.set(0, -.105, -.04); tablet.add(st); tablet.rotation.x = -.22; } scene.add(tablet); tablet.visible = false;
  let painted = false; const tabSpot = { kv: { p: V(-.98, .875, .15), ry: -Math.PI / 2 }, yotoq: { p: V(DX + .9, .875, -2.05), ry: 0 } };
  function paintTab(img, name, place) { const x = tabX; x.fillStyle = "#0f1418"; x.fillRect(0, 0, 512, 360); if (img) x.drawImage(img, 134, 0, 244, 300); else { x.fillStyle = "#9fb3c8"; x.font = `600 22px ${FONT}`; x.textAlign = "center"; x.fillText("…", 256, 150); } x.fillStyle = "rgba(0,0,0,.55)"; x.fillRect(0, 300, 512, 60); x.fillStyle = "#fff"; x.font = `700 26px ${FONT}`; x.textAlign = "left"; x.fillText(name || "", 18, 330); x.fillStyle = "#9fd6a8"; x.font = `500 18px ${FONT}`; x.textAlign = "right"; x.fillText((place ? place + " · " : "") + tr("video"), 494, 330); x.fillStyle = "#e23d3d"; x.beginPath(); x.arc(476, 30, 8, 0, 7); x.fill(); tabT.needsUpdate = true; }
  // ---- people
  const pose = (a) => (t, p) => { // at the table: a little forward, the forearms by the edge of it; the head turns to whoever speaks, the hands join in while talking
    const on = a.state === "seated", b = on ? ease(Math.min(1, a.sit)) : 0; if (b > .01) { t.spin("Spine02", "x", .05 * b); t.spin("Spine01", "x", .04 * b); for (const [s, e] of [["Left", 1], ["Right", -1]]) { t.aim(s + "Arm", e * .20, -.93, .32, .9 * b); t.aim(s + "ForeArm", -e * .22, .02, 1, .9 * b); } t.talk(a.t, a.g * b * .8, a.no); }
    t.spin("Head", "y", a.yaw * .75); t.spin("neck", "y", a.yaw * .25); if (a.sad > .01) t.spin("Head", "x", .34 * a.sad); if (on && a.g > .05) t.spin("Head", "x", Math.sin(a.t * 5.2) * .035 * a.g); };
  const make = (id, spec, k = 1) => { let L = lookOf(spec); if (k < 1) { const ht = 1.75 * k, kid = ht < 1.52; L = lookOf({ ...spec, h: 0, age: kid ? "child" : "young" }); L.k = ht / data.men[L.type].h; k = 1; } // the children grow year by year; a girl of fifteen is no longer drawn as a child
    const p = new P.Odam(L.type, { k: L.k * k, tint: L.tint, gait: L.gait, far: true }), a = { id, p, yaw: 0, want: null, sad: 0, sadT: 0, g: 0, gT: 0, t: Math.random() * 9, no: Math.random(), state: "idle", path: null }; p.pose = pose(a); A[id] = a; return a; };
  const seatOf = (a) => (a.seat === "dorm" ? DSEAT : HOME_SEATS[a.seat]);
  const sit = (a) => { const S = seatOf(a), p = a.p; p.play("otir", .5); a.state = "seated"; a.sit = 0; const c = p.clip, o = p.old, f = p.f, pz = p.pose; p.clip = "otir"; p.old = null; p.f = 1; p.pose = null; const x = p.x, y = p.y, z = p.z, h = p.h; p.x = p.y = p.z = p.h = 0; const j = p.joint("Hips", V(0, 0, 0)); Object.assign(p, { x, y, z, h, clip: c, old: o, f, pose: pz }); const s = Math.sin(S.ry), k = Math.cos(S.ry); a.from = [x, y, z, h]; a.to = [S.p[0] - (j.x * k + j.z * s), .565 - j.y, S.p[2] - (-j.x * s + j.z * k), S.ry]; };
  const head = (id) => A[id].p.joint("Head", V(0, 0, 0));
  let aspect = 1.7, inset = 0, insetT = 0, topI = 0, topT = 0, key = ["wide", null], cur = null, from = null, sT = 1, sD = 1;
  function compute(k, who) {
    const tall = aspect < 1, dorm0 = style === "yotoq";
    if (k === "tab") { const t = tabSpot[dorm0 ? "yotoq" : "kv"].p, p = dorm0 ? V(DX + 1.3, 1.16, -1.38) : V(-1.48, 1.16, -.52); if (tall) p.lerp(t, -.35); return { p, l: t.clone().add(V(0, .02, 0)), fov: tall ? 52 : 40 }; }
    if (k === "who" && A[who]) { const s = head(who), ry = A[who].p.h, f = V(Math.sin(ry) * .62, 0, Math.cos(ry) * .62 + 1).normalize(), D = tall ? 2.05 : 2.1, p = s.clone().addScaledVector(dorm0 ? V(Math.sin(ry), 0, Math.cos(ry)) : f, dorm0 ? 1.5 : D); p.y = s.y + .30; if (dorm0) { p.x = Math.max(DX - 2.1, Math.min(DX + 2.1, p.x)); p.z = Math.max(-2.4, Math.min(2.4, p.z)); } else { p.x = Math.max(-4.3, Math.min(4.3, p.x)); p.z = Math.max(-2.8, Math.min(4.8, p.z)); } return { p, l: V(s.x, s.y - .03, s.z), fov: tall ? 46 : 36 }; }
    if (dorm0) return { p: V(DX - 1.2, 1.75, 1.9), l: V(DX + .7, .95, -1.4), fov: tall ? 62 : 50 };
    const fov = tall ? 54 : 40, tn = Math.tan(fov * Math.PI / 360), l = V(0, .92, .05), n = Math.max(1.75 / tn, (tall ? 1.9 : 2.8) / (tn * aspect)); return { p: l.clone().addScaledVector(V(0, .40, .92).normalize(), n), l, fov };
  }
  function step(dt, t) {
    let near = false; for (const k in A) { const a = A[k], p = a.p; a.t += dt; a.g += (a.gT - a.g) * Math.min(1, dt * 5); a.sad += (a.sadT - a.sad) * Math.min(1, dt * 3);
      if (a.path && a.path.length) { const g = a.path[0], dx = g.x - p.x, dz = g.z - p.z, d = Math.hypot(dx, dz), s = 1.35 * dt; if (d <= s) { p.x = g.x; p.z = g.z; a.path.shift(); } else { p.x += dx / d * s; p.z += dz / d * s; p.h += wrap(Math.atan2(dx, dz) - p.h) * Math.min(1, dt * 8); } p.walk(1.35); if (!a.path.length) { if (a.state === "leave") { p.remove(); delete A[k]; if (a.res) a.res(); continue; } sit(a); } }
      if (a.state === "seated" && a.sit < 1) { a.sit = Math.min(1, a.sit + dt / .8); const e = ease(a.sit); p.x = a.from[0] + (a.to[0] - a.from[0]) * e; p.y = a.from[1] + (a.to[1] - a.from[1]) * e; p.z = a.from[2] + (a.to[2] - a.from[2]) * e; p.h = a.from[3] + wrap(a.to[3] - a.from[3]) * e; if (a.sit >= 1 && a.res) { a.res(); a.res = null; } }
      if (p.x > 3.4 && p.x < 10) near = true; let y = 0; const w = a.want === "tab" ? null : a.want; if (a.want === "tab" && tablet.visible) { y = Math.max(-1.25, Math.min(1.25, wrap(Math.atan2(tablet.position.x - p.x, tablet.position.z - p.z) - p.h))); } else if (w && A[w] && a.state === "seated") { const o = A[w].p; y = Math.max(-1.25, Math.min(1.25, wrap(Math.atan2(o.x - p.x, o.z - p.z) - p.h))); } a.yaw += (y - a.yaw) * Math.min(1, dt * 4); }
    H.door.rotation.y += ((near ? -1.3 : 0) - H.door.rotation.y) * Math.min(1, dt * 5); H.door.updateMatrix();
  }
  const freeSeat = () => ["ona", "s3", "s2", "turmush"].find((s) => !Object.values(A).some((a) => a.seat === s)) || "ona";
  const S = {
    /** programs, pictures and shadows of the home are made ready behind the start window */
    warm: async () => { if (!cur) S.shot("wide", null, .01); await warm(renderer, scene, camera); rehearse(renderer, scene, camera, (o) => o.geometry && o.geometry.instanceCount === 0); },
    camera, scene,
    clear() { for (const k in A) { A[k].p.remove(); delete A[k]; } tablet.visible = false; },
    setStyle(k) { style = k === "yotoq" ? "yotoq" : "kv"; dorm.visible = style === "yotoq"; S.setTablet(tablet.visible); },
    setTablet(on) { tablet.visible = !!on; const sp = tabSpot[style === "yotoq" ? "yotoq" : "kv"]; tablet.position.copy(sp.p); tablet.rotation.set(-.22, sp.ry, 0, "YXZ"); if (on && !painted) { painted = true; paintTab(null, "", ""); } },
    tvCall(url, name, place) { const img = new Image(); img.onload = () => paintTab(img, name, place); img.src = url; paintTab(null, name, place); },
    setActor(id, spec, seat, k = 1) { if (A[id]) A[id].p.remove(); const a = make(id, spec, k); a.seat = style === "yotoq" && seat === "hokim" ? "dorm" : seat; sit(a); a.sit = 1; [a.p.x, a.p.y, a.p.z, a.p.h] = a.to; a.p.old = null; a.p.clip = "otir"; a.p.f = 1; },
    enter(id, spec, seat, k = 1) { if (A[id]) return Promise.resolve(); const a = make(id, spec, k); a.seat = seat || freeSeat(); const q = HOME_SEATS[a.seat]; a.state = "walk"; a.p.x = OUT.x; a.p.z = OUT.z; a.p.h = -Math.PI / 2; a.path = [IN, V(2.2, 0, 2.2), V(q.p[0] - Math.sin(q.ry) * .15, 0, q.p[2] + 1.15), V(q.p[0] + Math.sin(q.ry) * .02, 0, q.p[2] + .5)]; return new Promise((r) => { a.res = r; }); },
    leaveGuests() { const l = []; for (const k in A) { const a = A[k]; if (!a.guest) continue; a.state = "leave"; a.p.y = 0; a.p.play("tur", .2); a.path = [V(a.p.x, 0, a.p.z + .9), V(2.2, 0, 2.2), IN, OUT]; l.push(new Promise((r) => { a.res = r; })); } return Promise.all(l); },
    has: (id) => !!A[id], talk(id, on) { const a = A[id]; if (a) a.gT = on ? 1 : 0; }, mood(id, m) { const a = A[id]; if (a) a.sadT = m === "worried" || m === "sad" ? 1 : 0; },
    lookAll(id) { for (const k in A) A[k].want = k === id ? (id === "hokim" ? null : "hokim") : id; },
    anchor(id, out) { if (id === "tab") return tablet.visible ? out.copy(tablet.position).add(V(0, .12, 0)) : null; if (!A[id]) return null; return out.copy(head(id)).add(V(0, .26, 0)); },
    setBottomInset(v) { insetT = v; }, /** the bar and the speech bubble above: the faces stay below them */ setTopInset(v) { topT = v; }, shotKey: () => key[0],
    shot(k = "wide", who = null, sec = 1) { const s = compute(k, who); if (!cur) cur = s; from = { p: cur.p.clone(), l: cur.l.clone(), fov: cur.fov }; key = [k, who]; sT = 0; sD = sec; },
    render(dt, t) { step(dt, t); if (!cur) S.shot("wide", null, .01); const w = cv.clientWidth, h = cv.clientHeight; aspect = w / h || 1; const g = compute(...key); sT = Math.min(1, sT + dt / Math.max(.01, sD)); const e = ease(sT); cur = { p: from.p.clone().lerp(g.p, e), l: from.l.clone().lerp(g.l, e), fov: from.fov + (g.fov - from.fov) * e }; inset += (insetT - inset) * Math.min(1, dt * 7);
      camera.fov = cur.fov; camera.position.set(cur.p.x + Math.sin(t * .23) * .03, cur.p.y + Math.sin(t * .31) * .02, cur.p.z); camera.lookAt(cur.l); topI += (topT - topI) * Math.min(1, dt * 7); const q = (inset - topI) / 2, F = h + 2 * Math.abs(q); camera.aspect = w / F; if (Math.abs(q) > .5) camera.setViewOffset(w, F, 0, Math.abs(q) + q, w, h); else camera.clearViewOffset(); camera.updateProjectionMatrix(); camera.updateMatrixWorld(); H.front.position.copy(camera.position); H.front.position.y += .5; H.front.target.position.copy(cur.l); H.front.target.updateMatrixWorld(); P.update(dt, camera); renderer.render(scene, camera); }
  };
  // a guest who comes in leaves again at the end of the scene; the family stays
  const enter0 = S.enter; S.enter = (id, spec, seat, k) => { const p = enter0(id, spec, seat, k); if (A[id]) A[id].guest = true; return p; };
  return S;
}
