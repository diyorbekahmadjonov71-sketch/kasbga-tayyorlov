// Ta'lim vaziri: 5 kunlik ish haftasi. Vazirlik (shvazir.js), qishloq maktabi (o'qituvchi o'yini bilan umumiy: oqxona.js, oqsinf.js), bog'cha (shbogcha.js), vaziyatlar (tvdata.js, tvdata2.js), uydagi kechqurun (tvhome.js), narsalar va video aloqa (tvnarsa.js). Kun tartibi, hisobot va kamera: shhafta.js.
import { createWeek, WUI } from "./shhafta.js";
import { VMATS, VZONES, VDOORS, OWN as CHAIR, GUEST, TABLE, HSEAT, MINBAR, SECR, SOFA, TV, buildMinistry } from "./shvazir.js";
import { drawMinistryPics, createScreen, F as FONT } from "./shvkrasm.js";
import { GMATS, GZONES, GDOORS, KSEAT, RUG, buildKinder } from "./shbogcha.js";
import { drawKinderPics } from "./shbrasm.js";
import { SDOORS, SEATS, TSEAT, BOARD } from "./shmaktab.js";
import { SCHOOL, classSeen } from "./oqxona.js";
import { HOVLI } from "./shmhovli.js";
import { createClass, seatNo } from "./oqsinf.js";
import { createSound } from "./shtovush.js";
import { createThings, createCall } from "./tvnarsa.js";
import { CASES as C1, SRC } from "./tvdata.js";
import { CASES2, DAYS, METERS, UI as OWN } from "./tvdata2.js";
import { HOME, FAMILY, HUI } from "./tvhome.js";
import { V as V3 } from "./shichyur.js";
import KASB from "./kasb.css";
import CSS from "./talim.css";

const UI = { ...WUI, ...OWN }, CASES = { ...C1, ...CASES2 }, P = Math.PI, P2 = P / 2, three = (f) => [0, 1, 2].map(f), PHOTO = ["shift", "qozon", "hojat", "zal", "fasad"];
const SHOT = { tv: [[1.92, 1.50, -2.98], [4.2, 1.44, -2.74], 57], tv_t: [[-.15, 1.56, -3.02], [4.2, 1.34, -2.86], 50], stol: [[-4.28, 1.36, -3.12], [-3.36, .74, -3.02], 56], aloqa: [[1.42, 1.50, -3.3], [4.2, 1.60, -3.3], 40], aloqa_t: [[.95, 1.52, -3.3], [4.2, 1.60, -3.3], 40], zal: [[7.0, 1.95, -.95], [13.4, 1.25, -3.5], 58], minbar: [[11.0, 1.50, -.66], [13.9, 1.38, -2.05], 50], sinf: [[4.05, 1.72, -2.45], [-2.4, .82, -3.6], 62], doska: [[-3.32, 1.24, -3.68], [4.2, 1.52, -3.15], 60], guruh: [[3.7, 1.75, -.75], [-2.0, .55, -4.3], 62] };
const sound = createSound(({ tone, wind, loop }) => ({ murmur: (v) => loop("shivir", v * .05, 620, .55), shutter() { wind(.03, .07, 3400, 1.4, { up: .002 }); wind(.05, .05, 2100, 1.2, { at: .05, up: .002 }); }, clap() { for (let i = 0; i < 30; i++) wind(.035, .09, 1500 + Math.random() * 900, 1.2, { at: Math.random() * 1.6, up: .002 }); }, call() { for (const a of [0, .22, .44]) tone(a < .4 ? 660 : 880, .16, .08, { at: a }); }, siren() { for (let i = 0; i < 4; i++) tone(620, .5, .035, { at: i * .55, to: i % 2 ? 480 : 820, up: .06 }); } }));

