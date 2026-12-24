// Sudya: huquq sohasidagi yo'l — sudya yordamchisi (1-kun), advokat (2-kun), sudya (3–5-kunlar). Sud binosi shsud.js, vaziyatlar sddata.js, sddata2.js, uydagi kechqurun sdhome.js, papka, libos va boshqa narsalar sdnarsa.js. Kun tartibi, hisobot va kamera: shhafta.js, umumiy vaziyat turlari: kasbish.js.
import { createWeek, WUI } from "./shhafta.js";
import { UMATS, UZONES, UFREE, uzone, ulevel, JUDGE, CLERK, WEST, EAST, PUBLIC, STAND, OWN as DESKJ, GUESTX, OWND, VISIT, MATED, OWNA, GUESTA, CELL, POST, PEWY, DESKX, DESKD, DESKA, buildCourtHouse } from "./shsud.js";
import { drawCourtPics, hearings, createScreen } from "./shsdrasm.js";
import { F as FONT } from "./shvkrasm.js";
import { createSound } from "./shtovush.js";
import { createThings } from "./sdnarsa.js";
import { uniform } from "./chodam.js";
import { kinds, overlays, timed, press, stepChip, grip, palm, seeHead, unseen, score, typing, point, three, V3, P, P2 } from "./kasbish.js";
import { CASES as C1, SRC as S1 } from "./sddata.js";
import { CASES2, SRC2, DAYS, METERS, UI as WORDS } from "./sddata2.js";
import { HOME, FAMILY, HUI } from "./sdhome.js";
import KASB from "./kasb.css";
import KISH from "./kasbish.css";
import CSS from "./sud.css";

const UI = { ...WUI, ...WORDS }, CASES = { ...C1, ...CASES2 }, SRC = { ...S1, ...SRC2 };
/** the eyes of the judge on the bench, of the clerk below, of the advocate at his table; what the parties look at when they speak */
const EYE = [0, 1.60, 1.05], EYEK = [0, 1.24, 2.94], EYEA = [EAST[0].x - .42, 1.62, EAST[0].z], BENCH = { x: 0, y: 1.55, z: 1.06 };
const SHOT = {
  stolD: [[8.86, 1.52, 7.42], [8.20, .76, 7.46], 54], stolA: [[33.38, 1.52, -28.0], [32.68, .76, -27.98], 54], stolM: [[.10, 1.92, 1.20], [.34, 1.10, 2.16], 54],
  tv: [[2.30, 1.84, 6.42], [5, 1.99, 7.69], 38], tv_t: [[1.75, 1.82, 6.20], [5, 2.02, 7.70], 40],
  hukm: [[1.55, 1.98, 4.25], [.34, 1.80, 1.30], 34], hukm_t: [[1.15, 1.98, 4.4], [0, 1.78, 1.50], 44], keng: [[-4.35, 2.55, 10.7], [.7, 1.15, 3.1], 62], keng_t: [[-1.4, 2.35, 10.9], [.2, 1.25, 2.6], 60],
  kirish: [[-3.45, 2.05, 6.35], [2.5, 1.25, 1.25], 56], kirish_t: [[-2.1, 2.0, 6.4], [1.4, 1.35, 1.2], 58], telefon: [[6.95, 1.52, 3.05], [8.80, 1.17, 1.98], 40], telefon_t: [[6.7, 1.5, 3.0], [8.82, 1.18, 2.0], 44], xona: [[6.05, 1.62, 3.55], [8.75, 1.0, 1.95], 50], xona_t: [[6.0, 1.62, 3.2], [8.75, 1.02, 1.98], 46],
  nutq: [[1.15, 1.78, 2.86], [4.0, 1.38, 4.08], 46], nutq_t: [[1.35, 1.74, 2.9], [4.0, 1.36, 4.02], 44], qasam: [[-1.30, 1.80, 4.25], [-2.02, 1.62, 1.35], 40], qasam_t: [[-1.75, 1.80, 4.4], [-2.35, 1.60, 1.35], 48], ilgich: [[7.35, 1.62, 3.72], [5.75, 1.18, 3.40], 50], muqova: [[1.35, 1.92, 6.05], [-.95, 1.72, 1.35], 48], muqova_t: [[.62, 1.80, 5.4], [0, 1.88, 1.4], 52],
};
const sound = createSound(({ tone, wind, loop }) => ({ murmur: (v) => loop("shivir", v * .05, 620, .55), rise() { for (let i = 0; i < 7; i++) { wind(.20, .05, 420 + (i % 3) * 160, 1.2, { at: .04 + i * .07 + (i % 2) * .05, up: .05 }); tone(110 + i * 7, .06, .05, { at: .10 + i * .08 }); } }, key() { for (let i = 0; i < 5; i++) wind(.018, .05, 2400 + (i % 3) * 500, 2.5, { at: i * .085 }); }, stamp() { wind(.05, .12, 190, 1); tone(70, .09, .12); }, buzz() { for (const a of [0, .55]) tone(150, .34, .07, { type: "square", at: a }); }, rustle() { wind(.5, .06, 1300, .6, { up: .16, to: 700 }); } }));
const SUITS = ["yurist", "yuristf"], ROBES = ["sud", "sudf"];

const C = {
  id: "sudya", hook: "SDG", cls: "sd", css: KASB + KISH + CSS, UI, METERS, DAYS, CASES, SRC, HOME, FAMILY, HUI, SHOT, sound, main: ["q", "h", "i", "m"], start: { q: 60, h: 64, i: 56, m: 62, e: 50 /* energy: the engine restores it every evening; this game does not show it */ }, hujjat: "q", hisob: "m", heroes: SUITS, heroOf: (G) => (G.robe ? ROBES : SUITS)[G.S.ayol ? 1 : 0], homeLook: { son: ["bola", 1.09], girl: ["qizcha", .90] }, face: [1.6, 13.1, .25],
  people: { files: [["kasb-odam", "ShKasb"], ["idora-odam", "ShIdora"], ["savdo-odam", "ShSavdo"], ["sud-odam", "ShSud"]], looks: { file: ["kiyim-odam", "ShKiyim"], of: { yigit2: "yigit", yigit3: "yigit", man2: "man", man3: "man", man4: "man", man5: "man", usta2: "usta", opa2: "opa", opa3: "opa", qiz2: "qiz", ayol2: "ayol", ayol3: "ayol" } }, drop: ["ypxf"], paint: (data) => { data.men.soqchi = uniform(data, "ypx", [.075, .080, .095]); }, speed: { opa2: .95, opa3: .95, sud: 1.15, sudf: 1.15 }, noBag: true, max: 24, blobs: 190, women: ["ayol", "ayol2", "ayol3", "tadf", "opa2", "opa3", "qiz2", "bankf", "solf", "yuristf", "sudf"] },
  rooms: {
    sud: { file: ["sud-xona", "ShSudXona"], mats: UMATS, build: buildCourtHouse, zones: UZONES, free: UFREE, zone: uzone, level: ulevel, see: { z: "zxy", x: "xzd", d: "dyx", y: "yzd", a: "a", u: "u" }, lit: { z: [[-1, .75, .35], 1.15, 1.95], x: [[.1, .8, -1], 1.05, 1.9], d: [[1, .75, .1], 1.05, 1.95], y: [[.15, .8, 1], 1.05, 1.95], a: [[.05, .8, -1], 1.05, 1.95], u: [[.1, 1, -.5], .95, 1.8] },
      pics: async (X, tex, { hi }) => { const p = drawCourtPics(hi); for (const n of ["pol", "shift", "yog", "eshik", "parket", "kitob"]) p[n] = await tex(X[n]); for (const n of ["tashqi", "ficus"]) p[n] = await tex(X[n], false); p.S = createScreen(hi ? {} : { w: 768, h: 432 }); p.Y = createScreen({ w: 768, h: 432 }); p.tv = p.S.tex; p.yek = p.Y.tex; return p; } },
  },
  onRoom(R, G) { const T = (G.th ||= createThings(G)); T.cam = G.camera.position; T.pics(R.pics); G.tv = R.pics.S; G.yek = R.pics.Y; },
  init(G) { G.extra = []; G.H = {}; overlays(G); },
  mark: (l, G) => G.th.mark(l), step(dt, G) { if (G.th) G.th.step(dt, G.simT, G.cast.all); }, close(G) { G.badge(null); G.read(null); },
  cover(G) { G.robe = true; tidy(G); titles(G, 2); if (G.me) { G.me.remove(); G.me = null; } const m = G.mein(0, 1.50, 0); m.watch({ x: 1.0, y: 1.72, z: 6 }); crowd(G, 5); grip(G, G.th.o.papka, m, FOLDER); G.shotNow("muqova"); },

  // ---------------------------------------------------------------- the morning: three jobs, three doors
  async morning(G, dd) {
    const d = G.S.day; await G.room("sud"); G.robe = d > 2; tidy(G); titles(G, d); board(G, d); G.th.robe(d === 2); if (G.me && G.me.type !== G.hero()) { G.me.remove(); G.me = null; }
    if (d === 0) { G.mein(-3.0, 12.62, P2); const g = put(G, "soqchi", POST.x, POST.z + .02, P); g.watch(G.me); const a = put(G, "ayol3", 7.95, 8.72, -2.5); a.host = 1; a.watch(G.me); corridor(G); }
    if (d === 1) { G.mein(33.72, -26.52, -P2 - .12); G.th.lay("papka", DESKA.x + .02, .765, -27.42, P2 + .12); const a = put(G, "qiz2", 31.02, -27.35, P2 + .3); a.host = 1; a.watch(G.me); }
    if (d === 2) { G.mein(-1.0, 7.0, P); const u = put(G, who(G, "ustoz"), -1.15, 1.9 + 1.2, -2.2); u.host = 1; }
    if (d === 3) { G.mein(8.35, 3.45, -P2 - .15); const a = put(G, "ayol3", 5.78, 2.35, 1.2); a.host = 1; a.watch(G.me); }
    if (d === 4) { G.mein(7.05, 3.42, P2 + .14); G.th.lay("mob", DESKX.x + .20, .762, DESKX.z - .30, P2, -P2); const a = put(G, "ayol3", 8.05, 3.98, -2.1); a.host = 1; a.watch(G.me); }
    G.eye.follow(G.me); G.eye.now();
  },
  async open(G) {
    const U = G.U, d = G.S.day; if (d === 2) return first(G); let said = false; const host = G.extra.find((a) => a.host), hi = [UI.hello, UI.hello2, UI.hello3, UI.hello4, UI.hello5][d]; let ring = 0; const near = (dt) => { if (d === 4) { ring -= dt; if (ring < 0) { ring = 2.6; G.snd.ring(); } } const m = G.me; if (said || !m || !host || !host.p.on || Math.hypot(m.x - host.x, m.z - host.z) > (d ? 3.2 : 4.2)) return; said = true; host.watch(m); G.speak(host, hi); U.say(["", "", ""], hi, 3.4); }; G.tickers.add(near);
    const [x, z, l] = [[OWND.x - .1, 8.42, UI.toDesk], [30.6, -26.38, UI.toCell], null, [5.62, 1.10, UI.toBench], [8.86, 2.92, UI.toPhone]][d]; if (d === 1) { await G.walkTo(32.78, -26.80, { r: .8, label: UI.take, goal: UI.take }); G.snd.paper(); G.th.lay("papka", 0, 0, 0); grip(G, G.th.o.papka, G.me, FOLDER); } await G.walkTo(x, z, { r: .85, label: l, goal: l }); G.tickers.delete(near); U.say(); if (d === 1) { G.snd.door(); G.th.hold(G.th.o.papka, null); }
  },
  KIND: {},
};

