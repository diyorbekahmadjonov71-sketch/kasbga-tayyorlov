// Bank kredit mutaxassisi: 5 kunlik ish haftasi. Bank filiali (shbank.js), mijozning do'koni (shdokon.js), mebel sexi (shsex.js), qarzdorning uyi (shmahalla.js); vaziyatlar bkdata.js, bkdata2.js, uydagi kechqurun bkhome.js, narsalar bknarsa.js. Kun tartibi, hisobot va kamera: shhafta.js, umumiy vaziyat turlari: kasbish.js.
import { createWeek, WUI } from "./shhafta.js";
import { BMATS, BZONES, OWN as CHAIR, GUEST, MATE, CLERK, VISIT, WAIT, RECEP, HEAD, TABLE, ATM, buildBank } from "./shbank.js";
import { drawBankPics } from "./shbkrasm.js";
import { DMATS, DZONES, DDOORS, SELL, BUY, OWNER, ASK, buildShop } from "./shdokon.js";
import { drawShopPics } from "./shdrasm.js";
import { XSMATS, XSZONES, XSDOORS, WORK, buildWorkshop } from "./shsex.js";
import { drawWorkshopPics } from "./shxrasm.js";
import { YMATS, YZONES, buildYard } from "./shmahalla.js";
import { createScreen, F as FONT, wrap } from "./shvkrasm.js";
import { createSound } from "./shtovush.js";
import { createThings, PLATE } from "./bknarsa.js";
import { createGear } from "./shbosh.js";
import { kinds, overlays, timed, press, stepChip, grip, beside, seeHead, seeTall, unseen, score, typing, upright, point, three, V3, P, P2 } from "./kasbish.js";
import { CASES as C1, SRC as S1 } from "./bkdata.js";
import { CASES2, SRC2, DAYS, METERS, UI as OWN } from "./bkdata2.js";
import { HOME, FAMILY, HUI } from "./bkhome.js";
import KASB from "./kasb.css";
import KISH from "./kasbish.css";
import CSS from "./bank.css";

const UI = { ...WUI, ...OWN }, CASES = { ...C1, ...CASES2 }, SRC = { ...S1, ...SRC2 }, GATE = [-5.65, 8.75], WAY = [2.3, 7.0];
const SHOT = {
  tv: [[4.30, 1.52, 2.42], [1.32, 1.60, 1.86], 52], tv_t: [[4.45, 1.50, 2.05], [1.32, 1.68, 2.05], 46], stol: [[6.40, 1.46, 7.98], [5.52, .75, 7.86], 60], navbat: [[-4.35, 1.78, 3.60], [-1.0, 1.02, 3.55], 60], sinf: [[.95, 1.64, 2.55], [-1.5, 1.12, 3.55], 60], ekran: [[-1.75, 2.12, 3.12], [1.2, 1.74, 3.12], 46], ekran_t: [[-2.3, 2.16, 3.12], [1.2, 1.72, 3.12], 42], kassa: [[-3.75, 1.72, 4.30], [-1.30, 1.10, 5.72], 60], kassa_t: [[-4.05, 1.72, 3.75], [-1.45, 1.05, 5.75], 62],
};
const sound = createSound(({ tone, wind, loop }) => ({ murmur: (v) => loop("shivir", v * .05, 620, .55), saw: (v) => { loop("arra", v * .05, 1900, 2.2); loop("arra2", v * .06, 210, 1.6); }, till() { tone(1320, .10, .09, { type: "triangle" }); tone(1760, .35, .08, { type: "triangle", at: .07 }); wind(.22, .07, 700, .7, { at: .1, up: .01 }); }, print() { for (let i = 0; i < 7; i++) wind(.05, .045, 1500, 2, { at: i * .07 }); }, tick() { tone(1400, .03, .03, { type: "square" }); }, stamp() { wind(.10, .22, 260, .8, { up: .004 }); tone(120, .12, .12); }, ring() { for (let i = 0; i < 2; i++) { tone(880, .16, .05, { at: i * .3 }); tone(1108, .16, .04, { at: i * .3 + .04 }); } } }));
const shared = async (p, X, tex, rooms) => { const v = rooms.bank && rooms.bank.pics; for (const n of ["pol", "shift", "yog", "eshik", "parket", "kitob"]) p[n] = v ? v[n] : await tex(X[n]); for (const n of ["tashqi", "ficus"]) p[n] = v ? v[n] : await tex(X[n], false); return p; };