const C = {
  id: "talim", hook: "TVG", cls: "tv", css: KASB + CSS, UI, METERS, DAYS, CASES, SRC, HOME, FAMILY, HUI, SHOT, sound, main: ["s", "i", "b"], start: { s: 64, i: 66, b: 72, e: 90 }, heroes: ["vaz", "vazf"], homeLook: { son: ["bola", 1.06], girl: ["qizcha", .93] }, face: [-3.0, -1.55, P2 - .1],
  people: { files: [["kasb-odam", "ShKasb"], ["idora-odam", "ShIdora"], ["talim-odam", "ShTalim"]], later: { maktab: [["oqituvchi-odam", "ShOqituvchi"]] }, noBag: true, alt: { solf: "bankf" }, max: 12, blobs: 170, women: ["oqif", "ayol", "vazf", "bankf", "solf", "qz1", "qz2", "qz3"], palm: Object.fromEntries(["ota", "ayol", "vaz", "vazf", "bank", "bankf", "sol", "solf", "oqi", "oqif", "ob1", "ob2", "ob3", "qz1", "qz2", "qz3"].map((n) => [n, 1.35])) },
  rooms: {
    vazirlik: { file: ["talim-xona", "ShVazir"], mats: VMATS, build: buildMinistry, zones: VZONES, free: [[-5.4, -6.2, 4.2, -.16], [-6.4, 0, 10.4, 3.4], [4.8, -8, 15.8, -.16], [-1.35, -.16, -.45, 0], [6.1, -.16, 7.1, 0]], zone: (x, z) => (z > -.08 ? "q" : x < 4.5 ? "k" : "z"), see: { q: "qkz", k: "kq", z: "zq" }, lit: { q: [[.1, .75, 1], 1.05, 1.95], k: [[.34, .62, -1], 1.3, 1.8], z: [[.3, .6, -1], 1.25, 1.85] },
      pics: async (X, tex, { hi }) => { const p = drawMinistryPics(hi); for (const n of ["pol", "shift", "yog", "eshik", "parket", "kitob"]) p[n] = await tex(X[n]); for (const n of ["tashqi", "ficus"]) p[n] = await tex(X[n], false); const s = hi ? {} : { w: 768, h: 432 }; p.S = [createScreen(s), createScreen(s)]; p.tv = p.S[0].tex; p.led = p.S[1].tex; p.photo = Object.fromEntries(await Promise.all(PHOTO.map(async (n) => [n, (await tex(X["s_" + n], false)).image]))); return p; } },
    ...SCHOOL,
    bogcha: { file: ["talim-bogcha", "ShBogcha"], mats: GMATS, build: buildKinder, zones: GZONES, free: [[-7.4, 0, 11.2, 3], [-4.8, -6.6, 4.8, -.16], [5.4, -5.6, 10.6, -.16], [2.2, -.16, 3.1, 0], [6.9, -.16, 7.8, 0]], zone: (x, z) => (z > -.08 ? "y" : x < 5.1 ? "g" : "o"), see: { y: "ygo", g: "gy", o: "oy" }, lit: { y: [[.1, .75, 1], 1.05, 1.95], g: [[.34, .62, -1], 1.35, 1.85], o: [[.3, .7, -1], 1.15, 1.95] },
      pics: async (X, tex, { hi, rooms }) => { const p = drawKinderPics(hi), v = rooms.vazirlik.pics; for (const n of ["pol", "shift", "yog", "eshik", "parket", "kitob", "tashqi", "ficus"]) p[n] = v[n]; for (const n of Object.keys(X)) if (!["yorug", "uchlar"].includes(n)) p[n] = await tex(X[n]); return p; } },
  },
  onRoom(R, G) {
    const T = (G.th ||= createThings(G)); T.cam = G.camera.position; if (R.name === "vazirlik") { T.doors(VDOORS, R.pics.eshik, R.group); [G.tv, G.led] = R.pics.S; } if (R.name === "bogcha") T.doors(GDOORS, R.pics.eshik, R.group); if (R.name === "maktab") { T.doors(SDOORS, R.pics.eshik, R.group); G.board = R.pics.board; G.K = createClass(G, { low: G.q === "low" }); }
  },
  init(G) {
    G.extra = []; G.call = createCall(G, TV); const e = document.createElement("div"), f = document.createElement("div"); e.className = "tv-rd"; e.hidden = true; f.className = "tv-fl"; const a = G.U.$(".ik-top"); G.U.root.insertBefore(f, a); G.U.root.insertBefore(e, G.U.$(".ik-ts")); /** list of readings at the side: [[name, value, low?]] or null */ G.read = (l) => { e.hidden = !l || !l.length; e.innerHTML = l ? l.map(([n, v, b]) => `<div class="${b ? "l" : ""}"><span>${G.h_(n)}</span><b>${G.esc(v)}</b></div>`).join("") : ""; }; G.flash = () => { f.classList.remove("on"); void f.offsetWidth; f.classList.add("on"); G.snd.shutter(); };
    G.shotNow = (n) => { const [p, l, a2] = G.place(n); G.eye.shot(p, l, a2, 0); };
  },
  mark: (l, G) => G.th.mark(l), film: (G) => G.call && G.call.film(),
  step(dt, G) { if (!G.th) return; G.th.step(dt, G.simT, G.cast.all); if (G.K && G.cur.name === "maktab") { G.K.step(dt); classSeen(G); } },
  cover(G) { tidy(G, "vazirlik", true); titles(G); if (G.me) { G.me.remove(); G.me = null; } const m = G.mein(-1.55, -1.95, 1.05); m.watch({ x: 1.2, y: 1.55, z: -2.2 }); m.p.still = G.S.ayol && G.data.clips.belda ? "belda" : "tur"; m.p.play(m.p.still); G.eye.shot([1.05, 1.62, -2.55], [-2.9, 1.28, -2.85], 56, 0); },

  // ---------------------------------------------------------------- the morning: he walks to his place himself
  async morning(G, dd) {
    const d = G.S.day, r = dd.room; await G.room(r); if (G.K) G.K.clear(); tidy(G, r, true); const put = (t, x, z, h, o = {}) => { const a = G.person(t, { x, z, h, ...o }); G.extra.push(a); return a; };
    if (r === "vazirlik") { titles(G); staff(G); const west = d === 2; G.mein(west ? -4.6 : 8.3, 1.9, west ? P2 : -P2); if (d === 0) { const f = put("biz", 0, 0, 0); f.sit(SOFA[2], true); f.watch(G.me); } else { const f = put(["man", "opa", "bobo", "sol", "ota"][d], 0, 0, 0, { tint: [.92, .96, 1.04] }); f.sit(SOFA[d % 4], true); f.watch(G.me); } const w = put("bank", west ? 3.6 : 2.6, 2.75, west ? -P2 : P2, { tint: [.92, .95, 1.03] }); G.th.hold(G.th.o.papka, w, { side: "Left", off: [.02, .10, -.02], turn: upright }); w.go(west ? -5.4 : 9.0, 2.7, 1.15).then(() => { if (w.p.on) { G.th.hold(G.th.o.papka, null); w.remove(); } }); }
    if (r === "maktab") { G.board.clear(); G.K.fill({}, { keep: [26, 27] }); G.K.auto = true; G.K.vis = null; G.K.all("yoz", null, .8); G.mein(-11.6, 1.7, P2); const a = put("bobo", -8.9, 1.35, -P2); a.watch(G.me); a.host = 1; const k = [put("qz3", -5.2, 2.5, -P2 - .3, { k: .97 }), put("ob2", -4.7, 1.9, -P2 + .2, { k: .97, tint: [.92, .95, 1.04] })]; for (const q of k) q.watch(G.me); }
    if (r === "bogcha") { kids(G); G.mein(-6.7, 2.0, P2); const a = put("ayol", -3.7, 1.95, -P2); a.watch(G.me); a.host = 1; const m = put("qiz", .3, 1.75, -2.2, { tint: [1.05, .95, .92] }), b = put("qizcha", -.25, 1.35, .9, tinyO(G, "qizcha", 3)); m.watch(b); b.watch(m); }
    G.eye.follow(G.me); G.eye.now();
  },
  async open(G, dd) {
    const r = dd.room, U = G.U; let said = false; const host = r === "vazirlik" ? G.secr : G.extra.find((a) => a.host), hello = (dt) => { void dt; const m = G.me; if (said || !m || !host || Math.hypot(m.x - host.x, m.z - host.z) > 3.4) return; said = true; host.watch(m); G.speak(host, UI.hello); U.say(["", "", ""], UI.hello, 3); }; G.tickers.add(hello);
    const [x, z, l] = r === "vazirlik" ? [-.9, .55, UI.toOffice] : r === "maktab" ? [3.55, .55, UI.toClass] : [2.65, .75, UI.toGroup]; if (r !== "vazirlik") G.tickers.add(follow(G, host)); await G.walkTo(x, z, { r: .8, label: l, goal: l }); G.tickers.clear(); U.say();
  },
  KIND: {},
};

