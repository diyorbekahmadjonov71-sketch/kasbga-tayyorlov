// Kasb o'yinlari uchun umumiy vaziyat turlari: suhbat va qaror, ikki hujjatdagi xatolar, qadamli hisob, vaqtga qarshi savollar; o'yinchi bilan yuradigan hamroh, ko'z bilan ko'rish, yon tomondagi ro'yxat. Soliq inspektori va undan keyingi kasblar ishlatadi (ta'lim vazirida o'z nusxasi bor).
// Joylarni (PLACE) har bir o'yin o'zi beradi: PLACE[c.joy](G, c) → { a: suhbatdosh, from: o'yinchining ko'zi, wide: kamera joyida qoladi, out(): kuzatish }.
import * as THREE from "three";
import { V as V3 } from "./shichyur.js";
export { V3 };
export const P = Math.PI, P2 = P / 2, three = (f) => [0, 1, 2].map(f), point = (p) => ({ x: p[0], y: p[1], z: p[2] });
/** a folder or a sheet carried in one hand */
export const upright = (o, w) => o.rotation.set(P2 - .12, w.h + P2, 0, "YXZ");
/** a practical task: g > 0 done well */
export const score = (G, g) => { G.S.hand[1]++; if (g > 0) G.S.hand[0]++; };
/** the player sees through his own eyes: his body is not drawn */
export const unseen = (G, x, z, h = 0) => { if (G.me) { if (G.me.st !== "idle") G.me.stand(true); G.me.put(x, z, h); } else G.mein(x, z, h); G.me.p.on = false; };
export const seeHead = (G, a, from, f = 44, sec = 3, low = .12) => { const h = a.head(G.V(0, 0, 0)); G.eye.eyes(from, [h.x, h.y - low, h.z], f, sec); };
/** the same for somebody who is bent over his work now and straightens up to talk */
export const seeTall = (G, a, from, f = 44, sec = 3, low = .12) => G.eye.eyes(from, [a.x, a.p.height - .13 - low, a.z], f, sec);
/** the hands of somebody sitting at a keyboard; y: height of the keys */
export const typing = (y = .80) => (t, p, b) => { const w = b.t; t.spin("Spine01", "x", .10); t.reach("Right", V3(-.13 + Math.sin(w * 7) * .012, y + Math.sin(w * 11) * .008, .44), V3(-1, -.6, -.2)); t.reach("Left", V3(.13 + Math.sin(w * 6 + 1) * .012, y + Math.sin(w * 12 + 2) * .008, .44), V3(1, -.6, -.2)); };
const ARMS = (s) => ["Hips", "Spine02", "Spine01", "Spine", s + "Shoulder", s + "Arm", s + "ForeArm", s + "Hand"], gq = new THREE.Quaternion(), gp = V3(0, 0, 0), gc = V3(0, 0, 0), UP = V3(0, 1, 0);
/** the hand points along u and its palm looks to w (unit vectors in the person's own space: x left, y up, z ahead) */
export const palm = (t, side, u, w) => { const n = side + "Hand"; t.aim(n, u.x, u.y, u.z); gq.identity(); for (const k of ARMS(side)) gq.multiply(t.cur[t.J[k]]); gp.set(side === "Right" ? -.902 : .902, 0, -.432).applyQuaternion(gq); gp.addScaledVector(u, -gp.dot(u)).normalize(); t.turn(n, "y", Math.atan2(u.dot(gc.crossVectors(gp, w)), gp.dot(w))); };
/** a thing really in the hand: the hand comes to `at`, points along `up`, the palm looks to `face`, and the thing lies in the palm with its front to `face` (own space). to(pose, seconds): the hand moves over to another pose */
export function grip(G, o, a, first, side = "Right") {
  const full = (p) => ({ at: V3(...p.at), elbow: V3(...p.elbow), up: V3(...p.up).normalize(), face: V3(...p.face), along: p.along ?? .075, deep: p.deep ?? .022, head: p.head ?? 0 }), off = [0, 0, 0], q = new THREE.Quaternion(), m = new THREE.Matrix4(), w = V3(0, 0, 0), x = V3(0, 0, 0), c = full(first); let A = full(first), B = A, t0 = 0, T = 1;
  const now = () => { const k = B === A ? 1 : Math.min(1, (G.simT - t0) / T), s = k * k * (3 - 2 * k); for (const n of ["at", "elbow", "up", "face"]) c[n].lerpVectors(A[n], B[n], s); for (const n of ["along", "deep", "head"]) c[n] = A[n] + (B[n] - A[n]) * s; c.up.normalize(); w.copy(c.face).addScaledVector(c.up, -c.face.dot(c.up)).normalize(); q.setFromRotationMatrix(m.makeBasis(x.crossVectors(c.up, w), c.up, w)); ["z", "y", "x"].forEach((n, i) => { off[i] = c.up[n] * c.along + w[n] * c.deep; }); };
  now(); G.th.hold(o, a, { side, off, turn: (r, b) => { r.quaternion.setFromAxisAngle(UP, b.h).multiply(q); } }); a.extra = (t) => { now(); t.reach(side, c.at, c.elbow); palm(t, side, c.up, w); if (c.head) t.spin("Head", "z", c.head); };
  return { to(p, sec = .5) { A = { at: c.at.clone(), elbow: c.elbow.clone(), up: c.up.clone(), face: c.face.clone(), along: c.along, deep: c.deep, head: c.head }; B = full(p); t0 = G.simT; T = sec; } };
}
/** a place in the person's own space (left, up, ahead) in the room */
export const beside = (a, x, y, z) => { const s = Math.sin(a.p.h), k = Math.cos(a.p.h); return [a.p.x + k * x + s * z, a.p.y + y, a.p.z - s * x + k * z]; };
/** somebody walks along with the player, two steps behind, and never stands in his way */
export const follow = (G, a, gap = 1.7) => { let t = 0; return (dt) => { t -= dt; if (!a || !a.p.on || t > 0 || !G.me) return; t = .45; const m = G.me, d = Math.hypot(a.x - m.x, a.z - m.z); a.watch(m); if (d > gap + .7) { const s = Math.sin(m.h), k = Math.cos(m.h); for (const [f, l] of [[-1.25, .55], [-1.25, -.55], [-1.6, 0], [-.4, 1.2], [-.4, -1.2]]) { const x = m.x + s * f + k * l, z = m.z + k * f - s * l; if (G.grid.ok(x, z) && G.grid.path(a.x, a.z, x, z)) { a.go(x, z, Math.min(2.4, 1.15 + (d - gap) * .5)); break; } } } }; };
/** things laid over the picture: G.read([[name, value, bad?]]) at the side, G.badge(html) in the corner. G.shotNow: a camera place at once */
export function overlays(G) {
  const r = document.createElement("div"), b = document.createElement("div"); r.className = "kx-rd"; r.hidden = true; b.className = "kx-bd"; b.hidden = true; const at = G.U.$(".ik-ts"); G.U.root.insertBefore(r, at); G.U.root.insertBefore(b, at);
  G.read = (l) => { r.hidden = !l || !l.length; r.innerHTML = l ? l.map(([n, v, q]) => `<div class="${q ? "l" : ""}"><span>${G.h_(n)}</span><b>${G.esc(G.t_(v))}</b></div>`).join("") : ""; }; G.badge = (h) => { b.hidden = !h; b.innerHTML = h || ""; return b; }; G.shotNow = (n) => { const [p, l, f] = G.place(n); G.eye.shot(p, l, f, 0); };
}
/** one question against the clock; dots: how the ones before went. Gives the number of the answer, -1 when time is up */
export async function timed(G, { by, q, o }, sec, dots = []) {
  const { U } = G, m = G.mix(o); let left = sec; const el = U.panel(`<div class="qn">${dots.map((d) => `<i class="${d}"></i>`).join("")}</div><div class="w">${G.h_(by)}</div><div class="s">${G.h_(q)}</div><div class="tm"><u></u></div><div class="ik-os">${m.map((k, n) => `<button data-i="${n}"><i>${n + 1}</i><span>${G.h_(o[k].t)}</span></button>`).join("")}</div>`), bar = el.querySelector(".tm u");
  const v = await new Promise((r) => { const f = (dt) => { left -= dt; bar.style.width = Math.max(0, left / sec * 100) + "%"; bar.parentNode.classList.toggle("l", left < sec * .3); if (left <= 0) { G.tickers.delete(f); r(-1); } }; G.tickers.add(f); el.querySelectorAll("[data-i]").forEach((b) => { b.onclick = () => { G.tickers.delete(f); r(m[+b.dataset.i]); }; }); }); G.snd.click(); return v;
}
/** a panel whose buttons (data-i, data-v) answer by themselves */
export const press = (el) => new Promise((r) => el.querySelectorAll("[data-i],[data-v]").forEach((b) => { b.onclick = () => r(b.dataset.i ?? b.dataset.v); }));