// ---------------------------------------------------------------- people and places
/** yurist2: an advocate who is not the player; ustoz: the judge who taught him */
const who = (G, t) => (t === "yurist2" ? SUITS[G.S.ayol ? 0 : 1] : t === "ustoz" ? ROBES[G.S.ayol ? 0 : 1] : t);
const put = (G, t, x, z, h, o = {}) => { const a = G.person(who(G, t), { x, z, h, ...o }); G.extra.push(a); return a; };
const seat = (G, t, s, o = {}) => { const a = G.person(who(G, t), o); a.sit(s, true); a.home = s; G.extra.push(a); return a; };
const court = (G, d, eco = false) => (eco ? UI.court2 : UI.court[d]);
const titles = (G, d = G.S.day, c = null) => { if (G.tv) G.tv.title(G.t_(c ? c.name : court(G, d)), G.t_(c ? court(G, d, ECO.has(c.id)) : UI.sample)); };
const ECO = new Set(["penya", "kelishuv"]);
/** the screen in the corridor: today's hearings */
const LIST = [[["11:00", "bayon"]], [["14:00", "soroq"]], [["10:00", "ogri"], ["11:24", "jarima"], ["14:00", "yth"], ["15:00", "firib"], ["16:12", "pora"]], [["10:00", "ajrim"], ["11:30", "bola"], ["14:00", "tilxat"], ["15:00", "meros"], ["16:12", "ishdan"]], [["10:30", "ayvon"], ["14:00", "penya"], ["15:24", "kelishuv"]]];
const board = (G, d) => { if (G.yek) hearings(G.yek, `${G.t_(UI.today)} · ${G.t_(court(G, d))}`, LIST[d].map(([a, id]) => [a, G.t_(CASES[id].name), G.t_(UI.hall)]), 0, G.t_(UI.names0)); };
/** everything from the scene before is put away */
function tidy(G) { for (const a of [...G.cast.all]) if (a !== G.me) a.remove(); G.U.hush(); G.extra = []; G.H = {}; G.th.clear(); G.snd.murmur(0); G.tickers.clear(); if (G.D) G.D.tick = null; G.read(null); G.badge(null); if (G.cur.name !== "sud") G.enter("sud"); if (G.me) { G.me.extra = null; G.me.watch(null); G.me.path = null; } }
/** the public: place on the benches and who sits there */
const FOLK = [[5, "bobo"], [12, "opa3"], [6, "man2"], [16, "yigit2"], [3, "ota"], [18, "tadf"], [21, "dehqon"], [27, "qiz"], [14, "man3"]];
function crowd(G, n = 6, skip = []) { let k = 0; const m = G.q === "low" ? Math.min(n, 3) : n; for (const [i, t] of FOLK) { if (k >= m) break; if (skip.includes(t)) continue; const a = seat(G, t, PUBLIC[i]); a.watch(BENCH); a.p.every = G.q === "low" ? 5 : 3; a.folk = 1; k++; } G.snd.murmur(.10 + k * .02); }
/** people in the corridor: one waits on a bench, one reads the screen */
function corridor(G, near = true) { if (near) { const a = seat(G, "ota", PEWY[1]); a.watch({ x: 3.1, y: 1.8, z: 11.6 }); } if (G.q === "low") return; const b = put(G, "opa3", near ? 3.35 : 7.6, near ? 12.72 : 12.9, near ? P + .12 : .9); b.watch(near ? { x: 3.15, y: 1.8, z: 11.6 } : { x: 8.6, y: 1.5, z: 14.4 }); const c = seat(G, "man2", PEWY[4]); c.watch(b); const k = seat(G, "qiz", MATED); k.extra = typing(.80); }
const SIDE = { a: WEST[0], a2: WEST[1], b: EAST[0], b2: EAST[1] };
/** a hearing: the sides at their tables, the clerk below the bench, the public. judge: who sits on the bench (null: the player) */
function session(G, c, { judge = null, n = 6, clerk = true, title = true } = {}) {
  tidy(G); if (title) titles(G, G.S.day, c); const H = G.H, S = c.sides || SIDES[c.id] || {}; for (const k in SIDE) if (S[k]) { H[k] = seat(G, S[k], SIDE[k], S.k || {}); H[k].watch(BENCH); } if (S.w) { H.w = put(G, S.w, STAND.x, STAND.z, STAND.h); H.w.watch(BENCH); } if (clerk) { H.k = seat(G, "ayol3", CLERK); H.k.extra = typing(.82); H.k.p.every = 2; } if (judge) { H.j = seat(G, judge, JUDGE[0]); H.j.watch({ x: 0, y: 1.3, z: 5.5 }); } crowd(G, c.crowd ? n + 3 : n, Object.values(S)); return H;
}
/** who sits where when a case itself does not say it */
const SIDES = { bola: { a: "tadf", b: "man4" }, soroq: { a: "prok", b2: "yigit3", w: "usta2" }, nutq: { a: "prok", b2: "yigit3" }, bayon: { a: "biz", b: "ayol", w: "opa2" } };
/** the judge sees somebody: near ones wider, far ones narrower, so that a person always fills the same part of the picture */
const look = (G, a, sec = 2.4, from = EYE, k = 1) => { const y = (a.p.y || 0) + (a.st === "sit" ? a.fl + 1.16 * a.p.k - a.p.y : a.p.height * .90), d = Math.hypot(a.x - from[0], a.z - from[2]), f = 2 * Math.atan(.62 * k / d) * 180 / P; G.eye.eyes(from, [a.x, y - .10, a.z], G.clamp(f * 1.55, 18, 50), sec); };
/** gets up beside his table and turns to the bench */
const rise = (G, a, to = BENCH) => { if (!a) return; const sat = a.st === "sit"; if (sat) { a.extra = null; a.stand(); } a.watch(to); G.sleep(sat ? .72 : 0).then(() => { if (a.p.on && a.st === "idle") a.face(to, .6); }); };
const settle = (a) => { if (a && a.home && a.st !== "sit") { a.speak(false); a.sit(a.home); a.watch(BENCH); } };
/** the papers of the case lie before the judge */
const spread = (G) => { G.th.lay("qogoz", .20, 1.102, 2.10, P + .10); G.th.lay("papka", -.22, 1.113, 2.08, -.12); G.shot("stolM", 2.8); };
/** somebody has the floor: he stands, the others sit, the judge looks at him */
function floor(G, k, sec = 2.4) { const H = G.H; for (const q of ["a", "a2", "b", "b2"]) if (H[q] && q !== k) settle(H[q]); const a = H[k]; if (!a) return null; if (a.home) rise(G, a); look(G, a, sec); return a; }
/** everyone in the room rises, one a little later than another */
async function allRise(G, on = true) { G.snd.rise(); const l = G.cast.all; let i = 0; for (const a of [...l]) { if (a === G.me || a === G.H.j) continue; const w = .05 + (i++ * .37 % 1) * .55; G.sleep(w).then(() => { if (!a.p.on || G.cast.all.has(a) === false) return; if (on) { if (a.st === "sit") { a.extra = null; a.stand(); } a.watch(BENCH); } else if (a.home && a.st !== "sit") { a.sit(a.home); a.watch(BENCH); } }); } await G.sleep(1.0); }