// ---------------------------------------------------------------- people and places
/** a folder or a sheet carried in one hand */
const upright = (o, w) => o.rotation.set(P2 - .12, w.h + P2, 0, "YXZ");
/** the words on both screens before anything is shown */
const titles = (G) => { const t = G.t_(UI.minis); G.tv.title(t); G.led.title(t); };
/** everything from the scene before is put away; all: the secretary too */
function tidy(G, room = "vazirlik", all = false) {
  const gone = all || G.cur.name !== room; for (const a of [...G.cast.all]) if (a !== G.me && !(G.K && G.K.list.includes(a)) && (gone || !a.staff)) a.remove(); if (gone) G.secr = null; if (G.call) G.call.end(); G.U.hush(); G.extra = []; G.th.clear(); G.snd.murmur(0); G.tickers.clear(); if (G.D) G.D.tick = null; G.read(null); if (G.cur.name !== room) { if (G.K && room !== "maktab") for (const a of G.K.list) a.p.on = false; G.enter(room); } if (G.me) { G.me.extra = null; G.me.watch(null); G.me.p.still = "tur"; } G.U.goal(null);
}
/** the secretary at her desk in the reception */
const staff = (G) => { if (G.secr) return; const a = (G.secr = G.person("qiz", { tint: [.95, .98, 1.05] })); a.staff = true; a.sit(SECR, true); a.p.every = 3; a.extra = (t, p, b) => { const w = b.t; t.spin("Spine01", "x", .10); t.reach("Right", V3(-.13 + Math.sin(w * 7) * .012, .80 + Math.sin(w * 11) * .008, .44), V3(-1, -.6, -.2)); t.reach("Left", V3(.13 + Math.sin(w * 6 + 1) * .012, .80 + Math.sin(w * 12 + 2) * .008, .44), V3(1, -.6, -.2)); }; };
/** a face for "boshqa": the official of the other sex, whom the player did not choose */
const who = (G, t) => (t === "boshqa" ? C.heroes[G.S.ayol ? 0 : 1] : t);
/** the player sees through the minister's eyes: his own body is not drawn */
const unseen = (G, x, z, h = 0) => { if (G.me) { if (G.me.st !== "idle") G.me.stand(true); G.me.put(x, z, h); } else G.mein(x, z, h); G.me.p.on = false; };
const seeHead = (G, a, from, f = 44, sec = 3, low = .12) => { const h = a.head(G.V(0, 0, 0)); G.eye.eyes(from, [h.x, h.y - low, h.z], f, sec); };
const point = (p) => ({ x: p[0], y: p[1], z: p[2] });
/** somebody walks along with the player, two steps behind, and never stands in his way */
const follow = (G, a, gap = 1.7) => { let t = 0; return (dt) => { t -= dt; if (!a || !a.p.on || t > 0 || !G.me) return; t = .45; const m = G.me, d = Math.hypot(a.x - m.x, a.z - m.z); a.watch(m); if (d > gap + .7) { const s = Math.sin(m.h), k = Math.cos(m.h); for (const [f, l] of [[-1.25, .55], [-1.25, -.55], [-1.6, 0], [-.4, 1.2], [-.4, -1.2]]) { const x = m.x + s * f + k * l, z = m.z + k * f - s * l; if (G.grid.ok(x, z) && G.grid.path(a.x, a.z, x, z)) { a.go(x, z, Math.min(2.4, 1.15 + (d - gap) * .5)); break; } } } }; };
/** a talk at the minister's desk: the guest comes in and sits down opposite */
async function atDesk(G, c, { prop = null } = {}) {
  const from = [CHAIR.x + .22, 1.24, CHAIR.z - .34], s = GUEST[1]; let a; await G.U.fade(() => { tidy(G); staff(G); unseen(G, CHAIR.x, CHAIR.z); G.eye.eyes(from, [-.9, 1.22, -.55], 56, 0); a = G.person(who(G, c.who), { x: -.9, z: 1.2, h: P }); a.watch(point(from)); if (prop) { G.th.hold(G.th.o[prop], a, { side: "Left", off: [.02, .10, -.02], turn: upright }); } });
  G.snd.door(); G.th.door("k", true); await a.go(-.9, -.75, 1.25); await a.go(...s.out, 1.25); await a.sit(s); G.th.door("k", false); if (prop) { const o = G.th.o[prop]; G.th.hold(o, null); o.visible = true; o.position.set(-3.22, .769, -2.96); o.rotation.set(0, P2 + .12, 0); } seeHead(G, a, from, 42);
  return { a, from, out: async () => { a.speak(false); a.watch(null); G.th.door("k", true); const w = a.stand(); G.sleep(.45).then(() => a.go(-.9, -.6, 1.35)).then(() => a.go(-.9, 1.3, 1.35)).then(() => { a.remove(); G.th.door("k", false); }); await w; } };
}
/** at the meeting table: someone stands at the television, the others sit */
async function meet(G, c) {
  const from = [TABLE[0].x + .20, 1.28, TABLE[0].z]; let a; await G.U.fade(() => { tidy(G); staff(G); unseen(G, TABLE[0].x, TABLE[0].z); a = G.person(who(G, c.who), { x: 3.58, z: -1.86, h: -P2 - .35 }); a.watch(point(from)); (c.more || []).forEach((t, i) => { const b = G.person(t, { tint: [.95, .97, 1.02] }), s = TABLE[[5, 2, 1][i]]; b.sit(s, true); b.watch(a); G.extra.push(b); }); if (TVS[c.tv]) TVS[c.tv](G, c); G.shotNow("tv"); }); return { a, from, wide: true, out: async () => { a.speak(false); } };
}
/** the television shows who is calling, live */
async function onScreen(G, c) {
  let a; const from = [1.42, 1.50, -3.3]; const pupil = c.who === "qz1"; if (pupil) await G.crew("oqituvchi-odam", "ShOqituvchi"); await G.U.fade(() => { tidy(G); staff(G); unseen(G, TABLE[0].x, TABLE[0].z); G.tv.show((x) => { x.fillStyle = "#0d2230"; x.fillRect(0, 0, 1024, 576); x.fillStyle = "#e0483c"; x.beginPath(); x.arc(46, 520, 11, 0, 7); x.fill(); x.fillStyle = "#fff"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = FONT(34, 700); x.fillText(G.t_(c.by), 74, 522, 920); }); a = G.call.start(who(G, c.who), { kind: pupil ? "sinf" : "xona", k: pupil ? .97 : 1 }); G.shotNow("aloqa"); }); G.snd.call(); await G.sleep(.5); return { a, from, wide: true, out: async () => { a.speak(false); await G.sleep(.2); G.call.end(); G.tv.title(G.t_(UI.minis)); } };
}
/** the teachers' room of the school */
async function teachers(G, c) {
  const me = TSEAT[1], you = TSEAT[4], from = [me.x, 1.27, me.z + .02]; let a; await G.U.fade(() => { tidy(G, "maktab"); G.K.auto = true; unseen(G, me.x, me.z); a = G.person(c.who); a.sit(you, true); a.watch(point(from)); const o = G.th.o.qogoz; o.visible = true; o.position.set(you.x - .16, .752, -2.52); o.rotation.set(0, .15, 0); G.eye.eyes(from, [you.x, 1.12, you.z], 46, 0); }); seeHead(G, a, from, 46, 0); return { a, from, out: async () => { a.speak(false); } };
}
/** the school yard: a pupil tells what nobody dares to say; the old toilet stands far behind her */
async function yard(G, c) {
  let a; const from = [-2.1, 1.60, 4.1]; await G.room("hovli"); await G.U.fade(() => { tidy(G, "hovli"); G.th.o.hojat.visible = true; G.th.o.hojat.position.set(6.9, 0, 14.4); G.th.o.hojat.rotation.set(0, P + .42, 0); unseen(G, -2.1, 4.1, .6); a = G.person(c.who, { x: -.95, z: 5.55, h: P + .62, k: .97 }); a.watch(point(from)); G.eye.shot([-3.0, 1.75, 3.2], [5.2, .95, 13.2], 46, 0); }); await G.sleep(1.5); const h = a.head(G.V(0, 0, 0)); G.eye.eyes(from, [h.x + .42, h.y - .10, h.z + .25], 48, 2.4); return { a, from, out: async () => { a.speak(false); } };
}
/** the hall of the kindergarten: a mother and her son in a wheelchair */
async function inHall(G, c) {
  let a, b; const from = [1.55, 1.58, 1.78]; await G.U.fade(() => { tidy(G, "bogcha"); unseen(G, 1.55, 1.78, -P2); a = G.person(c.who, { x: -.55, z: 2.12, h: P2 - .05, tint: [.94, .98, 1.02] }); a.watch(point(from)); const o = G.th.o.aravacha, X = -.18, Z = 1.40; o.visible = true; o.position.set(X, 0, Z); o.rotation.set(0, P2 + .12, 0); b = G.person("bola", tinyO(G, "bola", 1, 1.22)); b.sit({ x: X - .05, z: Z, h: P2 + .12, y: .452, out: [X, Z] }, true); b.extra = arms; b.watch(point(from)); G.extra.push(b); G.eye.eyes(from, [-.4, 1.12, 1.78], 50, 0); }); const h = a.head(G.V(0, 0, 0)); G.eye.eyes(from, [h.x + .1, h.y - .28, h.z - .26], 46, 2); return { a, b, from, out: async () => { a.speak(false); } };
}
const PLACE = { k: atDesk, m: meet, v: onScreen, x: teachers, h: yard, y: inHall };