const C = {
  id: "bank", hook: "BKG", cls: "bk", css: KASB + KISH + CSS, UI, METERS, DAYS, CASES, SRC, HOME, FAMILY, HUI, SHOT, sound, main: ["p", "i", "d"], start: { p: 62, i: 62, d: 64, e: 90 }, hujjat: "p", hisob: "i", heroes: ["bank", "bankf"], homeLook: { son: ["bola", 1.06], girl: ["qizcha", .93] }, face: [2.4, 8.9, -.2],
  people: { files: [["kasb-odam", "ShKasb"], ["idora-odam", "ShIdora"], ["savdo-odam", "ShSavdo"]], looks: { file: ["kiyim-odam", "ShKiyim"], of: { yigit2: "yigit", yigit3: "yigit", man2: "man", man3: "man", man4: "man", usta2: "usta", opa2: "opa", opa3: "opa", qiz2: "qiz", ayol2: "ayol", ayol3: "ayol", man5: "man" } }, speed: { opa2: .95, opa3: .95 }, noBag: true, max: 12, blobs: 170, women: ["oqif", "ayol", "bankf", "solf", "tadf", "sotuv", "opa2", "opa3", "qiz2", "ayol2", "ayol3", "qz1", "qz2", "qz3"], palm: Object.fromEntries(["ota", "ayol", "ayol2", "ayol3", "bank", "bankf", "sol", "solf", "tad", "tadf", "dehqon", "sotuv", "usta", "usta2", "oqif", "ob1", "ob2", "ob3", "qz1", "qz2", "qz3"].map((n) => [n, 1.35])) },
  rooms: {
    bank: { file: ["bank-xona", "ShBank"], mats: BMATS, build: buildBank, zones: BZONES, free: [[-8, 0, 1.2, 9.6], [1.2, 4.24, 8, 9.6], [1.32, 0, 8, 4.10], [1.66, 4.10, 2.54, 4.24]], zone: (x, z) => (x > 1.26 && z < 4.17 ? "q" : "h"), see: { h: "hq", q: "qh" }, lit: { h: [[.25, .75, 1], 1.1, 1.95], q: [[.1, .75, -1], 1.05, 1.9] },
      pics: async (X, tex, { hi, rooms }) => { const p = await shared(drawBankPics(hi), X, tex, rooms), s = hi ? {} : { w: 768, h: 432 }; p.S = [createScreen(s), createScreen(s), createScreen({ w: 512, h: 288 })]; [p.tv, p.htv, p.led] = p.S.map((q) => q.tex); return p; } },
    dokon: { file: ["dokon-xona", "ShDokon"], mats: DMATS, build: buildShop, zones: DZONES, free: [[-4.8, 0, 4.8, 7.4], [-4.8, -3.8, .4, -.16], [-2.4, -.16, -1.5, 0]], zone: (x, z) => (z > -.08 ? "d" : "o"), see: { d: "do", o: "od" }, lit: { d: [[.2, .8, 1], 1.1, 2.0], o: [[.1, .9, -.6], .9, 1.7] }, pics: async (X, tex, { hi, rooms }) => shared(drawShopPics(hi), X, tex, rooms) },
    sex: { file: ["sex-xona", "ShSex"], mats: XSMATS, build: buildWorkshop, zones: XSZONES, free: [[-7, 0, 5, 9], [5.16, 3.4, 9.6, 8.4], [5, 3.85, 5.16, 4.75]], zone: (x) => (x < 5.08 ? "s" : "b"), see: { s: "sb", b: "bs" }, lit: { s: [[-.2, .8, 1], 1.05, 1.9], b: [[.1, .7, 1], 1.15, 1.85] }, pics: async (X, tex, { hi, rooms }) => shared(drawWorkshopPics(hi), X, tex, rooms) },
    uy: { file: ["shifokor-mahalla", "ShMahalla"], mats: YMATS, build: buildYard, zones: YZONES, r: .2, free: [[-2.7, -2.3, 2.7, 2.3]], zone: () => "u", see: { u: "u" }, lit: { u: [[-.15, .8, -.75], 1.15, 1.9] }, pics: async (X, tex, { rooms }) => { const p = { yog: rooms.bank.pics.yog }; for (const n in X) if (n !== "yorug" && n !== "uchlar") p[n] = await tex(X[n], !/^x_|lagan|das/.test(n)); return p; } },
  },
  onRoom(R, G) { const T = (G.th ||= createThings(G)); T.gear ||= createGear(G.scene, G.people, G.data.men, { hi: G.hi }); T.cam = G.camera.position; if (R.name === "bank") [G.tv, G.htv, G.led] = R.pics.S; T.doors({ dokon: DDOORS, sex: XSDOORS }[R.name] || {}, G.rooms.bank ? G.rooms.bank.pics.eshik : R.pics.eshik, R.group); },
  init(G) { G.extra = []; overlays(G); },
  mark: (l, G) => G.th.mark(l), step(dt, G) { if (G.th) { G.th.step(dt, G.simT, G.cast.all); G.th.gear.step(dt); } }, close(G) { G.badge(null); G.read(null); },
  cover(G) { tidy(G, "bank", true); titles(G); if (G.me) { G.me.remove(); G.me = null; } const m = G.mein(3.05, 7.05, -.72); m.watch({ x: 1.5, y: 1.55, z: 9.4 }); m.p.still = G.S.ayol && G.data.clips.belda ? "belda" : "tur"; m.p.play(m.p.still); G.eye.shot([1.28, 1.60, 8.62], [4.15, 1.22, 6.35], 56, 0); },

  // ---------------------------------------------------------------- the morning: the officer walks to the place himself
  async morning(G, dd) {
    const d = G.S.day, r = dd.room; await G.room(r); tidy(G, r, true);
    if (r === "bank") { titles(G); hall(G, { morning: true }); mates(G, "boshqa"); G.mein(GATE[0], GATE[1], P); const a = put(G, "boshqa", -3.35, 6.75, -.75); a.host = 1; a.watch(G.me); const w = put(G, ["tad", "", "dehqon", "", "man3"][d] || "tad", -4.9, 7.1, .5, { tint: [.97, .98, 1.02] }); w.go(-2.7, 7.35, 1.0).then(() => { if (w.p.on) w.turn(-P2); }); }
    if (r === "dokon") { shopFolk(G, true); G.mein(-3.0, 4.75, P); }
    if (r === "sex") { workers(G); G.mein(-3.9, 7.15, P); const a = put(G, "biz", -2.35, 4.95, -.6); a.host = 1; a.watch(G.me); G.snd.saw(.7); }
    G.eye.follow(G.me); G.eye.now();
  },
  async open(G, dd) {
    const r = dd.room, U = G.U; let said = false; const host = r === "dokon" ? G.seller : G.extra.find((a) => a.host); G.tickers.add(() => { const m = G.me; if (said || !m || !host || !host.p.on || Math.hypot(m.x - host.x, m.z - host.z) > 3.4) return; said = true; host.watch(m); G.speak(host, UI.hello); U.say(["", "", ""], UI.hello, 3); });
    const [x, z, l] = r === "bank" ? [WAY[0], WAY[1], UI.toDesk] : r === "dokon" ? [BUY.x - .15, BUY.z, UI.toShop] : [-2.95, 5.75, UI.toHall]; await G.walkTo(x, z, { r: .85, label: l, goal: l }); G.tickers.clear(); U.say();
  },
  KIND: {},
};