/** the folder in one hand at the side of the body; the open judgment in both hands; a sheet given over; the phone at the ear */
const FOLDER = { at: [-.19, 1.02, .24], elbow: [-1, -1, -.2], up: [.72, .68, .12], face: [.1, .2, 1], along: .11, deep: .02 };
const READ = (t, p) => { const k = p.height / 1.75; for (const [n, e] of [["Right", -1], ["Left", 1]]) { t.reach(n, V3(e * .185, 1.12 * k, .28), V3(e, -.9, -.15)); palm(t, n, V3(-e * .34, .42, .84).normalize(), V3(-e * .25, .72, -.55).normalize()); } t.spin("Head", "x", .10); };
const ENV = { at: [-.13, 1.10, .40], elbow: [-1, -1, -.3], up: [.15, .35, 1], face: [.2, 1, -.2], along: .13, deep: .02 };
/** the open folder is held before the chest, its pages to the reader */
const reading = (G, m) => { m.extra = READ; G.th.hold(G.th.o.ochiq, m, { side: "both", off: [.105, .105, 0], turn: (o, w) => o.rotation.set(-.62, w.h + P, 0, "YXZ") }); };

const PLACE = {
  /** the assistants' room: a visitor sits at the desk */
  async d(G, c) { const from = [OWND.x - .06, 1.24, OWND.z]; let a; SHOT.stol = SHOT.stolD; await G.U.fade(() => { tidy(G); unseen(G, OWND.x, 8.45); a = seat(G, c.who, VISIT); a.watch(point(from)); if (G.q !== "low") { const m = seat(G, "ayol3", MATED); m.extra = typing(.80); m.p.every = 2; } G.th.lay("qogoz", DESKD.x - .02, .754, 7.62, P2 + .1); G.eye.shot([9.25, 1.72, 8.75], [7.2, 1.05, 7.3], 58, 0); }); await G.sleep(.9); seeHead(G, a, from, 44, 2.4, .16); return { a, from, out: async () => a.speak(false) }; },
  /** in the corridor: somebody has been waiting for the player */
  async y(G, c) { const from = [.55, 1.62, 12.78]; let a; await G.U.fade(() => { tidy(G); unseen(G, from[0], from[2], P2); corridor(G, false); a = put(G, c.who, 2.02, 12.55, -P2); a.watch(point(from)); const g = put(G, "soqchi", POST.x, POST.z + .02, P); g.watch({ x: -3.6, y: 1.5, z: 12.4 }); grip(G, G.th.o.konvert, a, ENV); seeHead(G, a, from, 46, 0); }); return { a, from, out: async () => { a.speak(false); a.watch(null); await G.sleep(.2); a.go(4.6, 12.6, 1.3).then(() => a.remove()); } }; },
  /** the advocate's office: the trainee has the file */
  async a(G, c) { const from = [OWNA.x - .06, 1.24, OWNA.z]; let a; SHOT.stol = SHOT.stolA; await G.U.fade(() => { tidy(G); unseen(G, OWNA.x, -26.9); a = seat(G, c.who, GUESTA[0]); a.watch(point(from)); G.th.lay("papka", DESKA.x - .05, .765, -27.72, P2 + .2); G.th.lay("qogoz", DESKA.x + .02, .754, -28.02, P2 - .1); G.eye.shot([33.9, 1.70, -26.6], [31.6, 1.05, -28.3], 58, 0); }); await G.sleep(.9); seeHead(G, a, from, 44, 2.4, .16); return { a, from, out: async () => a.speak(false) }; },
  /** the meeting room before the questioning: a table between the two */
  async u(G, c) { const from = [CELL.you.x, 1.22, CELL.you.z + .04]; let a; await G.U.fade(() => { tidy(G); unseen(G, 32.3, -57.5, P); a = seat(G, c.who, CELL.him); a.watch(point(from)); G.th.lay("qogoz", 31.72, .755, -58.10, .1); G.eye.shot([32.7, 1.72, -57.2], [31.5, 1.0, -58.7], 60, 0); }); await G.sleep(1.0); seeHead(G, a, from, 46, 2.6, .14); return { a, from, out: async () => a.speak(false) }; },
  /** the judge's own telephone; nobody is in the room */
  async t(G) { let m; await G.U.fade(() => { tidy(G); m = G.mein(DESKJ.x, 3.2, 0); m.sit(DESKJ, true); m.watch({ x: 6.6, y: 1.2, z: 2.4 }); const [h] = m.still("otir", ["Head"]); grip(G, G.th.o.mob, m, { ...EAR, at: [h.x - .088, h.y + .040, h.z + .062] }); G.shotNow("telefon"); G.snd.buzz(); }); return { a: null, from: [6.4, 1.5, 3.2], wide: true, after: async () => { G.th.hold(G.th.o.mob, null); m.extra = null; G.th.lay("mob", DESKX.x + .20, .762, DESKX.z - .30, P2, -P2); }, out: async () => {} }; },
};
const EAR = { elbow: [-.75, -1, .20], up: [.10, .90, -.12], face: [1, -.08, -.12], along: .070, deep: .016 };
/** the base kinds of kasbish.js serve the rooms with one visitor; a hearing (joy "m") has its own below */
const TVS = {};
kinds(C.KIND, { PLACE, UI, tv: TVS });
const base = { ...C.KIND };

// ---------------------------------------------------------------- how a hearing begins, how a judgment is given
/** the first hearing of the day: "All rise!", the judge comes in from his room and goes up to the bench */
async function enterCourt(G, c, line, { sit = true } = {}) {
  const { U } = G; let m; await U.fade(() => { G.robe = true; session(G, c, { n: 7 }); if (c.id === "ogri") { const w = seat(G, "opa2", PUBLIC[7]); w.watch(BENCH); } m = G.mein(4.75, 1.10, -P2); grip(G, G.th.o.papka, m, FOLDER); G.shotNow("kirish"); }); const k = G.H.k; if (k) { k.extra = null; k.stand(); G.speak(k, line); } U.say(KOT, line, 2.6); await allRise(G); const go = m.go(.05, 1.48, 1.25, 0); await Promise.race([go, G.sleep(9)]); if (Math.hypot(m.x, m.z - 1.48) > .3) m.put(0, 1.48, 0); m.watch({ x: 0, y: 1.4, z: 6 }); await G.sleep(.35); if (!sit) return m; await sitAll(G, m); }