/** o: PLACE, UI, meet (the place before the television), tv: { name: (G, c, n) => draws }, paper: the camera place over the documents */
export function kinds(KIND, { PLACE, UI, meet, tv = {}, paper = "stol" }) {
  // ---- a talk, then a decision
  KIND.suhbat = async (G, id, c) => {
    const w = await PLACE[c.joy](G, c), a = w.a; if (w.wide) await G.sleep(.6); const F = await G.talk(c, a), d = F.d, x = [], s = {}; G.U.closeTalk(); if (F.n < F.all / 2) { s.i = -3; s[G.C.hujjat || "s"] = -2; x.push([UI.miss, "n"]); } else if (d.g > 0 && F.n === F.all) { s.i = 2; x.push([UI.full, ""]); } if (d.pora) x.push([UI.warn, "n"]); G.spend(10); if (w.after) await w.after(d); G.speak(a, d.r, d.g < 0 ? "sad" : ""); await G.sleep(.5); await G.result(c, d, x, s); await w.out();
  };
  // ---- two papers: what is wrong in them?
  KIND.hujjat = async (G, id, c) => {
    const w = await PLACE[c.joy](G, c), { U } = G, L = c.docs.flatMap((d) => d.f), pick = new Set(); await G.tell(w.a, c.by, G.by(c, "say"), UI.docs); G.snd.paper(); G.shot(paper, 2.6); for (;;) {
      let n = 0; const el = U.panel(`<div class="w">${G.h_(c.name)}</div><div class="s">${G.h_(c.ask)}</div><div class="dcs">${c.docs.map((d) => `<div><h4>${G.h_(d.t)}</h4>${d.f.map((f) => { const i = n++; return `<button data-i="${i}" aria-pressed="${pick.has(i)}"><small>${G.h_(f[0])}</small><b>${G.h_(f[1])}</b><u>${pick.has(i) ? "✗" : ""}</u></button>`; }).join("")}</div>`).join("")}</div><div class="ik-bt"><button class="gold" data-v="ok" ${pick.size ? "" : "disabled"}>${G.h_(UI.ready)}</button></div>`), v = await press(el); G.snd.click(); if (v === "ok") break; const i = +v; if (pick.has(i)) pick.delete(i); else pick.add(i); }
    const bad = L.map((f, i) => (f[2] ? i : -1)).filter((i) => i >= 0), hit = bad.filter((i) => pick.has(i)).length, miss = [...pick].filter((i) => !L[i][2]).length, good = hit === bad.length && !miss; score(G, good ? 1 : 0); (good ? G.snd.good : G.snd.bad)(); G.spend(15); seeHead(G, w.a, w.from, 42);
    await G.ask({ who: three((k) => `${UI.found[k]}: ${hit}/${bad.length}${miss ? ` · ${UI.falseM[k]}: ${miss}` : ""}`), text: c.name, html: `<div class="les ${good ? "ok" : "no"}">${bad.map((i) => `<b>${pick.has(i) ? "✓" : "✗"} ${G.h_(L[i][0])}: ${G.h_(L[i][1])}</b>${G.h_(L[i][2])}<br>`).join("")}</div>`, opts: [UI.next] });
    const i = await G.decide({ ...c, ask: undefined }, "", bad.map((k) => [three((q) => `${L[k][0][q]}: ${L[k][1][q]}`), "o"])), d = c.d[i]; U.closeTalk(); G.speak(w.a, d.r); await G.sleep(.4); await G.result(c, d, [], { [G.C.hujjat || "s"]: good ? 2 : -2 }); await w.out();
  };
  // ---- a sum worked out step by step: on the television, or at the desk (joy) with a table whose rows open one after another (jad: [[name, value, after which step]])
  KIND.hisob = async (G, id, c) => {
    const w = await (c.joy ? PLACE[c.joy] : meet)(G, c), { U } = G, show = tv[c.tv], table = (n) => (c.jad ? `<table class="csh">${c.jad.map(([a, v, k]) => `<tr><td>${G.h_(a)}</td><td>${n >= k ? G.h_(v) : "?"}</td></tr>`).join("")}</table>` : ""), M = { [G.C.hisob || "b"]: -2 }; await G.tell(w.a, c.by, c.say); const miss = await G.steps(c, c.steps.map((s, i) => (c.jad ? { ...s, html: () => table(i) } : s)), { cost: M, on: async (n) => { if (show) show(G, c, n + 1); G.speak(w.a, c.by); await G.sleep(.5); } }); score(G, miss ? 0 : 1); G.spend(20); if (show) show(G, c, 9); seeHead(G, w.a, w.from, 38); await G.ask({ who: c.by, text: c.note, html: table(9), opts: [UI.next] }); U.closeTalk(); const i = await G.decide(c), d = c.d[i]; U.closeTalk(); G.speak(w.a, d.r); await G.sleep(.4); await G.result(c, d, [stepChip(UI, c, miss)], miss > 1 ? M : {}); await w.out();
  };
}
/** how many steps went without a mistake */
export const stepChip = (UI, c, miss) => [three((k) => `${UI.steps[k]}: ${Math.max(0, c.steps.length - miss)}/${c.steps.length}`), miss ? "n" : ""];