// ---------------------------------------------------------------- people and places
/** a face for "boshqa": the officer of the other sex, whom the player did not choose */
const who = (G, t) => (t === "boshqa" ? C.heroes[G.S.ayol ? 0 : 1] : t);
const put = (G, t, x, z, h, o = {}) => { const a = G.person(who(G, t), { x, z, h, ...o }); G.extra.push(a); return a; };
/** the words on the screens before anything is shown */
const titles = (G) => { G.tv.title(G.t_(UI.idora)); G.htv.title(G.t_(UI.idora), G.t_(UI.tvAds).replace(/ \(.*/, "")); queue(G, 12); };
/** the queue on the screen over the windows */
const queue = (G, n) => G.led.show((x) => { G.led.head(G.t_(UI.led)); [["K", 0, 1], ["K", 1, 2], ["M", 5, 3]].forEach(([k, d, w], i) => { const y = 170 + i * 142; x.fillStyle = i % 2 ? "#e5ecf4" : "#ffffff"; x.fillRect(34, y - 62, 956, 128); x.fillStyle = "#1b3a63"; x.textAlign = "left"; x.textBaseline = "middle"; x.font = FONT(84, 800); x.fillText(`${k}-0${n + d}`, 84, y); x.fillStyle = "#d9742f"; x.fillText("→", 500, y); x.fillText(String(w), 800, y); }); });
/** everything from the scene before is put away; all: the people of the room too */
function tidy(G, room = "bank", all = false) {
  const gone = all || G.cur.name !== room; for (const a of [...G.cast.all]) if (a !== G.me && (gone || !a.staff)) a.remove(); if (gone) { G.mates = null; G.work = null; G.seller = null; } G.U.hush(); G.extra = []; G.th.clear(); G.th.gear.clear(); G.snd.murmur(0); G.snd.saw(0); G.tickers.clear(); if (G.D) G.D.tick = null; G.read(null); G.badge(null); if (G.cur.name !== room) G.enter(room); if (G.me) { G.me.extra = null; G.me.watch(null); G.me.p.still = "tur"; } G.U.goal(null);
}
/** the colleague at the next desk: the officer whom the player did not choose */
function mates(G, skip = "") { if (!G.mates) { const a = G.person(who(G, "boshqa")); a.kind = "boshqa"; a.staff = true; a.sit(MATE[0], true); a.p.every = 3; a.extra = typing(.80); G.mates = [a]; } for (const a of G.mates) a.p.on = a.kind !== skip; return G.mates; }
/** the hall: clerks at the two cash windows (the third, for advice, is the officer's own), visitors before them, people on the soft seats, somebody at the cash machine */
function hall(G, { free = [], skip = [], morning = false } = {}) {
  const low = G.q === "low"; [[0, "solf", "bobo"], [1, "sol", "opa2"]].forEach(([i, c, v]) => { if (free.includes(i)) return; const a = G.person(c); a.sit(CLERK[i], true); a.p.every = low ? 5 : 3; a.extra = typing(.82); G.extra.push(a); if (v && !morning && !skip.includes(v)) { const b = G.person(v, { tint: [.97, .97, 1] }); b.sit(VISIT[i], true); b.p.every = low ? 5 : 3; b.watch({ x: CLERK[i].x, y: 1.2, z: CLERK[i].z }); G.extra.push(b); } });
  [["ayol", 1], ["yigit3", 6], ["man3", 4]].forEach(([t, s], i) => { if (skip.includes(t) || (low && i > 1)) return; const a = G.person(t, { tint: [[.96, .98, 1.02], [1, 1, 1], [1.02, .98, .95]][i] }); a.sit(WAIT[s], true); a.p.every = low ? 6 : 4; G.extra.push(a); }); if (!skip.includes("yigit") && !low) { const a = put(G, "yigit", -6.95, ATM[0], -P2); a.extra = (q, p, b) => { q.reach("Right", V3(-.10, 1.10 + Math.sin(b.t * 5) * .012, .36), V3(-.8, -.8, -.2)); q.spin("Head", "x", .22); }; }
}
/** the shop: the seller behind the counter, buyers among the shelves */
function shopFolk(G, buyers = false) { if (!G.seller) { const a = (G.seller = G.person("sotuv", { x: SELL.x, z: SELL.z, h: SELL.h })); a.staff = true; } else { G.seller.p.on = true; G.seller.stand(true); G.seller.put(SELL.x, SELL.z, SELL.h); G.seller.path = null; G.seller.st = "idle"; G.seller.extra = null; } if (buyers) { put(G, "opa3", 1.92, 2.6, P2); put(G, "yigit2", -3.95, 1.75, -P2); if (G.q !== "low") put(G, "ayol", 3.85, 4.9, P2 - .1); } return G.seller; }

// ---- the furniture workshop: five people at work, nobody at the drill
const TEAM = [[0, "yigit3", ["quloqchin", "#d8452f"], "arra"], [1, "dehqon", ["shapka", "#2f4256"], "ushla"], [2, "yigit", ["quloqchin", "#e0a21c"], "stanok"], [4, "usta2", ["shapka", "#4a4e52"], "burov"], [5, "man4", ["niqob", "#f1f2ee"], "jilo"]];
const hands = (t, r, l) => { t.reach("Right", V3(...r), V3(-1, -.5, -.3)); t.reach("Left", V3(...l), V3(1, -.5, -.3)); }, bend = (t, v) => { t.spin("Spine01", "x", v * .5); t.spin("Spine", "x", v * .5); t.spin("Head", "x", v * .7); };
const JOB = {
  arra: (t, w) => { const k = Math.sin(w * .8) * .5 + .5; bend(t, .22 + k * .16); hands(t, [-.20, .93, .30 + k * .22], [.20, .93, .30 + k * .22]); }, ushla: (t, w) => { bend(t, .16); hands(t, [-.22, .92, .40 + Math.sin(w * .8) * .05], [.22, .92, .40 + Math.sin(w * .8) * .05]); }, stanok: (t, w) => { const k = Math.sin(w * .7); bend(t, .12); hands(t, [-.16 + k * .10, 1.02, .40], [.22 + k * .10, 1.02, .42]); },
  burov: (t, w) => { bend(t, .30); hands(t, [-.10 + Math.sin(w * 9) * .006, .98 + Math.sin(w * .9) * .03, .44], [.16, .92, .44]); }, jilo: (t, w) => { bend(t, .32); hands(t, [-.08 + Math.sin(w * 3.4) * .14, .95, .44 + Math.cos(w * 3.4) * .07], [.20, .93, .36]); },
};
function workers(G, hide = []) { G.th.gear.clear(); if (!G.work) G.work = TEAM.map(([i, t]) => { const w = WORK[i], a = G.person(t, { x: w.x, z: w.z, h: w.h }); a.staff = true; return a; }); G.work.forEach((a, n) => { const [i, , g, j] = TEAM[n], w = WORK[i]; a.p.on = !hide.includes(n); a.path = null; a.st = "idle"; a.p.walk(0); a.put(w.x, w.z, w.h); a.watch(null); a.speak(false); a.extra = (t, p, b) => JOB[j](t, b.t, b); G.th.gear.put(a, ...g); }); return G.work; }

/** a talk at the officer's desk: the guest comes in from the hall and sits down opposite */
async function atDesk(G, c, { quick = false } = {}) {
  const from = [CHAIR.x - .06, 1.27, CHAIR.z + .22], s = GUEST[1], us = c.who === "boshqa"; let a; await G.U.fade(() => { tidy(G); mates(G, us ? "boshqa" : ""); hall(G, { skip: [c.who] }); titles(G); unseen(G, CHAIR.x, CHAIR.z); if (us) { a = G.person(who(G, "boshqa")); a.sit({ ...MATE[0], h: .10 }, true); a.watch(point(from)); G.eye.eyes(from, [MATE[0].x, 1.16, MATE[0].z], 52, 0); return; } G.eye.eyes(from, [3.2, 1.12, 7.35], 56, 0); a = G.person(c.who, quick ? {} : { x: 1.95, z: 7.02, h: P2 }); if (quick) a.sit(s, true); a.watch(point(from)); if (c.docs || c.k === "bosqich") G.th.hold(G.th.o.papka, a, { side: "Left", off: [.02, .10, -.02], turn: upright }); });
  if (us) { seeHead(G, a, from, 40); return { a, from, out: async () => { a.speak(false); } }; }
  if (!quick) { await a.go(...s.out, 1.5); await a.sit(s); } if (c.docs || c.k === "bosqich") { const o = G.th.o.papka; G.th.hold(o, null); o.visible = true; o.position.set(5.36, .772, 7.98); o.rotation.set(0, P2 + .12, 0); G.snd.paper(); } seeHead(G, a, from, 42);
  return { a, from, out: async () => { a.speak(false); a.watch(null); a.extra = null; const w = a.stand(); G.sleep(.45).then(() => a.go(1.5, 7.05, 1.45)).then(() => { if (a.p.on) return a.go(-2.4, 8.9, 1.35); }).then(() => a.remove()); await w; } };
}
/** the committee's room: the manager at the head of the table, the player at its side */
async function atHead(G, c) {
  const s = TABLE[5], from = [s.x - .02, 1.27, s.z - .06]; let a; await G.U.fade(() => { tidy(G); mates(G); titles(G); hall(G, {}); unseen(G, s.x, s.z); a = G.person(c.who); a.sit(HEAD, true); a.watch(point(from)); G.eye.shot([2.75, 1.74, 3.70], [6.4, 1.05, 2.0], 60, 0); }); await G.sleep(1.4); seeHead(G, a, from, 44, 2.4); return { a, from, out: async () => { a.speak(false); } };
}
/** at the counter of the shop */
async function atTill(G, c) {
  const from = [BUY.x + .12, 1.60, BUY.z - .02]; let a; await G.U.fade(() => { tidy(G, "dokon"); a = shopFolk(G, true); unseen(G, BUY.x, BUY.z, BUY.h); a.watch(point(from)); G.eye.eyes(from, [SELL.x, 1.46, SELL.z], 46, 0); }); seeHead(G, a, from, 44, 0); return { a, from, out: async () => { a.speak(false); } };
}
/** the back room of the shop: the owner behind his table */
async function atOwner(G, c) {
  const from = [ASK.x + .04, 1.25, ASK.z + .06]; let a; await G.U.fade(() => { tidy(G, "dokon"); shopFolk(G); unseen(G, ASK.x, ASK.z); a = G.person(c.who); a.sit(OWNER, true); a.watch(point(from)); G.eye.eyes(from, [-.55, 1.0, -2.45], 54, 0); }); await G.sleep(.7); seeHead(G, a, from, 44, 2.2, .20); return { a, from, out: async () => { a.speak(false); } };
}
/** by the west wall of the workshop: a craftsman has put down his work and come over */
async function atCorner(G, c) {
  const from = [-4.98, 1.60, 5.98]; let a; await G.U.fade(() => { tidy(G, "sex"); workers(G, [3]); G.snd.saw(.35); unseen(G, -4.98, 5.98, -P2); a = G.person(c.who, { x: -6.28, z: 5.86, h: P2 }); G.th.gear.put(a, "shapka", "#4a4e52"); a.watch(point(from)); G.eye.eyes(from, [-6.28, 1.4, 5.86], 46, 0); }); seeHead(G, a, from, 44, 0); return { a, from, out: async () => { a.speak(false); } };
}
/** the debtor's home: he sits with a broken arm, his wife and child are in the room */
async function atHome(G, c) {
  await G.room("uy"); const from = [.72, 1.50, .95], s = { x: .98, z: -1.84, h: -.02, y: .47, out: [.98, -1.2] }; let a; await G.U.fade(() => { tidy(G, "uy"); unseen(G, .72, .95, P); a = G.person(c.who); a.sit(s, true); a.watch(point(from)); G.th.gips(a); a.extra = (t, p, b) => { t.reach("Left", V3(-.035, .775, .265), V3(.35, -1, -.30)); if (b.g < .05) t.spin("Head", "x", .05); }; const w = G.person("ayol2", { x: -.02, z: -.98, h: .52 }), k = G.person("bola", { x: -1.42, z: -.72, h: .95, k: .96 }); for (const q of [w, k]) q.watch(point(from)); G.extra.push(w, k); G.eye.shot([1.95, 1.62, 1.85], [.25, .98, -1.4], 60, 0); }, { title: c.name, text: c.by, sec: .8 }); await G.sleep(1.5); seeHead(G, a, from, 48, 2.6, .20); return { a, from, out: async () => { a.speak(false); } };
}
/** before the committee's television: somebody stands beside it */
async function meet(G, c) { const from = [4.30, 1.50, 2.42]; let a; await G.U.fade(() => { tidy(G); mates(G, "boshqa"); hall(G, {}); unseen(G, 4.76, 2.98); a = G.person(who(G, c.who), { x: 2.02, z: .62, h: P2 - .1 }); a.watch(point(from)); G.shotNow("tv"); }); return { a, from, wide: true, out: async () => { a.speak(false); } }; }
/** an ID card held out to the officer */
const CARD = (a) => { const k = a.p.height / 1.75; return { at: [-.10, 1.10 * k, .36], elbow: [-.8, -1, -.1], up: [.30, .80, .50], face: [0, .35, 1], along: .118, deep: .012 }; };
/** the last question of a situation: the decision itself (the task of its window, c.ask, is over) */
const settle = async (G, c, chips = []) => c.d[await G.decide({ ...c, ask: undefined }, "", chips)];
const PLACE = { k: atDesk, b: atHead, d: atTill, t: atOwner, x: atCorner, u: atHome };

// ---------------------------------------------------------------- numbers and what the screens show
const text = (x, s, a, y, w, size, col = "#22303f", al = "left", wt = 600) => { x.fillStyle = col; x.textAlign = al; x.textBaseline = "middle"; x.font = FONT(size, wt); x.fillText(s, a, y, w); };
const num = (v) => Math.round(v).toLocaleString("ru-RU").replace(/\u00a0/g, " "), dec = (G, v, n = 1) => v.toFixed(n).replace(".", G.U.li === 2 ? "." : ",").replace(/[.,]0$/, ""), mln = (G, v, n = 1) => `${dec(G, v, n)} ${G.t_(UI.mln)}`;
/** the monthly payment of an ordinary loan: sum, yearly rate, months */
export const annuity = (s, rate, n) => { const r = rate / 1200; return s * r / (1 - (1 + r) ** -n); };
const TVS = {
  /** the applications before the committee; pick: which are chosen, done: right or wrong is shown */
  ariza: (G, c, pick = new Set(), done = false) => G.tv.show((x) => { G.tv.head(G.t_(UI.tvCom), G.t_(UI.tvN)); [[UI.appl, 44, "left"], [UI.sumL, 520, "right"], [UI.cover, 740, "right"], [UI.histL, 984, "right"]].forEach(([t, a, l]) => text(x, G.t_(t), a, 108, 230, 21, "#5a6b7c", l, 600)); c.items.forEach((q, i) => { const y = 160 + i * 74, on = pick.has(i); x.fillStyle = on ? "#dcebdc" : i % 2 ? "#e7edf4" : "#ffffff"; x.fillRect(24, y - 33, 976, 68); if (done) { x.fillStyle = q.ok ? "#2f9a5c" : "#c0392b"; x.fillRect(24, y - 33, 9, 68); } text(x, G.t_(q.n), 44, y, 350, 29, "#1b2b3b", "left", 700); text(x, `${q.v} ${G.t_(UI.mln)}`, 520, y, 170, 29, "#1b3a63", "right", 800); text(x, `${dec(G, q.k, 2).replace(/0$/, "")}×`, 740, y, 130, 31, q.k >= 1.3 ? "#1f7a4a" : "#c0392b", "right", 800); text(x, G.t_(q.h), 984, y, 225, 24, "#40525f", "right", 600); }); }),
  /** three advertisements side by side; n: how many totals are known */
  reklama: (G, c, n = 0) => G.htv.show((x) => { G.htv.head(G.t_(UI.tvAds)); c.items.forEach((q, i) => { const a = 24 + i * 330; x.fillStyle = q.c; x.beginPath(); x.roundRect(a, 104, 316, 340, 18); x.fill(); x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = FONT(36, 800); wrap(x, G.t_(q.n), a + 158, 178, 288, 42); x.fillStyle = "rgba(255,255,255,.16)"; x.beginPath(); x.roundRect(a + 22, 262, 272, 74, 12); x.fill(); text(x, G.t_(q.t), a + 158, 300, 258, 27, "#fff", "center", 700); const on = n >= [1, 0, 2][i]; text(x, on ? num(q.j) : "?", a + 158, 392, 288, 44, on ? "#ffe49a" : "rgba(255,255,255,.55)", "center", 800); }); text(x, `${G.t_(UI.cash)}: ${num(c.naqd)} ${G.t_(UI.som)}`, 512, 502, 960, 36, "#1b3a63", "center", 800); }),
};
kinds(C.KIND, { PLACE, UI, meet, tv: TVS });

// ---------------------------------------------------------------- the reception: is this the person on the card?
/** a photograph for an ID card: the head against a plain grey background */
function photo(G, type) { const R = G.cur.group, bg = G.scene.background, on = [...G.cast.all].map((a) => [a, a.p.on]); R.visible = false; G.scene.background = new G.THREE.Color("#dde4e9"); for (const [a] of on) a.p.on = false; let u = ""; try { u = G.portrait(type, { at: [0, 6.6, 0] }); } finally { R.visible = true; G.scene.background = bg; for (const [a, v] of on) a.p.on = v; } return u; }
C.KIND.yuz = async (G, id, c) => {
  const { U, th } = G, I = c.items, eye = [RECEP.me[0] + .02, 1.60, RECEP.me[1]], look = point([eye[0], 1.5, eye[2]]), face = {}, got = []; let m; await G.sleep(0);
  await U.fade(() => { tidy(G); mates(G, "boshqa"); hall(G, { skip: I.map((x) => x.who) }); queue(G, 14); unseen(G, ...RECEP.me); for (const x of I) face[x.photo] ||= photo(G, x.photo); m = G.person(who(G, c.who), { x: -1.62, z: 6.42, h: .35 }); m.watch(look); G.eye.eyes(eye, [-2.05, 1.32, 6.75], 56, 0); });
  seeHead(G, m, eye, 46, 0); await G.tell(m, c.by, c.say, UI.start); m.watch(null); m.go(1.6, 6.95, 1.35).then(() => m.go(6.0, 6.55, 1.35)).then(() => m.remove()); G.snd.murmur(.35);
  const come = (x) => { const a = G.person(x.who, { x: GATE[0], z: GATE[1], h: P }); a.watch(look); return { a, there: a.go(RECEP.him[0], RECEP.him[1], 1.55, RECEP.him[2]) }; }; let next = come(I[0]);
  for (let i = 0; i < I.length; i++) {
    const x = I[i], { a, there } = next; G.eye.eyes(eye, [-3.3, 1.30, 8.15], 56, 2); await Promise.race([there, G.sleep(6)]); G.snd.beep(740); seeHead(G, a, eye, 40, 3.2, .16); grip(G, th.o.karta, a, CARD(a)); G.speak(a, x.t); await G.sleep(.5); next = i + 1 < I.length ? null : null;
    const html = `<div class="idk"><div class="idc"><small>${G.h_(UI.idc)}</small><img alt="" src="${face[x.photo]}"><div><i>${G.h_(UI.nameL)}</i><b>${G.esc(x.n)}</b><i>${G.h_(UI.tillL)}</i><b>${G.esc(x.till)}</b></div></div><div class="idf"><div><i>${G.h_(UI.app)}</i><b>${G.esc(x.form)}</b></div><div><i>${G.h_(UI.today)}</i><b>${G.esc(c.bugun)}</b></div></div></div>`;
    const v = await G.ask({ who: `${i + 1}/${I.length}`, text: x.t, html, opts: c.box, cols: 2 }), g = v === x.g; got.push(g); (g ? G.snd.good : G.snd.bad)(); a.extra = null; th.hold(th.o.karta, null); a.speak(false); await G.ask({ who: g ? UI.right1 : three((k) => `${UI.wrong1[k]} ${c.box[x.g][k]}`), text: x.r, opts: [UI.next] }); U.closeTalk(); G.spend(6); a.watch(null); const [ex, ez] = x.g === 0 ? [-2.2, 3.9] : [GATE[0], GATE[1]]; a.go(ex, ez, 1.35).then(() => a.remove()); if (i + 1 < I.length) next = come(I[i + 1]);
  }
  const n = I.length, ok = got.filter(Boolean).length, g = ok === n ? 1 : ok >= 3 && got[1] ? 0 : -1; score(G, g); G.eye.eyes(eye, [-4.4, 1.25, 6.4], 58, 2); await G.result(c, { g, r: c.r[g], d: c.d[g] }, [[three((k) => `${UI.checked[k]}: ${ok}/${n}`), ok < n ? "n" : ""]]);
};

// ---------------------------------------------------------------- the loan calculator: a sum and a term
C.KIND.kalk = async (G, id, c) => {
  const w = await PLACE[c.joy](G, c), { U } = G; await G.tell(w.a, c.by, c.say); G.snd.click(); let i = c.summa.indexOf(c.bosh[0]), j = c.muddat.indexOf(c.bosh[1]); const now = () => { const s = c.summa[i], n = c.muddat[j], p = annuity(s, c.stavka, n); return { s, n, p, y: (p + c.bor) / c.oy * 100, o: p * n - s }; };
  const row = (k, name, val, max) => `<label class="kr"><span>${G.h_(name)}</span><b data-o="${k}"></b><input type="range" data-r="${k}" min="0" max="${max}" step="1" value="${val}" aria-label="${G.h_(name)}"></label>`;
  const el = U.panel(`<div class="w">${G.h_(c.name)}</div><div class="s">${G.h_(c.ask)}</div><div class="kl">${row("s", UI.sumL, i, c.summa.length - 1)}${row("n", UI.termL, j, c.muddat.length - 1)}</div><div class="kn">${G.h_(UI.rateL)}</div><div class="ks"><div><small>${G.h_(UI.payL)}</small><b data-o="p"></b></div><div class="yk"><small>${G.h_(UI.loadL)}</small><b data-o="y"></b><i><u></u><s></s></i><small>${G.h_(UI.limit)}</small></div><div><small>${G.h_(UI.overL)}</small><b data-o="o"></b></div></div><div class="ik-bt"><button class="gold" data-v="ok">${G.h_(UI.show)}</button></div>`), out = (k) => el.querySelector(`[data-o="${k}"]`);
  const paint = () => { const q = now(); out("s").textContent = mln(G, q.s); out("n").textContent = `${q.n} ${G.t_(UI.mon)}`; out("p").textContent = mln(G, q.p, 2); out("y").textContent = `${Math.round(q.y)}%`; out("o").textContent = mln(G, q.o); const y = el.querySelector(".yk"); y.classList.toggle("x", q.y > 50); y.querySelector("u").style.width = Math.min(100, q.y) + "%"; }; paint();
  el.querySelectorAll("[data-r]").forEach((r) => { r.oninput = () => { if (r.dataset.r === "s") i = +r.value; else j = +r.value; G.snd.tick(); paint(); }; }); await press(el); G.snd.click(); U.closeTalk(); const q = now(), best = q.s === c.kerak && q.n === c.eng[1], g = best ? 1 : q.y <= 50 && q.s >= c.kerak - 4 ? 0 : -1; score(G, g); (g > 0 ? G.snd.good : g < 0 ? G.snd.bad : G.snd.click)(); await G.ask({ who: g > 0 ? UI.right1 : c.name, text: c.k1[g], opts: [UI.next] }); U.closeTalk(); G.spend(10); G.speak(w.a, c.by);
  const p = annuity(c.eng[0], c.stavka, c.eng[1]), d = await settle(G, c, [[three((k) => `${UI.payL[k]}: ${mln(G, p)}`), "o"], [three((k) => `${UI.loadL[k]}: ${Math.round((p + c.bor) / c.oy * 100)}%`), "o"], [three((k) => `${UI.sumT[k]}: ${mln(G, p * c.eng[1])}`), "o"]]); U.closeTalk(); if (d.g > 0) G.snd.print(); G.speak(w.a, d.r, d.g < 0 ? "sad" : ""); await G.sleep(.5); await G.result(c, d, [[three((k) => `${UI.loadL[k]}: ${Math.round(q.y)}%`), q.y > 50 ? "n" : ""]], { p: g < 0 ? -3 : g > 0 ? 2 : 0 }); await w.out();
};

// ---------------------------------------------------------------- something is wrong: find the warning signs
/** the telephone at the ear, and its screen turned to the officer */
const EAR = { at: [-.138, 1.03, .10], elbow: [-.6, -1, .6], up: [.06, .86, -.5], face: [1, 0, .12], head: -.10 }, SHOW = { at: [-.09, .86, .30], elbow: [-.8, -1, .1], up: [.35, .85, .35], face: [.1, .3, 1], deep: .02 };
C.KIND.sezgi = async (G, id, c) => {
  const w = await PLACE[c.joy](G, c), { U, th } = G, a = w.a, from = w.from, o = th.o, set = (q, x, y, z, ry, rx = -P2) => { q.visible = true; q.position.set(x, y, z); q.rotation.set(rx, ry, 0, "YXZ"); }; const hand = grip(G, o.tel, a, EAR); a.sadT = 1; a.how = "sad"; set(o.xat, 5.42, .7605, 8.02, P2 + .25); set(o.guvoh, 5.30, .7615, 8.30, P2 - .1); o.sumka.visible = true; o.sumka.position.set(4.02, 0, 8.86); o.sumka.rotation.set(0, P2 - .3, 0); G.snd.ring();
  const h = a.head(G.V(0, 0, 0)), LOOK = { tel: [beside(a, .02, 1.04, .84), beside(a, -.05, .93, .34), 34], yuz: [[h.x + .80, h.y + .17, h.z - .12], [h.x, h.y + .12, h.z], 30], qogoz: [[5.78, 1.10, 8.03], [5.40, .76, 8.02], 38], guvoh: [[5.62, 1.02, 8.32], [5.28, .76, 8.30], 34], sumka: [[4.92, .92, 9.15], [4.02, .20, 8.80], 40] }; await G.tell(a, c.by, c.say, UI.next, "sad"); a.speak(false, "sad"); a.sadT = 1; const seen = new Set(); let found = 0;
  while (found < c.need) {
    const el = U.panel(`<div class="w">${G.h_(c.name)}</div><div class="s">${G.h_(c.ask)}</div><div class="ch"><span class="${found ? "" : "i"}">${G.h_(UI.signs)}: ${found}/${c.need}</span></div><div class="ik-os sp">${c.spots.map((s, n) => `<button data-i="${n}" ${seen.has(n) ? "disabled" : ""}><i>${seen.has(n) ? (s.bad ? "!" : "✓") : n + 1}</i><span>${G.h_(s.n)}</span></button>`).join("")}</div>`), n = +await press(el), s = c.spots[n]; G.snd.click(); seen.add(n); const [p, l, f] = LOOK[s.at]; U.closeTalk(); if (s.at === "tel") hand.to(SHOW, .6); G.eye.shot(p, l, f, 2.6); await G.sleep(.7); if (s.bad) { found++; G.snd.beep(520); } else G.snd.tick(); G.spend(1); await G.ask({ who: s.bad ? UI.bad1 : UI.clean, text: s.t, opts: [UI.next] }); U.closeTalk(); if (s.at === "tel") hand.to(EAR, .7); seeHead(G, a, from, 42, 2.4);
  }
  const extra = seen.size - c.need; score(G, extra > 1 ? 0 : 1); G.snd.good(); const d = await settle(G, c, c.spots.filter((s) => s.bad).map((s) => [s.n, "n"])); U.closeTalk(); if (d.g > 0) { a.extra = null; th.hold(o.tel, null); set(o.tel, 5.34, .765, 7.72, -P2, -P2); G.snd.good(); } G.speak(a, d.r, d.g > 0 ? "" : "sad"); await G.sleep(.6); await G.result(c, d, extra ? [[three((k) => `${UI.extra[k]}: ${extra}`), extra > 1 ? "n" : "i"]] : []); for (const k of ["xat", "guvoh", "sumka", "tel"]) o[k].visible = false; await w.out();
};

// ---------------------------------------------------------------- the shop: how many people pay in half an hour?
C.KIND.savdo = async (G, id, c) => {
  const { U, th } = G; let a, f; await U.fade(() => { tidy(G, "dokon"); a = shopFolk(G); f = G.person(c.who, { x: -2.95, z: 3.35, h: -.70 }); unseen(G, -3.7, 4.35, .9); const eye = [-3.86, 1.62, 4.42]; f.watch(point(eye)); G.eye.eyes(eye, [-2.95, 1.45, 3.35], 50, 0); }); seeHead(G, f, [-3.86, 1.62, 4.42], 46, 0); await G.tell(f, c.by, c.say); await G.ask({ who: c.goal, text: c.how, opts: [UI.start] }); U.closeTalk(); f.watch(null); f.go(-4.1, 2.35, 1.2, P2); G.shot("kassa", 1.8); await G.sleep(.6);
  // half an hour in forty seconds: everybody who pays gets a bag
  let n = 0, t = 0, paid = 0, left = c.ravi.length; const T = 41, clock = () => { const q = Math.min(30, t / T * 30); return `10:${String(Math.floor(q)).padStart(2, "0")}`; }, el = U.panel(`<div class="w">${G.h_(c.goal)}</div><div class="sn"><b class="t">10:00</b><div class="cnt"><button data-q="m" aria-label="${G.h_(UI.minus)}">−</button><em>0</em><button data-q="p" aria-label="${G.h_(UI.plus)}">+</button></div></div>`), em = el.querySelector("em"), tm = el.querySelector(".t"), add = (k) => { n = Math.max(0, n + k); em.textContent = n; G.snd.click(); }; G.savdo = { add, get n() { return n; }, get paid() { return paid; } }; el.querySelectorAll("[data-q]").forEach((b) => { b.onclick = () => add(b.dataset.q === "p" ? 1 : -1); }); U.onKey = (e) => { if (["Space", "Enter", "Equal", "NumpadAdd"].includes(e.code) && !(e.target && e.target.dataset && e.target.dataset.q)) { if (!e.repeat) add(1); return true; } if (["Minus", "NumpadSubtract", "Backspace"].includes(e.code)) { add(-1); return true; } return false; }; G.snd.murmur(.3);
  const one = async ([type, buys], i) => { const b = G.person(type, { x: [-3.95, 1.9, -2.35, 1.1][i % 4], z: [1.55, 2.55, 1.35, 1.2][i % 4], h: 0 }); try { if (buys) { await b.go(BUY.x - .02, BUY.z, 1.6, BUY.h); a.watch(b); b.watch(a); a.extra = (q) => { q.reach("Right", V3(-.16, 1.02, .40), V3(-1, -.5, -.3)); }; await G.sleep(.75); G.snd.till(); paid++; th.pack(b); await G.sleep(.55); a.extra = null; b.watch(null); } else { await b.go(-2.95, 4.75, 1.45); b.watch(a); await G.sleep(.6); b.watch(null); } await b.go(-3.3, 6.9, 1.6); } finally { for (const k of ["x1", "x2", "x3"]) if (th.held.get(th.o[k])?.w === b) th.hold(th.o[k], null); b.remove(); left--; } };
  const tick = (dt) => { t += dt; tm.textContent = clock(); }; G.tickers.add(tick); for (let i = 0; i < c.ravi.length; i++) { one(c.ravi[i], i); await G.sleep(3.55); } while (left > 0) await G.sleep(.2); G.tickers.delete(tick); tm.textContent = "10:30"; U.onKey = null; delete G.savdo; await G.sleep(.4); G.snd.murmur(0); const off = Math.abs(n - c.son); score(G, off ? 0 : 1); (off ? G.snd.bad : G.snd.good)(); U.closeTalk(); a.watch(null); G.spend(30);
  await U.fade(() => { f.path = null; f.st = "idle"; f.p.walk(0); f.put(-2.85, 5.05, .39); unseen(G, -2.3, 6.35, P); f.watch({ x: -2.3, y: 1.6, z: 6.4 }); seeHead(G, f, [-2.3, 1.62, 6.45], 46, 0); });
  await G.ask({ who: off ? c.name : UI.right1, text: three((k) => `${UI.cnt[k]}: ${n}. ${UI.real[k]}: ${c.son}.`), opts: [UI.next] }); U.closeTalk(); const miss = await G.steps(c, c.steps, { cost: { p: -2 } }), d = await settle(G, c, [[c.steps[0].o[0].t, "o"], [c.steps[1].o[0].t, "o"]]); U.closeTalk(); G.speak(f, d.r, d.g < 0 ? "sad" : ""); await G.sleep(.5); await G.result(c, d, [[three((k) => `${UI.buyers[k]}: ${n}/${c.son}`), off ? "n" : ""], stepChip(UI, c, miss)], { p: off > 1 ? -3 : off || miss ? -1 : 2 });
};

// ---------------------------------------------------------------- a loan paid out in stages: what, and when?
C.KIND.bosqich = async (G, id, c) => {
  const w = await PLACE[c.joy](G, c), { U } = G, I = c.items, v = I.map(() => -1); await G.tell(w.a, c.by, c.say, UI.docs); G.snd.paper(); G.shot("stol", 2.6); for (;;) {
    const sum = I.reduce((s, x, i) => s + (v[i] === 2 || v[i] < 0 ? 0 : x.v), 0), all = v.every((k) => k >= 0), el = U.panel(`<div class="w">${G.h_(c.ask)}</div><div class="no">${G.h_(c.how)}</div><div class="bq">${I.map((x, i) => `<div><span><b>${G.h_(x.n)}</b><small>${mln(G, x.v)}</small></span><span class="tg">${c.box.map((b, k) => `<button data-i="${i * 3 + k}" aria-pressed="${v[i] === k}" class="k${k}">${G.h_(b)}</button>`).join("")}</span></div>`).join("")}</div><div class="bs"><small>${G.h_(UI.total)}</small><b>${mln(G, sum)}</b></div><div class="ik-bt"><button class="gold" data-v="ok" ${all ? "" : "disabled"}>${G.h_(UI.ready)}</button></div>`), k = await press(el); G.snd.click(); if (k === "ok") break; v[Math.floor(+k / 3)] = +k % 3;
  }
  const ok = I.filter((x, i) => v[i] === x.g).length, n = I.length, good = ok === n; score(G, good ? 1 : 0); (good ? G.snd.good : G.snd.bad)(); G.spend(15); seeHead(G, w.a, w.from, 42); await G.ask({ who: three((k) => `${UI.stage[k]}: ${ok}/${n}`), text: c.name, html: `<div class="les ${good ? "ok" : ok >= 3 ? "" : "no"}">${I.map((x, i) => `<b>${v[i] === x.g ? "✓" : "✗"} ${G.h_(x.n)}: ${G.h_(c.box[x.g])}</b>${G.h_(x.r)}<br>`).join("")}</div>`, opts: [UI.next] }); U.closeTalk();
  const d = await settle(G, c, [[three((k) => `${UI.total[k]}: 140 ${UI.mln[k]}`), "o"]]); U.closeTalk(); if (d.g > 0) G.snd.stamp(); G.speak(w.a, d.r, d.g < 0 ? "" : ""); await G.sleep(.5); await G.result(c, d, [[three((k) => `${UI.stage[k]}: ${ok}/${n}`), good ? "" : "n"]], { p: good ? 2 : ok >= 3 ? 0 : -3 }); await w.out();
};

// ---------------------------------------------------------------- the advice window: four people, half a minute each
C.KIND.oyna = async (G, id, c) => {
  const { U } = G, K = CLERK[2], v = VISIT[2], from = [K.x + .10, 1.26, K.z + .05], L = [], mark = [], line = (k) => [-1.10 + k * .06, 3.95 + k * .72]; await U.fade(() => { tidy(G); mates(G); hall(G, { free: [2], skip: c.qs.map((q) => q.who) }); queue(G, 16); unseen(G, K.x, K.z); c.qs.forEach((q, i) => { const [x, z] = line(i), a = G.person(q.who, i ? { x, z, h: P + .35 } : {}); if (!i) a.sit(v, true); else a.watch({ x: v.x, y: 1.3, z: 2.4 }); L.push(a); }); G.snd.murmur(.4); G.shotNow("navbat"); }, { title: c.name, text: UI.idora, sec: .7 });
  await G.ask({ who: c.name, text: c.say, opts: [UI.start] }); for (let i = 0; i < c.qs.length; i++) {
    const q = c.qs[i], a = L[i]; U.closeTalk(); if (i) { queue(G, 16 + i); G.snd.beep(740); G.snd.beep(990); await a.go(...v.out, 1.5); await a.sit(v); L.slice(i + 1).forEach((b, k) => b.go(...line(k + 1), .9, P + .35)); } a.watch(point(from)); seeHead(G, a, from, 40, i ? 3 : 2.6); await G.sleep(.35); G.speak(a, q.q);
    const k = await timed(G, q, c.sec, c.qs.map((_, n) => (n < i ? (mark[n] > 0 ? "o" : mark[n] < 0 ? "n" : "p") : n === i ? "c" : ""))), x = k < 0 ? null : q.o[k], g = x ? x.g : -1; mark.push(g); U.closeTalk(); a.speak(false); (g > 0 ? G.snd.good : g < 0 ? G.snd.bad : G.snd.click)(); await G.ask({ who: UI.answer, text: x ? x.t : UI.silent, note: x && q.src ? three((n) => q.src.map((s) => `${UI.src[n]}: ${SRC[s][n]}`).join(" · ")) : "", opts: [i < c.qs.length - 1 ? UI.nextQ : UI.next] }); U.closeTalk(); a.watch(null); a.stand(true); a.put(...v.out, P2); a.go(-4.6, 6.9, 1.35).then(() => a.remove()); G.spend(4);
  }
  const good = mark.filter((g) => g > 0).length, bad = mark.filter((g) => g < 0).length, n = mark.length, g = good >= n - 1 && !bad ? 1 : bad >= 2 || mark[0] < 0 ? -1 : 0; score(G, good === n ? 1 : 0); G.shot("navbat", 2.2); await G.sleep(.4); await G.result(c, { g, r: c.r[g], d: c.d[g] }, [[three((k) => `${UI.good3[k]}: ${good}/${n}`), good < n ? "n" : ""]]);
};

// ---------------------------------------------------------------- two years of payments: which months were late?
C.KIND.tarix = async (G, id, c) => {
  const w = await PLACE[c.joy](G, c), { U } = G, [y0, m0] = c.boshi, late = c.kun.map((v, i) => (v > c.chegara ? i : -1)).filter((i) => i >= 0), pick = new Set(), name = (i, k = G.U.li) => `${UI.months[k][(m0 + i) % 12]} ${y0 + Math.floor((m0 + i) / 12)}`; await G.tell(w.a, c.by, c.say, UI.hist); G.snd.paper(); G.shot("stol", 2.6);
  for (;;) { const el = U.panel(`<div class="w">${G.h_(UI.hist)}</div><div class="s">${G.h_(c.ask)}</div><div class="tx">${c.kun.map((v, i) => `<button data-i="${i}" aria-pressed="${pick.has(i)}" aria-label="${name(i)}: ${v}"><small>${UI.months[G.U.li][(m0 + i) % 12]} ${String(y0 + Math.floor((m0 + i) / 12)).slice(2)}</small><b>${v}</b></button>`).join("")}</div><div class="ik-bt"><button class="gold" data-v="ok" ${pick.size ? "" : "disabled"}>${G.h_(UI.ready)}</button></div>`), k = await press(el); G.snd.click(); if (k === "ok") break; if (pick.has(+k)) pick.delete(+k); else pick.add(+k); }
  const hit = late.filter((i) => pick.has(i)).length, no = [...pick].filter((i) => !late.includes(i)).length, good = hit === late.length && !no; (good ? G.snd.good : G.snd.bad)(); G.spend(10); await G.ask({ who: three((k) => `${UI.found[k]}: ${hit}/${late.length}${no ? ` · ${UI.falseM[k]}: ${no}` : ""}`), text: three((k) => `${UI.late[k]}: ${late.map((i) => `${name(i, k)} (${c.kun[i]})`).join(", ")}`), opts: [UI.next] }); U.closeTalk(); const miss = await G.steps(c, c.steps, { cost: { p: -2 } }); score(G, good && !miss ? 1 : 0); seeHead(G, w.a, w.from, 42); await G.tell(w.a, c.by, c.note);
  const d = await settle(G, c, [[three((k) => `${UI.late[k]}: ${late.length}/${c.kun.length}`), "o"], [c.steps[0].o[0].t, "o"]]); U.closeTalk(); if (d.g > 0) G.snd.stamp(); G.speak(w.a, d.r, d.g < 0 ? "" : ""); await G.sleep(.5); await G.result(c, d, [[three((k) => `${UI.found[k]}: ${hit}/${late.length}`), good ? "" : "n"]], { p: good ? 2 : -2 }); await w.out();
};

// ---------------------------------------------------------------- the workshop: five machines, five numbers
C.KIND.seriya = async (G, id, c) => {
  const { U, th } = G, I = c.items, got = I.map(() => null); let m, d; await U.fade(() => { tidy(G, "sex"); workers(G); G.snd.saw(.7); m = G.mein(-3.0, 5.15, P2); d = G.person(c.who, { x: -1.75, z: 5.30, h: -P2 }); d.watch(m); m.watch(d); th.plates.show(I.map((x) => x.b), G.t_(UI.plate)); G.eye.shot([-4.0, 1.72, 5.85], [-1.6, 1.2, 4.9], 54, 0); }); await G.tell(d, c.by, c.say); m.watch(null); d.go(2.6, 5.35, 1.3, -P2).then(() => d.watch(m)); let end; const done = new Promise((r) => { end = r; });
  const list = () => G.read([[UI.seen, `${got.filter((v) => v !== null).length}/${I.length}`]]), show = () => { const l = got.map((v, i) => (v === null ? i : -1)).filter((i) => i >= 0); G.spots = l.map((i) => ({ x: PLATE[i].see[0], z: PLATE[i].see[1], r: .75, label: UI.look1, fn: () => act(i) })); th.mark(l.map((i) => PLATE[i].see)); U.goal(c.goal, G.hhmm()); list(); };
  const act = async (i) => { G.control(false); G.snd.click(); const s = PLATE[i], x = I[i]; m.p.on = false; const t = G.narrow() && G.U.root.clientWidth < G.U.root.clientHeight ? 46 : 36; G.eye.shot(s.eye, s.p, t, 3.4); await G.sleep(.5); const v = await G.ask({ who: x.n, text: three((k) => `${UI.inC[k]}: ${x.a}`), opts: [UI.same, UI.diff] }), g = (v === 1) === !!x.r; got[i] = g; (g ? G.snd.good : G.snd.bad)(); if (x.r || !g) { await G.ask({ who: g ? UI.right1 : three((k) => `${UI.wrong1[k]} ${(x.r ? UI.diff : UI.same)[k]}`), text: three((k) => `${UI.inC[k]}: ${x.a}. ${UI.onM[k]}: ${x.b}. ${x.r ? x.r[k] : ""}`), opts: [UI.next] }); } U.closeTalk(); G.spend(4); m.p.on = true; if (got.every((q) => q !== null)) return end(); G.control(true); show(); };
  G.control(true); show(); await done; th.mark(null); G.spots = []; G.control(false); U.goal(null); G.read(null); const ok = got.filter(Boolean).length, n = I.length; score(G, ok === n ? 1 : 0); await U.fade(() => { G.snd.saw(.2); const e = [1.55, 1.62, 2.75]; unseen(G, e[0], e[2], P); d.path = null; d.st = "idle"; d.p.walk(0); d.put(1.75, 1.62, .1); d.watch(point(e)); seeHead(G, d, e, 48, 0); }); await G.tell(d, c.by, c.note, UI.next, "sad");
  const k = I.find((x) => x.r), x = await settle(G, c, [[three((q) => `${k.n[q]}: ${k.b}`), "o"], [three((q) => `38 ${UI.mln[q]}`), "o"]]); U.closeTalk(); if (x.g > 0) G.snd.stamp(); G.speak(d, x.r, x.g > 0 ? "" : "sad"); await G.sleep(.5); await G.result(c, x, [[three((q) => `${UI.machines[q]}: ${ok}/${n}`), ok < n ? "n" : ""]], { p: ok === n ? 1 : -3 });
};

// ---------------------------------------------------------------- the committee: one billion and five applications
C.KIND.qomita = async (G, id, c) => {
  const { U } = G, I = c.items, pick = new Set(), s = TABLE[4], from = [s.x + .04, 1.27, s.z - .06]; let a; await U.fade(() => { tidy(G); hall(G, { skip: ["ayol", "man3"] }); titles(G); unseen(G, s.x, s.z); a = G.person(c.who); a.sit(HEAD, true); a.watch(point(from)); [["boshqa", 1], ["man5", 2], ["ayol3", 5]].forEach(([t, i]) => { const b = G.person(who(G, t)); b.sit(TABLE[i], true); b.watch(a); G.extra.push(b); }); TVS.ariza(G, c); G.eye.shot([2.75, 1.78, 3.62], [6.2, 1.0, 1.9], 62, 0); }, { title: c.name, text: UI.idora, sec: .7 }); await G.sleep(1.2); seeHead(G, a, from, 46, 2.4); await G.tell(a, c.by, c.say); for (const b of [a, ...G.extra]) b.watch({ x: 1.4, y: 1.7, z: 2.05 }); G.shot("tv", 2.4);
  for (;;) { const sum = [...pick].reduce((q, i) => q + I[i].v, 0), over = sum > c.lim, el = U.panel(`<div class="w">${G.h_(c.ask)}</div><div class="qm">${I.map((x, i) => `<button data-i="${i}" aria-pressed="${pick.has(i)}"><span><b>${G.h_(x.n)}</b><small>${G.h_(UI.cover)}: ${dec(G, x.k, 2).replace(/0$/, "")}× · ${G.h_(x.h)}</small></span><em>${x.v} ${G.h_(UI.mln)}</em></button>`).join("")}</div><div class="lb ${over ? "x" : ""}"><small>${G.h_(over ? UI.over : UI.chosen)}: <b>${sum}</b> / ${c.lim} ${G.h_(UI.mln)}</small><i><u style="width:${Math.min(100, sum / c.lim * 100)}%"></u></i></div><div class="ik-bt"><button class="gold" data-v="ok" ${pick.size && !over ? "" : "disabled"}>${G.h_(UI.ready)}</button></div>`), k = await press(el); G.snd.click(); if (k === "ok") break; if (pick.has(+k)) pick.delete(+k); else pick.add(+k); TVS.ariza(G, c, pick); }
  U.closeTalk(); TVS.ariza(G, c, new Set(I.map((x, i) => (x.ok ? i : -1))), true); const ok = I.filter((x, i) => !!x.ok === pick.has(i)).length, n = I.length, risky = [...pick].some((i) => !I[i].ok); score(G, ok === n ? 1 : 0); (ok === n ? G.snd.good : G.snd.bad)(); await G.ask({ who: three((k) => `${UI.right[k]}: ${ok}/${n}`), text: c.name, html: `<div class="les ${ok === n ? "ok" : risky ? "no" : ""}">${I.map((x, i) => `<b>${!!x.ok === pick.has(i) ? "✓" : "✗"} ${G.h_(x.n)}</b>${G.h_(x.r)}<br>`).join("")}</div>`, opts: [UI.next] }); U.closeTalk(); G.spend(40); for (const b of G.extra) b.watch(a); a.watch(point(from)); seeHead(G, a, from, 44, 2.6); await G.tell(a, c.by, c.note);
  const d = await settle(G, c, [[three((k) => `${UI.chosen[k]}: 790/${c.lim} ${UI.mln[k]}`), "o"]]); U.closeTalk(); if (d.g > 0) G.snd.stamp(); G.speak(a, d.r); await G.sleep(.5); await G.result(c, d, [[three((k) => `${UI.right[k]}: ${ok}/${n}`), ok < n ? "n" : ""]], { p: ok === n ? 2 : risky ? -4 : -1 });
};

// ---------------------------------------------------------------- pupils: three advertisements for one telephone
C.KIND.taqqos = async (G, id, c) => {
  const { U } = G, L = [], S = { x: 1.0, y: 1.72, z: 3.12 }, me = { x: .52, y: 1.55, z: 4.35 }; let te, kid; await G.crew("oqituvchi-odam", "ShOqituvchi"); await U.fade(() => { tidy(G); mates(G); hall(G, { skip: ["yigit", "opa2", "ayol", "man3", "yigit3"] }); [["ob1", -1.05, 3.55, P2 - .1], ["qz2", -1.30, 2.95, P2], ["ob2", -1.95, 3.45, P2], ["qz1", -.95, 4.20, P2 + .2], ["ob3", -2.05, 4.05, P2], ["qz3", -2.55, 3.55, P2]].forEach(([t, x, z, h], i) => { if (G.q === "low" && i > 3) return; L.push(G.person(t, { x, z, h, k: .97 })); }); te = G.person("oqif", { x: -1.72, z: 4.62, h: 2.0 }); for (const a of [...L, te]) a.watch(me); kid = L[0]; G.extra.push(te, ...L); unseen(G, .52, 4.35, -2.2); TVS.reklama(G, c); G.shotNow("sinf"); }); G.snd.murmur(.25);
  await G.tell(te, c.by, c.say); for (const a of L) if (a !== kid) a.watch(kid); { const h = kid.head(G.V(0, 0, 0)); G.eye.shot([.35, 1.50, 3.62], [h.x, h.y - .10, h.z], 40, 2.6); } await G.tell(kid, c.kid, c.kidQ); for (const a of [...L, te]) a.watch(S); G.shot("ekran", 2.4); await G.sleep(.5); const miss = await G.steps(c, c.steps, { cost: { i: -2 }, on: async (n) => { TVS.reklama(G, c, n + 1); await G.sleep(.4); } }); score(G, miss ? 0 : 1); G.spend(30); for (const a of [...L, te]) a.watch(me); G.shot("sinf", 2.4); await G.sleep(.3);
  const d = await settle(G, c, c.items.map((x) => [three((k) => `${x.n[k]}: ${num(x.j)}`), "o"])); U.closeTalk(); G.speak(te, d.r); if (d.g > 0) G.speak(kid, d.r); await G.sleep(.4); await G.result(c, d, [stepChip(UI, c, miss)], miss > 1 ? { i: -2 } : {});
};

export async function start(host, opts = {}) { const G = await createWeek(host, opts, C); if (!G) return { exit() {} }; return G.begin(); }
if (typeof window !== "undefined") window.BankGame = { start };