async function sitAll(G, m) {
  const { U } = G, k = G.H.k; G.speak(m, UI.sitDown); U.say(["", "", ""], UI.sitDown, 1.8); allRise(G, false); G.th.hold(G.th.o.papka, null); m.extra = null; await Promise.race([m.sit(JUDGE[0]), G.sleep(3)]); await G.sleep(.5); U.say(); if (k && G.H.k === k) k.extra = typing(.82); unseen(G, 0, 1.48, 0);
}
const KOT = UI.mate;
/** a hearing that is already going on when the picture opens */
async function begin(G, c, o = {}) { await G.U.fade(() => { G.robe = true; session(G, c, o); unseen(G, 0, 1.48, 0); G.eye.eyes(EYE, [0, 1.05, 6.2], 58, 0); }, { title: o.head || (c.at ? court(G, G.S.day, ECO.has(c.id)) : "") }); await G.sleep(.5); }
/** the judge alone in his room before the judgment: nobody else may be there */
async function alone(G, c, chips = [], note = UI.alone) { const { U } = G; U.closeTalk(); let m; await U.fade(() => { tidy(G); m = G.mein(DESKJ.x, 3.2, 0); m.sit(DESKJ, true); m.watch({ x: DESKX.x + .1, y: .8, z: DESKX.z }); G.th.lay("papka", DESKX.x + .16, .768, DESKX.z + .02, P2); m.extra = (t, p, b) => { t.spin("Spine01", "x", .10); t.reach("Right", V3(-.15 + Math.sin(b.t * 1.3) * .03, .80, .42), V3(-1, -.6, -.2)); t.reach("Left", V3(.17, .80, .38), V3(1, -.6, -.2)); }; G.shotNow("xona"); }, { title: UI.toRoom2 }); await G.sleep(.3); const i = await G.decide(c, note, chips); U.closeTalk(); return c.d[i]; }
/** everyone stands while the judge reads it out */
async function announce(G, c, d, { fresh = false, chips = [], sums = {}, say = UI.rise2 } = {}) {
  const { U } = G; U.closeTalk(); let m; const pose = () => { m = G.mein(0, 1.49, 0); m.watch({ x: .2, y: 1.55, z: 6.4 }); reading(G, m); if (G.H.k) G.H.k.p.on = false; /* he stands right beside the camera */ G.shotNow("hukm"); };
  if (fresh) await U.fade(() => { session(G, c, { n: 7 }); if (G.H.k) { G.H.k.extra = null; } pose(); }); else { await U.fade(pose, { sec: .35 }); } for (const k of ["a", "a2", "b", "b2"]) if (G.H[k]) G.H[k].speak(false); U.say(KOT, say, 2.2); await allRise(G); await G.sleep(.5); U.say(); G.speak(m, d.r); await G.sleep(.35); await G.result(c, d, chips, sums); m.speak(false); G.th.hold(G.th.o.ochiq, null); m.extra = null;
}
/** chips of facts that the questions brought */
const facts = (F) => (F ? F.map(([t, h]) => [t, h ? "o" : "i"]) : []);
/** questions to the sides: whoever answers stands up. Gives { d, n, all } like the talk of the engine; go: what the last button says */
async function hear(G, c, { say, by, first = "a", dec = true, note = "" } = {}) {
  const { U } = G, Q = c.q || [], seen = new Set(), F = []; let line = say || G.by(c, "say"), name = by || c.by, sp = G.H[first]; if (sp) { floor(G, first); await G.sleep(.35); if (!say) G.speak(sp, line, c.mood || ""); } for (;;) {
    const el = U.panel(`<div class="w">${G.h_(name)}</div><div class="s">${G.h_(line)}</div>${F.length ? `<div class="ch">${F.map(([t, h]) => `<span class="${h ? "o" : "i"}">${G.h_(t)}</span>`).join("")}</div>` : ""}<div class="ik-os${Q.length > 3 ? " two" : ""}">${Q.map((x, i) => `<button data-i="${i}" ${seen.has(i) ? "disabled" : ""}><i>${seen.has(i) ? "✓" : i + 1}</i><span>${G.h_(x.q)}</span></button>`).join("")}</div><div class="ik-bt"><button class="gold" data-v="d">${G.h_(c.toDec || UI.toDec)}</button></div>`), v = await press(el); G.snd.click();
    if (v !== "d") { const x = Q[+v]; seen.add(+v); G.spend(1); if (x.c) F.push([x.c, x.key]); line = x.a; name = x.by || c.by; if (sp) sp.speak(false); sp = floor(G, x.who || first) || sp; G.speak(sp, line, x.how || ""); if (x.bad) { G.eff(x.bad); G.snd.bad(); } continue; }
    const keys = Q.filter((x) => x.key), n = Q.filter((x, i) => x.key && seen.has(i)).length, few = n < keys.length / 2; if (!dec) { if (few && !hear.warned) { hear.warned = 1; line = UI.sure; continue; } hear.warned = 0; if (sp) sp.speak(false); return { n, all: keys.length, few, F }; } const i = await G.decide(c, few ? UI.sure : note, facts(F), true); if (i < 0) continue; if (sp) sp.speak(false); return { i, d: c.d[i], n, all: keys.length, few, F };
  }
}
/** what the questions add to the result */
const asked = (F, d, x, s) => { if (F.few) { s.i = (s.i || 0) - 3; s.q = (s.q || 0) - 2; x.push([UI.miss, "n"]); } else if (d.g > 0 && F.n === F.all) { s.i = (s.i || 0) + 2; x.push([UI.full, ""]); } };

// ---------------------------------------------------------------- a hearing with questions, then a decision from the bench
C.KIND.suhbat = async (G, id, c) => { c.id = id; if (c.joy !== "m") return base.suhbat(G, id, c); if (c.at && id === DAYS[G.S.day].ev[0]) await enterCourt(G, c, UI.rise); else await begin(G, c); const F = await hear(G, c, { first: "a" }), x = [], s = {}; asked(F, F.d, x, s); G.spend(10); await announce(G, c, F.d, { chips: x, sums: s }); };

// ---------------------------------------------------------------- the papers of a case, looked through on the bench
C.KIND.hujjat = async (G, id, c) => {
  c.id = id; if (c.joy !== "m") return base.hujjat(G, id, c); const { U } = G, L = c.docs.flatMap((d) => d.f), pick = new Set(); if (id === DAYS[G.S.day].ev[0] || id === "ayvon") await enterCourt(G, c, UI.rise); else await begin(G, c); const a = floor(G, "a"); await G.sleep(.4); await G.tell(a, c.by, G.by(c, "say"), UI.docs); G.snd.paper(); spread(G); for (;;) {
    let n = 0; const el = U.panel(`<div class="w">${G.h_(c.name)}</div><div class="s">${G.h_(c.ask)}</div><div class="dcs">${c.docs.map((d) => `<div><h4>${G.h_(d.t)}</h4>${d.f.map((f) => { const i = n++; return `<button data-i="${i}" aria-pressed="${pick.has(i)}"><small>${G.h_(f[0])}</small><b>${G.h_(f[1])}</b><u>${pick.has(i) ? "✗" : ""}</u></button>`; }).join("")}</div>`).join("")}</div><div class="ik-bt"><button class="gold" data-v="ok" ${pick.size ? "" : "disabled"}>${G.h_(UI.ready)}</button></div>`), v = await press(el); G.snd.click(); if (v === "ok") break; const i = +v; if (pick.has(i)) pick.delete(i); else pick.add(i); }
  const bad = L.map((f, i) => (f[2] ? i : -1)).filter((i) => i >= 0), hit = bad.filter((i) => pick.has(i)).length, miss = [...pick].filter((i) => !L[i][2]).length, good = hit === bad.length && !miss; score(G, good ? 1 : 0); (good ? G.snd.good : G.snd.bad)(); G.spend(15); look(G, floor(G, "b") || a);
  await G.ask({ who: three((k) => `${UI.found[k]}: ${hit}/${bad.length}${miss ? ` · ${UI.falseM[k]}: ${miss}` : ""}`), text: c.name, html: `<div class="les ${good ? "ok" : "no"}">${bad.map((i) => `<b>${pick.has(i) ? "✓" : "✗"} ${G.h_(L[i][0])}: ${G.h_(L[i][1])}</b>${G.h_(L[i][2])}<br>`).join("")}</div>`, opts: [UI.next] });
  const i = await G.decide({ ...c, ask: undefined }, "", bad.map((k) => [three((q) => `${L[k][0][q]}: ${L[k][1][q]}`), "o"])); await announce(G, c, c.d[i], { sums: { q: good ? 2 : -2 } });
};

// ---------------------------------------------------------------- a sum on the big screen: metres, shares, penalties
C.KIND.hisob = async (G, id, c) => {
  c.id = id; const { U } = G, show = TVS[c.tv], crime = id === "yth"; await begin(G, c); const f = c.sides.w ? "w" : "a", a = floor(G, f); await G.sleep(.4); await G.tell(a, c.by, c.say); show(G, 0); G.shot("tv", 2.6); await G.sleep(.6); const miss = await G.steps(c, c.steps, { cost: { m: -2 }, on: async (n) => { show(G, n + 1); G.snd.click(); await G.sleep(.9); } }); score(G, miss ? 0 : 1); G.spend(20); show(G, 9);
  const b = floor(G, "b"); await G.sleep(.3); G.speak(b, c.note); await G.ask({ who: c.name, text: c.note, opts: [crime ? UI.toRoom : UI.next] }); U.closeTalk(); if (b) b.speak(false); const x = [stepChip(UI, c, miss)], s = miss > 1 ? { m: -2 } : {}; if (crime) { const d = await alone(G, c, [x[0]]); await announce(G, c, d, { fresh: true, chips: x, sums: s }); return; } const d = c.d[await G.decide(c, "", [x[0]])]; await announce(G, c, d, { chips: x, sums: s });
};