// ---------------------------------------------------------------- the small children
/** size of a small child: one of the two models, smaller, with a bigger head */
const tinyO = (G, t, i, h = 1.13) => ({ k: (h + (i * 7 % 5 - 2) * .018) / G.data.men[t].h, set: {}, tint: [[1, 1, 1], [1.12, .86, .82], [.82, .98, 1.14], [1.1, 1.02, .78], [.9, 1.08, .88]][i % 5] });
/** a point ahead, up and to the left of a seat, in the person's own space */
const seatPt = (a, p, f, y, l) => { const s = Math.sin(p.h), k = Math.cos(p.h), wx = a.seat.x + s * f + k * l - p.x, wz = a.seat.z + k * f - s * l - p.z; return V3((wx * k - wz * s) / p.k, (y - p.y) / p.k, (wx * s + wz * k) / p.k); };
const lean = (t, v) => { for (const [b, q] of [["Spine02", .28], ["Spine01", .36], ["Spine", .36]]) t.spin(b, "x", v * q); };
/** draws at the low table; a.ill: holds the belly */
const drawing = (t, p, a) => { const w = a.t, n = a.no || 0; if (a.ill) { lean(t, .42 + Math.sin(w * 1.3 + n) * .05); t.spin("Head", "x", .30); t.reach("Right", seatPt(a, p, .17, a.seat.y + .17, -.02), V3(-1, -.4, -.3)); t.reach("Left", seatPt(a, p, .18, a.seat.y + .13, .03), V3(1, -.4, -.3)); return; } const b = Math.sin(w * .5 + n) > -.35 ? 1 : 0; lean(t, .20 + b * .06); t.spin("Head", "x", .10 + b * .16); t.reach("Right", seatPt(a, p, .30 + Math.sin(w * 6 + n) * .012 * b, .505, -.05 + Math.sin(w * 3.1 + n) * .035 * b), V3(-.8, -.5, -.2)); t.reach("Left", seatPt(a, p, .29, .50, .13), V3(.8, -.5, -.2)); };
/** hands on the arms of the wheelchair, one waves now and then */
const arms = (t, p, a) => { const wv = Math.sin(a.t * .55) > .72; t.reach("Left", seatPt(a, p, .07, .625, .20), V3(1, -.3, -.6)); if (wv) { t.reach("Right", seatPt(a, p, .16, 1.10, -.24), V3(-1, -.6, 0)); t.aim("RightHand", Math.sin(a.t * 9) * .35, 1, .1); } else t.reach("Right", seatPt(a, p, .07, .625, -.20), V3(-1, -.3, -.6)); };
/** sits on the carpet with crossed legs and plays */
const onRug = (t, p, a) => { const w = a.t, n = a.no || 0; t.hip.set(0, .105 / p.k * .9, 0); t.aim("Hips", 0, 1, .06, 1); for (const [q, e] of [["Left", 1], ["Right", -1]]) { t.aim(q + "UpLeg", e * .78, .02, .72, 1); t.aim(q + "Leg", e * -.92, -.16, .34, 1); t.aim(q + "Foot", e * -.6, -.35, .6, 1); } lean(t, .34); t.spin("Head", "x", .20); const y = .20 / p.k, q = Math.sin(w * 2.2 + n) * .03; t.reach("Right", V3(-.07 + q, y + Math.max(0, Math.sin(w * 1.7 + n)) * .07, .36), V3(-1, -.3, -.2)); t.reach("Left", V3(.09 - q * .6, y, .35), V3(1, -.3, -.2)); };
/** the group: most of them draw, a few play on the carpet */
function kids(G) {
  const low = G.q === "low", n = low ? 8 : 12; G.kidsL = []; for (let i = 0; i < n; i++) { const t = i % 2 ? "bola" : "qizcha", a = G.person(t, tinyO(G, t, i)), s = KSEAT[[0, 1, 3, 4, 6, 7, 8, 9, 10, 12, 13, 15][i]]; a.p.big = 1.2; a.no = i * 1.7; a.sit(s, true); a.extra = drawing; a.p.every = low ? 5 : 3; a.kid = 1; G.kidsL.push(a); }
  if (!low) [0, 2, 3].forEach((k, i) => { const [x, z, h] = RUG[k], t = i % 2 ? "qizcha" : "bola", a = G.person(t, { ...tinyO(G, t, i + 2), x, z, h }); a.p.big = 1.2; a.no = i * 2.3; a.sw = 0; a.extra = onRug; a.p.every = 3; a.kid = 1; a.st = "rug"; G.kidsL.push(a); });
}

// ---------------------------------------------------------------- what the television shows
const TVS = {
  pisa: (G) => G.tv.bars(G.t_(UI.tvPisa), [["PISA 2022", 355, "355", "#c0662c"], ["PISA 2025", 438, "438", "#2f8a5f"], [G.t_(UI.oecd), 482, "482", "#3a6ea5"]], { max: 560, note: G.t_(UI.pisaN) }),
  hisob: (G, c, n = 0) => G.tv.show((x) => { G.tv.head(G.t_(UI.tvCalc), G.t_(UI.calcN)); UI.calc.forEach(([a, v, k], i) => { const y = 126 + i * 66; x.fillStyle = i % 2 ? "#eef3f5" : "#fff"; x.fillRect(34, y - 30, 956, 60); x.fillStyle = "#23343f"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = FONT(29, 600); x.fillText(G.t_(a), 56, y, 620); x.textAlign = "right"; x.fillStyle = n >= k ? "#1f6f4f" : "#a9b6bc"; x.font = FONT(34, 800); x.fillText(n >= k ? G.t_(v) : "?", 966, y); }); }),
  qish: (G) => { const T = { karakalpakstan: -21, xorazm: -19, navoiy: -18, bukhara: -16, samarqand: -15, jizzakh: -16, sirdaryo: -16, tashkent: -17, tashcity: -15, namangan: -15, andijan: -13, fergana: -13, qashqadaryo: -12, surxondaryo: -8 }, col = (v) => (v <= -18 ? "#2f4f9e" : v <= -15 ? "#5f86c9" : v <= -11 ? "#9dbbe0" : "#d7e4f1"); G.tv.map(G.t_(UI.tvCold), (k) => col(T[k] ?? -15), { legend: [["#2f4f9e", "−18° …"], ["#5f86c9", "−15°"], ["#9dbbe0", "−12°"], ["#d7e4f1", "−8°"]], note: G.t_(UI.sampleD) }); },
};
/** one question with one right answer; wrong ones say why. Gives the number of mistakes */
const single = (G, c, cost) => G.steps(c, [{ who: c.name, q: c.ask, o: c.o }], { cost });
const score = (G, g) => { G.S.hand[1]++; if (g > 0) G.S.hand[0]++; };

// ---------------------------------------------------------------- a talk, then a decision
C.KIND.suhbat = async (G, id, c) => {
  const w = await PLACE[c.joy](G, c), a = w.a; if (w.wide) await G.sleep(.6); const F = await G.talk(c, a), d = F.d, x = [], s = {}; G.U.closeTalk(); if (F.n < F.all / 2) { s.i = -3; s.s = -2; x.push([UI.miss, "n"]); } else if (d.g > 0 && F.n === F.all) { s.i = 2; x.push([UI.full, ""]); } if (d.pora) x.push([UI.warn, "n"]); G.spend(c.joy === "h" ? 12 : 10); G.speak(a, d.r, d.g < 0 ? "sad" : ""); await G.sleep(.5); await G.result(c, d, x, s); await w.out();
};

// ---------------------------------------------------------------- which school first
C.KIND.tartib = async (G, id, c) => {
  const w = await meet(G, c), { U } = G, I = c.items, im = G.rooms.vazirlik.pics.photo, show = (i) => G.tv.photo(im[I[i].im], G.t_(I[i].n), G.t_(UI.sample)), order = G.mix(I.map((_, i) => i)); show(order[0]); let ord = [];
  await G.tell(w.a, c.by, c.say); for (;;) { const el = U.panel(`<div class="w">${G.h_(c.name)}</div><div class="s">${G.h_(c.ask)}</div><div class="crd">${order.map((i) => `<button data-i="${i}" aria-pressed="${ord.includes(i)}"><img alt="" src="${im[I[i].im].src}">${ord.includes(i) ? `<i>${ord.indexOf(i) + 1}</i>` : ""}<b>${G.h_(I[i].n)}</b><small>${G.h_(I[i].t)}</small></button>`).join("")}</div><div class="ik-bt"><button data-v="u" ${ord.length ? "" : "disabled"}>${G.h_(UI.undo)}</button><button class="gold" data-v="ok" ${ord.length === I.length ? "" : "disabled"}>${G.h_(UI.ready)}</button></div>`), v = await new Promise((r) => el.querySelectorAll("[data-i],[data-v]").forEach((b) => { b.onclick = () => r(b.dataset.i ?? b.dataset.v); })); G.snd.click(); if (v === "ok") break; if (v === "u") { ord = []; continue; } const i = +v; if (ord.includes(i)) ord.splice(ord.indexOf(i), 1); else ord.push(i); show(i); }
  U.closeTalk(); const at = (i) => ord.indexOf(i), same = ord.every((v, i) => v === i), g = same ? 1 : at(0) <= 1 && at(1) <= 2 && at(4) >= 3 ? 0 : -1; score(G, g); G.spend(25); show(ord[0]); const wrong = I.map((_, i) => i).filter((i) => at(i) !== i); await G.result(c, { g, r: c.r[g], d: c.d[g] }, wrong.slice(0, 3).map((i) => [three((k) => `${i + 1}. ${I[i].n[k]}: ${I[i].r[k]}`), "n"])); await w.out();
};

