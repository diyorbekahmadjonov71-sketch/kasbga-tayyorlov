// 9-«B» sinfi: 26 o'quvchi, ularning o'rni va darsdagi holatlari (yozish, tinglash, o'ng yoki chap qo'l ko'tarish, sovuqda junjikish, pichirlash, telefon, mudrash, parta ostiga yashirinish), sinf diqqati, bo'r bilan yozish.
import { SEATS, BOARD } from "./shmaktab.js";
const P = Math.PI, P2 = P / 2;
/** name, model, colour of clothes, size; the first ten take part in the situations. Ismlar to'qima. */
export const KIDS = {
  malika: { n: ["Malika", "Малика", "Malika"], t: "qz1", k: .97 }, sardor: { n: ["Sardor", "Сардор", "Sardor"], t: "ob1", k: 1.0 }, bekzod: { n: ["Bekzod", "Бекзод", "Bekzod"], t: "ob2", k: .97 }, kamron: { n: ["Kamron", "Камрон", "Kamron"], t: "ob3", k: 1.02, tint: [.92, .95, 1.08] }, nodira: { n: ["Nodira", "Нодира", "Nodira"], t: "qz2", k: .95 }, diyora: { n: ["Diyora", "Диёра", "Diyora"], t: "qz3", k: .98 }, zilola: { n: ["Zilola", "Зилола", "Zilola"], t: "qz1", k: 1.0, tint: [.86, .92, 1.1] }, jahongir: { n: ["Jahongir", "Жахонгир", "Jahongir"], t: "ob3", k: .99 }, umida: { n: ["Umida", "Умида", "Umida"], t: "qz3", k: 1.0, tint: [1.06, .94, .98] }, aziz: { n: ["Aziz", "Азиз", "Aziz"], t: "ob2", k: 1.03, tint: [.88, .88, .92] },
};
/** where they sit on the first morning (number of the seat: row 0–4, column 0 by the window, side) */
const at = (r, c, s) => r * 6 + c * 2 + s, FIRST = { jahongir: at(0, 1, 0), umida: at(0, 1, 1), zilola: at(1, 0, 1), diyora: at(1, 0, 0), aziz: at(3, 2, 1), nodira: at(3, 0, 0), malika: at(4, 0, 1), sardor: at(4, 2, 1), bekzod: at(3, 1, 0), kamron: at(3, 1, 1) };
export const seatNo = at;
/** the numbers of one posture: right hand, left hand (ahead, up in the world, to the left), how far it leans, the head down and to the side, the turn of the body */
const S = {
  tingla: { r: [.38, .775, -.16], l: [.38, .775, .15], lean: .10, pit: 0, roll: 0, tw: 0 }, yoz: { r: [.44, .785, -.05], l: [.38, .775, .17], lean: .30, pit: .34, roll: .06, tw: 0 }, qol: { r: [.10, 2.1, -.20], l: [.40, .775, .12], lean: .04, pit: -.06, roll: 0, tw: 0 }, tel: { r: [.27, .60, -.07], l: [.27, .60, .06], lean: .24, pit: .52, roll: 0, tw: 0 },
  qolL: { r: [.40, .775, -.12], l: [.10, 2.1, .20], lean: .04, pit: -.06, roll: 0, tw: 0 }, sovuq: { r: [.150, .955, .045], l: [.175, .895, -.045], lean: .19, pit: .18, roll: 0, tw: 0 },
  uxla: { r: [.40, .79, .06], l: [.36, .79, -.04], lean: 1.02, pit: .30, roll: .30, tw: 0 }, pichirL: { r: [.36, .775, -.05], l: [.33, .775, .26], lean: .16, pit: .06, roll: -.10, tw: .55 }, pichirR: { r: [.33, .775, -.26], l: [.36, .775, .05], lean: .16, pit: .06, roll: .10, tw: -.55 }, oyla: { r: [.26, 1.02, -.05], l: [.38, .775, .14], lean: .20, pit: .04, roll: -.08, tw: 0 }, gapir: { r: [.42, .88, -.18], l: [.40, .80, .16], lean: .05, pit: -.02, roll: 0, tw: 0 }, xafa: { r: [.24, .62, -.08], l: [.24, .62, .07], lean: .26, pit: .46, roll: 0, tw: 0 },
};
export function createClass(G, { low = false } = {}) {
  const { V } = G, person = (t, o) => G.person(G.data.men[t] ? t : { ob1: "yigit", ob2: "bola", ob3: "yigit", qz1: "qiz", qz2: "qizcha", qz3: "qiz" }[t], o), kids = [], by = {}; let on = false, T = 0; const n = low ? 20 : 26;
  /** moves a point of the world to the person's own space */
  const own = (p, x, y, z) => { const dx = x - p.x, dz = z - p.z, s = Math.sin(p.h), k = Math.cos(p.h); return V((dx * k - dz * s) / p.k, (y - p.y) / p.k, (dx * s + dz * k) / p.k); };
  const flat = (s) => [...s.r, ...s.l, s.lean, s.pit, s.roll, s.tw], bend = { R: V(-.75, -.55, -.2), L: V(.75, -.55, -.2), U: V(-1, -.1, .2), W: V(1, -.1, .2), Q: V(-.55, -1, .10), Z: V(.55, -1, .10) };
  /** the posture of a sitting pupil; numbers slide from one state to the next, so nobody jumps */
  function sitting(t, p, a) {
    const c = a.now, st = a.state, w = a.t; if (c.length < 10) return; const lean = c[6]; for (const [b, q] of [["Spine02", .28], ["Spine01", .36], ["Spine", .36]]) { t.spin(b, "x", lean * q); if (c[9]) t.spin(b, "y", c[9] * q); } t.spin("neck", "x", c[7] * .4); t.spin("Head", "x", c[7] * .6); if (c[8]) t.spin("Head", "z", c[8]);
    const wr = st === "yoz" ? 1 : 0, px = Math.sin(w * 2.6 + a.no) * .035 * wr, py = Math.sin(w * 11 + a.no) * .006 * wr, s = Math.sin(p.h), k = Math.cos(p.h), pt = (f, y, l) => own(p, p.sx + s * f + k * l, y, p.sz + k * f - s * l); const tr = st === "sovuq" ? Math.sin(w * 26 + a.no * 2) * .0035 * (Math.sin(w * .9 + a.no) > -.2 ? 1 : 0) : 0; t.reach("Right", pt(c[0] + py, c[1] + tr, c[2] + px), st === "qol" ? bend.U : st === "sovuq" ? bend.Q : bend.R); t.reach("Left", pt(c[3], c[4] + tr, c[5]), st === "qolL" ? bend.W : st === "sovuq" ? bend.Z : bend.L); if (st === "qol" || st === "qolL") { const q = Math.sin(w * 2.1 + a.no) * .05; t.aim(st === "qol" ? "RightHand" : "LeftHand", -.05 + q, 1, .1); } else if (st === "sovuq") { t.aim("RightHand", .85, .30, -.45, .9); t.aim("LeftHand", -.85, .26, -.45, .9); } else if (st !== "tel" && st !== "xafa") { t.aim("RightHand", .25, -.12, 1, .8); t.aim("LeftHand", -.25, -.12, 1, .8); }
  }
  const DUCK = (t, p, a) => { const k = p.k, w = Math.sin(a.t * 6 + a.no) * .01; t.hip.set(0, .30 * k + w * .3, -.10 * k); t.aim("Hips", 0, 1, .75, 1); for (const [q, e] of [["Left", 1], ["Right", -1]]) { t.aim(q + "UpLeg", e * .16, -.62, .78, 1); t.aim(q + "Leg", e * .02, -.18, -1, 1); t.aim(q + "Foot", 0, -.3, -1, 1); } for (const [b, z] of [["Spine02", 1.5], ["Spine01", 1.9], ["Spine", 2.2]]) t.aim(b, 0, 1, z, 1); t.aim("neck", 0, .35, 1, 1); t.aim("Head", 0, .1, 1, 1); const h = t.pos("Head", V(0, 0, 0)); t.reach("Right", V(h.x - .10, h.y + .11 + w, h.z - .03), V(-1, .1, .6)); t.reach("Left", V(h.x + .10, h.y + .11 - w, h.z - .03), V(1, .1, .6)); };
  const put = (key, d, no) => { const a = person(d.t, { k: d.k, tint: d.tint }); a.key = key; a.n = d.n; a.now = flat(S.tingla); a.state = "tingla"; a.want = a.now.slice(); if (no >= 0) seat(a, no); a.p.every = low ? 4 : G.q === "high" ? 1 : 3; kids.push(a); by[key] = a; return a; };
  function seat(a, no, quick = true) { const s = SEATS[no]; a.no = no; a.home = s; a.p.sx = s.x; a.p.sz = s.z; a.extra = null; const r = a.sit(s, quick); a.extra = sitting; return r; }
  const K = {
    list: kids, by, own, get n() { return kids.length; }, S,
    /** places the class; map: { name: number of the seat } for the pupils who have their own places */
    fill(map = {}, { skip = [], keep = [] } = {}) { K.clear(); on = true; const used = new Set(keep); for (const k in KIDS) { const no = map[k] ?? FIRST[k]; used.add(no); if (!skip.includes(k)) put(k, KIDS[k], no); } const T6 = ["qz1", "ob1", "qz3", "ob2", "qz2", "ob3"], TN = [[1, 1, 1], [.9, .95, 1.06], [1.05, .96, .92], [.86, .9, .98]]; let i = 0; for (const no of [1, 7, 10, 5, 13, 16, 9, 22, 4, 19, 11, 15, 28, 6, 17, 21, 8, 26, 14, 23, 12, 25, 2, 20, 0, 3, 18, 24, 27, 29]) { if (kids.length >= n - skip.length) break; if (used.has(no)) continue; put("k" + i, { t: T6[(i * 5 + 1) % 6], k: .95 + (i * 7 % 5) * .018, tint: TN[(i * 3 + 1) % 4], n: null }, no); i++; } },
    clear() { for (const a of kids) a.remove(); kids.length = 0; for (const k in by) delete by[k]; on = false; },
    move(key, no, quick = true) { const a = by[key]; if (!a) return; a.trip = (a.trip || 0) + 1; return seat(a, no, quick); }, pose: sitting,
    /** a pupil who stands in front of the class */
    add(key, x, z, h) { const a = put(key, KIDS[key], -1); a.p.x = x; a.p.z = z; a.p.h = h; a.no = -1; a.p.every = 1; return a; }, up(key, x, z, h) { const a = by[key]; a.trip = (a.trip || 0) + 1; a.extra = null; a.home = null; if (a.st === "sit") a.stand(true); a.no = -1; a.put(x, z, h); a.path = null; a.st = "idle"; a.p.walk(0); a.p.every = 1; },
    /** walks to a free seat and sits down */
    async walk(key, no) { const a = by[key], s = SEATS[no]; a.extra = null; a.home = null; a.no = -1; const id = (a.trip = (a.trip || 0) + 1); if (a.st === "sit") a.stand(true); a.p.every = 1; if (await a.go(...s.out, 1.7) && a.trip === id) seat(a, no, false); },
    /** everybody under the desks, or back on the chairs */
    duck(v) { for (const a of kids) { if (!a.home) continue; a.p.every = v ? 2 : 1; if (v) { a.watch(null); a.st = "idle"; a.p.play("tur", .3); a.p.x = a.home.x - .03; a.p.z = a.home.z; a.p.y = 0; a.p.h = P2; a.sw = 0; a.extra = DUCK; } else { a.mode = null; seat(a, a.no); } } },
    /** state: tingla, yoz, qol, qolL, tel, uxla, pichirL, pichirR, oyla, gapir, xafa, sovuq */
    set(a, st, look) { if (typeof a === "string") a = by[a]; if (!a) return; a.state = st; a.want = flat(S[st]); if (look !== undefined) a.watch(look); else if (["yoz", "tel", "uxla", "xafa"].includes(st)) a.watch(null); a.p.every = 1; G.sleep(1.2).then(() => { a.p.every = st === "yoz" || st === "tingla" || st === "uxla" ? (low ? 4 : G.q === "high" ? 2 : 3) : low ? 2 : 1; }); },
    /** everybody writes or listens; o: whom or what they look at */
    all(st, o, part = 1) { kids.forEach((a, i) => { if (a.busy) return; if (part < 1 && (i * 7 % 10) / 10 >= part) K.set(a, st === "yoz" ? "tingla" : "yoz", st === "yoz" ? o : null); else K.set(a, st, st === "yoz" ? undefined : o); }); },
    /** the neighbour at the same desk */
    mate(a) { return kids.find((b) => b !== a && b.home && a.home && b.home.r === a.home.r && b.home.c === a.home.c); },
    /** where the teacher stands beside a pupil: in the nearest aisle or in front */
    side(a) { const s = a.home; return [s.x + .34, s.out[1]]; },
    step(dt) { if (!on) return; T += dt; const f = Math.min(1, dt * 4.2); for (const a of kids) { if (!a.want) continue; for (let i = 0; i < 10; i++) a.now[i] += (a.want[i] - a.now[i]) * f; } },
  };
  return K;
}
/** the teacher writes on the board: he walks along it, the hand follows the chalk */
export async function chalk(G, B, lines) {
  const me = G.me, { V, clamp, wrap } = G; me.mode = null; me.watch(null); me.p.play("tur"); const own = (x, y, z) => { const p = me.p, dx = x - p.x, dz = z - p.z, s = Math.sin(p.h), k = Math.cos(p.h); return V((dx * k - dz * s) / p.k, (y - p.y) / p.k, (dx * s + dz * k) / p.k); }, pt = () => [BOARD.x - .045, BOARD.y + (1 - B.pen.y) * BOARD.h + .02, BOARD.z0 + B.pen.x * BOARD.w];
  let arm = 0; const near = () => clamp(pt()[2] - .30, BOARD.z0 - .15, BOARD.z0 + BOARD.w - .1);
  me.extra = (t) => { if (arm < .02) return; const [x, y, z] = pt(), w = arm * arm * (3 - 2 * arm), h0 = t.pos("RightHand", V(0, 0, 0)), q = own(x - .07, y - .05, z); t.reach("Right", h0.lerp(q, w), V(-.6, -1, -.1)); if (w > .5) t.aim("RightHand", .05, .55, 1); const h = t.pos("Head", V(0, 0, 0)); t.spin("Head", "x", clamp(-(own(x, y, z).y - h.y) * .7, -.45, .3) * w); };
  /** far from the place he walks along the board, near it he faces it and lifts the hand */
  const f = (dt) => { const p = me.p, d = near() - p.z, far = Math.abs(d) > (arm > .5 ? .75 : .30), s = clamp(d * 3, -1.7, 1.7); arm = clamp(arm + (far ? -dt : dt) * 4, 0, 1); p.x += (3.92 - p.x) * Math.min(1, dt * 3); p.z += s * dt; p.walk(far ? Math.abs(s) : 0); p.h += wrap((far ? (d > 0 ? 0 : Math.PI) : P2 - clamp(s, -.5, .5) * .5) - p.h) * Math.min(1, dt * 7); const mv = B.step(dt); if (mv && G.snd.chalk) G.snd.chalk(); }; G.tickers.add(f);
  for (const l of lines) { [B.pen.x, B.pen.y] = l.line ? l.line[0] : [l.x, l.y - (l.z || .12) * .3]; for (let i = 0; i < 90 && (Math.abs(near() - me.p.z) > .16 || arm < .9); i++) await G.sleep(.05); if (l.line) await B.line(l.line, l); else await B.write(l.s, l.x, l.y, l.z, l); await G.sleep(.12); } await G.sleep(.2); G.tickers.delete(f); me.p.walk(0); me.extra = null;
}