// ---------------------------------------------------------------- cards: each goes into one of the boxes. Gives how many were right the first time
async function sort(G, c, { items = c.items, box = c.box, ask = c.ask0, tag = UI.card, on = null } = {}) {
  const { U } = G, done = []; let ok = 0; for (let n = 0; n < items.length; n++) { const x = items[n]; if (on) on(n, x);
    const el = U.panel(`<div class="qn">${items.map((_, i) => `<i class="${done[i] === undefined ? (i === n ? "c" : "") : done[i] ? "o" : "n"}"></i>`).join("")}</div><div class="w">${G.h_(ask)}</div><div class="krt"><small>${G.h_(tag)} ${n + 1}/${items.length}</small><b>${G.h_(x.n)}</b></div><div class="qut n${box.length}">${box.map((b, i) => `<button data-i="${i}" class="b${box.length === 2 && i === 1 ? 2 : i}"><span>${G.h_(b)}</span></button>`).join("")}</div>`), v = +await press(el), g = v === x.b; done[n] = g; if (g) ok++; (g ? G.snd.good : G.snd.bad)(); G.spend(2); await G.ask({ who: three((k) => `${g ? "✓" : "✗"} ${box[x.b][k]}`), text: x.r, html: `<div class="krt s ${g ? "ok" : "no"}"><b>${G.h_(x.n)}</b></div>`, opts: [UI.next] }); }
  U.closeTalk(); const miss = items.length - ok; score(G, miss ? 0 : 1); return { ok, miss, chip: [three((k) => `${UI.sorted[k]}: ${ok}/${items.length}`), miss ? "n" : ""] };
}
C.KIND.saralash = async (G, id, c) => {
  c.id = id; const { U } = G; if (c.joy !== "m") { const w = await PLACE[c.joy](G, c); await G.tell(w.a, c.by, c.say); G.snd.paper(); G.shot("stol", 2.6); const S = await sort(G, c); seeHead(G, w.a, w.from, 44, 2.4, .16); const i = await G.decide(c, "", [S.chip]), d = c.d[i]; U.closeTalk(); G.speak(w.a, d.r, d.g < 0 ? "sad" : ""); await G.sleep(.4); await G.result(c, d, [S.chip], { q: S.miss ? (S.miss > 2 ? -3 : -1) : 2 }); return w.out(); }
  const crime = !!c.crowd; await begin(G, c); const a = floor(G, "a"); await G.sleep(.4); if (crime) G.snd.murmur(.6); await G.tell(a, c.by, c.say); settle(a); G.snd.paper(); spread(G); const S = await sort(G, c), s = { q: S.miss ? (S.miss > 2 ? -3 : -1) : 2 }; if (crime) { G.snd.murmur(.8); G.eye.eyes(EYE, [0, 1.0, 8.6], 50, 2.4); G.H.b && look(G, floor(G, "b"), 2.4); await G.sleep(1.2); G.snd.murmur(.2); const d = await alone(G, c, [S.chip]); await announce(G, c, d, { fresh: true, chips: [S.chip], sums: s }); if (d.g > 0) G.snd.murmur(.7); return; } floor(G, "b"); const d = c.d[await G.decide(c, "", [S.chip])]; await announce(G, c, d, { chips: [S.chip], sums: s });
};

// ---------------------------------------------------------------- the opening of a criminal hearing, step by step
C.KIND.tartib = async (G, id, c) => {
  c.id = id; const { U } = G; hear.warned = 0; const jm = await enterCourt(G, c, c.say, { sit: false }), w = G.extra.find((a) => a.type === "opa2"); G.shot("keng", 2.2);
  const on = async (n) => {
    if (n === 0) { G.speak(jm, c.steps[0].o[0].t); await G.sleep(1.4); await sitAll(G, jm); G.eye.eyes(EYE, [0, 1.0, 5.6], 54, 2.2); await G.sleep(.9); }
    if (n === 1) { const k = G.H.k; k.extra = null; rise(G, k); G.eye.eyes(EYE, [k.x, 1.42, k.z + .42], 40, 2.6); G.speak(k, UI.allHere); U.say(KOT, UI.allHere, 3); await G.sleep(2.4); U.say(); settle(k); k.extra = typing(.82); }
    if (n === 2) { look(G, w, 2.4, EYE, 1.2); w.stand(); await G.sleep(1.1); w.home = null; w.go(0, 11.0, 1.2).then(() => w.remove()); await G.sleep(2.2); }
    if (n === 3) { const b = floor(G, "b"); G.speak(b, UI.clear); U.say(["", "", ""], UI.clear, 2); await G.sleep(1.5); U.say(); }
    if (n === 4) { const a = floor(G, "a2"); G.speak(a, c.charge); await G.ask({ who: PROK, text: c.charge, opts: [UI.next] }); U.closeTalk(); a.speak(false); }
  };
  const miss = await G.steps(c, c.steps, { cost: { q: -1, m: -1 }, on }); score(G, miss ? 0 : 1); G.spend(10); const chip = [three((k) => `${UI.steps[k]}: ${Math.max(0, c.steps.length - miss)}/${c.steps.length}`), miss ? "n" : ""], F = await hear(G, { ...c, toDec: UI.toRoom }, { say: c.ask1, by: c.name, first: "b", dec: false }); const d = await alone(G, c, [chip, ...facts(F.F)]), x = [chip], s = {}; asked(F, d, x, s); await announce(G, c, d, { fresh: true, chips: x, sums: s });
};
const PROK = UI.prokBy;

// ---------------------------------------------------------------- the sentence: which article, what weighs, within what limits
C.KIND.jazo = async (G, id, c) => {
  c.id = id; const { U } = G; await begin(G, c); const a = floor(G, "a"); await G.sleep(.4); await G.tell(a, c.by, c.say); settle(a); G.eye.eyes(EYE, [G.H.b.x, 1.05, G.H.b.z + .4], 34, 2.6); const miss = await G.steps(c, c.steps, { cost: { q: -2 } }); floor(G, "b"); const S = await sort(G, c, { tag: UI.fact }); G.spend(15);
  const law = `<div class="qnl"><h4>${G.h_(UI.limits)}</h4><table class="csh">${c.law.map(([n, v]) => `<tr><td>${G.h_(n)}</td><td>${G.h_(v)}</td></tr>`).join("")}</table></div>`; look(G, G.H.b2, 2.6); await G.ask({ who: c.name, text: c.ask, html: law, opts: [UI.toRoom] }); U.closeTalk(); const d = await alone(G, c, [S.chip, ...c.law.map(([n, v]) => [three((k) => `${n[k]}: ${v[k]}`), "i"])]), x = [S.chip]; if (miss) x.push([UI.steps, "n"]); await announce(G, c, d, { fresh: true, chips: [S.chip], sums: { h: S.miss ? (S.miss > 2 ? -3 : -1) : 2, q: miss ? -1 : 1 } });
};

// ---------------------------------------------------------------- a child is heard in the judge's room, away from the parents
C.KIND.bola = async (G, id, c) => {
  c.id = id; const { U } = G, from = [DESKJ.x - .08, 1.26, DESKJ.z]; let a; hear.warned = 0; await U.fade(() => { G.robe = true; tidy(G); unseen(G, DESKJ.x, 3.1); a = seat(G, c.who, GUESTX[1]); a.watch(point(from)); const o = seat(G, "ayol", GUESTX[0]); o.watch(a); G.eye.shot([9.25, 1.75, 3.45], [6.9, .95, 2.2], 56, 0); }, { title: UI.toRoom3 }); await G.sleep(1.0); seeHead(G, a, from, 42, 2.6, .10); G.H = { a }; const Q = c.q, seen = new Set(), F = []; let line = c.say; G.speak(a, line); for (;;) {
    const el = U.panel(`<div class="w">${G.h_(c.by)}</div><div class="s">${G.h_(line)}</div>${F.length ? `<div class="ch">${F.map(([t, h]) => `<span class="${h ? "o" : "n"}">${G.h_(t)}</span>`).join("")}</div>` : ""}<div class="ik-os two">${Q.map((x, i) => `<button data-i="${i}" ${seen.has(i) ? "disabled" : ""}><i>${seen.has(i) ? "✓" : i + 1}</i><span>${G.h_(x.q)}</span></button>`).join("")}</div><div class="ik-bt"><button class="gold" data-v="d" ${seen.size ? "" : "disabled"}>${G.h_(c.toDec)}</button></div>`), v = await press(el); G.snd.click(); if (v === "d") break; const x = Q[+v]; seen.add(+v); G.spend(2); F.push([x.c, x.key]); line = x.a; a.speak(false); G.speak(a, line, x.how || ""); if (x.bad) { G.eff(x.bad); G.snd.bad(); } }
  const keys = Q.filter((x) => x.key).length, n = Q.filter((x, i) => x.key && seen.has(i)).length, hurt = Q.some((x, i) => x.bad && seen.has(i)); U.closeTalk(); a.speak(false); score(G, hurt || n < keys ? 0 : 1); await begin(G, c); floor(G, "b"); const miss = await G.steps(c, c.steps, { cost: { q: -2 }, on: async (k) => { floor(G, k ? "a" : "b"); await G.sleep(.3); } }); score(G, miss ? 0 : 1); const i = await G.decide(c, "", F.map(([t, h]) => [t, h ? "o" : "n"])), d = c.d[i], x = [stepChip(UI, c, miss)], s = {}; asked({ few: n < keys / 2, n, all: keys }, d, x, s); await announce(G, c, d, { chips: x, sums: s });
};