// ---------------------------------------------------------------- two papers: what is wrong in them?
C.KIND.hujjat = async (G, id, c) => {
  const w = await atDesk(G, c, { prop: "papka" }), { U } = G, L = c.docs.flatMap((d) => d.f), pick = new Set(); await G.tell(w.a, c.by, c.say, UI.docs); G.snd.paper(); G.shot("stol", 2.6); let n = 0; for (;;) { n = 0; const el = U.panel(`<div class="w">${G.h_(c.name)}</div><div class="s">${G.h_(c.ask)}</div><div class="dcs">${c.docs.map((d) => `<div><h4>${G.h_(d.t)}</h4>${d.f.map((f) => { const i = n++; return `<button data-i="${i}" aria-pressed="${pick.has(i)}"><small>${G.h_(f[0])}</small><b>${G.h_(f[1])}</b><u>${pick.has(i) ? "✗" : ""}</u></button>`; }).join("")}</div>`).join("")}</div><div class="ik-bt"><button class="gold" data-v="ok" ${pick.size ? "" : "disabled"}>${G.h_(UI.ready)}</button></div>`), v = await new Promise((r) => el.querySelectorAll("[data-i],[data-v]").forEach((b) => { b.onclick = () => r(b.dataset.i ?? "ok"); })); G.snd.click(); if (v === "ok") break; const i = +v; if (pick.has(i)) pick.delete(i); else pick.add(i); }
  const bad = L.map((f, i) => (f[2] ? i : -1)).filter((i) => i >= 0), hit = bad.filter((i) => pick.has(i)).length, miss = [...pick].filter((i) => !L[i][2]).length, good = hit === bad.length && !miss; score(G, good ? 1 : 0); (good ? G.snd.good : G.snd.bad)(); G.spend(15); seeHead(G, w.a, w.from, 42);
  await G.ask({ who: three((k) => `${UI.found[k]}: ${hit}/${bad.length}${miss ? ` · ${UI.falseM[k]}: ${miss}` : ""}`), text: c.name, html: `<div class="les ${good ? "ok" : "no"}">${bad.map((i) => `<b>${pick.has(i) ? "✓" : "✗"} ${G.h_(L[i][0])}: ${G.h_(L[i][1])}</b>${G.h_(L[i][2])}<br>`).join("")}</div>`, opts: [UI.next] });
  const i = await G.decide(c, "", bad.map((k) => [three((q) => `${L[k][0][q]}: ${L[k][1][q]}`), "o"])), d = c.d[i]; U.closeTalk(); G.th.o.papka.visible = d.g >= 0; G.speak(w.a, d.r, d.g > 0 ? "" : ""); await G.sleep(.4); await G.result(c, d, [], { b: good ? 2 : -2 }); await w.out();
};

// ---------------------------------------------------------------- three places in a cold classroom
C.KIND.olchov = async (G, id, c) => {
  const { U, K, th } = G; let d, m; await U.fade(() => { tidy(G, "maktab"); if (!K.n) K.fill({}, { keep: [26, 27] }); K.auto = false; K.vis = true; K.list.forEach((a, i) => { a.p.on = true; a.busy = 0; K.set(a, i % 5 === 3 ? "yoz" : "sovuq", i % 3 ? null : { x: 3.4, y: 1.5, z: -1.4 }); }); G.board.clear(); G.board.write("y = 2x + 3", .08, .30, .16, { now: true }); m = G.mein(3.72, -.95, P + .85); m.p.on = false; d = G.person(c.who, { x: 2.62, z: -1.92, h: .85 }); d.watch({ x: 3.72, y: 1.6, z: -.95 }); G.eye.eyes([3.72, 1.62, -.95], [2.35, 1.24, -2.2], 58, 0); });
  await G.tell(d, c.by, c.say); m.p.on = true; d.watch(m); const T = c.pts.map((p) => ({ ...p, ok: false })), list = [], fmt = (v) => v.toFixed(1).replace(".", U.li === 2 ? "." : ",") + "°"; G.tickers.add(follow(G, d)); G.control(true); let end; const done = new Promise((r) => { end = r; }), show = () => { const l = T.filter((p) => !p.ok); G.spots = l.map((p) => ({ x: p.x, z: p.z, r: .85, label: UI.measure, fn: () => act(p) })); th.mark(l.map((p) => [p.x, p.z])); U.goal(c.goal, G.hhmm()); };
  const act = async (p) => {
    G.control(false); G.snd.click(); await m.go(p.x, p.z, 1.4); await m.turn(p.h ?? m.h, .3); th.hold(th.o.termo, m, { side: "Right", off: [.055, .055, .095], turn: (o, w) => o.rotation.set(-.42, w.h + P - .42, 0, "YXZ") }); m.extra = (t) => { t.reach("Right", V3(-.10, 1.20 / m.p.k, .36), V3(-.8, -.8, -.2)); t.spin("Head", "x", .26); }; const s = Math.sin(m.h), k = Math.cos(m.h); G.eye.shot([m.x - s * .06 + k * .50, 1.52, m.z - k * .06 - s * .50], [m.x + s * .40 - k * .02, 1.21, m.z + k * .40 + s * .02], 46, 4.2);
    let u = 0; const f = (dt) => { u += dt; th.temp(p.t + (21 - p.t) * Math.exp(-u * 2.3) + (u < 2 ? Math.sin(u * 17) * .12 : 0)); }; G.tickers.add(f); await G.sleep(2.5); G.tickers.delete(f); th.temp(p.t); G.snd.beep(980); list.push([p.n, fmt(p.t), p.t < 21]); G.read(list); await G.sleep(1.1); p.ok = true; m.extra = null; th.hold(th.o.termo, null); th.temp(null); G.spend(3); if (T.every((q) => q.ok)) return end(); G.control(true); show();
  }; show(); await done; th.mark(null); G.tickers.clear(); G.control(false); U.goal(null);
  await U.fade(() => { m.put(3.55, -2.35, -P2); m.p.on = false; d.put(2.45, -1.72, -P2 - .5); d.path = null; d.st = "idle"; d.p.walk(0); d.watch({ x: 3.6, y: 1.6, z: -2.4 }); G.shotNow("sinf"); }); const miss = await single(G, c, { s: -2 }); score(G, miss ? 0 : 1); const i = await G.decide(c, "", list.map(([n, v]) => [three((q) => `${n[q]}: ${v}C`), "i"])), x = c.d[i]; U.closeTalk(); K.all(x.g > 0 ? "tingla" : "sovuq", { x: 3.6, y: 1.5, z: -2.35 }); G.spend(12); await G.sleep(.6); await G.result(c, x); G.read(null);
};