// ---------------------------------------------------------------- two companies at one table: an offer both can live with
export const offer = (rows, p) => p.reduce(([a, b], v, i) => [a + rows[i].o[v][1], b + rows[i].o[v][2]], [0, 0]);
C.KIND.kelishuv = async (G, id, c) => {
  c.id = id; const { U } = G; hear.warned = 0; await begin(G, c); const F = await hear(G, c, { first: "a", dec: false }), R = c.rows; let p = [0, 0, 0, 0], deal = false, t = 0, said = null; const OK = 60, pct = (v) => G.clamp(Math.round(v / OK * 100), 0, 100);
  for (const k of ["a", "b"]) rise(G, G.H[k]); look(G, G.H.a, 2.4); while (t < 4 && !deal) {
    const paint = () => U.panel(`<div class="w">${G.h_(c.name)} · ${G.h_(UI.tries)} ${t + 1}/4</div>${said ? `<div class="rzl">${said.map(([n, v, s]) => `<div class="${v >= OK ? "o" : ""}"><small>${G.h_(n)}</small><u><i style="width:${pct(v)}%"></i></u><b>${G.h_(s)}</b></div>`).join("")}</div>` : ""}<div class="klr">${R.map((r, i) => `<div><span>${G.h_(r.n)}</span><p>${r.o.map((o, j) => `<button data-i="${i}-${j}" aria-pressed="${p[i] === j}">${G.h_(o[0])}</button>`).join("")}</p></div>`).join("")}</div><div class="ik-bt">${t ? `<button data-v="no">${G.h_(UI.stop)}</button>` : ""}<button class="gold" data-v="ok">${G.h_(UI.offer)}</button></div>`);
    const v = await press(paint()); G.snd.click(); if (v === "no") break; if (v !== "ok") { const [i, j] = v.split("-").map(Number); p[i] = j; continue; } t++; G.spend(6); const [A, B] = offer(R, p), w = (x) => (x >= OK ? 2 : x >= 45 ? 1 : 0); said = [[c.by, A, c.react.a[w(A)]], [c.byB, B, c.react.b[w(B)]]]; deal = A >= OK && B >= OK; const k = A < B ? "a" : "b"; look(G, G.H[k], 2.8); G.speak(G.H[k], c.react[k][w(k === "a" ? A : B)], (k === "a" ? A : B) < 45 ? "sad" : ""); (deal ? G.snd.good : G.snd.bad)(); }
  score(G, deal ? 1 : 0); U.closeTalk(); await G.ask({ who: deal ? UI.deal : UI.noDeal, text: deal ? c.ask : c.askNo, html: said ? `<div class="rzl">${said.map(([n, v, s]) => `<div class="${v >= OK ? "o" : ""}"><small>${G.h_(n)}</small><u><i style="width:${pct(v)}%"></i></u><b>${G.h_(s)}</b></div>`).join("")}</div>` : "", opts: [UI.next] }); const chip = [three((k) => `${(deal ? UI.deal : UI.noDeal)[k]} (${t}/4)`), deal ? "" : "n"]; let d; if (deal) d = c.d[await G.decide(c, "", [chip])]; else { const o = await G.ask({ who: UI.decQ, text: c.askNo, chips: [chip], opts: [c.no[0].t, c.no[1].t] }); d = c.no[o]; } const x = [chip], s = {}; asked(F, d, x, s); await announce(G, c, d, { chips: x, sums: s });
};

// ---------------------------------------------------------------- ten minutes before the hearing: five places in the courtroom
const ZAL = { yozuv: { see: [-1.42, 3.72], eye: [-1.52, 1.52, 3.10], p: [-.62, .90, 3.86], f: 46 }, guvoh: { see: [1.72, 7.16], eye: [.95, 1.58, 6.05], p: [1.15, 1.02, 7.75], f: 50 }, tarjimon: { see: [3.55, 6.05], eye: [2.55, 1.52, 5.35], p: [4.42, 1.05, 4.0], f: 48 }, efir: { see: [.10, 8.75], eye: [.55, 1.56, 7.95], p: [-.95, 1.0, 9.75], f: 54 }, nevara: { see: [-.45, 7.95], eye: [.15, 1.52, 7.35], p: [-1.55, .92, 8.75], f: 48 } };
C.KIND.zal = async (G, id, c) => {
  const { U, th } = G, I = c.items, got = I.map(() => false); let miss = 0, m, o, end; const done = new Promise((r) => { end = r; }), L = {};
  await U.fade(() => { tidy(G); titles(G, 0, CASES.bayon); m = G.mein(.26, 8.30, P); o = put(G, "ustoz", -.18, 6.30, .22); o.watch(m); m.watch(o); th.rec(false); th.lay("yozgich", -.66, .753, 3.80, -2.45); th.lay("shtativ", -.62, 0, 9.18, P + .06); L.guvoh = seat(G, "opa2", PUBLIC[5]); L.tarjimon = seat(G, "ayol", EAST[0]); L.efir = seat(G, "yigit", PUBLIC[24]); L.buvi = seat(G, "opa", PUBLIC[13]); L.nevara = seat(G, "bola", PUBLIC[14]); L.biz = seat(G, "biz", WEST[0]); for (const k in L) L[k].watch(BENCH); L.nevara.watch(L.buvi); G.eye.shot([.66, 1.74, 9.65], [-.30, 1.36, 5.8], 52, 0); }, { title: c.name }); await G.tell(o, c.by, c.say); m.watch(null); o.watch(null); o.go(4.6, 1.10, 1.25).then(() => o.remove());
  /** what changes in the room when a place is put right */
  const FIX = { yozuv: () => { th.rec(true); G.snd.beep(1100); }, guvoh: () => { const a = L.guvoh; a.stand(); G.sleep(.7).then(() => a.go(0, 11.0, 1.15).then(() => a.remove())); }, tarjimon: () => { const a = put(G, "man5", 0, 11.0, P); a.go(EAST[1].x - .42, EAST[1].z, 1.5).then(() => { if (a.p.on) { a.sit(EAST[1]); a.watch(L.tarjimon); } }); L.tarjimon.watch(a); }, efir: () => { th.o.shtativ.visible = false; }, nevara: () => { const a = L.nevara; a.stand(); G.sleep(.7).then(() => a.go(0, 11.0, 1.3).then(() => a.remove())); } };
  const left = () => got.filter((v) => !v).length, show = () => { const l = I.map((x, i) => i).filter((i) => !got[i]); G.spots = l.map((i) => { const s = ZAL[I[i].id]; return { x: s.see[0], z: s.see[1], r: .75, label: three((k) => `${UI.look1[k]}: ${I[i].n[k]}`), fn: () => act(i, s) }; }); th.mark(l.map((i) => ZAL[I[i].id].see)); U.goal(c.goal, G.hhmm()); G.read([[UI.left10, `${left() * 2} ${G.t_(UI.min)}`, left() < 3], [UI.ready, `${5 - left()}/5`]]); };
  const act = async (i, s) => { G.control(false); G.snd.click(); const x = I[i], used = new Set(); m.p.on = false; G.eye.shot(s.eye, s.p, s.f, 3.2); await G.sleep(.5); const w = L[x.id]; if (w) { w.watch(point(s.eye)); G.speak(w, x.t); } let note = ""; for (;;) { const l = G.mix(x.o).filter((k) => !used.has(k)), k = l[await G.ask({ who: x.n, text: x.t, note, opts: l.map((q) => x.o[q].t) })], q = x.o[k]; if (q.g > 0) { G.snd.good(); await G.ask({ who: three((n) => `✓ ${x.n[n]}`), text: q.r, opts: [UI.next] }); break; } used.add(k); miss++; note = q.r; G.snd.bad(); G.spend(1); } U.closeTalk(); if (w) { w.speak(false); w.watch(BENCH); } got[i] = true; FIX[x.id](); G.spend(2); await G.sleep(.7); m.p.on = true; if (!left()) return end(); G.control(true); show(); };
  G.control(true); show(); await done; th.mark(null); G.spots = []; G.control(false); U.goal(null); G.read(null); const g = miss ? (miss > 2 ? 2 : 1) : 0, d = c.d[g]; score(G, miss ? 0 : 1);
  await U.fade(() => { for (const a of [...G.cast.all]) if (a.type === who(G, "ustoz")) a.remove(); const e = [-.55, 1.60, 8.35]; unseen(G, e[0], e[2], P); o = put(G, "ustoz", .1, 6.35, 0); o.watch(point(e)); seeHead(G, o, e, 46, 0); }); G.speak(o, d.r, d.g < 0 ? "sad" : ""); await G.sleep(.4); await G.result(c, d, [[three((k) => `${UI.places[k]}: ${Math.max(0, 5 - miss)}/5`), miss ? "n" : ""]]);
};

// ---------------------------------------------------------------- the record of the hearing: what was said, no more and no less
C.KIND.bayon = async (G, id, c) => {
  const { U } = G, dots = [], rows = []; let ok = 0; c.id = id; await U.fade(() => { G.robe = false; session(G, c, { judge: "ustoz", clerk: false, n: 6 }); unseen(G, CLERK.x, CLERK.z + .42, 0); G.shotNow("keng"); }, { title: c.name }); await G.sleep(1.5); const j = G.H.j; G.eye.eyes([.12, 1.60, 3.72], [0, 1.66, 1.06], 38, 2.2); await G.sleep(.6); await G.tell(j, c.sayBy, c.say, UI.start);
  for (let n = 0; n < c.lines.length; n++) { const x = c.lines[n], a = G.H[x.who || "w"]; if (x.who) rise(G, a); look(G, a, 2.4, EYEK, 1.1); G.speak(a, x.s, x.who ? "sad" : ""); G.snd.key(); const by = x.by || c.by; await G.ask({ who: by, text: x.s, opts: [UI.write] }); const v = await timed(G, { by: UI.write, q: three((k) => `«${x.s[k]}»`), o: x.o }, 34, dots), g = v >= 0 && x.o[v].g; dots.push(g ? "o" : "n"); rows.push([g, x.o.find((q) => q.g).t]); if (g) { ok++; G.snd.good(); G.snd.key(); } else { G.snd.bad(); await G.ask({ who: UI.exactT, text: x.o.find((q) => q.g).t, html: `<div class="les no">${G.h_(v < 0 ? UI.late : x.o[v].r)}</div>`, opts: [UI.next] }); } U.closeTalk(); a.speak(false); if (x.who) settle(a); G.spend(3); }
  score(G, ok === c.lines.length ? 1 : 0); G.snd.paper(); G.eye.eyes([-.1, 1.30, 3.02], [.05, .80, 3.84], 50, 2.4); await G.ask({ who: UI.record, text: three((k) => `${UI.exact[k]}: ${ok}/${c.lines.length}`), html: `<ol class="byn">${rows.map(([g, t]) => `<li class="${g ? "o" : "n"}">${G.h_(t)}</li>`).join("")}</ol>`, opts: [UI.next] }); U.closeTalk();
  let a; const from = [2.55, 1.62, 13.0]; await U.fade(() => { tidy(G); unseen(G, from[0], from[2], -P2); a = put(G, "biz", 1.05, 12.75, P2); a.watch(point(from)); corridor(G); seeHead(G, a, from, 46, 0); }); G.speak(a, c.ask); const d = c.d[await G.decide({ ...c, ask: UI.claim, askT: c.ask }, "", [])]; U.closeTalk(); G.speak(a, d.r, d.g < 0 ? "sad" : ""); await G.sleep(.4); const l = c.lines.length; await G.result(c, d, [[three((k) => `${UI.exact[k]}: ${ok}/${l}`), ok < l ? "n" : ""]], { q: ok === l ? 2 : ok < l - 1 ? -3 : -1 });
};

// ---------------------------------------------------------------- the advocate questions a witness
C.KIND.soroq = async (G, id, c) => {
  const { U } = G; c.id = id; let sure = 100, good = 0; const H0 = Math.atan2(EYEA[0] - STAND.x, EYEA[2] - STAND.z), read = () => G.read([[UI.doubt, `${sure}%`, sure < 60]]), F = []; await U.fade(() => { G.robe = false; session(G, c, { judge: "ustoz", n: 7 }); unseen(G, EYEA[0], EYEA[2], -P2 - .6); G.shotNow("keng"); }, { title: c.name }); await G.sleep(1.6); const w = G.H.w, j = G.H.j, p = G.H.a; w.turn(H0); w.watch(point(EYEA)); look(G, w, 2.4, EYEA, 1.1); await G.sleep(.6); await G.tell(w, c.by, c.say); G.speak(j, c.ask0); G.eye.eyes(EYEA, [0, 1.62, 1.1], 34, 2.6); await G.ask({ who: UI.judgeBy, text: c.ask0, opts: [UI.start] }); U.closeTalk(); j.speak(false); read();
  for (let n = 0; n < c.rounds.length; n++) { const R = c.rounds[n], o = G.mix(R); look(G, w, 2.6, EYEA, 1.1); const el = U.panel(`<div class="qn">${c.rounds.map((_, i) => `<i class="${i < n ? (F[i] > 0 ? "o" : F[i] < 0 ? "n" : "p") : i === n ? "c" : ""}"></i>`).join("")}</div><div class="w">${G.h_(UI.yourQ)}</div><div class="ik-os">${o.map((k, i) => `<button data-i="${k}"><i>${i + 1}</i><span>${G.h_(R[k].t)}</span></button>`).join("")}</div>`), x = R[+await press(el)]; G.snd.click(); F.push(x.g); G.spend(3);
    if (x.g > 0) { good++; sure -= 24; G.snd.good(); G.speak(w, x.a, "sad"); read(); await G.ask({ who: c.by, text: x.a, chips: [[three((k) => `${UI.heard[k]}: ${x.c[k]}`), "o"]], opts: [UI.next] }); w.speak(false); } else if (x.g === 0) { G.speak(w, x.a); await G.ask({ who: c.by, text: x.a, opts: [UI.next] }); w.speak(false); } else { const s = x.who === "p" ? p : j; if (s === p) { rise(G, p); look(G, p, 3, EYEA, 1.1); } else G.eye.eyes(EYEA, [0, 1.62, 1.1], 34, 3); G.snd.bad(); G.speak(s, x.a); G.eff({ h: -2 }); await G.ask({ who: s === p ? UI.prokBy : UI.judgeBy, text: x.a, opts: [UI.next] }); s.speak(false); if (s === p) settle(p); } U.closeTalk(); }
  score(G, good === 4 ? 1 : 0); look(G, w, 2.6, EYEA, 1.1); const chip = [three((k) => `${UI.good4[k]}: ${good}/4`), good < 4 ? "n" : ""], d = c.d[await G.decide(c, "", [chip])]; U.closeTalk(); G.read(null); G.speak(d.g > 0 ? w : j, d.r, d.g > 0 ? "sad" : ""); if (d.g <= 0) G.eye.eyes(EYEA, [0, 1.62, 1.1], 34, 3); await G.sleep(.4); await G.result(c, d, [chip], { q: good === 4 ? 2 : good < 2 ? -4 : -1 });
};

// ---------------------------------------------------------------- the closing speech for the defence, four parts
C.KIND.nutq = async (G, id, c) => {
  const { U } = G; c.id = id; let m, ear = 2, strong = 0; const bar = () => G.read([[UI.ear, "●".repeat(ear) + "○".repeat(4 - ear), ear < 2]]); await U.fade(() => { G.robe = false; session(G, c, { judge: "ustoz", n: 7 }); m = G.mein(EAST[0].x - .42, EAST[0].z, Math.atan2(-EAST[0].x + .42, 1.06 - EAST[0].z)); m.watch(BENCH); for (const a of G.cast.all) if (a !== m && a !== G.H.j) a.watch(m); G.eye.eyes(EYEA, [0, 1.64, 1.06], 32, 0); }, { title: c.name }); const j = G.H.j; j.watch(m); await G.sleep(.9); await G.tell(j, c.by, c.say); G.shot("nutq", 2.6); bar();
  for (let n = 0; n < c.parts.length; n++) { const X = c.parts[n], o = G.mix(X.o), v = o[await G.ask({ who: three((k) => `${n + 1}/${c.parts.length} · ${X.n[k]}`), text: UI.sayWhat, opts: o.map((i) => X.o[i].t) })], x = X.o[v]; U.closeTalk(); G.speak(m, x.t); U.say(["", "", ""], x.t, 4); if (x.g > 0) { strong++; ear = Math.min(4, ear + 1); } else ear = Math.max(0, ear - (x.g < 0 ? 2 : 1)); await G.sleep(1.9); bar(); U.say(); m.speak(false); if (x.g > 0) { G.snd.good(); continue; } G.snd.bad(); if (x.g < 0) { G.eye.eyes(EYEA, [0, 1.64, 1.06], 32, 3); G.speak(j, x.r); } await G.ask({ who: x.g < 0 ? UI.judgeBy : X.n, text: x.r, opts: [UI.next] }); U.closeTalk(); j.speak(false); G.shot("nutq", 3); G.spend(2); }
  score(G, strong === 4 ? 1 : 0); G.read(null); const d = c.d[strong === 4 ? 0 : strong >= 2 ? 1 : 2]; await U.fade(() => { j.home = null; j.stand(); j.put(0, 1.49, 0); reading(G, j); j.watch({ x: 2.4, y: 1.5, z: 5 }); if (G.H.k) G.H.k.p.on = false; G.shotNow("hukm"); }, { sec: .5 }); U.say(KOT, UI.rise2, 2.2); await allRise(G); U.say(); G.speak(j, d.r); await G.sleep(.4); await G.result(c, d, [[three((k) => `${UI.strong[k]}: ${strong}/4`), strong < 4 ? "n" : ""]]);
};