// ---------------------------------------------------------------- a lesson made for the guest
C.KIND.korgazma = async (G, id, c) => {
  const { U, K } = G, seat = SEATS[seatNo(4, 1, 0)], mate = SEATS[seatNo(4, 1, 1)]; let te, ob; await U.fade(() => { tidy(G, "maktab"); K.auto = false; K.vis = true; if (!K.n) K.fill({}, { keep: [26, 27] }); for (const a of K.list) { a.p.on = true; a.busy = 0; K.set(a, "tingla", null); } G.board.clear(); G.board.write("√25 = ?", .10, .40, .26, { now: true }); te = G.person("oqif", { x: 3.55, z: -2.55, h: -P2 }); ob = G.person("ob2", { k: .98, tint: [.9, .96, 1.06] }); ob.sit(mate, true); ob.p.sx = mate.x; ob.p.sz = mate.z; ob.no = 27; ob.now = [...K.S.tingla.r, ...K.S.tingla.l, .1, 0, 0, 0]; ob.state = "tingla"; ob.extra = K.pose; te.watch({ x: -1, y: 1.1, z: -3.4 }); G.mein(3.5, -.95, P + .5); G.eye.follow(G.me); G.eye.now(); }, { title: c.name, text: UI.bellL, sec: .8 });
  const hold = (st) => { const s = K.S[st], w = [...s.r, ...s.l, s.lean, s.pit, s.roll, s.tw]; ob.state = st; ob.want = w; }, tick = (dt) => { if (ob.want) for (let i = 0; i < 10; i++) ob.now[i] += (ob.want[i] - ob.now[i]) * Math.min(1, dt * 4.2); }; G.tickers.add(tick);
  await G.walkTo(seat.out[0], seat.out[1], { r: .75, label: UI.sitB, goal: c.goal }); U.goal(null); await U.fade(() => { unseen(G, seat.x, seat.z); G.shotNow("doska"); const [p, l, f] = SHOT.doska; G.eye.eyes(p, l, f, 0); }); K.all("tingla", te); await G.sleep(.5); await G.tell(te, UI.teach, c.teach, UI.next); K.list.forEach((a, i) => { G.sleep((i * 7 % 10) * .035).then(() => K.set(a, (i * 5 + (i >> 1)) % 2 ? "qolL" : "qol", te)); }); hold("qolL"); G.snd.murmur(.5); await G.sleep(1.5); G.snd.murmur(0);
  await G.ask({ who: c.name, text: c.all, opts: [UI.next] }); const miss = await single(G, c, { e: -2 }); score(G, miss ? 0 : 1); for (const a of K.list) K.set(a, "tingla", te); hold("gapir"); ob.watch({ x: seat.x + .1, y: 1.25, z: seat.z }); const h = ob.head(G.V(0, 0, 0)); G.eye.eyes([seat.x + .30, 1.30, seat.z - .30], [h.x + .03, h.y - .10, h.z], 52, 2.6); await G.ask({ who: c.kid, text: c.kidQ, opts: [UI.ask1] }); await G.tell(ob, c.kid, c.kidA); const i = await G.decide(c), x = c.d[i]; U.closeTalk(); G.spend(40); hold(x.g < 0 ? "xafa" : "tingla"); { const [p, l, f] = SHOT.doska; G.eye.eyes(p, l, f, 2.4); } G.speak(te, x.r, x.g < 0 ? "sad" : ""); await G.sleep(.5); await G.result(c, x, [], miss ? { s: -1 } : {});
};

// ---------------------------------------------------------------- the press, the Senate: a question, half a minute, an answer
C.KIND.matbuot = async (G, id, c) => {
  const { U, V } = G, S = !!c.senat, me = [MINBAR.sx - .10, 1.63, MINBAR.z], seats = S ? [1, 2, 3, 5, 6, 8, 10, 11, 12, 14, 17, 18, 21, 22] : [1, 2, 4, 6, 7, 9, 10, 11, 13, 15, 17, 20, 22], ask = c.qs.map((q, i) => (S ? [5, 11, 12] : [6, 13, 4, 11])[i]), fill = S ? ["biz", "ayol", "ota", "bobo", "bankf", "sol", "opa", "biz", "bank", "ayol", "man"] : ["qiz", "yigit", "man", "bankf", "yigit", "sol", "qiz", "man", "opa", "bank", "ayol"], P0 = []; let photo = null, hot = false;
  await U.fade(() => { tidy(G); G.led.title(G.t_(c.led), G.t_(UI.minis)); const low = G.q === "low"; let k = 0; const put = (n, t, o) => { const a = G.person(t, o); a.sit(HSEAT[n], true); a.watch({ x: MINBAR.sx, y: 1.58, z: MINBAR.z }); a.p.every = low ? 6 : 3; return a; }; ask.forEach((n, i) => { P0.push(put(n, c.qs[i].who, { tint: [[1, 1, 1], [.95, 1, 1.05], [1.05, .97, .92], [.9, .95, 1]][i % 4] })); P0[i].p.every = 1; }); for (const n of seats) if (!ask.includes(n)) { if (low && k % 2) { k++; continue; } G.extra.push(put(n, fill[k % fill.length], { tint: [[.92, .95, 1.03], [1.04, .97, .92], [.98, 1.02, .95], [.86, .9, .98]][(k * 3) % 4] })); k++; }
    if (!S) { photo = G.person("yigit", { x: 10.25, z: -.78, h: 1.87, tint: [.8, .84, .9] }); G.th.hold(G.th.o.foto, photo, { side: "both", off: [.05, .03, 0] }); photo.extra = (t) => { const h2 = t.pos("Head", V(0, 0, 0)); t.reach("Right", V3(-.055, h2.y + .045, h2.z + .16), V3(-1, -.8, .1)); t.reach("Left", V3(.055, h2.y + .045, h2.z + .16), V3(1, -.8, .1)); }; }
    const m = G.mein(MINBAR.sx, MINBAR.z, -P2); m.watch({ x: 8, y: 1.2, z: -4 }); m.extra = stand; G.shotNow("zal"); }, { title: c.name, text: UI.hall, sec: .8 });
  G.snd.murmur(.7); if (!S) { G.sleep(.9).then(() => { if (photo && photo.p.on) G.flash(); }); } await G.ask({ who: c.name, text: c.say, opts: [UI.start] }); G.snd.murmur(0); const mark = [];
  for (let i = 0; i < c.qs.length; i++) {
    const q = c.qs[i], a = P0[i], s = HSEAT[ask[i]]; U.closeTalk(); G.me.p.on = false; a.stand(true); a.put(...s.out, P2); a.watch({ x: MINBAR.sx, y: 1.6, z: MINBAR.z }); for (const b of [...G.extra, ...P0]) if (b !== a) b.watch(a); await G.sleep(.3); { const dx = a.x - me[0], dz = a.z - me[2], k = Math.max(0, 1 - 3.0 / Math.hypot(dx, dz)); seeHead(G, a, [me[0] + dx * k, 1.60, me[2] + dz * k], 42, 3.4); } G.speak(a, q.q); const o = G.mix(q.o); let left = c.sec, v = -1; const el = U.panel(`<div class="qn">${c.qs.map((_, k) => `<i class="${k < i ? (mark[k] > 0 ? "o" : mark[k] < 0 ? "n" : "p") : k === i ? "c" : ""}"></i>`).join("")}</div><div class="w">${G.h_(q.by)}</div><div class="s">${G.h_(q.q)}</div><div class="tm"><u></u></div><div class="ik-os">${o.map((k, n) => `<button data-i="${n}"><i>${n + 1}</i><span>${G.h_(q.o[k].t)}</span></button>`).join("")}</div>`), bar = el.querySelector(".tm u");
    v = await new Promise((r) => { const f = (dt) => { left -= dt; bar.style.width = Math.max(0, left / c.sec * 100) + "%"; bar.parentNode.classList.toggle("l", left < c.sec * .3); if (left <= 0) { G.tickers.delete(f); r(-1); } }; G.tickers.add(f); el.querySelectorAll("[data-i]").forEach((b) => { b.onclick = () => { G.tickers.delete(f); r(o[+b.dataset.i]); }; }); }); G.snd.click(); a.speak(false); const x = v < 0 ? null : q.o[v], g = x ? x.g : -1; mark.push(g); U.closeTalk(); G.me.p.on = true; G.me.watch(a); for (const b of G.extra) b.watch(G.me); G.shot("minbar", 3.4); if (x) G.speak(G.me, x.t); (g > 0 ? G.snd.good : g < 0 ? G.snd.bad : G.snd.click)(); G.snd.murmur(g < 0 ? .9 : g ? .15 : .4); if (!S && (g < 0 || i === 1)) G.flash(); hot = hot || g < 0; await G.ask({ who: UI.answer, text: x ? x.t : UI.silent, note: x && q.src ? three((k) => q.src.map((n) => `${UI.src[k]}: ${SRC[n][k]}`).join(" · ")) : "", opts: [i < c.qs.length - 1 ? UI.nextQ : UI.next] }); G.snd.murmur(0); G.me.speak(false); a.sit(s, true); G.spend(6);
  }
  U.closeTalk(); const good = mark.filter((g) => g > 0).length, bad = mark.filter((g) => g < 0).length, n = mark.length, g = good >= n - (n > 3 ? 1 : 0) && !bad ? 1 : bad >= 2 || good < bad ? -1 : 0; score(G, g); if (g > 0) { if (S) G.snd.clap(); else G.flash(); } G.shot("zal", 2.2); await G.sleep(.6); await G.result(c, { g, r: c.r[g], d: c.d[g] }, [[three((k) => `${UI.good3[k]}: ${good}/${n}`), good < n ? "n" : ""]]);
};
/** both hands on the edges of the stand */
const stand = (t, p, a) => { if (a.g > .25) return; const y = 1.10 / p.k; t.reach("Right", V3(-.25, y, .30), V3(-1, -.7, -.3)); t.reach("Left", V3(.25, y, .30), V3(1, -.7, -.3)); };