// ---------------------------------------------------------------- the third day begins with the oath and the robe
async function first(G) {
  const { U } = G; const u = G.extra.find((a) => a.host); await G.walkTo(-1.75, 3.0, { r: 1.0, label: UI.toFlag, goal: UI.toFlag }); let m; await U.fade(() => { tidy(G); titles(G, 2); G.tv.title(G.t_(UI.oathT), G.t_(UI.oathBy)); m = G.mein(-2.32, 1.46, .16); m.watch({ x: -1.5, y: 1.7, z: 5 }); const a = put(G, "ustoz", -.78, .98, -1.35), b = put(G, G.S.ayol ? "sudf" : "sud", .78, .98, -1.4); for (const q of [a, b]) q.watch(m); crowd(G, 6); for (const q of G.cast.all) if (q.folk) { q.stand(true); q.put(q.home.x, q.home.z - .42, P); } G.shotNow("qasam"); }, { title: UI.oathBy }); await G.sleep(.6); m.extra = HEART; await G.sleep(.5); m.speak(true); await G.ask({ who: UI.oathT, text: UI.oath, note: UI.oathN, opts: [UI.oathB] }); U.closeTalk(); m.speak(false); G.snd.good(); await G.sleep(.6); m.extra = null; G.eff({ h: 2, i: 2 });
  await U.fade(() => { tidy(G); titles(G, 2); G.th.robe(true); m = G.mein(8.35, 3.45, -P2 - .12); const a = put(G, "ayol3", 5.78, 2.35, 1.1); a.host = 1; a.watch(m); G.eye.follow(m); G.eye.now(); G.speak(a, UI.hello3); }); U.say(["", "", ""], UI.hello3, 3.2); await G.walkTo(6.15, 3.35, { r: .85, label: UI.toRobe, goal: UI.toRobe }); G.snd.rustle();
  await U.fade(() => { G.robe = true; G.me.remove(); G.me = null; G.th.robe(false); m = G.mein(6.05, 3.30, 1.1); m.watch({ x: 7.4, y: 1.6, z: 3.7 }); G.shotNow("ilgich"); }, { sec: .6 }); await G.sleep(1.7); m.watch(null); await G.walkTo(5.62, 1.10, { r: .8, label: UI.toBench, goal: UI.toBench }); G.snd.door();
}
/** the right hand on the heart */
const HEART = (t, p) => { const k = p.height / 1.75; t.reach("Right", V3(.055, 1.30 * k, .165), V3(-1, -.75, .25)); };

// ---------------------------------------------------------------- what the big screen shows
const text = (x, s, a, y, w, size, col = "#2b211a", al = "left", wt = 600) => { x.fillStyle = col; x.textAlign = al; x.textBaseline = "middle"; x.font = FONT(size, wt); x.fillText(s, a, y, w); }, num = (G, v, n = 1) => v.toFixed(n).replace(".", G.U.li === 2 ? "." : ",");
Object.assign(TVS, {
  /** two cars before a person forty metres away; n: how many sums are done */
  yth(G, n) { G.tv.show((x) => { G.tv.head(G.t_(UI.tvY), G.t_(UI.tvYn)); const k = 15.2, X = (m) => 62 + m * k; [[60, 16.7, 19.8, 108, "#2c7a57"], [80, 22.2, 35.3, 312, "#b23a2e"]].forEach(([v, r, b, y, col], i) => { const on = n >= (i ? 3 : 1), full = n >= (i ? 3 : 2); x.fillStyle = "#565d62"; x.fillRect(30, y, 964, 124); x.strokeStyle = "#e9e6dc"; x.lineWidth = 5; x.setLineDash([34, 26]); x.beginPath(); x.moveTo(30, y + 112); x.lineTo(994, y + 112); x.stroke(); x.setLineDash([]); if (on) { x.fillStyle = "#f0c24a"; x.fillRect(X(0), y + 54, r * k, 42); text(x, `${G.t_(UI.react)} ${num(G, r)}`, X(r / 2), y + 76, r * k - 10, 27, "#2b211a", "center", 700); } if (full) { x.fillStyle = col; x.fillRect(X(r), y + 54, b * k, 42); text(x, `${G.t_(UI.brake)} ${num(G, b)}`, X(r + b / 2), y + 76, b * k - 10, 27, "#fff", "center", 700); }
      x.fillStyle = i ? "#c9ced2" : "#dfe4e7"; x.beginPath(); x.roundRect(X(0) - 8, y + 16, 92, 30, 9); x.fill(); x.fillStyle = "#2f3a40"; x.beginPath(); x.roundRect(X(0) + 13, y + 4, 50, 18, 7); x.fill(); for (const w of [10, 66]) { x.beginPath(); x.arc(X(0) + w, y + 46, 9, 0, 7); x.fill(); } text(x, `${v} ${G.t_(UI.kmh)}`, 36, y + 154, 380, 40, "#2b211a", "left", 800); text(x, full ? `${num(G, r + b)} ${G.t_(UI.mt)}` : "?", 988, y + 154, 300, 46, col, "right", 800); });
    x.strokeStyle = "#8fc4ee"; x.lineWidth = 5; x.setLineDash([12, 10]); for (const y of [108, 312]) { x.beginPath(); x.moveTo(X(40), y); x.lineTo(X(40), y + 124); x.stroke(); } x.setLineDash([]); x.fillStyle = "#8fc4ee"; for (const y of [108, 312]) { x.beginPath(); x.arc(X(40), y + 13, 10, 0, 7); x.fill(); x.beginPath(); x.roundRect(X(40) - 10, y + 24, 20, 30, 7); x.fill(); } text(x, G.t_(UI.man40), X(40), 262, 330, 28, "#2f6ea6", "center", 700); }); },
  /** the house cut into the mother's half, her share and the son's */
  meros(G, n) { G.tv.show((x) => { G.tv.head(G.t_(UI.tvM), ""); const W = 944, u = W / 800, y = 118, h = 176, box = (a, w, c, s, t) => { x.fillStyle = c; x.beginPath(); x.roundRect(40 + a * u, y, w * u - 6, h, 12); x.fill(); text(x, s, 40 + (a + w / 2) * u, y + 66, w * u - 16, 46, "#fff", "center", 800); text(x, t, 40 + (a + w / 2) * u, y + 122, w * u - 14, 30, "#fff", "center", 600); }; const M = G.t_(UI.mln); if (n < 1) box(0, 800, "#8a7d6c", `800 ${M}`, "?"); else { box(0, 400, "#2c7a57", `400 ${M}`, `${G.t_(UI.mom)}: ${G.t_(UI.momH)}`); if (n < 3) box(400, 400, "#8a7d6c", `400 ${M}`, G.t_(UI.est)); else { box(400, 66.7, "#3f9b72", num(G, 66.7), G.t_(UI.mom)); box(466.7, 333.3, "#2f6ea6", `${num(G, 333.3)} ${M}`, G.t_(UI.sonS)); } } if (n === 2) for (let i = 0; i < 3; i++) { const a = 400 + i * 133.3; x.fillStyle = ["#3f9b72", "#2f6ea6", "#b5662a"][i]; x.beginPath(); x.roundRect(40 + a * u, y + h + 16, 133.3 * u - 6, 84, 9); x.fill(); text(x, num(G, 133.3), 40 + (a + 66.6) * u, y + h + 60, 140, 38, "#fff", "center", 800); } if (n >= 3) { text(x, `${G.t_(UI.mom)}: 400 + ${num(G, 66.7)} (${G.t_(UI.momS)}) = ${num(G, 466.7)} ${M}`, 40, 372, 944, 42, "#2c7a57", "left", 800); text(x, `${G.t_(UI.sonS)}: ${num(G, 333.3)} ${M}`, 40, 440, 944, 42, "#2f6ea6", "left", 800); } }); },
  /** the debt, the penalty as it grows, its limit and what was asked for */
  penya(G, n) { G.tv.show((x) => { G.tv.head(G.t_(UI.tvP), ""); const M = G.t_(UI.mln), u = 5.0, bar = (y, v, c, a, b) => { text(x, a, 40, y - 24, 700, 32, "#2b211a", "left", 700); x.fillStyle = "#e2ddd2"; x.fillRect(40, y, 944, 56); x.fillStyle = c; x.beginPath(); x.roundRect(40, y, Math.max(8, v * u), 56, 8); x.fill(); text(x, b, 40 + v * u + 18, y + 30, 400, 40, c, "left", 800); }; bar(136, 120, "#5a6a72", G.t_(UI.debt), `120 ${M}`); bar(256, n > 1 ? 21.6 : n > 0 ? .48 : .2, "#2c7a57", `${G.t_(UI.pen)}: ${G.t_(UI.days45)}`, n > 1 ? `${num(G, 21.6)} ${M}` : n > 0 ? `${num(G, .48, 2)} ${M} × 45` : "?"); bar(376, 60, "#b23a2e", G.t_(UI.asked), `60 ${M}`); if (n > 2) { x.strokeStyle = "#b23a2e"; x.lineWidth = 5; x.setLineDash([12, 9]); x.beginPath(); x.moveTo(40 + 60 * u, 240); x.lineTo(40 + 60 * u, 326); x.stroke(); x.setLineDash([]); text(x, G.t_(UI.cap), 40 + 60 * u + 16, 286, 560, 32, "#b23a2e", "left", 700); } text(x, `${G.t_(UI.fee)}: ${n > 3 ? `141,6 × 2% = 2,832 ${M}`.replace(/,/g, G.U.li === 2 ? "." : ",") : "?"}`, 40, 494, 944, 40, "#2b211a", "left", 800); }); },
});

function start(host, opts) { let api = null, gone = false; createWeek(host, opts, C).then(async (G) => { if (!G) return; if (gone) return G.exit(); api = G; if (!opts.hold) await G.begin(); }).catch((e) => { console.error(e); if (opts.onExit) opts.onExit(); }); return { exit() { gone = true; if (api) api.exit(); } }; }
window.SudyaGame = { start };