// ---------------------------------------------------------------- the sum, step by step
C.KIND.hisob = async (G, id, c) => {
  const w = await meet(G, c), { U } = G; await G.tell(w.a, c.by, c.say); const miss = await G.steps(c, c.steps, { cost: { b: -2 }, on: async (n) => { TVS.hisob(G, c, n + 1); G.speak(w.a, c.by); await G.sleep(.5); } }); score(G, miss ? 0 : 1); G.spend(20); TVS.hisob(G, c, 4); seeHead(G, w.a, w.from, 38); await G.tell(w.a, c.by, c.note); const i = await G.decide(c), d = c.d[i]; U.closeTalk(); G.speak(w.a, d.r); await G.sleep(.4); await G.result(c, d, [[three((k) => `${UI.steps[k]}: ${Math.max(0, c.steps.length - miss)}/${c.steps.length}`), miss ? "n" : ""]], miss > 1 ? { b: -2 } : {}); await w.out();
};

// ---------------------------------------------------------------- an evening of frost, a morning of poisoning
C.KIND.qadam = async (G, id, c) => {
  const { U } = G, o = c.joy === "o"; let w; if (o) w = await alarm(G, c); else { w = await meet(G, c); await G.sleep(.4); } await G.tell(w.a, c.by, c.say, UI.next, o ? "pain" : ""); const miss = await G.steps(c, c.steps, { cost: { i: -3 }, on: async (n) => { if (w.on) await w.on(n); else { const l = [w.a, ...G.extra], b = l[(n + 1) % l.length]; for (const q of l) if (q !== b) q.watch(b); G.speak(b, c.steps[n].q); const h = b.head(G.V(0, 0, 0)); if (n < c.steps.length - 1) G.eye.eyes(w.from, [h.x, h.y - .12, h.z], 46, 2.6); else G.shot("tv", 2.4); await G.sleep(.4); } } });
  U.closeTalk(); const g = miss ? (miss > 2 ? -1 : 0) : 1; score(G, g); G.spend(o ? 45 : 60); await G.sleep(.3); await G.result(c, { g, r: c.r[g], d: c.d[g] }, [[three((k) => `${UI.steps[k]}: ${Math.max(0, c.steps.length - miss)}/${c.steps.length}`), miss ? "n" : ""]]); await w.out();
};
/** the tutor runs out to the hall; then the sick children on the bench, the kitchen, the parents at the door */
async function alarm(G, c) {
  const { U, th } = G, from = [4.75, 1.60, 1.95]; let a, d; const ill = [], bench = [-5.3, -4.6, -3.9, -3.2, -2.5]; await U.fade(() => { tidy(G, "bogcha"); kids(G); unseen(G, from[0], from[2], -P2); a = G.person(c.who, { x: 2.65, z: -.9, h: 0 }); d = G.person("ayol", { x: 7.35, z: .55, h: -P2 }); d.watch(a); a.watch(point(from)); G.eye.eyes(from, [2.65, 1.2, .1], 54, 0); }); th.door("g", true); G.snd.door(); await a.go(3.35, 1.62, 2.4, P2 - .1); seeHead(G, a, from, 46, 3); d.go(6.1, 2.35, 1.6, -P2);
  return { a, from, out: async () => { a.speak(false); }, on: async (n) => {
    if (n === 0) await U.fade(() => { th.door("g", false); G.snd.siren(); bench.forEach((x, i) => { const t = i % 2 ? "bola" : "qizcha", q = G.person(t, tinyO(G, t, i + 1)); q.p.big = 1.2; q.no = i * 2.1; q.sit({ x, z: .86, h: 0, y: .315, out: [x, 1.4] }, true); q.ill = 1; q.extra = drawing; ill.push(q); }); a.put(-3.55, 1.55, P + .1); a.watch(ill[2]); d.put(-1.55, 1.75, -P2); d.path = null; d.st = "idle"; d.p.walk(0); d.watch(point([-4.4, 1.5, 2.6])); G.eye.shot([-1.75, 1.42, 2.55], [-4.1, .62, .95], 54, 0); });
    if (n === 1) await U.fade(() => { for (const q of ill) q.p.on = false; d.put(7.05, -2.05, -.4); d.watch({ x: 8.0, y: 1.2, z: -5.1 }); G.eye.shot([6.55, 1.62, -1.25], [8.1, .98, -4.7], 58, 0); });
    if (n === 2) await U.fade(() => { for (const q of ill) q.p.on = true; for (const [t, x, z, h, tint] of [["man", -5.9, 2.2, P2 + .4, [.9, .95, 1.04]], ["qiz", -6.25, 1.55, P2, [1.05, .96, .94]], ["opa", -5.35, 2.45, P2 + .7, [1, 1, 1]]]) { const q = G.person(t, { x, z, h, tint }); q.watch(d); q.speak(true); G.extra.push(q); } d.put(-3.6, 2.15, -P2); d.watch(G.extra[0]); G.speak(d, c.steps[2].q); G.snd.murmur(.6); G.eye.shot([-1.7, 1.58, 2.45], [-5.2, 1.05, 1.85], 52, 0); });
    if (n === 3) G.snd.murmur(0);
  } };
}

// ---------------------------------------------------------------- the kindergarten with his own eyes: danger or fine?
C.KIND.korik = async (G, id, c) => {
  const { U, th } = G; let d, m; await U.fade(() => { tidy(G, "bogcha"); kids(G); m = G.mein(1.55, 1.75, -P2); d = G.person(c.who, { x: .2, z: 1.9, h: P2 }); d.watch(m); m.watch(d); G.eye.shot([2.75, 1.62, 2.4], [.35, 1.22, 1.75], 52, 0); }); await G.tell(d, c.by, c.say); m.watch(null); const T = c.pts.map((p) => ({ ...p, ok: false, v: null })), list = () => { const n = T.filter((p) => p.ok).length; G.read([[UI.checked, `${n}/${T.length}`, 0]]); }; const fl = follow(G, d); G.tickers.add(fl); let end; const done = new Promise((r) => { end = r; });
  const show = () => { const l = T.filter((p) => !p.ok); G.spots = l.map((p) => ({ x: p.x, z: p.z, r: .75, label: UI.look, fn: () => act(p) })); th.mark(l.map((p) => [p.x, p.z])); U.goal(c.goal, G.hhmm()); list(); };
  const act = async (p) => { G.control(false); G.snd.click(); G.tickers.delete(fl); const o = th.o.termo; if (p.id === "osh") { o.visible = true; o.position.set(7.99, 1.24, -5.16); o.rotation.set(-.45, 0, .06, "YXZ"); th.temp(62); } m.p.on = false; d.p.on = false; G.eye.eyes(p.eye, p.look, 50, 3.4); U.goal(null); const v = await G.ask({ who: p.n, text: UI.isIt, cols: 2, opts: [UI.danger, UI.fine] }); p.v = (v === 0) === !!p.bad; (p.v ? G.snd.good : G.snd.bad)(); await G.ask({ who: p.n, text: p.v ? (p.bad ? UI.isBad : UI.isOk) : p.bad ? UI.noBad : UI.noOk, html: `<div class="les ${p.v ? "ok" : "no"}">${G.h_(p.r)}</div>`, opts: [UI.next] }); U.closeTalk(); p.ok = true; o.visible = false; m.p.on = true; d.p.on = true; G.spend(4); if (T.every((q) => q.ok)) return end(); G.tickers.add(fl); G.control(true); show(); };
  G.control(true); show(); await done; G.read(null); th.mark(null); G.control(false); U.goal(null); const n = T.filter((p) => p.v).length, lost = T.filter((p) => p.bad && !p.v), g = n >= T.length - 1 && !lost.length ? 1 : n >= 7 ? 0 : -1; score(G, g); await U.fade(() => { G.tickers.clear(); m.put(3.3, -2.0, -P2); m.p.on = false; d.path = null; d.st = "idle"; d.p.walk(0); d.put(1.9, -1.35, P2 - .5); d.watch({ x: 3.6, y: 1.6, z: -1.1 }); G.shotNow("guruh"); }); G.speak(d, c.r[g], g < 0 ? "sad" : ""); await G.result(c, { g, r: c.r[g], d: c.d[g] }, [[three((k) => `${UI.right[k]}: ${n}/${T.length}`), n < T.length ? "n" : ""], ...lost.slice(0, 2).map((p) => [three((k) => `${UI.lostB[k]}: ${p.n[k]}`), "n"])]);
};

// ---------------------------------------------------------------- 500 billion: how many places?
C.KIND.taqsim = async (G, id, c) => {
  const w = await meet(G, c), { U } = G, I = c.items, v = I.map(() => 0), num = (x, d = 1) => x.toLocaleString(U.li === 2 ? "en-US" : "ru-RU", { minimumFractionDigits: d, maximumFractionDigits: d }).replace(/\u00a0/g, " "), seats = () => I.reduce((s, q, i) => s + (q.c ? Math.min(v[i], q.cap) * 1000 / q.c : 0), 0), COL = ["#2f8a5f", "#3a6ea5", "#c98a2c", "#7a4f9e", "#8a969c"], show = () => G.tv.bars(`${G.t_(c.seats)}: ${num(seats(), 0)}`, I.map((q, i) => [G.t_(q.n), v[i], `${v[i]}`, COL[i]]), { max: 300, note: G.t_(UI.bln500) }); show(); await G.tell(w.a, c.by, c.say); G.shot("tv", 2.4);
  for (;;) { const left = c.tot - v.reduce((a, b) => a + b, 0), s = seats(), el = U.panel(`<div class="w">${G.h_(c.name)}</div><div class="pmr">${I.map((q, i) => `<div><span><b>${G.h_(q.n)}</b><small class="${q.c && v[i] > q.cap ? "x" : ""}">${G.h_(q.t)}${q.c && v[i] > q.cap ? ` · ${G.h_(c.over)}` : ""}</small></span><span class="pm"><button data-m="${i}" aria-label="−" ${v[i] ? "" : "disabled"}>−</button><em>${v[i]}</em><button data-p="${i}" aria-label="+" ${left >= c.step ? "" : "disabled"}>+</button></span></div>`).join("")}</div><div class="sums"><div><small>${G.h_(c.left)}</small><b>${left} ${G.h_(c.bln)}</b></div><div><small>${G.h_(c.seats)}</small><b>+${num(s, 0)}</b></div><div><small>${G.h_(c.cover)}</small><b>${num(73.5 + s / 34000)}%</b></div></div><div class="ik-bt"><button class="gold" data-v="ok" ${left ? "disabled" : ""}>${G.h_(UI.ready)}</button></div>`), k = await new Promise((r) => el.querySelectorAll("[data-m],[data-p],[data-v]").forEach((b) => { b.onclick = () => r(b.dataset.v ? null : b.dataset.m ? [+b.dataset.m, -1] : [+b.dataset.p, 1]); })); G.snd.click(); if (!k) break; v[k[0]] = Math.max(0, v[k[0]] + k[1] * c.step); show(); }
  U.closeTalk(); const s = seats(), waste = v[4] + I.reduce((a, q, i) => a + (q.c && v[i] > q.cap ? v[i] - q.cap : 0), 0), g = s >= 33000 && !waste ? 1 : s >= 22000 && !v[4] ? 0 : -1; score(G, g); G.spend(45); seeHead(G, w.a, w.from, 40); G.speak(w.a, c.r[g]); await G.sleep(.3); await G.result(c, { g, r: c.r[g], d: c.d[g] }, [[three((k) => `${c.seats[k]}: +${num(s, 0)}`), g > 0 ? "" : "n"], [three((k) => `${c.cover[k]}: 73,5% → ${num(73.5 + s / 34000)}%`), ""], ...(waste ? [[three((k) => `${UI.waste[k]}: ${waste} ${c.bln[k]}`), "n"]] : [])]); await w.out();
};

// ---------------------------------------------------------------- the morning letters: today, in 15 days, or not ours
C.KIND.saralash = async (G, id, c) => {
  const { U, th } = G, eye = [CHAIR.x + .20, 1.34, CHAIR.z], look = [-3.2, 1.10, CHAIR.z], far = G.narrow() ? .92 : .62; await U.fade(() => { tidy(G); staff(G); unseen(G, CHAIR.x, CHAIR.z); G.eye.eyes(eye, look, 46, 0); }); await G.ask({ who: c.name, text: c.say, opts: [UI.start] }); let ok = 0; const bad = [];
  for (let i = 0; i < c.items.length; i++) { const x = c.items[i]; G.snd.paper(); th.letter.show(G.t_(x.t), `${i + 1}/${c.items.length}`, eye, look, far); const v = await G.ask({ who: three((k) => `${UI.letter[k]} ${i + 1}/${c.items.length}`), text: x.t, opts: c.box }), g = v === x.g; U.closeTalk(); await th.letter.away(v - 1 || -.35); if (g) ok++; else bad.push(x); (g ? G.snd.good : G.snd.bad)(); await G.ask({ who: g ? UI.right1 : three((k) => `${UI.wrong1[k]} ${c.box[x.g][k]}`), text: x.r, opts: [UI.next] }); U.closeTalk(); G.spend(4); }
  const urgent = bad.some((x) => x.g === 0), n = c.items.length, g = ok === n ? 1 : urgent || ok < 3 ? -1 : 0; score(G, g); await G.result(c, { g, r: c.r[g], d: c.d[g] }, [[three((k) => `${UI.letters[k]}: ${ok}/${n}`), ok < n ? "n" : ""]]);
};

export async function start(host, opts = {}) { const G = await createWeek(host, opts, C); if (!G) return { exit() {} }; return G.begin(); }
if (typeof window !== "undefined") window.TalimGame = { start };
void BOARD; void HOVLI;
