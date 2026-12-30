// Hokim: 5 yil — game engine. Runs the ink story (inkle) on top of the three.js district.
import { Story } from "inkjs";
import STORY from "../build/story.json";
import { createTil } from "./til.js"; import TEXTS from "../build/storytil.json"; import WORDS from "./htil.js";
import { letGo } from "./yop.js"; import { kitKept } from "./kit.js"; import { carsKept } from "./hkmashina.js"; import { lampKept } from "./shchiroq.js"; import { fayllar, bigNow, bigLater } from "./yukla.js"; import { peopleKept } from "./people.js"; import { malibuKept } from "./hkmalibu.js";
import CSS from "./style.css";
import { createWorld, townFiles } from "./world.js";
import { createOffice, DOC_KIND } from "./office.js";
import { createVoice, voiceParams } from "./voice.js";
import { GROUPS, CHARS, CARDS, PLAN, STAJ, SEASONS, BUDGET_YEAR, ENDINGS, FOLLOW, HOT, MUST } from "./data.js";
import { createHome } from "./home.js";
import { createRoom } from "./shxona.js";
import * as HKODAM from "./hkodam.js";
import { createStart } from "./boshoyna.js";
import { createPause, PZ, pwait, later as inTime } from "./pauza.js";
import { warm, rehearse } from "./isit.js";
import { MORE, MORE_FOLLOW, MORE_MUST, templateSpots, mustTemplates } from "./hot.js";
import { siteFor, parkFor, homeSite } from "./map.js";
const ALLHOT = [...HOT, ...MORE, ...templateSpots()], ALLFOL = { ...FOLLOW, ...MORE_FOLLOW }, ALLMUST = [...MUST, ...MORE_MUST], MUSTT = mustTemplates();
// a month later the hokim comes back to check an order: what people say when it was done and when it was not
const NZ_OK = ["Hokim, siz bergan topshiriq bajarildi. O'zingiz ko'ring: odamlar rozi.", "Bir oyda ish bitdi. Mas'ullar ikki marta kelib tekshirib ketishdi, rahmat.", "Hammasi joyida. Avval ishonmagandik, lekin bu safar so'z ustidan chiqishdi."];
const NZ_NO = ["Bir oy o'tdi, hech narsa o'zgarmadi. Mas'ullar «mablag' yo'q» deyapti.", "Ishni boshlashdi-yu, yarmida tashlab ketishdi. Yana o'sha ahvol.", "Topshiriq qog'ozda qoldi. Bir marta ham hech kim kelmadi."];
const short = (t, n = 70) => t.length > n ? t.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : t;
import { mandYear } from "./sim.js";
import { OY, seasonOfMonth, freshLife, freshEcon, freshDisc, lifeMonth, econMonth, netWorth, bet, trade, buyKomir, komirPrice, komirNeed, winterForecast, goodForecast, goodPrice, GOODS, OMBOR_CAP, SEV_T, taxPlan, taxExpected, fault, discRelief, auditRisk, SANCTION, ASSETS, SALARY, mulberry } from "./sim.js";

const KEY = "kasb-hokim-v2";
const VWHO = { v_chiroq: "raano", v_navbat: "dilnoza", v_migrant: "sardor", v_fermer_kanal: "qodir", v_pensiya: "tolqin", v_tekshiruv: "malika", v_sovga: "bahrom", v_rampa: "bahodir", v_gaz_ballon: "muqaddas", v_qarindosh: "jamshid", v_yoshlar_it: "zarina", v_qurilish_nizo: "ravshan", v_ayol_himoya: "saodat", v_avtobus: "talabalar", v_jurnalist: "madina", v_itlar: "otaona", v_sovuq_uy: "hamida", v_talaba: "ulugbek", v_fermer_urug: "qodir", v_direktor: "gulnora", v_park_ota_ona: "otaona", v_madina: "madina", v_startap: "otabek", v_suv_navbat: "qodir", v_tomorqa: "zulfiya", v_xursand: "raano", v_qaytgan_qiz: "nilufar", v_keksa_internet: "abdurahmon", v_fermer_tomchi: "qodir", v_nogiron_bola: "shahnoza", k_kompyuter: "kompyuterchi", o_orinbosar2: "akmal", l_bozor: "farrux", s_aquapark: "kamola", s_muz: "kamola", k_avtopark: "diler", k_tender_maktab: "davron", l_lunapark: "davron", t_maktab_avtobus: "gulnora", s_kech_hamid: "hamid", s_kech_hamid2: "hamid", s_kech_xodimlar: "jahongir", b_kamomad: "ilhom", l_oybarchin: "kamola" };
const KIND = { uy: "Uyda", ziyofat: "Ziyofat", qabul: "Fuqarolar qabuli", masala: "Asosiy masala", inqiroz: "Inqiroz", qongiroq: "Qo'ng'iroq", oila: "Shaxsiy hayot", kengash: "Kengash", kechki: "Kechki soat", kirish: "Boshlanish", yangilik: "Yangilik", yakun: "Yakun", majlis: "Kengaytirilgan majlis", loyiha: "Katta loyiha", mavsum: "Mavsumiy biznes", bayram: "Bayram" };
const MET = [["trust", "Aholi ishonchi", "Aholi"], ["viloyat", "Viloyat ishonchi", "Viloyat"], ["halol", "Halollik", "Halol"], ["bosim", "Bosim", "Bosim"], ["budget", "Budjet", "Budjet"]];
const FEAT = [["Real ma'lumotlar", "Demografiya, bog'cha, maktab, migratsiya: stat.uz va rasmiy manbalar asosida"], ["Vijdon sinovi", "Buyruqni bajarasizmi yoki xalq manfaatini himoya qilasizmi?"], ["Bosimga chidamlilik", "Taymerli qarorlar, qo'ng'iroqlar, inqirozlar"], ["Bilim daftari", "Har qarordan keyin qonun va raqam bilan izoh"], ["Shaxsiy hayot", "Oila, 4 farzand, oylik, kredit, odatlar va vasvasalar"], ["Tuman iqtisodi", "Soliq, prognoz, qish ko'miri, zaxira va eksport"]];
const UI0 = { sub: "KARYERA REJIMI · 5 YIL · 60 OY", title: "Hokim: 5 yil", lead: "Siz Bog'iston tumanining yangi hokimisiz. Oddiy arizalardan boshlaysiz, staj ortgan sari masalalar murakkablashadi: ikki zarur yo'l orasida tanlov, inqirozlar, vaqt bosimi va yuqoridan kelgan buyruqlar.", choose: "Hokimni tanlang:", male: "Erkak", female: "Ayol", fresh: "Boshlash", anew: "Yangidan boshlash", exit: "Orqaga" };
const MN = { viloyat: "Viloyat ishonchi", halol: "Halollik", bosim: "Bosim" };
const KON = { mtt: ["Bog'cha qamrovi", "pp"], maktab: ["Maktab o'rinlari", ""], suv: ["Ichimlik suvi", "pp"], yol: ["Yomon yo'llar", "pp"], ishsiz: ["Ishsizlik", "pp"], kambag: ["Kambag'allik", "pp"], havo: ["Havo sifati", ""], migr: ["Migrantlar", ""] };
let TL = null; // the language of the game (til.js): set when it starts, changed in the start window
const T = (...a) => TL.T(...a), tx = s => TL.tx(s), f1 = n => TL.f1(n), fmt = n => TL.fmt(n), f2 = n => TL.li === 2 ? n.toFixed(2) : n.toFixed(2).replace(".", ",");
/** a text kept in the data or in the state of the game, in the chosen language: a mark of the story (§…), a list [words, values…] or the words of the lists; f: the hokim is a woman */
const tt = (x, f) => Array.isArray(x) ? T(x[0], ...x.slice(1).map(a => typeof a === "number" ? a : tt(a, f)), { f }) : typeof x === "string" && x[0] !== "§" && TL.has(x) ? T(x, { f }) : tx(x);
const oyn = m => T(OY[m % 12]), sana = m => T("{0}, {1}", oyn(m), 2027 + Math.floor(m / 12)), mlrd = v => T("{0} mlrd", v), mln = v => T("{0} mln", v);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clamp = (v, a = 0, b = 100) => Math.max(a, Math.min(b, v));
const sleep = ms => pwait(ms / 1000); // the pause (pauza.js) does not count
const sgn = v => (v > 0 ? "+" : "−") + f1(Math.abs(v));

function fresh(){
  return {
    v: 2, m: 0, qi: 0, step: 0, phase: "start", ayol: false, name: "", work: [], hk: {}, hkQ: [], seed: Math.floor(Math.random() * 1e9),
    life: freshLife(), econ: freshEcon(Math.floor(Math.random() * 1e9)), disc: freshDisc(), pendJazo: 0, jazoWhy: [],
    meters: { viloyat: 60, halol: 70, bosim: 20 },
    groups: { oila: 55, yosh: 55, ishchi: 55, keksa: 55, fermer: 55, tadbir: 55 },
    budget: 38, recur: [], overwork: 0, kechRecent: [],
    ind: { aholi: 214600, kids: 18400, mtt: 71, orin: 34900, oquvchi: 41200, ishsiz: 5.4, kambag: 7.1, suv: 81, yol: 37, havo: 62, migr: 11300 },
    prev: null, births: { 2024: 4690, 2025: 4520, 2026: 4310 }, yb: 0,
    cards: [], cardYear: {}, sched: [], sites: {}, world: { smoke: true }, log: [], malaka: 0, maxBosim: 20,
    panel: 0, sport: false, ended: null, ink: null, flags: {}
  };
}
const trust = S => GROUPS.reduce((a, g) => a + S.groups[g.k] * g.w, 0) / GROUPS.reduce((a, g) => a + g.w, 0);

export async function start(host, opts = {}){
  // ---------- DOM ----------
  if(!document.getElementById("hk-css")){ const st = document.createElement("style"); st.id = "hk-css"; st.textContent = CSS; document.head.appendChild(st); }
  const off_ = new AbortController(), every = (f, ms) => { const id = setInterval(f, ms); off_.signal.addEventListener("abort", () => clearInterval(id)); return id; }; /* the page's listeners and the timers end with the game */
  let pz = null; // the pause (pauza.js), made when the game starts
  const root = document.createElement("div"); root.className = "hk"; root.setAttribute("role", "application");
  TL = createTil({ texts: typeof TEXTS === "string" ? JSON.parse(TEXTS) : TEXTS, words: WORDS, lang: opts.lang });
  root.innerHTML = `
  <canvas class="hk-cv" tabindex="0"></canvas>
  <header class="hk-top">
    <div class="hk-me"><img alt=""><div><b><span class="hk-nm"></span> <em class="hk-jazo" hidden></em></b><span class="hk-date"></span></div></div>
    <div class="hk-ms"></div>
    <div class="hk-btns"><button class="hk-b" data-a="data" aria-pressed="false"></button><button class="hk-b" data-a="hamyon"></button><button class="hk-b" data-a="budjet"></button><button class="hk-b" data-a="notes"></button><button class="hk-b vo" data-a="voice" aria-pressed="true"></button><button class="hk-b pz" data-a="pause"></button><button class="hk-b" data-a="exit"></button></div>
  </header>
  <aside class="hk-side"></aside>
  <div class="hk-case" hidden><span class="chip"></span><div class="ct"><b></b><small></small></div><button class="hk-b2" data-a="doc" hidden></button><button class="hk-b2" data-a="hist"></button></div>
  <div class="hk-walk" hidden></div>
  <div class="hk-drive" hidden><div class="dv-l"><button data-k="left">◀</button><button data-k="right">▶</button></div><div class="dv-c"><div class="dv-t" hidden><i class="r"></i><i class="y"></i><i class="g"></i><b>0</b></div><b class="dv-s">0</b><small></small><span class="dv-h"></span></div><div class="dv-r"><button data-k="brake">▼</button><button data-k="gas">▲</button></div></div>
  <div class="hk-zone" hidden></div>
  <div class="hk-sms" hidden></div>
  <div class="hk-hit" hidden></div>
  <div class="hk-ov2" hidden></div>
  <div class="hk-fxs" aria-live="polite"></div>
  <div class="hk-cards"></div>
  <div class="hk-bub" hidden aria-live="polite"><div class="nm"><b></b><span></span></div><div class="tx"></div><i class="tl"></i></div>
  <div class="hk-bot"><div class="hk-cap" hidden aria-live="polite"><p></p></div><div class="hk-ch" hidden></div></div>
  <button class="hk-next" hidden></button>
  <div class="hk-fade"></div>
  <div class="hk-ov" hidden></div>`;
  host.appendChild(root);
  const $ = s => root.querySelector(s);
  const cv = $(".hk-cv"), side = $(".hk-side"), ov = $(".hk-ov"), bub = $(".hk-bub"), bubTx = $(".hk-bub .tx"), tailEl = $(".hk-bub .tl"), cap = $(".hk-cap"), capP = $(".hk-cap p"), chEl = $(".hk-ch"), bot = $(".hk-bot"), nextBtn = $(".hk-next"), fadeEl = $(".hk-fade"), caseEl = $(".hk-case"), fxs = $(".hk-fxs"), cardsEl = $(".hk-cards"), topEl = $(".hk-top"), walkEl = $(".hk-walk"), ov2 = $(".hk-ov2"), driveEl = $(".hk-drive"), zoneEl = $(".hk-zone"), smsEl = $(".hk-sms"), hitEl = $(".hk-hit");
  /** the words that stay on the screen, in the chosen language: at the start and when the language is changed in the start window */
  function drawStatic(){
    document.documentElement.lang = TL.lang; root.style.setProperty("--bilasiz", JSON.stringify(T("Bilasizmi?") + " ")); root.setAttribute("aria-label", T("Hokim: 5 yil")); side.setAttribute("aria-label", T("Tuman ma'lumotlari"));
    cv.setAttribute("aria-label", T("Bog'iston tumanining 3D xaritasi. Sichqoncha yoki barmoq bilan aylantiring va yaqinlashtiring."));
    $(".hk-nm").textContent = T("Bog'iston tumani hokimi"); $(".hk-date").textContent = T("Yuklanmoqda…"); nextBtn.textContent = T("Davom etish"); $('.hk-case [data-a="doc"]').textContent = T("Hujjat"); $('.hk-case [data-a="hist"]').textContent = T("Tarix");
    for(const [a, n] of [["data", "Tuman"], ["hamyon", "Hamyon"], ["budjet", "Budjet"], ["notes", "Daftar"], ["voice", "Ovoz"], ["pause", "Pauza"], ["exit", "Chiqish"]]) $(`.hk-btns [data-a="${a}"]`).textContent = T(n);
    { const b = $('.hk-btns [data-a="pause"]'); b.title = T("O'yinni to'xtatib turish (P)"); b.setAttribute("aria-label", T("Pauza")); }
    for(const [k, n] of [["left", "Chapga burish"], ["right", "O'ngga burish"], ["brake", "Tormoz"], ["gas", "Gaz"]]) driveEl.querySelector(`[data-k="${k}"]`).setAttribute("aria-label", T(n));
    driveEl.querySelector("small").textContent = T("km/soat");
    $(".hk-ms").innerHTML = MET.map(([k, n, sh]) => `<div class="hk-m" data-m="${k}" title="${T(n)}"><small><span class="lg">${T(k === "budget" && TL.li ? "Budjet, mlrd" : n)}</span><span class="sh">${T(sh)}</span><b></b></small><i><u></u></i></div>`).join("");
  }
  drawStatic(); let ready = false, drawVoice = null;
  let saved = null; try { saved = JSON.parse(localStorage.getItem(KEY) || "null"); } catch(e){}
  const can = saved && saved.v === 2 && !saved.ended && saved.ink;
  // the start window is open while the files are on their way and the district is being built (a test scene has none)
  if(opts.scene){ ov.hidden = false; ov.innerHTML = `<div class="md"><h2>${T("Bog'iston yuklanmoqda…")}</h2></div>`; }
  const start0 = opts.scene ? null : createStart({ ov, t_: T, skin: "hk", load: "Yuklanmoqda…", UI: UI0, feat: FEAT, can: can ? 1 : 0, contFirst: true, cont: can ? { toString: () => T("Davom ettirish ({0})", sana(saved.m || 0)) } : "" /* read again at every drawing: the language may have changed */,
    lang: { get: () => TL.li, set: v => { TL.li = v; } }, redraw: () => { drawStatic(); if(drawVoice) drawVoice(); if(ready){ O.relabel(); drawTop(false); } }, leave: () => { root.remove(); if(opts.onExit) opts.onExit(); } });
  const gone = () => start0 && start0.st.gone, prog = v => { if(start0) start0.prog(v); };
  try { await document.fonts.load("800 40px Rubik", "AЖя"); } catch(e){}
  let topH = 0; const setTopH = () => { topH = topEl.offsetHeight; root.style.setProperty("--topH", topH + "px"); };
  new ResizeObserver(setTopH).observe(topEl); setTopH();
  const lowPower = window.innerWidth < 760 || /Android|iPhone|iPad/i.test(navigator.userAgent), big = !lowPower && bigNow("hokim.js"); // big: the large pictures of the facades (yukla.js)
  // the people, streets, houses and cars of the district are those of the other games (hkodam.js, hkshahar.js, hkmashina.js): their files are loaded first
  try { const v = [0, 0], on = i => q => { v[i] = q; prog((v[0] + v[1]) * .36); }; await Promise.all([HKODAM.loadPeople(on(0)), fayllar(HKODAM.BASE, townFiles(big), on(1))]); if(gone()) return; }
  catch(e){ if(gone()) return; ov.innerHTML = `<div class="md"><h2>${T("Faylni yuklab bo'lmadi")}</h2><p class="sub">${T("{0}. Sahifani yangilang.", esc(e.message))}</p><div class="acts"><button class="mbtn pri" data-v="x">${T("Chiqish")}</button></div></div>`; ov.querySelector("button").onclick = () => { root.remove(); if(opts.onExit) opts.onExit(); }; return; }
  await sleep(0); const W = await createWorld(cv, { labelHost: root, lowPower, big, keep: !!opts.keep, rest: !opts.scene, T, base: HKODAM.BASE }); prog(.85); await sleep(0); if(gone()) return W.dispose();
  if(opts.keep) window.HK_W = W;
  const O = createOffice(W, { lowPower, people: HKODAM, T }); prog(.92); await sleep(0);
  let Hm = createHome(W, { lowPower, people: HKODAM }); prog(.94); await sleep(0); if(gone()) return W.dispose();
  if(!opts.scene){ await warm(W.renderer, W.scene, W.cam); rehearse(W.renderer, W.scene, W.cam, o => o.geometry && o.geometry.instanceCount === 0); prog(.96); await sleep(0); await O.warm(); prog(.98); await sleep(0); await Hm.warm(); if(gone()) return W.dispose(); }
  // the realistic living room (shxona.js, as in the other games): its file comes after the start and it is built while a window is being read;
  // if the first evening comes sooner, it is built behind the curtain, and without the file the drawn room stays
  let roomP = null;
  const livingRoom = () => (roomP ||= HKODAM.roomFile().then(async P => { if(dead) return; const h = createHome(W, { lowPower, people: HKODAM, room: await createRoom(W.renderer, P, { hi: !lowPower, plates: [[-.51, -.30], [1.10, -.28]], pouf: true }) }); await h.warm(); if(mode !== "home") Hm = h; else spare = h; }).catch(e => { console.warn(e); roomP = null; }));
  let spare = null;
  async function roomLater(){ await sleep(5000); try { await HKODAM.roomFile(); } catch(e){ return; } if(!lowPower && !big && !dead) bigLater(HKODAM.BASE, ["shahar-rasm-k1", "shahar-rasm-k2"]); /* a slow line: the large pictures come now, for the next time */ for(let k = 0; k < 400 && ov.hidden && !dead; k++) await sleep(150); if(!dead) livingRoom(); }
  const rnd = () => Math.random();
  const voice = createVoice({ base: opts.voiceBase || "ovoz/", lang: () => TL.lang });

  // ---------- state ----------
  let S = fresh(); let dead = false;
  const story = new Story(STORY);
  let pending = [];
  const ext = (name, fn) => story.BindExternalFunction(name, (...a) => { pending.push([name, a]); return 0; }, false);
  ["m", "g", "pul", "ko", "qur", "keyin", "karta", "sahna", "hamyon", "baxt", "sogliq", "odat", "intizom", "xazina", "pora", "invest", "qarz", "tolov", "rejim", "ochish", "toy", "komir_gacha", "zaxira", "sotish", "soliq", "uyi", "ipoteka", "ijro", "vada_ber", "majburiyat", "tejash"].forEach(n => ext(n));
  story.BindExternalFunction("stavka", v => { const r = bet(S.life, v, rnd); pending.push(["hamyon", [0]]); if(r) pending.push(["_bet", [r.win, r.v]]); return r && r.win ? 1 : 0; }, false);
  const V = k => story.variablesState[k];
  const save = () => { try { S.ink = story.state.toJson(); localStorage.setItem(KEY, JSON.stringify(S)); } catch(e){} };

  // ---------- top bar ----------
  const last = {};
  function drawTop(anim = true){
    const vals = { trust: trust(S), viloyat: S.meters.viloyat, halol: S.meters.halol, bosim: S.meters.bosim, budget: S.budget };
    for(const [k] of MET){
      const el = root.querySelector(`[data-m="${k}"]`); const v = vals[k];
      el.querySelector("b").textContent = k === "budget" ? (window.innerWidth < 760 || TL.li ? f1(v) : mlrd(f1(v))) : Math.round(v);
      const w = k === "budget" ? clamp(v / 45 * 100) : clamp(v);
      el.querySelector("u").style.width = w + "%";
      const bad = k === "bosim" ? v >= 70 : (k === "budget" ? v < 0 : v < 35);
      el.classList.toggle("bad", bad); el.classList.toggle("ok", !bad && (k === "bosim" ? v < 35 : v >= 65));
      if(anim && last[k] !== undefined && Math.abs(last[k] - v) >= .5){
        el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash");
        const em = document.createElement("em"); const d = v - last[k];
        em.className = (k === "bosim" ? d < 0 : d > 0) ? "up" : "dn"; em.textContent = (d > 0 ? "+" : "−") + (k === "budget" ? f1(Math.abs(d)) : Math.round(Math.abs(d)));
        el.appendChild(em); inTime(() => em.remove(), 1700);
      }
      last[k] = v;
    }
    const wx = wxFor(S.m);
    $(".hk-date").textContent = `${sana(S.m)}${wx ? " (" + T(WX_TXT[wx]) + ")" : ""} · ${T("Staj: {0}-yil", Math.floor(S.m / 12) + 1)} · ${T("Hamyon: {0} mln", f1(S.life.cash))}`;
    const jz = $(".hk-jazo"); jz.hidden = !S.disc.level; jz.textContent = SANCTION[S.disc.level] ? T(SANCTION[S.disc.level]).split(":")[0] : "";
    $(".hk-me img").src = W.portrait(meSpec(), "calm");
  }
  const meSpec = () => S.ayol ? { seed: 7, female: true, age: "adult", skin: "#efc9a8", suit: true, tie: "#0d6b74", hair: "#3b2414", scarf: null, eye: "#4a2c17" } : { seed: 8, female: false, age: "adult", skin: "#e0ac83", suit: true, tie: "#0d6b74", hair: "#2b211b", hat: "none", moustache: false, beard: false, eye: "#4a2c17" };

  // ---------- data panel ----------
  function drawSide(){
    const I = S.ind, P = S.prev || I, y = 2027 + Math.floor(S.qi / 4);
    const d = (k, inv) => { const x = I[k] - P[k]; if(Math.abs(x) < .05) return ""; const good = inv ? x < 0 : x > 0; return `<em class="${good ? "up" : "dn"}">${sgn(x)}</em>`; };
    const load = I.oquvchi / I.orin;
    const years = Object.keys(S.births).map(Number).sort();
    const maxB = Math.max(...years.map(k => S.births[k]));
    const pyr = [["0–2", 6.1], ["3–6", 8.4 - (y - 2027) * .15], ["7–17", 19.8 + (y - 2027) * .2], ["18–30", 20.6], ["31–59", 35.9], ["60+", 9.2 + (y - 2027) * .15]];
    const kp = (n, v, x = "") => `<div><small>${n}</small><b>${v}</b>${x}</div>`, row = (n, v) => `<div class="row"><span>${n}</span><b>${v}</b></div>`;
    side.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h3>${T("Bog'iston tumani")}</h3><button class="mbtn" data-a="data" style="min-height:40px;padding:6px 12px">${T("Yopish")}</button></div>
      <div class="kp">${kp(T("Aholi"), fmt(I.aholi), d("aholi"))}${kp(T("Tug'ilish, {0}", y - 1), fmt(S.births[y - 1] || S.births[2026]))}${kp(T("Ishsizlik"), f1(I.ishsiz) + "%", d("ishsiz", 1))}${kp(T("Kambag'allik"), f1(I.kambag) + "%", d("kambag", 1))}${kp(T("Xorijda ishlaydi"), fmt(I.migr))}${kp(T("Ichimlik suvi"), f1(I.suv) + "%", d("suv"))}</div>
      <h4>${T("Yillik tug'ilishlar (tuman)")}</h4>
      <div class="bars">${years.map(k => `<div><b>${fmt(S.births[k])}</b><i class="${k >= 2027 ? "sim" : ""}" style="height:${(S.births[k] / maxB * 70).toFixed(0)}px"></i>${k}</div>`).join("")}</div>
      <h4>${T("Yosh tarkibi, %")}</h4>
      <div class="pyr">${pyr.map(([l, v]) => `<div><span>${l}</span><i style="width:${(v / 36 * 100).toFixed(0)}%"></i><span>${f1(v)}</span></div>`).join("")}</div>
      <h4>${T("Bog'cha va maktab")}</h4>
      ${row(T("Bog'cha qamrovi (3–6 yosh)"), f1(I.mtt) + "%")}
      <div class="meter"><i style="width:${clamp(I.mtt)}%"></i><s style="left:80%" title="${T("Maqsad 80%")}"></s></div>
      ${row(T("Maktab yuklamasi"), T("{0} barobar", f2(load)))}
      <div class="meter"><i style="width:${clamp((load - .8) / 1 * 100)}%;background:${load > 1.2 ? "#c9372f" : "#0d6b74"}"></i></div>
      ${row(T("O'quvchilar / o'rinlar"), fmt(I.oquvchi) + " / " + fmt(I.orin))}
      <h4>${T("Infratuzilma")}</h4>
      ${row(T("Qoniqarsiz yo'llar"), f1(I.yol) + "%")}
      <div class="meter"><i style="width:${clamp(I.yol)}%;background:#b37609"></i></div>
      ${row(T("Havo sifati indeksi"), Math.round(I.havo) + "/100")}
      <div class="meter"><i style="width:${clamp(I.havo)}%;background:#3f8f6b"></i></div>
      <h4>${T("Aholi guruhlari (ishonch)")}</h4>
      <div class="grp">${GROUPS.map(g => `<div><span>${T(g.n)}</span><div class="meter"><i style="width:${clamp(S.groups[g.k])}%;background:${g.c}"></i></div><b>${Math.round(S.groups[g.k])}</b><small>${T(g.d)} · ${T("ovoz vazni {0}%", g.w)}</small></div>`).join("")}</div>
      <h4>${T("Respublika (rasmiy)")}</h4>
      <div class="kp">${kp(T("Aholi, 1.01.2026"), T("{0} mln", f2(38.24)))}${kp(T("Tug'ilish, 2025"), T("{0} ming", f1(879.6)))}${kp(T("Ishsizlik, 2025 III ch."), f1(4.9) + "%")}${kp(T("Bog'cha qamrovi"), "78%")}</div>
      <p class="note">${T("Bog'iston tumani o'yin uchun to'qilgan. Uning ko'rsatkichlari shartli, lekin respublika o'rtacha ko'rsatkichlari va tendensiyalariga (stat.uz, Bandlik vazirligi, Hisob palatasi) tayanadi. Shtrixlangan ustunlar o'yindagi prognoz.")}</p>`;
  }
  function toggleSide(on){
    const v = on ?? !side.classList.contains("on");
    side.classList.toggle("on", v); $('[data-a="data"]').setAttribute("aria-pressed", v);
    if(v){ drawSide(); S.panel++; }
  }

  // ---------- effects ----------
  function applyEvents(events, fxBox){
    const chips = [];
    for(const [n, a] of events){
      if(n === "m"){ const k = a[0], v = a[1]; S.meters[k] = clamp(S.meters[k] + v); S.maxBosim = Math.max(S.maxBosim, S.meters.bosim); chips.push([T(MN[k]), k === "bosim" ? -v : v, sgn(v)]); }
      else if(n === "g"){ const g = GROUPS.find(x => x.k === a[0]); if(g){ S.groups[g.k] = clamp(S.groups[g.k] + a[1]); chips.push([T(g.n), a[1], sgn(a[1])]); } }
      else if(n === "pul"){ S.budget = Math.round((S.budget + a[0]) * 100) / 100; chips.push([T("Budjet"), a[0], mlrd(sgn(a[0]))]); }
      else if(n === "ko"){ const k = a[0], v = a[1]; if(k === "maktab") S.ind.orin += v; else if(k in S.ind) S.ind[k] += v; const L = KON[k]; if(L){ const good = ["yol", "ishsiz", "kambag", "migr"].includes(k) ? v < 0 : v > 0; chips.push([T(L[0]), good ? 1 : -1, k === "maktab" ? T("{0} o'rin", "+" + fmt(v)) : L[1] ? T("{0} pp", sgn(v)) : sgn(v)]); } }
      else if(n === "qur"){ const [joy, tur, q] = a; S.sites[joy] = { kind: tur, done: S.qi + q, stage: q <= 0 ? "done" : "build" }; W.setSite(joy, S.sites[joy].stage, tur, q <= 0); }
      else if(n === "keyin"){ S.sched.push({ knot: a[0], at: a[1] <= 0 ? S.qi + .5 : S.qi + a[1] }); }
      else if(n === "karta"){ showCard(a[0]); }
      else if(n === "sahna"){ cue(a[0]); }
      else if(life(n, a, chips)){ }
    }
    if(chips.length){ const row = document.createElement("div"); row.className = "fxr"; row.innerHTML = chips.map(([n, good, t]) => `<span class="${good >= 0 ? "up" : "dn"}">${esc(n)} <b>${esc(t)}</b></span>`).join(""); if(fxBox) fxBox.innerHTML = row.innerHTML; else { fxs.appendChild(row); inTime(() => row.remove(), 4200); while(fxs.children.length > 3) fxs.firstChild.remove(); } }
    drawTop(); if(side.classList.contains("on")) drawSide();
  }
  function cue(c){
    const p = String(c).split(":");
    switch(p[0]){
      case "crowd": W.crowd("c_" + p[1], p[1], p[2], +p[3] || 8, p[4] ? T(p[4]) : null); if(mode === "office") O.tvLive(p[1]); break;
      case "clear": W.clearCrowds(); break;
      case "time": W.setTime(p[1]); O.setTOD(p[1]); break;
      case "weather": W.setWeather(p[1] === "none" ? null : p[1]); O.outside(); break;
      case "blackout": W.setBlackout(p[1], p[2] === "1"); break;
      case "smoke": S.world.smoke = p[1] === "1"; W.setSmoke(S.world.smoke); break;
      case "flood": W.setFlood(p[1] === "1"); break;
      case "police": W.police(p[1] === "1"); break;
      case "coins": W.coins(p[1]); break;
      case "confetti": { const L = W.locs[p[1]] || W.locs.hokimiyat; W.burst(L.p[0] + Math.sin(L.a) * 1.5, .6, L.p[2] + Math.cos(L.a) * 1.5, "confetti", 90); if(mode === "office") O.tvLive(p[1] in W.locs ? p[1] : "hokimiyat"); break; }
    }
  }
  const srcA = c => c.src ? `<br><a href="${esc(c.src[1])}" target="_blank" rel="noopener">${esc(T("Manba: {0}", T(c.src[0])))}</a>` : "";
  function showCard(id){
    const c = CARDS[id]; if(!c) return;
    if(!S.cards.includes(id)){ S.cards.push(id); S.cardYear[id] = Math.floor(S.qi / 4); }
    const el = document.createElement("div"); el.className = "card";
    el.innerHTML = `<button class="x" aria-label="${T("Yopish")}">×</button><b>${esc(T(c.t))}</b><div class="cx">${esc(T(c.x))}${srcA(c)}</div>`;
    el.querySelector(".x").onclick = e => { e.stopPropagation(); el.remove(); };
    el.querySelector("b").onclick = () => el.classList.toggle("open");
    cardsEl.appendChild(el); while(cardsEl.children.length > 2) cardsEl.firstChild.remove();
  }
  const clearCards = () => { cardsEl.innerHTML = ""; };
  function parseTags(tags){ const o = {}; (tags || []).forEach(t => { const i = t.indexOf(":"); const k = (i < 0 ? t : t.slice(0, i)).trim(); o[k] = i < 0 ? true : t.slice(i + 1).trim(); }); return o; }

  // ---------- stage: office / field / town ----------
  const FIELD = new Set(["inqiroz", "oila", "yakun", "ziyofat", "bayram"]);
  const DOCK = new Set(["qabul", "masala", "kengash", "kirish", "inqiroz", "majlis", "loyiha", "mavsum"]);
  let mode = "town", caller = null, kindNow = "masala", caseTitle = "", curDoc = null, hist = [];
  const moodP = m => m === "sad" ? "worried" : (m || "calm");
  async function fade(fn, wait){ fadeEl.classList.add("on"); await sleep(opts.fast ? 0 : 240); if(wait) await wait(); fn(); await sleep(opts.fast ? 0 : 60); fadeEl.classList.remove("on"); }
  async function setMode(m, loc){
    if(m === "field" && mode === "field"){ W.stage(loc); return; }
    if(m === mode) return;
    await fade(() => {
      if(mode === "walk"){ W.walk.stop(); W.fire(null); walkEl.hidden = true; }
      if(m === "office"){ W.clearStage(); W.setInset(0); W.setView(O); }
      else if(m === "home"){ W.clearStage(); W.setInset(0); W.setView(Hm); }
      else { W.setView(null); O.setBottomInset(0); Hm.setBottomInset(0); W.clearStage(); if(m === "field") W.stage(loc); }
      mode = m; root.dataset.mode = m;
    }, m === "home" ? async () => { if(spare){ Hm = spare; spare = null; } else if(window.ShUy) await livingRoom(); } : null);
  }
  const room = () => mode === "home" ? Hm : O;
  const isRoom = () => mode === "office" || mode === "home";
  const resolveWho = w => w === "turmush" ? (S.ayol ? "rustam" : "feruza") : w;
  // family seat and size at the table (children grow a little every year)
  function famSeat(id){
    const yr = Math.floor(S.m / 12);
    return { bekzod: ["s1", 1], sevara: ["s2", Math.min(1, .9 + yr * .03)], jasur: ["s3", Math.min(.95, .74 + yr * .05)], mohinur: ["s4", Math.min(.85, .6 + yr * .05)], ona: ["ona", 1] }[id] || null;
  }
  function setupHomeCast(){
    Hm.clear(); const yr = Math.floor(S.m / 12); Hm.setStyle(S.life.uy || "kv");
    Hm.setActor("hokim", meSpec(), "hokim");
    const sp = S.ayol ? "rustam" : "feruza";
    if(S.lateNow){ Hm.setStanding(sp, CHARS[sp].spec, 2.3, 1.35, -1.6, .15); return; } // came home late: children in their rooms, the spouse does not sit down
    Hm.setActor(sp, CHARS[sp].spec, "turmush");
    for(const id of ["bekzod", "sevara", "jasur", "mohinur", "ona"]){ const f = famSeat(id); Hm.setActor(id, CHARS[id].spec, f[0], f[1]); }
  }
  function setupOfficeCast(){
    O.setActor("hokim", meSpec(), "hokim");
    O.setActor("nodira", CHARS.nodira.spec, "nodira");
  }
  function setCase(kind, title){
    caseTitle = title || caseTitle;
    caseEl.hidden = false; caseEl.className = "hk-case k-" + kind;
    $(".hk-case .chip").textContent = T(KIND[kind] || "Masala");
    $(".hk-case b").textContent = tt(caseTitle);
    $(".hk-case small").textContent = T("{0}-yil · {1}-chorak", 2027 + Math.floor(S.qi / 4), S.qi % 4 + 1);
    $('[data-a="doc"]').hidden = !curDoc;
  }
  function buildDoc(knot, kind, head, lines){
    const body = [];
    for(const L of lines){
      if(!L.text) continue;
      if(!L.tags.who) body.push(L.text);
      if(body.length >= 4) break;
    }
    const vis = VWHO[knot] && CHARS[VWHO[knot]];
    return { kind, title: tx(head.tags.title), lines: body, date: T("{0}-yil, {1}-chorak", 2027 + Math.floor(S.qi / 4), S.qi % 4 + 1),
      foot: kind === "qabul" && vis ? T("Murojaatchi: {0}", T(vis.n)) : T(kind === "kengash" ? "Tuman xalq deputatlari Kengashi" : "Tayyorladi: N. Qosimova, iqtisodiyot bo'yicha o'rinbosar"),
      stamp: T(kind === "qabul" ? "KO'RIB CHIQILSIN" : kind === "inqiroz" ? "SHOSHILINCH" : "IJRO UCHUN") };
  }
  // ---------- speech bubble ----------
  const bubV = new W.THREE.Vector3(); let bubWho = null, bubPos = null;
  const vinfo = who => voiceParams(who, who && who !== "hokim" ? (CHARS[who] || {}).spec : null, S.ayol);
  function showBubble(anchorId, name, role, cls){
    bubWho = anchorId; bubPos = null;
    bub.className = "hk-bub " + (cls || ""); bub.hidden = false;
    bub.querySelector(".nm b").textContent = name; bub.querySelector(".nm span").textContent = role || "";
    bubTx.textContent = ""; placeBubble(true);
  }
  function hideBubble(){ bub.hidden = true; bubWho = null; }
  function placeBubble(snap){
    if(bub.hidden || !bubWho){ if(isRoom()) room().setTopInset(topH); else W.walk.clear(0); return; }
    let p = null, cam = null;
    if(isRoom()){ p = room().anchor(bubWho, bubV); cam = room().camera; }
    else if(mode === "field" || mode === "walk"){ p = mode === "walk" && bubWho === "hokim" ? W.walk.anchor(bubV) : W.anchorOf(bubWho, bubV); cam = W.camera; }
    const w = root.clientWidth, h = root.clientHeight, bw = bub.offsetWidth, bh = bub.offsetHeight;
    let x = w / 2, y = h * .32, tail = false;
    if(p && cam){ p.project(cam); if(p.z < 1 && Math.abs(p.x) < 1.25 && Math.abs(p.y) < 1.25){ x = (p.x * .5 + .5) * w; y = (-p.y * .5 + .5) * h; tail = true; } }
    const low = h <= 500 && w > 560, side = low && !caseEl.hidden ? caseEl.offsetLeft + caseEl.offsetWidth + 8 : 8; // a phone held sideways: the bubble is wide and flat, beside the case card, so that the face under it stays in view
    const topMin = topEl.offsetHeight + (low ? 6 : caseEl.hidden ? 8 : caseEl.offsetHeight + 16), botMax = h - bot.offsetHeight - 10; bub.style.maxWidth = low ? Math.max(260, w - side - 8) + "px" : "";
    if(isRoom()) room().setTopInset(topMin + bh); else W.walk.clear(topMin + bh + 14); // the speaker's face stays below the bubble
    let left = Math.max(side, Math.min(w - bw - 8, x - bw / 2));
    let top = y - bh - 18; if(top < topMin){ top = topMin; } if(top + bh > botMax) top = Math.max(topMin, botMax - bh);
    if(bubPos && !snap){ left = bubPos[0] + (left - bubPos[0]) * .25; top = bubPos[1] + (top - bubPos[1]) * .25; }
    bubPos = [left, top];
    bub.style.transform = `translate(${left.toFixed(1)}px, ${top.toFixed(1)}px)`;
    const below = top + bh > y - 4;
    tailEl.hidden = !tail || below || y - (top + bh) > 260;
    tailEl.style.left = Math.max(14, Math.min(bw - 30, x - left - 8)) + "px";
  }
  W.onFrame(() => placeBubble(false));
  function setTalk(id, on){ if(!id) return; if(isRoom()) room().talk(id, on); else W.actorTalk(id, on); }
  function updateInset(){ const h = bot.offsetHeight; if(isRoom()) room().setBottomInset(h * .9); else W.setInset(h * .9); }
  // ---------- typing + waiting ----------
  let typingDone = null;
  async function typeInto(el, text){
    const reduce = opts.fast || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if(reduce){ el.textContent = text; return; }
    el.classList.add("typing"); let i = 0; let skip = false;
    typingDone = () => { skip = true; };
    const kd = e => { if((e.key === "Enter" || e.key === " ") && ov.hidden){ e.preventDefault(); skip = true; } };
    document.addEventListener("keydown", kd, { signal: off_.signal });
    while(i < text.length && !skip && !dead){ i = Math.min(text.length, i + 2); el.textContent = text.slice(0, i); await sleep(16); }
    document.removeEventListener("keydown", kd);
    el.textContent = text; el.classList.remove("typing"); typingDone = null;
  }
  function waitNext(o = {}){
    return new Promise(res => {
      let done = false, pd = null, tm = null;
      nextBtn.hidden = !!o.hideBtn; nextBtn.textContent = T(o.label || "Davom etish");
      const go = () => { if(done) return; done = true; cleanup(); if(!dead) res(); };
      const kd = e => { if((e.key === "Enter" || e.key === " ") && ov.hidden){ e.preventDefault(); go(); } };
      const down = e => { pd = { x: e.clientX, y: e.clientY, t: performance.now() }; };
      const up = e => { if(pd && Math.hypot(e.clientX - pd.x, e.clientY - pd.y) < 8 && performance.now() - pd.t < 600) go(); pd = null; };
      nextBtn.onclick = go; bub.onclick = go; cap.onclick = go;
      cv.addEventListener("pointerdown", down); cv.addEventListener("pointerup", up);
      document.addEventListener("keydown", kd, { signal: off_.signal });
      if(o.until) o.until.then(() => { tm = setTimeout(go, 300); });
      if(!opts.fast && !o.until) setTimeout(() => { if(!done) nextBtn.focus({ preventScroll: true }); }, 30);
      function cleanup(){ nextBtn.hidden = true; nextBtn.onclick = null; bub.onclick = null; cap.onclick = null; cv.removeEventListener("pointerdown", down); cv.removeEventListener("pointerup", up); document.removeEventListener("keydown", kd); clearTimeout(tm); }
    });
  }
  function waitChoice(choices, timer){
    return new Promise(res => {
      let tId = null, done = false;
      const t = timer ? Math.round(timer * (S.meters.bosim >= 70 ? .8 : 1) * (1 + S.malaka * .1)) : 0;
      chEl.hidden = false;
      chEl.innerHTML = (t ? `<div class="tml"><span>${T("Vaqt cheklangan")}</span><span class="tsec">${T("{0} s", t)}</span></div><div class="tm"><i></i></div>` : `<div class="chh">${T("Qaroringiz?")}</div>`) +
        `<div class="ops n${choices.length}">${choices.map((c, i) => `<button class="op" data-i="${i}"><i>${String.fromCharCode(65 + i)}</i><span>${esc(c.text)}</span></button>`).join("")}</div>`;
      updateInset();
      const fin = (i, timeout) => { done = true; clearInterval(tId); document.removeEventListener("keydown", kd); chEl.hidden = true; chEl.innerHTML = ""; updateInset(); res({ i, timeout }); };
      const pick = i => { if(done || dead) return; fin(i, false); };
      chEl.querySelectorAll(".op").forEach(b => b.onclick = () => pick(+b.dataset.i));
      const kd = e => { const n = parseInt(e.key, 10); if(ov.hidden && n >= 1 && n <= choices.length){ pick(n - 1); } };
      document.addEventListener("keydown", kd, { signal: off_.signal });
      if(!opts.fast) chEl.querySelector(".op").focus({ preventScroll: true });
      if(t){
        const t0 = PZ.now(); const bar = chEl.querySelector(".tm i"), sec = chEl.querySelector(".tsec");
        tId = every(() => {
          const k = (PZ.now() - t0) / 1000 / t; bar.style.transform = `scaleX(${Math.max(0, 1 - k)})`; sec.textContent = T("{0} s", Math.max(0, Math.ceil(t * (1 - k))));
          if(k >= 1 && !done) fin(choices.length - 1, true);
        }, 100);
      }
    });
  }
  function syncVars(){
    const vs = story.variablesState;
    vs["yil"] = Math.floor(S.qi / 4) + 1; vs["chorak"] = S.qi % 4 + 1; vs["budjet"] = Math.round(S.budget);
    vs["ishonch"] = Math.round(trust(S)); vs["viloyat_ish"] = Math.round(S.meters.viloyat); vs["halollik"] = Math.round(S.meters.halol); vs["ayol"] = !!S.ayol;
    const L = S.life, E = S.econ, mo = S.m % 12; ensurePrices();
    vs["naqd"] = Math.round(L.cash); vs["boylik"] = Math.round(netWorth(L)); vs["jamgarma"] = Math.round(liquid(L)); vs["uy_turi"] = L.uy || "kv"; vs["chekadi"] = !!L.smoke; vs["grant"] = !!L.grant;
    vs["k_bekzod"] = !!(S.kont && S.kont.b); vs["k_sevara"] = !!(S.kont && S.kont.s); vs["k_summa"] = S.kont ? S.kont.sum : 0;
    const fc = winterForecast(E, S.m); vs["p_iliq"] = Math.round(fc.mild * 100); vs["p_odatiy"] = Math.round(fc.normal * 100); vs["p_qattiq"] = Math.round(fc.harsh * 100);
    vs["komir_t"] = Math.round(E.komir); vs["komir_narx"] = Math.round(komirPrice(mo) * 1000); vs["komir_narx_t"] = somFmt(komirPrice(mo) * 1000);
    vs["kart_narx"] = Math.round(E.price.kartoshka); vs["piyoz_narx"] = Math.round(E.price.piyoz); vs["ombor_k"] = Math.round(E.ombor.kartoshka); vs["ombor_p"] = Math.round(E.ombor.piyoz);
    const [vn, vm] = vadaNow(); vs["vada_natija"] = vn; vs["vada_matn"] = vm;
    vs["ish_ogir"] = Math.round(S.overwork || 0); vs["kech_keldi"] = !!S.firstLate; vs["majburiy"] = Math.round(mandYear(Math.floor(S.m / 12)) * 10) / 10;
    vs["toy_tur"] = S.flags.toy || ""; const ar = S.arrive || 1110; vs["kech_vaqt"] = `${Math.floor(ar / 60) % 24}:${String(Math.floor(ar % 60)).padStart(2, "0")}`; vs["kech_soni"] = S.lateStreak || 0; vs["jazo"] = S.curJazo || 0; vs["jazo_sabab"] = S.jazoWhy.slice(-3).map(x => tt(x)).join("; ");
  }
  // one line: narration in the caption, a character in a bubble above their head (and their own voice)
  async function sayLine(L){
    const w0 = resolveWho(L.tags.who); const who = w0 && CHARS[w0] ? w0 : null;
    voice.stop();
    if(!who){
      hideBubble(); cap.hidden = false; capP.textContent = ""; updateInset();
      if(isRoom() && room().shotKey() === "who") room().shot("wide", null, 1.2);
      hist.push({ n: "", t: L.text });
      const vp = voice.say(L.text, vinfo(null));
      await typeInto(capP, L.text);
      return { vp, id: null };
    }
    cap.hidden = true; updateInset();
    const c = CHARS[who], mood = moodP(L.tags.mood), cn = T(c.n), cr = T(c.r);
    let id = who, cls = "m-" + mood, role = cr;
    const phone = kindNow === "qongiroq" && who !== "nodira";
    if(isRoom()){
      const RM = room();
      if(phone && mode === "office"){
        if(caller !== who){ caller = who; O.ring(false); O.phonePose(true); O.tvCall(W.portrait(c.spec, mood), cn, cr); }
        id = "tv"; cls += " call"; role = T("Video qo'ng'iroq") + " · " + cr; O.lookAll("tv"); O.shot("tv", null, 1.0);
      } else {
        if(!RM.has(who)){ const fam = mode === "home" ? famSeat(who) : null; const pr = RM.enter(who, c.spec, fam ? fam[0] : null, fam ? fam[1] : 1); RM.shot("wide", null, 1.0); await Promise.race([pr, sleep(opts.fast ? 0 : 3600)]); }
        RM.mood(who, mood); RM.lookAll(who); RM.shot("who", who, 1.0);
      }
    } else if(mode === "field"){
      if(phone){ id = "hokim"; cls += " call"; role = T("Telefonda") + " · " + cr; W.stageActor("hokim", meSpec()); }
      else W.stageActor(who, c.spec, mood);
    }
    hist.push({ n: cn, t: L.text });
    showBubble(id, cn, role, cls);
    setTalk(id === "tv" ? null : id, true);
    const vp = voice.say(L.text, vinfo(who));
    await typeInto(bubTx, L.text);
    const talkEnd = Promise.race([vp.then(ok => ok ? 0 : sleep(opts.fast ? 0 : Math.min(3500, L.text.length * 30))), sleep(60000)]);
    talkEnd.then(() => setTalk(id === "tv" ? null : id, false));
    return { vp, id };
  }
  async function hokimSays(text, timeout){
    cap.hidden = true; updateInset(); voice.stop();
    if(isRoom()){ room().lookAll("hokim"); room().shot("who", "hokim", .9); }
    else if(mode === "field") W.stageActor("hokim", meSpec());
    hist.push({ n: T("Siz"), t: text });
    showBubble("hokim", T("Siz"), T("Tuman hokimi"), "me");
    if(timeout) bub.querySelector(".nm span").textContent = T("Vaqt tugadi · qaror sizsiz qabul qilindi");
    setTalk("hokim", true);
    const vp = voice.say(text, vinfo("hokim"));
    await typeInto(bubTx, text);
    const min = sleep(opts.fast ? 0 : 1100);
    await waitNext({ until: Promise.all([vp, min]) });
    voice.stop(); setTalk("hokim", false);
  }
  const batchLines = () => { const out = []; while(story.canContinue){ pending = []; const text = tx(story.Continue()); out.push({ text, tags: parseTags(story.currentTags), ev: pending }); } return out; };
  // run one knot (or newspaper)
  async function runKnot(knot){
    if(dead) throw new Error("closed");
    syncVars();
    story.ChoosePathString(knot);
    W.clearCrowds();
    let lines = batchLines();
    const head = lines.find(l => l.tags.kind) || { tags: {} };
    const kind = head.tags.kind || "masala"; kindNow = kind; caseTitle = head.tags.title || ""; caller = null;
    if(kind === "yangilik"){ caseEl.hidden = true; await setMode("town"); return newsModal(lines); }
    if(kind === "kechki"){ W.setTime("night"); O.setTOD("night"); } // the staff still in the office late in the evening: the lamps are on, it is dark outside
    const field = FIELD.has(kind);
    let defB = null, visId = null;
    clearCards(); hist = [];
    const loc0 = head.tags.cam || "hokimiyat";
    if(kind === "uy"){
      await setMode("home"); setupHomeCast(); Hm.shot("wide", null, .01); curDoc = null;
    } else if(field){
      if(mode === "field") W.clearStage(); // two scenes outside, one after the other: the people of the first one have left
      await setMode("field", loc0 === "qabul" ? "hokimiyat" : loc0);
      // everybody who speaks in the opening lines is already there; those who come later walk up
      W.stageActor("hokim", meSpec());
      for(const l of lines){ const w = resolveWho(l.tags.who); if(w && w !== "hokim" && CHARS[w]) W.stageActor(w, CHARS[w].spec, moodP(l.tags.mood)); }
      curDoc = null;
    } else {
      await setMode("office");
      O.leaveGuests(); O.phonePose(false);
      O.tvLive(["qabul", "hokimiyat"].includes(loc0) ? "tuman" : loc0);
      const vis = VWHO[knot];
      // receptions have no paper: the visitor tells the problem himself
      curDoc = DOCK.has(kind) && kind !== "qabul" ? buildDoc(knot, kind, head, lines) : null;
      O.setDoc(curDoc);
      if(vis && kind !== "qongiroq"){ visId = vis; O.enter(vis, CHARS[vis].spec); O.shot("wide", null, 1.1); }
      else if(kind === "qongiroq"){ O.ring(true); O.shot("who", "hokim", 1.0); }
      else O.shot(curDoc ? "desk" : "wide", null, 1.2);
    }
    setCase(kind, head.tags.title);
    let lineNo = 0;
    try {
      while(true){
        for(let li = 0; li < lines.length; li++){
          const L = lines[li];
          if(L.tags.kind && L.tags.kind !== kindNow){ kindNow = L.tags.kind; setCase(kindNow, L.tags.title || caseTitle); if(kindNow === "qongiroq" && mode === "office"){ O.ring(true); caller = null; } }
          if(L.tags.cam && L !== head){ const c = L.tags.cam; if(mode === "office") O.tvLive(["qabul", "hokimiyat"].includes(c) ? "tuman" : c); else if(mode === "field") W.stage(c === "qabul" ? "hokimiyat" : c); }
          if(!L.text){ applyEvents(splitDef(L.ev, defB)); if(L.tags.karta) showCard(L.tags.karta); continue; }
          const r = await sayLine(L);
          applyEvents(splitDef(L.ev, defB));
          if(L.tags.karta) showCard(L.tags.karta);
          if(li < lines.length - 1 || !story.currentChoices.length) await waitNext({ label: li < lines.length - 1 || story.currentChoices.length ? "Davom etish" : "Keyingisi" });
          voice.stop(); lineNo++;
        }
        if(!story.currentChoices.length) break;
        const timer = +([...lines].reverse().find(l => l.tags.timer)?.tags.timer || 0);
        const ch = story.currentChoices;
        lineNo++;
        const { i, timeout } = await waitChoice(ch.map(c => ({ text: tx(c.text) })), timer);
        if(timeout){ S.meters.bosim = clamp(S.meters.bosim + 5); drawTop(); flash(T("Vaqt tugadi: qaror sizsiz qabul qilindi")); }
        S.log.push({ q: S.qi, k: knot, t: ch[i].text });
        // a citizen's problem is not solved on the spot: the order is carried out later, and the result comes at the end of the month
        if(kindNow === "qabul" && !defB) defB = { t: caseTitle, who: visId ? CHARS[visId].n : "", opt: ch[i].text, ev: [], keyin: false, spent: false };
        const said = tx(ch[i].text); story.ChooseChoiceIndex(i);
        await hokimSays(said, timeout);
        lines = batchLines();
      }
    } finally {
      voice.stop(); hideBubble(); cap.hidden = true; chEl.hidden = true; updateInset();
      O.ring(false); O.phonePose(false); if(mode === "office"){ O.tvLive("tuman"); O.setDoc(null); } if(mode === "home") Hm.leaveGuests();
      ["hokim", "nodira", caller].forEach(id => id && setTalk(id, false));
      caseEl.hidden = true; curDoc = null; clearCards();
      if(defB && defB.ev.length){
        const p1 = defB.keyin ? 1 : Math.min(.97, (defB.spent ? .85 : .62) + (S.ijro || 0));
        // half of the reception orders the hokim checks himself a month later, in the visitor's mahalla
        if(!defB.keyin && visId && CHARS[visId] && rnd() < .5){ const MH = ["navbahor", "shorkol", "oqsoy", "bogishamol", "yangiobod", "dostlik", "guliston", "mustaqillik", "kokterak", "bunyodkor", "tinchlik", "paxtakor", "yangihayot", "chinor", "olmazor", "qorasuv"]; nazorat(defB.t, defB.opt, visId, MH[(knot.length * 7 + S.m) % MH.length], "qabul_" + knot, defB.ev, defB.spent ? .85 : .62, defB.ev.find(x => x[0] === "g")?.[1][0]); }
        else defer(defB.t, defB.who, defB.opt, defB.ev, { p: p1 });
      }
      if(!dead && mode === "office" && visId && O.has(visId)){ O.shot("wide", null, .8); await Promise.race([O.leaveGuests(), sleep(opts.fast ? 50 : 2600)]); }
    }
  }
  function splitDef(evs, B){
    if(!B || !evs || !evs.length) return evs;
    const now = [];
    for(const x of evs){ if(x[0] === "pul" && x[1][0] < 0) B.spent = true; if(x[0] === "keyin") B.keyin = true; if(isLater(x)) B.ev.push(x); else now.push(x); }
    return now;
  }
  function flash(msg){ const d = document.createElement("div"); d.className = "flashmsg"; d.textContent = msg; root.appendChild(d); inTime(() => d.remove(), 2500); }
  async function docModal(){
    if(!curDoc) return; const d = curDoc; const [kn, kc] = DOC_KIND[d.kind] || DOC_KIND.masala;
    const md = modal(`<div class="docm" style="--kc:${kc}"><small class="dhd">${T("O'zbekiston Respublikasi · Bog'iston tumani hokimligi")}</small><div class="dk"><span>${esc(T(kn))}</span><small>${esc(d.date)}</small></div><h2>${esc(d.title)}</h2><ul>${d.lines.map(l => `<li>${esc(l)}</li>`).join("")}</ul><p class="sub">${esc(d.foot)}</p></div>${ok1("Yopish")}`, "doc");
    if(mode === "office") O.shot("desk", null, .8);
    await btnWait(md, "[data-v]"); closeModal();
  }
  async function histModal(){
    const md = modal(`<h2>${T("Suhbat tarixi")}</h2><p class="sub">${esc(tt(caseTitle) || T("Joriy masala"))}</p><div class="hist">${hist.length ? hist.map(h => `<p>${h.n ? `<b>${esc(h.n)}:</b> ` : ""}${esc(h.t)}</p>`).join("") : `<p>${T("Hozircha bo'sh.")}</p>`}</div>${ok1("Yopish")}`);
    await btnWait(md, "[data-v]"); closeModal();
  }
  function currentPlan(){ const p = PLAN[S.qi]; return typeof p === "function" ? p({ buyruq: V("buyruq"), sotildi: V("sotildi") }) : (p || []); }

  // ---------- modals ----------
  const ok1 = t => `<div class="acts"><button class="mbtn pri" data-v="1">${T(t)}</button></div>`, kp1 = (n, v, x = "") => `<div><small>${T(n)}</small><b>${v}</b>${x}</div>`;
  function modal(html, cls = ""){ ov.hidden = false; ov.innerHTML = `<div class="md ${cls}">${html}</div>`; return ov.firstElementChild; }
  function closeModal(){ ov.hidden = true; ov.innerHTML = ""; }
  function btnWait(el, sel){ return new Promise(res => { el.querySelectorAll(sel).forEach(b => b.onclick = () => res(b.dataset.v)); const f = el.querySelector(sel); if(f) f.focus(); }); }
  async function newsModal(lines){
    const head = lines[0], title = tx(head.tags.title);
    if(head.tags.cam) W.focus(head.tags.cam);
    voice.say((title || head.text), vinfo(null));
    const body = (title ? lines : lines.slice(1)).filter(l => l.text);
    const all = lines.flatMap(l => l.ev);
    const md = modal(`<div class="mast"><span>${T("«Bog'iston haqiqati»")}</span><span>${T("{0}-yil", 2027 + Math.floor(S.qi / 4))}</span></div><h2>${esc(title || head.text)}</h2>${body.map(l => `<p>${esc(l.text)}</p>`).join("")}<div class="fx" style="margin-left:0"></div>${ok1("Davom etish")}`, "news");
    await sleep(500);
    applyEvents(all, md.querySelector(".fx"));
    await btnWait(md, "[data-v]"); voice.stop(); closeModal();
  }
  async function quarterReport(){
    const y = 2027 + Math.floor(S.qi / 4), q = S.qi % 4, yr = Math.floor(S.qi / 4);
    const items = currentPlan();
    const nv = items.filter(k => VWHO[k]).length, nm = items.filter(k => !VWHO[k] && k !== "k_kengash").length;
    const I = S.ind, load = I.oquvchi / I.orin;
    const md = modal(`${q === 0 ? `<div class="yr">${T("{0}-YIL", yr + 1)} · ${T(STAJ[yr]).toUpperCase()}</div>` : ""}<h2>${T("{0}-yil, {1}-chorak", y, q + 1)}</h2>
      <p class="sub">${q === 0 ? T("Yangi yil budjeti: {0} mlrd so'm. Shundan taxminan {1} mlrd majburiy xarajatlarga ketadi (kommunal to'lovlar, oshxonalar, yo'l, obodonlashtirish, avariyalar): qarorlar uchun {2} mlrd qoladi.", BUDGET_YEAR[yr], f1(mandYear(yr)), f1(BUDGET_YEAR[yr] - mandYear(yr))) + " " : ""}${yr >= 2 ? T("Endi qarorlar vaqt bilan cheklangan.") + " " : ""}${T("Bu chorakda: {0}.", (nv ? T("{0} ta fuqaro qabuli", nv) : T("qabul yo'q")) + (nm ? ", " + T("{0} ta katta masala", nm) : ""))}</p>
      <div class="kp">${kp1("Aholi", fmt(I.aholi))}${kp1("Bog'cha qamrovi", f1(I.mtt) + "%")}${kp1("Maktab yuklamasi", f2(load) + "x")}${kp1("Ishsizlik", f1(I.ishsiz) + "%")}${kp1("Budjet qoldig'i", mlrd(f1(S.budget)))}${kp1("Aholi ishonchi", Math.round(trust(S)))}</div>
      <p class="note">${T("Maslahat: qaror oldidan yuqoridagi «Tuman» tugmasini bosib, ma'lumotlarga qarang. Xaritani sichqoncha yoki barmoq bilan aylantirish mumkin.")}</p>
      ${ok1("Chorakni boshlash")}`, "rep");
    await btnWait(md, "[data-v]"); closeModal();
  }
  async function restModal(){
    const md = modal(`<h2>${T("Chorak yakunlandi")}</h2><p class="sub">${T("Bosim: {0}/100. Bosim 70 dan oshsa, qaror vaqti qisqaradi, 100 ga yetsa, majburiy dam olasiz.", Math.round(S.meters.bosim))}</p>
      <div class="rest">${[["oila", "Oila bilan kechki ovqat.", "Bosim −8"], ["sport", "Sport va sayr.", "Bosim −6, keyingi chorakda bosim sekinroq o'sadi"], ["ish", "Shanba-yakshanba ham ishlayman.", "Viloyat ishonchi +3, bosim +5"]].map(([v, a, b], i) => `<button class="op" data-v="${v}"><i>${"ABC"[i]}</i><span><b>${T(a)}</b> ${T(b)}</span></button>`).join("")}</div>`);
    const v = await btnWait(md, "[data-v]"); closeModal();
    if(v === "oila") S.meters.bosim = clamp(S.meters.bosim - 8);
    if(v === "sport"){ S.meters.bosim = clamp(S.meters.bosim - 6); S.sport = true; }
    if(v === "ish"){ S.meters.bosim = clamp(S.meters.bosim + 5); S.meters.viloyat = clamp(S.meters.viloyat + 3); }
    drawTop();
  }
  async function quiz(){
    const yr = Math.floor(S.qi / 4);
    const ids = S.cards.filter(id => S.cardYear[id] === yr && CARDS[id].q).slice(-3);
    if(ids.length < 2) return;
    let ok = 0;
    for(let n = 0; n < ids.length; n++){
      const c = CARDS[ids[n]], q = c.q; const order = [0, 1, 2].sort(() => Math.random() - .5);
      const md = modal(`<div class="yr">${T("MALAKA OSHIRISH")} · ${n + 1}/${ids.length}</div><h2>${esc(T(q.s))}</h2><div class="ops quiz">${order.map((o, i) => `<button class="op" data-v="${o}"><i>${String.fromCharCode(65 + i)}</i><span>${esc(T(q.o[o]))}</span></button>`).join("")}</div><p class="res"></p><div class="acts"></div>`);
      const v = +(await btnWait(md, "[data-v]"));
      md.querySelectorAll(".op").forEach(b => { b.disabled = true; if(+b.dataset.v === q.a) b.classList.add("ok"); else if(+b.dataset.v === v) b.classList.add("no"); });
      if(v === q.a) ok++;
      md.querySelector(".res").innerHTML = `<b>${T(v === q.a ? "To'g'ri." : "Noto'g'ri.")}</b> ${esc(T(c.x))}`;
      md.querySelector(".acts").innerHTML = `<button class="mbtn pri" data-v="n">${T("Keyingi")}</button>`;
      await btnWait(md, '[data-v="n"]');
    }
    const up = ok >= Math.ceil(ids.length * .66) && S.malaka < 3;
    if(up) S.malaka++;
    S.meters.bosim = clamp(S.meters.bosim - ok * 2);
    const md = modal(`<h2>${T("Malaka oshirish: {0}", ok + "/" + ids.length)}</h2><p>${up ? T("Malaka darajangiz oshdi ({0}): endi qaror vaqti 10% uzoqroq.", S.malaka + "/3") : T("Bu safar malaka oshmadi. Daftardagi kartalarni qayta o'qing.")}</p>${ok1("Davom etish")}`);
    await btnWait(md, "[data-v]"); closeModal(); drawTop();
  }
  async function notes(){
    const md = modal(`<h2>${T("Bilim daftari")}</h2><p class="sub">${T("{0} ta karta to'plandi. Yil oxirida ulardan savollar beriladi.", S.cards.length)}</p>${S.cards.length ? S.cards.map(id => { const c = CARDS[id]; return `<div class="card" style="margin-left:0"><b>${esc(T(c.t))}</b>${esc(T(c.x))}${srcA(c)}</div>`; }).join("") : `<p>${T("Hali kartalar yo'q. Qaror qabul qilganingizda «Bilasizmi?» kartalari shu yerga yig'iladi.")}</p>`}${ok1("Yopish")}`);
    await btnWait(md, "[data-v]"); closeModal();
  }

  // ---------- simulation tick ----------
  function tick(){
    const I = S.ind; S.prev = { ...I };
    const y = 2027 + Math.floor(S.qi / 4);
    const rate = 20.1 - .45 * (y - 2027);
    const b = I.aholi * rate / 1000 / 4, dth = I.aholi * 4.7 / 1000 / 4, mig = -I.aholi * (.0012 + Math.max(0, I.ishsiz - 5) * .0006) / 4;
    I.aholi += b - dth + mig; S.yb += b;
    I.mtt = clamp(I.mtt + .18); I.oquvchi *= y < 2030 ? 1.005 : 1.003;
    I.yol = clamp(I.yol + .3); I.ishsiz = clamp(I.ishsiz - .04, 1.5, 15); I.kambag = clamp(I.kambag - .07, 1, 20);
    I.migr = Math.round(I.migr * (I.ishsiz > 5 ? 1.01 : .99));
    if(S.qi % 4 === 3){ S.births[y] = Math.round(S.yb); S.yb = 0; }
    const yr = Math.floor(S.qi / 4); const base = (yr >= 2 ? 9 : 6) * (S.sport ? .5 : 1); S.sport = false;
    S.meters.bosim = clamp(S.meters.bosim + base); S.maxBosim = Math.max(S.maxBosim, S.meters.bosim);
    if(S.budget < 0){ S.meters.viloyat = clamp(S.meters.viloyat - 5); flash(T("Budjet kamomadi: viloyat ishonchi −5")); }
    // trust slowly regresses to 50
    GROUPS.forEach(g => { S.groups[g.k] += (50 - S.groups[g.k]) * .03; });
  }
  // the month's weather: seeded by the month (a reload gives the same sky), shaped by the season
  function wxFor(m){
    if(S.sky && S.sky.m === m) return S.sky.k; // the day of a snowstorm or of a mudflow warning
    const r = ((m * 2654435761) >>> 0) % 1000 / 1000, mo = m % 12;
    const T = { 11: [["snow", .5], ["fog", .18], ["cloudy", .17]], 0: [["snow", .62], ["fog", .15], ["cloudy", .13]], 1: [["snow", .45], ["rain", .15], ["cloudy", .2]],
      2: [["rain", .38], ["cloudy", .22]], 3: [["rain", .42], ["cloudy", .2]], 4: [["rain", .25], ["cloudy", .15]],
      5: [["rain", .06]], 6: [["rain", .04]], 7: [["rain", .05], ["cloudy", .08]],
      8: [["rain", .15], ["cloudy", .2]], 9: [["rain", .3], ["cloudy", .25], ["fog", .1]], 10: [["rain", .32], ["fog", .18], ["cloudy", .22]] }[mo];
    let acc = 0; for(const [k, p] of T){ acc += p; if(r < acc) return k; } return null;
  }
  // New Year promises: judged a year later by the indicator they name
  const VADA = { yol: { t: "12 ta ko'cha asfaltlanadi", good: d => d <= -1.5 }, mtt: { t: "bog'cha navbati qisqaradi", good: d => d >= 2 }, ishsiz: { t: "ishsizlik kamayadi", good: d => d <= -.3 }, suv: { t: "suvsiz mahallalarga suv keladi", good: d => d >= 2 } };
  function vadaNow(){
    const v = S.vada; if(!v || !VADA[v.k] || S.m - v.m < 11) return ["", v && VADA[v.k] ? T(VADA[v.k].t) : ""];
    return [VADA[v.k].good(S.ind[v.k] - v.base) ? "bajarildi" : "bajarilmadi", T(VADA[v.k].t)];
  }
  const WX_TXT = { snow: "qor yog'yapti", rain: "yomg'ir", fog: "tuman", cloudy: "bulutli" };
  function seasonFor(qi){ return ["winter", "spring", "summer", "autumn"][qi % 4]; }
  function applyWorld(){
    const sea = seasonOfMonth(S.m % 12); W.setSeason(sea); W.setTime("day"); O.setSeason(sea); O.setTOD("day"); W.setSmoke(S.world.smoke !== false);
    W.setWeather(wxFor(S.m)); W.setArcha(S.m % 12 === 11 || S.m % 12 === 0); W.setSchoolBuses(S.flags.maktab_avtobus ? 3 : 0);
    W.setExtraTraffic((S.sites.yangi_bozor && S.sites.yangi_bozor.stage === "done" ? 8 : 0) + (S.sites.shifoxona && S.sites.shifoxona.stage === "done" ? 5 : 0));
    for(const [joy, s] of Object.entries(S.sites)) W.setSite(joy, s.stage, s.kind);
    S.life.uy = S.life.uy || "kv"; W.setHome(S.life.uy); Hm.setStyle(S.life.uy);
  }

  // ---------- personal life & economy events from the story ----------
  // thousands of so'm as words: 860 -> "860 ming so'm", 1150 -> "1 million 150 ming so'm" (in English as a number: 1,150,000 soums)
  function somFmt(th){ th = Math.round(th / 10) * 10; const m = Math.floor(th / 1000), k = th % 1000; return m && k ? T("{0} million {1} ming so'm", m, k, fmt(th * 1000)) : m ? T("{0} million so'm", m) : T("{0} ming so'm", k); }
  function ensurePrices(){ const E = S.econ; for(const g in GOODS) if(!E.price[g]) E.price[g] = goodPriceNow(g); }
  function goodPriceNow(g){ return goodPrice(S.econ, g, S.m); }
  function addFault(why){ const lv = fault(S, why); S.jazoWhy.push(why); if(S.jazoWhy.length > 6) S.jazoWhy.shift(); if(lv) S.pendJazo = Math.max(S.pendJazo, lv); flash(T("Intizom: ogohlantirish bali ({0})", tt(why))); drawTop(); }
  const liquid = L => Math.max(0, L.cash) + L.dep + L.usd + L.gold;
  function life(n, a, chips){
    const L = S.life;
    switch(n){
      case "hamyon": if(a[0]){ L.cash += a[0]; chips.push([T("Hamyon"), a[0], mln(sgn(a[0]))]); } return true;
      case "uyi": { L.uy = a[0]; L.uyM = S.m; Hm.setStyle(L.uy); W.setHome(L.uy); chips.push([T(a[0] === "hovli" ? "Hovliga ko'chdingiz" : "Kvartira remont qilindi"), 1, ""]); return true; }
      case "ipoteka": { const P = a[0], r = .015, n = 240; L.ipo = P; L.ipoPay = Math.round(P * r / (1 - Math.pow(1 + r, -n)) * 100) / 100; chips.push([T("Ipoteka"), -1, T("oyiga {0} mln", f1(L.ipoPay))]); return true; }
      case "_bet": chips.push([T(a[0] ? "Stavka yutdi" : "Stavka yutqazdi"), a[0] ? 1 : -1, mln(a[0] ? "+" + f1(a[1] * .9) : "−" + f1(a[1]))]); return true;
      case "baxt": L.happy = clamp(L.happy + a[0]); chips.push([T("Oila baxti"), a[0], sgn(a[0])]); return true;
      case "sogliq": L.health = clamp(L.health + a[0]); chips.push([T("Sog'liq"), a[0], sgn(a[0])]); return true;
      case "odat": { const [k, v] = a;
        if(k === "chekish"){ const was = L.smoke; L.smoke = v > 0; if(v > 0 && !was) L.smokeM = S.m; if(was !== L.smoke) chips.push([T(v > 0 ? "Chekish boshlandi" : "Chekish tashlandi"), v > 0 ? -1 : 1, T("{0} mln/oy", (v > 0 ? "−" : "+") + f2(.75))]); }
        else if(k === "ichish"){ L.drink += v; chips.push([T("Ichkilik"), -1, T("+{0} qadah", v)]); }
        else if(k === "qimor"){ L.gamble = clamp(L.gamble + v); chips.push([T("Qimorga moyillik"), -v, sgn(v)]); }
        else if(k === "sport"){ L.sport = true; chips.push([T("Sport"), 1, T("har kuni")]); }
        return true; }
      case "intizom": for(let i = 0; i < a[0]; i++) addFault(caseTitle || "tartib buzilishi"); return true;
      case "xazina": L.cash += a[0]; if(L.taken <= 0) L.takenM = S.m; L.taken += a[0]; chips.push([T("Budjetdan olindi"), -1, mln("+" + f1(a[0]))]); return true;
      case "pora": L.pora = (L.pora || 0) + a[0]; return true;
      case "invest": { const [k, v] = a; const amt = Math.max(0, Math.min(v, L.cash)); if(amt <= 0) return true; L.cash -= amt;
        if(k === "pir"){ L.pir += amt; L.pirM = 0; L.pirLife = 3 + Math.floor(rnd() * 4); } else L[k] = (L[k] || 0) + amt;
        chips.push([T(k === "pir" ? "«Loyiha»ga qo'yildi" : ASSETS[k].t), 0, mln(f1(amt))]); return true; }
      case "qarz": L.debt += a[0]; L.cash += a[0]; chips.push([T("Kredit"), -1, T("+{0} mln qarz", f1(a[0]))]); return true;
      case "tolov": L.rec.push({ t: a[0], v: a[1], n: a[2] }); chips.push([T(a[0]), -1, T("{0} mln/oy", f1(a[1]))]); return true;
      case "rejim": L.rule = a[0]; return true;
      case "ochish": { const k = a[0]; S.flags[k] = true; if(k === "bukmeker") L.bukmeker = true; if(k === "bukmeker_yop") L.bukmeker = false; if(k === "repetitor") L.tutor = true; if(k.startsWith("toy_")) S.flags.toy = k.slice(4); if(k === "eksport") S.econ.eksport = true; return true; }
      case "toy": { const t = S.flags.toy || "kichik"; const cost = t === "katta" ? 140 : t === "homiy" ? 40 : 50; L.cash -= cost; if(t === "homiy") L.pora = (L.pora || 0) + 100; chips.push([T("To'y xarajati"), -1, mln("−" + cost)]); return true; }
      case "komir_gacha": { const need = Math.max(0, a[0] - S.econ.komir); if(need > 0){ const r = buyKomir(S, need); if(r.ok) chips.push([T("Ko'mir"), 0, T("+{0} t, {1} mlrd", fmt(need), f1(-r.mlrd))]); } return true; }
      case "zaxira": { const r = trade(S, a[0], a[1], "buy"); if(r.ok) chips.push([T("{0} zaxiraga", T(GOODS[a[0]].t)), 0, T("+{0} t, {1} mlrd", fmt(r.t), "−" + f1(-r.mlrd))]); return true; }
      case "sotish": { for(const g in GOODS){ const r = trade(S, g, S.econ.ombor[g], a[1]); if(r.ok){ chips.push([T(a[1] === "export" ? "{0} eksportga" : "{0} bozorga", T(GOODS[g].t)), 1, mlrd("+" + f1(r.mlrd))]); if(r.trust){ S.groups.oila = clamp(S.groups.oila + r.trust * 2); S.groups.keksa = clamp(S.groups.keksa + r.trust * 2); chips.push([T("Bozor narxi"), r.trust > 0 ? 1 : -1, T(r.trust > 0 ? "pasaydi" : "baland qoldi")]); } } } return true; }
      case "soliq": S.econ.koef = a[0]; return true;
      case "majburiyat": (S.recur = S.recur || []).push({ t: a[0], v: a[1], n: a[2] }); chips.push([T("Har oylik majburiyat"), -1, T("{0} mlrd × {1} oy", a[1] < .05 ? String(a[1]).replace(".", TL.li === 2 ? "." : ",") : f1(a[1]), a[2])]); return true;
      case "tejash": S.econ.tejash = a[0]; chips.push([T("Tejash rejimi"), 0, T("{0} oy", a[0])]); return true;
      case "ijro": S.ijro = Math.max(-.2, Math.min(.25, (S.ijro || 0) + a[0])); chips.push([T("Ijro intizomi"), a[0] > 0 ? 1 : -1, T(a[0] > 0 ? "kuchaydi" : "susaydi")]); return true;
      case "vada_ber": S.vada = a[0] ? { k: a[0], m: S.m, base: S.ind[a[0]] } : null; if(a[0]) chips.push([T("Va'da berildi"), 0, T(VADA[a[0]].t)]); return true;
    }
    return false;
  }
  // ---------- month plan ----------
  function monthItems(){
    const items = currentPlan(); const n = items.length, mi = S.m % 3;
    const sizes = [0, 1, 2].map(i => Math.floor(n / 3) + (i < n % 3 ? 1 : 0));
    const st = sizes.slice(0, mi).reduce((x, y) => x + y, 0); return items.slice(st, st + sizes[mi]);
  }
  function econItems(){
    if(S.life.out) return []; const mo = S.m % 12, out = [];
    if(mo === 8) out.push("e_komir");
    if(mo === 9) out.push("e_zaxira");
    if(mo === 2 && S.m >= 12 && S.econ.ombor.kartoshka + S.econ.ombor.piyoz > 50) out.push("e_zaxira_sot");
    if(S.m === 19) out.push("e_eksport");
    const NEW = { 4: "k_kompyuter", 8: "t_maktab_avtobus", 9: "l_bozor", 10: "c_dacha", 12: "l_lunapark", 13: "o_orinbosar1", 14: "s_navroz", 15: "c_intervyu", 17: "s_aquapark", 20: "o_orinbosar2", 21: "l_oybarchin", 26: "l_shifoxona", 27: "c_konsert", 28: "k_tender_maktab", 32: "s_qovun", 34: "c_futbol", 40: "k_avtopark", 46: "c_kredit" };
    if(NEW[S.m]) out.push(NEW[S.m]);
    if([7, 19, 31, 43, 55].includes(S.m)) out.push("k_majlis");
    if(mo === 11 && S.m < 59) out.unshift("n_yangi_yil");
    return out;
  }
  function afterKnot(k){
    if(k === "m_ishdan") S.life.out = true;
    if(k === "m_oqlanish" && S.life.out){ S.life.out = false; const comp = SALARY * S.life.outMonths; S.life.cash += comp; flash(T("Lavozimga tiklandingiz: {0} oylik maosh qoplandi (+{1} mln)", S.life.outMonths, f1(comp))); S.life.outMonths = 0; drawTop(); }
  }
  function monthBanner(){
    const d = document.createElement("div"); d.className = "hk-month";
    const sea = seasonOfMonth(S.m % 12); const wx = wxFor(S.m); d.innerHTML = `<small>${T({ winter: "Qish", spring: "Bahor", summer: "Yoz", autumn: "Kuz" }[sea])}${wx ? " · " + T(WX_TXT[wx]) : ""}</small><b>${sana(S.m)}</b>`;
    root.appendChild(d); inTime(() => d.remove(), 2600); return sleep(opts.fast ? 0 : 1200);
  }
  // ---------- afternoon: walking through the district ----------
  function pickSpots(){
    S.season = seasonOfMonth(S.m % 12); ensurePrices(); S.priceHigh = S.econ.price.piyoz > 5200 || S.econ.price.kartoshka > 5600;
    const done = S.hotDone || (S.hotDone = {}), off = S.hotOff || (S.hotOff = {}), tl = S.tplLast || (S.tplLast = {});
    // deadlines that ran out come first: the hokim goes back to check
    const fol0 = (S.due || []).filter(d => d.m <= S.m && ALLFOL[d.id]).map(d => { const F = ALLFOL[d.id], v = d.ok ? F.ok : F.no; return { ...F, id: d.id, say: v.say, ops: v.ops, follow: true }; });
    const gen = (S.due || []).filter(d => d.m <= S.m && d.gen).sort((a, b) => a.m - b.m).map(d => {
      const G = d.gen, again = G.tries > 0, k = (d.id.length + S.m) % 3;
      const say = `«${short(tt(G.opt, S.ayol))}» — ${d.ok ? T(NZ_OK[k]) : (again ? T("Kechirgan edingiz, ikki hafta muddat ham o'tdi.") + " " : "") + T(NZ_NO[k])}`; // put together here: tt() leaves it as it is
      const gk = G.grp || "oila";
      const ops = d.ok ? [["Mas'ullarga rahmat, natija tuman kanalida e'lon qilinsin", { later: true, ijro: .01, g: { [gk]: 2 } }], ["Nazoratdan olaman", { later: true, g: { [gk]: 1 } }]]
        : [[again ? "Mas'ulni intizomiy javobgarlikka tortaman va jarima, ish uning hisobidan" : "Mas'ulga ma'muriy jarima, ish bir haftada uning hisobidan", { later: true, jarima: "Mas'ul tashkilot", ijro: again ? .03 : .02, m: { halol: 1 }, g: { [gk]: 1 } }],
           [again ? "Yana kechiraman, yana ikki hafta" : "Kechiraman: oxirgi marta, ikki hafta muddat", { kechir: true, g: { [G.grp || "oila"]: again ? -3 : -1 }, ijro: again ? -.02 : 0 }],
           ["Hokimlik o'zi bajaradi, xarajat keyin undiriladi (0,03 mlrd)", { pul: -.03, later: true }]];
      return { id: d.id, t: ["Nazorat: {0}", G.t], vaqt: 20, ico: "✓", c: "#2a5ea8", who: G.who, loc: G.loc, siteKey: G.siteKey, follow: true, genRec: d, say, ops };
    });
    const fol = [...fol0, ...gen].slice(0, 3);
    const ok = ALLHOT.filter(h => { if(done[h.id] !== undefined) return false; if(h.tpl && tl[h.tpl] !== undefined && S.m - tl[h.tpl] < 4) return false; try { return h.when(S); } catch(e){ return false; } });
    const seasonal = h => { try { return !["winter", "spring", "summer", "autumn"].every(se => h.when({ ...S, season: se })); } catch(e){ return false; } };
    const score = h => (off[h.id] !== undefined ? 8 - Math.min(8, S.m - off[h.id]) : 0) + (h.tpl ? 4 : 0) - (seasonal(h) ? 3 : 0) + rnd() * 6;
    ok.sort((x, y) => score(x) - score(y));
    const pick = []; let tpls = 0, perks = 0;
    for(const h of ok){ if(pick.length >= (fol.length >= 2 || (S.work && S.work.length >= 2) ? 2 : 3)) break; if(h.tpl && tpls >= (ok.filter(x => !x.tpl).length < 25 ? 2 : 1)) continue; if(h.tpl && pick.some(x => x.tpl === h.tpl)) continue; if(h.perk && perks >= 1) continue; pick.push(h); if(h.tpl) tpls++; if(h.perk) perks++; }
    pick.forEach(h => { off[h.id] = S.m; });
    return [...fol, ...pick];
  }
  // what a decision changes right away (money, conscience, stress) and what only shows when the order is carried out
  const goodKo = (k, v) => ["yol", "ishsiz", "kambag", "migr"].includes(k) ? v < 0 : v > 0;
  const isLater = ([n, a]) => (n === "g" && a[1] > 0) || (n === "m" && a[0] === "viloyat" && a[1] > 0) || (n === "ko" && goodKo(a[0], a[1]));
  function defer(t, who, opt, ev, o = {}){
    if(!ev.length) return;
    S.pending = S.pending || [];
    S.pending.push({ t, who, opt, ev, p: o.p ?? .7, due: S.m + (o.lag || 0), okT: o.okT || null, noT: o.noT || null });
    const row = document.createElement("div"); row.className = "fxr"; row.innerHTML = `<span class="pend">${T("Topshiriq berildi")} <b>${T("natijasi keyinroq")}</b></span>`; fxs.appendChild(row); inTime(() => row.remove(), 3400);
  }
  function nazorat(t, opt, who, loc, siteKey, ev, p, grp){
    S.due = S.due || [];
    S.due.push({ id: "nz_" + siteKey + "_" + S.m, m: S.m + 1, ok: rnd() < Math.min(.95, p + (S.ijro || 0)), gen: { t, opt, who, loc, siteKey, ev, p, grp: grp || "oila", tries: 0 } });
    const row = document.createElement("div"); row.className = "fxr"; row.innerHTML = `<span class="pend">${T("Nazoratga olindi")} <b>${T("bir oydan keyin o'zingiz tekshirasiz")}</b></span>`; fxs.appendChild(row); inTime(() => row.remove(), 3400);
  }
  function applyHot(e, h, opt, whoN){
    caseTitle = h.t; const ev = [];
    if(e.pul) ev.push(["pul", [e.pul]]);
    for(const [k, v] of Object.entries(e.g || {})) ev.push(["g", [k, v]]);
    for(const [k, v] of Object.entries(e.m || {})) ev.push(["m", [k, v]]);
    for(const [k, v] of Object.entries(e.ko || {})) ev.push(["ko", [k, v]]);
    if(e.life && e.life.cash) ev.push(["hamyon", [e.life.cash]]);
    if(e.pora) ev.push(["pora", [e.pora]]);
    if(e.intizom) ev.push(["intizom", [e.intizom]]);
    if(e.komir){ const r = buyKomir(S, e.komir); if(r.ok) ev.push(["pul", [0]]); }
    if(e.flag) S.flags[e.flag] = true;
    if(e.due){ S.due = S.due || []; S.due.push({ id: e.due, m: S.m + 1, ok: rnd() < (ALLFOL[e.due] ? ALLFOL[e.due].p : .5) + (S.ijro || 0) }); flash(T("Muddat belgilandi: bir oydan keyin shu yerga qaytib tekshirasiz")); }
    if(e.jarima) flash(T("{0}ga ma'muriy jarima qo'llandi, ish uning hisobidan bajariladi", T(e.jarima)));
    if(e.ijro) ev.push(["ijro", [e.ijro]]);
    const R0 = h.genRec;
    if(R0 && e.later && R0.gen.ev && R0.gen.ev.length) ev.push(...R0.gen.ev);
    if(R0 && e.kechir){ S.due.push({ ...R0, m: S.m + 1, ok: rnd() < Math.min(.95, (R0.gen.p || .6) + .25 + (S.ijro || 0)), gen: { ...R0.gen, tries: (R0.gen.tries || 0) + 1 } }); flash(T("Kechirildi: ikki haftadan keyin yana tekshirasiz")); }
    // emergencies, celebrations and deadline checks happen in front of the hokim; ordinary orders are carried out later
    const now = h.must || h.perk || h.follow || e.due ? ev : ev.filter(x => !isLater(x)), later = now === ev ? [] : ev.filter(isLater);
    applyEvents(now);
    // an order to a responsible body: the hokim comes back in a month to check it (fine or forgive)
    const p0 = e.pul < 0 ? .85 : .62;
    if(!h.follow && !e.due && (e.nz || (later.length && !h.perk && rnd() < .65))){ nazorat(h.t, opt, h.who, h.loc, h.siteKey || h.id, later, p0, later.find(x => x[0] === "g")?.[1][0]); }
    else defer(h.t, whoN, opt, later, { p: p0, lag: e.pul <= -.1 ? 1 : 0 });
  }
  const whoAt = h => typeof h.who !== "string" ? h.who : CHARS[h.who];
  /** the one who called waits at the place from the beginning of the day and stays there after the talk */
  function waitAt(h){ const id = "w_" + h.id, s = h.site; if(!W.hasActor(id)) W.npc(id, whoAt(h).spec, s.npc[0], s.npc[1], s.x, s.z, "worried"); return id; }
  async function inspect(h){
    const c = whoAt(h), wid = typeof h.who !== "string" ? "hot_" + h.id.replace(/_tek$/, "") : h.who; // the voice belongs to the person, the figure (aid) to the place
    const own = h.who === "nodira", aid = own ? "nodira" : waitAt(h); if(own) W.walk.speaker(h.id); W.walk.face(...h.site.npc);
    cap.hidden = true; updateInset();
    const cn = T(c.n), txt = tt(h.say, S.ayol), ops = h.ops.map(o => tt(o[0], S.ayol));
    showBubble(aid, cn, tt(h.t) + " · " + tt(c.r), "m-worried"); setTalk(aid, true);
    hist.push({ n: cn, t: txt });
    voice.say(txt, voiceParams(wid, c.spec, S.ayol)); await typeInto(bubTx, txt);
    const { i } = await waitChoice(ops.map(text => ({ text })), 0);
    setTalk(aid, false); voice.stop(); hideBubble();
    S.hotDone = S.hotDone || {}; if(!h.follow) S.hotDone[h.id] = S.m; if(h.tpl){ S.tplLast = S.tplLast || {}; S.tplLast[h.tpl] = S.m; } if(h.mtpl){ S.mtl = S.mtl || {}; S.mtl[h.mtpl] = S.m; }
    const e = h.ops[i][1]; if(h.follow) S.due = (S.due || []).filter(d => d.id !== h.id); applyHot(e, h, h.ops[i][0], c.n);
    showBubble("hokim", T("Siz"), T("Tuman hokimi"), "me"); await typeInto(bubTx, ops[i]); await sleep(opts.fast ? 0 : 1000); hideBubble();
    if(e.open === "budjet") await budjetPanel();
    if(own) W.walk.speaker(); S.walkSeen = S.walkSeen || {}; S.walkSeen[h.id] = S.m;
  }
  const hm = m => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(Math.floor(m % 60)).padStart(2, "0")}`;
  async function askChoice(text, options){
    cap.hidden = false; capP.textContent = text; updateInset();
    const { i } = await waitChoice(options.map(t => ({ text: t })), 0);
    cap.hidden = true; updateInset(); return i;
  }
  // afternoon: the hokim tours the district in the service car and gets out at each place
  // where each place stands in the district
  const SPOT_LOC = { qor: "navbahor", qozonxona: "maktab", gaz: "shorkol", ariq: "oqsoy", narx: "bozor", hosil: "dala", navbat: "poli", chuqur: "sharqyol", chiqindi: "sanoat", maydon: "park", pandus: "dokon", lenta: "dokon2", konvert: "bogcha", noqonuniy: "navbahor", suvq: "shorkol", quvur: "navbahor", hisobot: "hokimiyat", boron: "sharqyol", yongin: "bozor" };
  const FOL_BASE = { pandus_tek: "pandus", chiqindi_tek: "chiqindi", navbat_tek: "navbat", qurilish_tek: "noqonuniy" };
  function spotSite(h, used){
    const key = h.siteKey || FOL_BASE[h.id] || h.id, base = siteFor(key, h.loc || SPOT_LOC[key] || "markaz"), fx = Math.sin(base.park.ry), fz = Math.cos(base.park.ry);
    // the place itself, or a little farther along the street if it is taken, narrow (a wall, a tree, a pillar) or the faces would be hidden
    const at = t => { const x = base.x + fx * t, z = base.z + fz * t, park = t ? parkFor(x, z) : base.park, ax = x - park.x, az = z - park.z, l = Math.hypot(ax, az) || 1; return { ...base, x, z, park, npc: [x + ax / l * .21, z + az / l * .21] }; };
    let st = null, any = null; for(const t of [0, .35, -.35, .7, -.7, 1.1, -1.1, 1.5, -1.5, 2, -2, 2.6, -2.6, 3.3, -3.3, 4.2, -4.2]){ const q = at(t); if(used.some(u => Math.hypot(u.x - q.x, u.z - q.z) < .9)) continue; any = any || q; if(W.spotOk(q.x, q.z, q.npc, q.park)){ st = q; break; } }
    st = st || any || at(0); used.push(st); return st;
  }
  // traffic jams: what blocks the road and what the hokim can order about it
  const JAMS = [
    { t: "Kunduzi yo'l ta'miri, aylanma yo'l belgisi yo'q", say: "Hokim, oldinda yo'l ta'miri. Pudratchi kunduzi, eng gavjum paytda asfaltni buzgan, aylanma yo'lni ham ko'rsatmagan.",
      ops: [["Ta'mirni tungi soatlarga ko'chirish: pudratchiga yozma topshiriq", { g: { ishchi: 3 } }, "Pudratchi endi 22:00 dan keyin ishlaydi, kunduzi probka yo'q."], ["YHXX bilan aylanma yo'l va belgilar qo'yish", { g: { ishchi: 2 } }, "Aylanma yo'l belgilari qo'yildi, haydovchilar oldindan biladi."], ["Aralashmayman, ta'mir tugashi kerak", { g: { ishchi: -2 } }]] },
    { t: "Chorrahada svetofor ishlamayapti", say: "Svetofor ertalabdan o'chgan. Hamma bir-biriga yo'l bermay, chorraha tiqilib qolgan.",
      ops: [["Bugunoq ta'mirlash va inspektor qo'yish (0,01 mlrd)", { pul: -.01, g: { ishchi: 2, oila: 1 } }, "Svetofor kechqurungacha ishga tushdi."], ["Aqlli svetofor tizimi loyihasi (0,08 mlrd)", { pul: -.08, g: { ishchi: 3 }, ko: { yol: -.3 } }, "Asosiy chorrahalarga aqlli svetofor o'rnatildi, kutish vaqti kamaydi."]] },
    { t: "Bozor oldida ikki qator to'xtab olgan mashinalar", say: "Bozor oldida mashinalar ikki qator to'xtab olgan, yo'lning yarmi yopiq. Har kuni shu ahvol.",
      ops: [["Bozor yonida to'xtash joyi va evakuator xizmati", { g: { ishchi: 3, tadbir: -1 } }, "Bozor yonida 60 o'rinli to'xtash joyi ochildi, yo'l bo'shadi."], ["YHXX reydi o'tkazsin", { g: { ishchi: 1 } }, "Reyd o'tdi, bir hafta tartib bo'ldi."]] },
    { t: "To'y korteji yo'lni to'sib qo'ygan", say: "To'y korteji yo'l o'rtasida to'xtab, yarim soatdan beri suratga tushyapti. Orqada o'nlab mashina.",
      ops: [["Mahalla raislari orqali kortej qoidalarini tushuntirish", { g: { oila: 1, ishchi: 2 } }, "Mahallalarda kortej tartibi bo'yicha suhbatlar o'tdi, bunday holat kamaydi."], ["YHXX jarima qo'llasin", { g: { oila: -1, ishchi: 1 } }, "Kortej ishtirokchilariga jarima yozildi."]] },
    { t: "Yo'l-transport hodisasi: ikki mashina to'qnashgan", say: "Oldinda ikki mashina to'qnashgan, YHXX hali kelmagan. Yo'l butunlay yopilgan.",
      ops: [["Tez yordam va YHXXni chaqiraman, xavfli joyni qayta loyihalash (0,05 mlrd)", { pul: -.05, g: { ishchi: 2, oila: 1 } }, "Xavfli burilish qayta chizildi, to'siq va belgilar qo'yildi."], ["YHXX o'zi hal qiladi", {}]] },
    { t: "Maktab oldida ota-onalar mashinalari", say: "Maktab tarqaldi: ota-onalar mashinalari yo'lni to'sib qo'ygan, bolalar mashinalar orasidan yuguradi.",
      ops: [["Maktab oldida qisqa to'xtash joyi va navbatchi (0,02 mlrd)", { pul: -.02, g: { oila: 3 } }, "Maktab oldida to'xtash joyi chizildi, navbatchi o'qituvchi turadi."], ["Maktab avtobusi yo'lga qo'yish (0,04 mlrd)", { pul: -.04, g: { oila: 3, ishchi: 1 } }, "Maktab avtobusi qatnay boshladi, ertalab yo'l bo'shadi."]] }
  ];
  const BHM = 440; // ming so'm, 2026-yil 1-sentyabrdan
  async function walkDay(){
    const spots = pickSpots();
    // two or three urgent jobs every day: sometimes a big emergency, the rest from the mahallas
    const nMust = 2 + (rnd() < .45 ? 1 : 0), chosen = [], done0 = S.hotDone || {}, mtl = S.mtl || {};
    const big = ALLMUST.filter(h => { if(typeof opts.must === "string") return h.id === opts.must; const d = done0[h.id]; if(d !== undefined && S.m - d < 18) return false; try { return h.when(S); } catch(e){ return false; } });
    if(big.length && (rnd() < (S.season === "winter" ? .45 : .3) || opts.must)) chosen.push(big[Math.floor(rnd() * big.length)]);
    const cap = chosen.length ? 2 : nMust; // a big emergency takes most of the afternoon: then one more urgent job, not two
    const small = MUSTT.filter(h => done0[h.id] === undefined && (mtl[h.mtpl] === undefined || S.m - mtl[h.mtpl] >= 3) && (() => { try { return h.when(S); } catch(e){ return false; } })());
    for(let k = small.length - 1; k > 0; k--){ const j = Math.floor(rnd() * (k + 1)); [small[k], small[j]] = [small[j], small[k]]; }
    for(const h of small){ if(chosen.length >= cap) break; if(chosen.some(c => c.mtpl === h.mtpl || c.loc === h.loc)) continue; chosen.push({ ...h }); }
    spots.unshift(...chosen);
    // the sky agrees with the urgent call: a snowstorm comes with snow, a mudflow with rain
    const sky = chosen.some(h => h.id === "boron") ? "snow" : chosen.some(h => h.id === "sel_xavf") ? "rain" : "";
    if(sky && wxFor(S.m) !== sky){ S.sky = { m: S.m, k: sky }; W.setWeather(sky); drawTop(); }
    await setMode("walk");
    if(!spots.length){ S.arrive = 18 * 60 + 20; return; }
    const used = [siteFor("start", "hokimiyat")]; for(const h of spots) h.site = spotSite(h, used);
    caseEl.hidden = true;
    let clock = S.dbgClock || 14 * 60, done = false, busy = false, asked = false, target = null, jamDone = false, homeMode = null;
    // during the day Hamid aka drives; the hokim may take the wheel only on the way home
    const shof = () => homeMode !== "self"; S.dbgClock = 0; const END = 18 * 60, LIMIT = 23 * 60;
    const left = new Set(spots.map(h => h.id)); let finish; const fin = new Promise(r => { finish = r; });
    const mustLeft = () => spots.some(h => h.must && left.has(h.id));
    const whereIs = (h, far) => tt(h.site.nm || h.site.name) + " · " + T("{0} daqiqa", h.vaqt || 45) + (far ? " · " + T("{0} m", Math.round(W.walk.dist() * 40)) : "");
    const draw = () => {
      const late = clock >= 20 * 60;
      walkEl.innerHTML = `<div class="wk-h"><b>${T("Tuman bo'ylab")}</b><span class="wk-c ${late ? "late" : clock >= END ? "over" : ""}">${hm(clock)}</span><small>${T(late ? "Uydagilar kutyapti: soat 20:00 dan keyin qaytsangiz, oila norozi bo'ladi." : homeMode === "self" ? "Uyga o'zingiz haydab ketyapsiz: chiziq bo'ylab boring va uy oldida to'xtang." : homeMode ? "Uyga ketyapsiz." : "Hamid aka olib boradi: joyni tanlang. Yo'lda probka bo'lishi mumkin.")}</small></div>
        <div class="wk-l">${spots.map(h => `<button data-w="${h.id}" ${left.has(h.id) ? "" : "disabled"} class="${h.must ? "must" : ""} ${target === h.id ? "sel" : ""}"><i style="background:${h.c}">${h.ico}</i><span>${esc(tt(h.t))}${h.must ? ` <em>${T("majburiy")}</em>` : ""}${h.follow ? ` <em class="fl">${T("nazorat")}</em>` : ""}<small>${esc(whereIs(h, target === h.id && W.walk.dist()))}</small></span></button>`).join("")}</div>
        ${homeMode ? "" : `<div class="wk-a one"><button data-w="end" ${mustLeft() ? "disabled" : ""} title="${mustLeft() ? T("Avval majburiy ishni tugating") : ""}">${T(mustLeft() ? "Majburiy ish bor" : "Uyga qaytish")}</button></div>`}
        ${homeMode === "self" ? `<p class="wk-k">${T("Boshqarish: ← → rul, ↑ gaz, ↓ tormoz va orqaga. O'rtadagi to'siqdan o'tib bo'lmaydi: ko'k qayrilish belgisi yonida yoki chorrahada orqaga buriling.")}</p>` : ""}`;
    };
    const end = () => { if(done) return; done = true; walkEl.hidden = true; driveEl.hidden = true; zoneEl.hidden = true; finish(); };
    const tick = () => { const c = walkEl.querySelector(".wk-c"); if(c){ c.textContent = hm(clock); c.classList.toggle("over", clock >= END); c.classList.toggle("late", clock >= 20 * 60); } W.setClock(clock, S.m); };
    const after = async () => {
      draw();
      if(clock >= END && !asked){ asked = true; await sixOClock(); }
      else if(clock >= LIMIT) await goHome(true);
      else if(!done && !homeMode && !left.size){ flash(T("Bugungi joylar ko'rib chiqildi")); await goHome(); }
    };
    // going home: who takes him (bus, Hamid aka or himself); the evening starts when he is at the door
    const goHome = async (forced) => {
      if(done || homeMode) return; busy = true; W.walk.lock(true); clearCtl(); target = null; W.walk.target(null); W.walk.clearJam();
      const home = homeSite(S.life.uy === "hovli" ? "hovli" : "kv");
      W.walk.add({ id: "uy", x: home.x, z: home.z, park: home.park, lot: home.lot, npc: null, color: "#2f5d9a", icon: "⌂" });
      const i = forced ? 1 : await askChoice(T("Uyga ketasiz: {0}. Kim olib boradi?", T(home.name)), [T("Avtobusda ketaman"), T("Hamid aka tashlab qo'ysin"), T("O'zim haydab ketaman", { f: S.ayol })]);
      homeMode = ["bus", "hamid", "self"][i]; draw();
      if(homeMode === "bus"){ flash(T("Yaqin bekatdan avtobusga chiqasiz, Hamid aka mashinani garajga olib ketadi")); const b = W.walk.takeBus("uy"); await b.done; clock += b.wait + 4 + b.len * 1.2 + b.walk * 2.5; tick(); return atHome(); }
      if(homeMode === "hamid"){ W.walk.auto(true); W.walk.target("uy"); }
      else { W.walk.auto(false); W.walk.target("uy"); driveEl.hidden = false; flash(T("Rul sizda: o'ng qatorda, svetoforga qarab yuring")); }
      busy = false; W.walk.lock(false);
    };
    const atHome = () => { S.arrive = Math.max(clock, 16 * 60); S.arriveDay = S.m; end(); };
    // 18:00: go home or keep working; urgent work does not let the hokim leave
    const sixOClock = async () => {
      busy = true; W.walk.lock(true);
      if(mustLeft()){
        const m = spots.find(h => h.must && left.has(h.id));
        await askChoice(T("Soat {0}. Ish kuni tugadi, lekin «{1}» hal bo'lmaguncha uyga keta olmaysiz.", hm(clock), tt(m.t)), [T("Ishni davom ettiraman")]);
      } else {
        const i = await askChoice(T("Soat {0}. Ish kuni tugadi. Nodira: «Hokim, uyga qaytamizmi?»", hm(clock)), [T("Uyga ketaman: oila kutyapti"), T("Ishni davom ettiraman: yana bir-ikki joyni ko'raman")]);
        if(i === 0){ busy = false; await goHome(); return; }
      }
      busy = false; W.walk.lock(false); draw();
    };
    const pick = id => {
      if(busy || done || homeMode || !left.has(id)) return; target = id; W.walk.target(id);
      const h = spots.find(x => x.id === id);
      // sometimes the road to the place is jammed (more often when it is urgent)
      if(!jamDone && (rnd() < (h.must ? .6 : .22) || opts.jam)){ if(W.walk.placeJam(id)){ jamDone = true; } }
      draw();
    };
    // at the place: talk, then back to the car (the driver brings it if the hokim came another way)
    const atPlace = async (id, carLater) => {
      if(done) return; busy = true; W.walk.lock(true); clearCtl();
      const h = spots.find(x => x.id === id);
      await inspect(h); left.delete(id); W.walk.done(id); if(h.id === "yongin" || h.id === "gaz_portlash") W.fire(null); clock += h.vaqt || 45; tick(); if(target === id) target = null;
      if(carLater){ W.walk.clearJam(); W.walk.carTo(id); flash(T("Haydovchi Hamid aka mashinani shu yerga olib keldi")); }
      await W.walk.backToCar(); clock += 3; busy = false; W.walk.lock(false);
      const nx = spots.find(x => left.has(x.id) && x.must) || (opts.autodrive && spots.find(x => left.has(x.id)));
      if(nx && !done) pick(nx.id);
      await after();
    };
    const red = () => {
      const sum = 3 * BHM; S.life.cash = Math.round((S.life.cash - sum / 1000) * 100) / 100; S.yhxx = (S.yhxx || 0) + 1;
      sms(`<b>${T("YHXX · jarima")}</b>${T("Svetoforning qizil chirog'ida o'tdingiz (kamera). 3 BHM: {0}. Hamyondan yechildi.", somFmt(sum))}`);
      if(S.yhxx % 3 === 0){ applyEvents([["g", ["yosh", -3]], ["m", ["halol", -2]]]); flash(T("Bloger videosi: «Hokimning mashinasi yana qizil chiroqdan o'tdi»")); }
      drawTop();
    };
    // crashes: felt (shake, sound, vibration, red flash) and with consequences
    const crash = async ({ kind, speed }) => {
      if(busy || done) return; const sp = Math.round(speed); boom(kind === "ped" || sp > 25);
      if(shof()){ flash(T("Hamid aka keskin tormoz berdi: «Kechirasiz, hokim!»")); return; }
      if(kind === "car" && sp < 12){ flash(T("Urilib ketdingiz: ehtiyot bo'ling!")); S.meters.bosim = clamp(S.meters.bosim + 1); drawTop(); return; }
      if(kind === "ped" && sp < 8){ flash(T("Piyodaga tegib ketdingiz. U yiqilmadi, kechirim so'radingiz.")); S.meters.bosim = clamp(S.meters.bosim + 2); drawTop(); return; }
      busy = true; W.walk.lock(true); clearCtl();
      if(kind === "car"){
        S.avariya = (S.avariya || 0) + 1;
        const i = await askChoice(T("Avariya! Oldingizdagi mashinaga {0} km/soat tezlikda urilib ketdingiz. Uning haydovchisi tushib keldi, YHXX chaqirildi.", sp), [T("Aybimni tan olaman: zararni o'zim to'layman (2,4 mln so'm)"), T("Hokim ekanimni aytib, YHXX bilan «kelishaman»")]);
        if(i === 0){ S.life.cash = Math.round((S.life.cash - 2.4) * 100) / 100; applyEvents([["m", ["bosim", 4]], ["m", ["halol", 1]]]); clock += 25; sms(`<b>${T("YHXX · bayonnoma")}</b>${T("Yo'l-transport hodisasi. Aybdor: siz. Zarar {0}, hamyondan to'landi.", somFmt(2400))}`); }
        else { applyEvents([["m", ["halol", -6]], ["m", ["bosim", 2]]]); clock += 10; if(rnd() < .5){ applyEvents([["g", ["yosh", -4]], ["m", ["viloyat", -3]]]); flash(T("Jabrlangan haydovchi voqeani telefonga yozib, internetga joyladi")); } }
        if(S.avariya % 3 === 0) addFault("xizmat mashinasida ketma-ket avariyalar");
      } else {
        const i = await askChoice(T("Siz piyodani urib yubordingiz ({0} km/soat)! U yerda yotibdi, oyog'i jarohatlangan. Atrofga odamlar yig'ilyapti.", sp), [T("Tez yordam chaqiraman, yonida qolaman va aybimni tan olaman"), T("Hokim ekanimni aytib, ishni yopdirishga harakat qilaman")]);
        if(i === 0){ clock += 70; S.life.cash = Math.round((S.life.cash - 6) * 100) / 100; addFault("piyodani urib yuborish: yo'l-transport hodisasi"); applyEvents([["m", ["bosim", 10]], ["g", ["oila", -3]], ["m", ["viloyat", -3]], ["m", ["halol", 2]]]); sms(`<b>${T("YHXX · tekshiruv")}</b>${T("Piyoda urib yuborilgan hodisa bo'yicha tekshiruv boshlandi. Jabrlanuvchini davolash: {0}.", somFmt(6000))}`); }
        else { clock += 20; applyEvents([["m", ["halol", -15]], ["m", ["bosim", 6]]]); if(rnd() < .65){ applyEvents([["g", ["oila", -8]], ["g", ["yosh", -8]], ["m", ["viloyat", -10]]]); addFault("piyodani urib, ishni yashirishga urinish"); flash(T("Guvohlar videoni tarqatdi: «Hokim piyodani urib, ishni yopdirmoqchi bo'ldi»")); } }
      }
      tick(); drawTop();
      // the car stays with Hamid aka and the police; the hokim goes on home by bus
      flash(T("Mashinani Hamid akaga qoldirib, avtobusda ketasiz"));
      homeMode = "bus"; driveEl.hidden = true; draw(); const b = W.walk.takeBus("uy"); await b.done; clock += b.wait + 4 + b.len * 1.2 + b.walk * 2.5; tick(); atHome(); return;
      busy = false; W.walk.lock(false); await after();
    };
    const jam = async () => {
      if(busy || done || !target) return; busy = true; W.walk.lock(true); clearCtl();
      const h = spots.find(x => x.id === target); const J = JAMS[Math.floor(rnd() * JAMS.length)];
      const i = await askChoice(T("Probka: {0}. Nodira: «{1}»", T(J.t), T(J.say)), J.ops.map(o => T(o[0])));
      const [, e, okT] = J.ops[i]; const ev = [];
      if(e.pul) ev.push(["pul", [e.pul]]);
      for(const [k, v] of Object.entries(e.g || {})) ev.push(["g", [k, v]]);
      for(const [k, v] of Object.entries(e.ko || {})) ev.push(["ko", [k, v]]);
      applyEvents(ev.filter(x => !isLater(x))); defer(["Probka: {0}", J.t], "Yo'lda", J.ops[i][0], ev.filter(isLater), { p: e.pul < 0 ? .85 : .6, okT });
      const far = W.walk.dist() > 7;
      const ways = [["bus", T("Avtobusga o'taman: avtobus yo'lagi bo'sh")], far ? null : ["foot", T("Piyoda boraman")], W.walk.canDetour() ? ["back", T("Ortga qaytib, aylanma yo'ldan boraman")] : null, ["wait", T("Probka tarqalishini kutaman (~35 daqiqa)")]].filter(Boolean);
      const w = ways[await askChoice(h.must ? T("«{0}» kutib turmaydi. Qanday yetib borasiz?", tt(h.t)) : T("Qanday yetib borasiz?"), ways.map(x => x[1]))][0];
      if(w === "bus"){
        const b = W.walk.takeBus(target); flash(T("Yaqin bekatga borasiz: avtobus o'z yo'lagida probkani chetlab o'tadi"));
        await b.done; clock += b.wait + b.len * .9 + b.walk * 2.5; tick(); await atPlace(target, true); return;
      }
      if(w === "foot"){ const f = W.walk.walkOn(target); await f.done; clock += f.len * 2.5; tick(); await atPlace(target, true); return; }
      if(w === "back"){ const q = W.walk.canDetour(); if(q && q.pose){ await fade(() => { W.walk.detour(); }); clock += 4 + q.back * 1.5; tick(); } else W.walk.detour(); flash(T("Navigator boshqa yo'lni ko'rsatdi")); }
      else { clock += 35; tick(); W.walk.clearJam(); W.walk.target(target); }
      busy = false; W.walk.lock(false); await after();
    };
    W.setClock(clock, S.m, true); // the evening falls while he works
    W.walk.start({ spec: meSpec(), follower: CHARS.nodira.spec, start: siteFor("start", "hokimiyat").park, auto: true,
      sites: spots.map(h => ({ id: h.id, x: h.site.x, z: h.site.z, park: h.site.park, npc: h.site.npc, color: h.c, icon: h.ico, self: h.who === "nodira" })),
      onTick: (dt) => {
        if(busy || done) return; clock += dt * (shof() ? 1.5 : .8); tick();
        if(clock >= END && !asked && !homeMode){ asked = true; sixOClock(); }
        if(clock >= LIMIT && !homeMode) goHome(true);
      },
      onArrive: id => { if(id === "uy"){ W.walk.lock(true); atHome(); } else atPlace(id, false); }, onPick: id => pick(id), onRed: red, onJam: jam, onCrash: c => crash(c),
      onNear: () => { const hh = driveEl.querySelector(".dv-h"); hh.textContent = T("Manzil yaqin: to'xtang"); if(hh._t) hh._t(); hh._t = inTime(() => { hh.textContent = ""; }, 1500); },
      onZone: m => { if(!m) return; zoneEl.textContent = T("{0} mahallasi", T(m.n)); zoneEl.hidden = false; if(zoneEl._t) zoneEl._t(); zoneEl._t = inTime(() => { zoneEl.hidden = true; }, 3200); } });
    for(const h of spots) if(h.who !== "nodira") waitAt(h);
    const blaze = spots.find(h => h.id === "yongin" || h.id === "gaz_portlash"); W.fire(blaze ? blaze.id === "yongin" ? "bozor" : blaze.site : null); // smoke is seen from afar until he has decided there
    // controls: keyboard and on-screen pedals
    const ctl = { steer: 0, gas: 0, brake: 0 }, keys = new Set();
    const applyCtl = () => { ctl.steer = (keys.has("right") ? 1 : 0) - (keys.has("left") ? 1 : 0); ctl.gas = keys.has("gas") ? 1 : 0; ctl.brake = keys.has("brake") ? 1 : 0; W.walk.input(ctl); };
    const clearCtl = () => { keys.clear(); applyCtl(); };
    const KM = { ArrowLeft: "left", KeyA: "left", ArrowRight: "right", KeyD: "right", ArrowUp: "gas", KeyW: "gas", ArrowDown: "brake", KeyS: "brake", Space: "brake" };
    const kd = e => { const k = KM[e.code]; if(!k || done) return; if(e.target && /input|textarea/i.test(e.target.tagName)) return; e.preventDefault(); keys.add(k); applyCtl(); };
    const ku = e => { const k = KM[e.code]; if(!k) return; keys.delete(k); applyCtl(); };
    { const on = { signal: off_.signal }; window.addEventListener("keydown", kd, on); window.addEventListener("keyup", ku, on); window.addEventListener("blur", clearCtl, on); }
    driveEl.querySelectorAll("[data-k]").forEach(b => {
      const k = b.dataset.k; const on = e => { e.preventDefault(); keys.add(k); b.classList.add("on"); applyCtl(); }, off = () => { keys.delete(k); b.classList.remove("on"); applyCtl(); };
      b.onpointerdown = on; b.onpointerup = off; b.onpointerleave = off; b.onpointercancel = off; b.oncontextmenu = e => e.preventDefault();
    });
    const spd = driveEl.querySelector(".dv-s"), dvT = driveEl.querySelector(".dv-t"); const spdT = every(() => { spd.textContent = Math.round(Math.abs(W.walk.speed()) * 24);
      const Lh = W.walk.nextLight(); dvT.hidden = !Lh; if(Lh){ dvT.dataset.st = Lh.st; dvT.querySelector("b").textContent = Lh.left; } const sel = walkEl.querySelector("button.sel small"); if(sel && target){ const h = spots.find(x => x.id === target); sel.textContent = whereIs(h, true); } }, 250);
    walkEl.hidden = false; driveEl.hidden = true; draw(); updateInset();
    walkEl.onclick = e => { const b = e.target.closest("[data-w]"); if(!b || busy || done || b.disabled) return; const v = b.dataset.w;
      if(v === "end"){ if(!mustLeft()) goHome(); }
      else pick(v); };
    const first = spots.find(h => h.must) || spots[0]; pick(first.id);
    if(opts.fast) setTimeout(end, 50);
    await fin;
    window.removeEventListener("keydown", kd); window.removeEventListener("keyup", ku); window.removeEventListener("blur", clearCtl); clearInterval(spdT); clearCtl();
    if(!S.arrive || S.arriveDay !== S.m){ S.arrive = Math.max(clock, END - 30) + 20; } S.arriveDay = -1; // (set at the door by atHome; fast mode estimates)
    S.miss = S.miss || {};
    for(const h of spots) if(left.has(h.id) && ["qozonxona", "qor", "ariq", "suvq"].includes(h.id)){ S.miss[h.id] = (S.miss[h.id] || 0) + 1; if(S.miss[h.id] >= 2){ S.miss[h.id] = 0; addFault(["{0}: e'tiborsiz qoldi", h.t]); } }
    if(spots.some(h => h.must && left.has(h.id))){ addFault("shoshilinch ish oxiriga yetkazilmadi"); }
    W.clearStage();
  }
  // a crash you can hear and feel
  let actx = null;
  function boom(heavy){
    hitEl.hidden = false; hitEl.classList.remove("on"); void hitEl.offsetWidth; hitEl.classList.add("on"); inTime(() => { hitEl.hidden = true; }, 900);
    try { if(navigator.vibrate) navigator.vibrate(heavy ? [90, 40, 180] : 60); } catch(e){}
    try {
      if(!actx){ actx = new (window.AudioContext || window.webkitAudioContext)(); off_.signal.addEventListener("abort", () => actx.close()); } const t0 = actx.currentTime;
      const n = actx.sampleRate * (heavy ? .6 : .3), buf = actx.createBuffer(1, n, actx.sampleRate), d = buf.getChannelData(0);
      for(let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, heavy ? 2.2 : 3);
      const src = actx.createBufferSource(); src.buffer = buf; const f = actx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = heavy ? 1400 : 2200;
      const g = actx.createGain(); g.gain.value = heavy ? .9 : .5; src.connect(f); f.connect(g); g.connect(actx.destination); src.start(t0);
      const o = actx.createOscillator(), og = actx.createGain(); o.frequency.setValueAtTime(110, t0); o.frequency.exponentialRampToValueAtTime(40, t0 + .25); og.gain.setValueAtTime(heavy ? .8 : .4, t0); og.gain.exponentialRampToValueAtTime(.001, t0 + .3); o.connect(og); og.connect(actx.destination); o.start(t0); o.stop(t0 + .32);
    } catch(e){}
  }
  function sms(html){ smsEl.innerHTML = html; smsEl.hidden = false; if(smsEl._t) smsEl._t(); smsEl._t = inTime(() => { smsEl.hidden = true; }, 6000); }
  // ---------- evening: home ----------
  const HOME_FIXED = { 0: "h_tanishuv", 2: "h_sevara_repetitor", 3: "h_jamgarma", 5: "h_dam_olish", 6: "h_sevara_natija", 7: "h_mohinur_maktab", 14: "h_navroz", 15: "h_ona_kasal", 17: "h_dam_olish", 29: "h_dam_olish", 30: "h_bekzod_ish", 41: "h_toy_reja", 42: "h_dam_olish", 45: "h_toy", 53: "h_dam_olish" };
  const KB = [1, 8, 13, 20, 25], KS = [8, 13, 20, 25, 32, 37, 44, 49, 56];
  const POOL = [
    ["h_jasur_telefon", () => S.m >= 4, 0], ["h_mohinur_tugilgan", () => S.m >= 9, 0], ["h_ziyofat", () => S.m >= 3, 8], ["h_sigaret", () => S.m >= 5, 14],
    ["h_chekish_bolalar", () => S.life.smoke && S.m - (S.life.smokeM || 0) >= 3, 10], ["h_sherali_loyiha", () => S.m >= 9, 0], ["h_sherali_bukmeker", () => S.m >= 11, 0],
    ["h_qimor_tun", () => S.life.gamble >= 40, 6], ["h_davron_uyda", () => S.m >= 16, 0], ["h_kredit_mashina", () => S.m >= 20, 0], ["h_haydovchi", () => S.m >= 6, 0],
    ["h_sport", () => S.m >= 18 && S.life.health < 70, 0], ["h_toy_mehmon", () => S.m >= 10, 9], ["h_oylik_yetmadi", () => S.life.cash < 4 && S.m >= 2, 0],
    ["h_gap", () => S.m >= 6, 10], ["h_baliq", () => S.m >= 8 && [3, 4, 5, 8, 9].includes(S.m % 12), 12], ["h_toy_taklif", () => S.m >= 12, 14], ["h_tugilgan", () => S.m >= 15, 15]
  ];
  function pickHomeKnot(){
    S.kont = null;
    if(S.life.out) return "h_ishsiz_uy";
    if(S.hkQ.length) return S.hkQ.shift();
    const f = HOME_FIXED[S.m]; if(f && S.hk[f] === undefined || (f === "h_dam_olish" && S.hk[f] !== S.m)) return f;
    const kb = KB.includes(S.m), ks = KS.includes(S.m) && !!S.flags.sevara_kontrakt;
    if(kb || ks){ S.kont = { b: kb, s: ks, sum: (kb ? 9 : 0) + (ks ? 8.5 : 0) }; return "h_kontrakt"; }
    const ok = POOL.filter(([k, c, cd]) => c() && (S.hk[k] === undefined || (cd > 0 && S.m - S.hk[k] >= cd)));
    const urgent = ok.find(x => x[0] === "h_oylik_yetmadi" || x[0] === "h_qimor_tun"); if(urgent) return urgent[0];
    // the spouse brings up the home when savings allow: first a renovation, later a house with a yard
    const Lq = liquid(S.life), uy = S.life.uy || "kv";
    if(uy !== "hovli" && S.m >= 10 && Lq >= 100 && (S.hk.h_uy_hovli === undefined || S.m - S.hk.h_uy_hovli >= 12)) return "h_uy_hovli";
    if(uy === "kv" && S.m >= 5 && Lq >= 40 && (S.hk.h_uy_remont === undefined || S.m - S.hk.h_uy_remont >= 9)) return "h_uy_remont";
    if(ok.length && rnd() < .75) return ok[Math.floor(rnd() * ok.length)][0];
    return rnd() < .5 ? "h_kechki" : null;
  }
  // late evenings: scenes by how overworked the hokim is; the last ones are not repeated
  const STAFF_LATE = ["s_kech_nodira", "s_kech_hamid", "s_kech_xodimlar", "s_kech_nodira2", "s_kech_hamid2"];
  function lateFamily(){
    const ow = S.overwork || 0;
    if(ow >= 7) return ["h_kech_ultimatum", "h_kech_onasinikiga", "h_kech_bolalar_qorqadi", "h_kech_janjal", "h_kech_jim"];
    if(ow >= 3.5) return ["h_kech_janjal", "h_kech_tugilgan", "h_kech_majlis", "h_kech_jim", "h_kech_ona", "h_kech_telefon"];
    return ["h_kech", "h_kech_konsert", "h_kech_telefon", "h_kech_ovqat", "h_kech_baho"];
  }
  function pickLate(list){
    const ow = S.overwork || 0, rec = S.kechRecent || (S.kechRecent = []);
    const ok = list.filter(k => !rec.includes(k) && !((k === "s_kech_nodira2" || k === "s_kech_hamid2") && ow < 4));
    const k = (ok.length ? ok : list)[Math.floor(rnd() * (ok.length ? ok.length : list.length))];
    rec.push(k); if(rec.length > 6) rec.shift(); return k;
  }
  async function homeEvening(){
    if(S.m >= 6 && S.life.grant === null) S.life.grant = rnd() < (S.life.tutor ? .45 : .15);
    const arrive = S.life.out ? 18 * 60 : (S.arrive || 18 * 60 + 20);
    // the first day: however late the hokim comes, the family waits at the table
    if(S.m === 0 && S.hk.h_tanishuv === undefined){ S.firstLate = arrive > 20 * 60; S.lateNow = false; S.lateStreak = 0; S.hk.h_tanishuv = S.m; await runKnot("h_tanishuv"); S.firstLate = false; return; }
    S.lateNow = arrive > 20 * 60;
    if(S.lateNow){
      S.lateStreak = (S.lateStreak || 0) + 1;
      // the more evenings at work, the faster the family's happiness falls
      S.overwork = Math.min(12, (S.overwork || 0) + (arrive > 21 * 60 ? 1.5 : 1));
      S.life.happy = clamp(S.life.happy - (4 + S.overwork * 1.4) - (arrive > 21 * 60 ? 3 : 0) - (arrive > 22 * 60 ? 4 : 0));
      if(S.flags.vada){ S.flags.vada = false; S.life.happy = clamp(S.life.happy - 8); flash(T("Va'da buzildi: bu oy ham kech qoldingiz")); }
      S.meters.bosim = clamp(S.meters.bosim + 2);
      // the staff cannot leave before the hokim: Nodira, Hamid aka, the specialists
      if(S.overwork >= 1.5 && rnd() < (S.flags.xodim_erkin ? .25 : .55)){ const sk = pickLate(STAFF_LATE); if(sk) await runKnot(sk); }
      await runKnot(pickLate(lateFamily()));
      if(S.lateStreak >= 3) S.lateStreak = 0;
      // important family matters still happen (the children come out of their rooms); everyday ones wait
      const f = HOME_FIXED[S.m], kb = KB.includes(S.m), ks = KS.includes(S.m) && !!S.flags.sevara_kontrakt;
      if(S.hkQ.length || (f && S.hk[f] !== S.m && f !== "h_dam_olish") || kb || ks){ const k2 = pickHomeKnot(); if(k2){ S.hk[k2] = S.m; await runKnot(k2); } }
      S.lateNow = false; return;
    }
    S.lateStreak = 0; if(S.flags.vada){ S.flags.vada = false; S.life.happy = clamp(S.life.happy + 4); flash(T("Va'dangizda turdingiz: oila xursand")); }
    const owNow = S.overwork || 0; S.overwork = Math.max(0, owNow - .8);
    // home on time after many late weeks: the cold is still there
    if(owNow >= 4 && rnd() < .4){ const k0 = pickLate(["h_sovuq", "h_sovuq_bolalar"]); if(k0){ await runKnot(k0); return; } }
    const k = pickHomeKnot();
    if(!k){
      await setMode("home"); setupHomeCast(); Hm.shot("wide", null, .01);
      cap.hidden = false; capP.textContent = T("Tinch kechki ovqat. Bolalar kun haqida gapirib berdi."); updateInset();
      S.life.happy = clamp(S.life.happy + 1); await waitNext({ label: "Oy yakuni" }); cap.hidden = true; updateInset(); return;
    }
    S.hk[k] = S.m; await runKnot(k);
  }
  // ---------- month end ----------
  async function monthEnd(){
    await setMode("town"); W.setInset(0); W.setTime("eve"); W.focus("tuman", 1.4);
    const E = econMonth(S, rnd);
    if(E.flags.includes("soliq_kam")) addFault("soliq tushumi rejadan ancha kam");
    if(E.flags.includes("komir_kam") && S.econ.faultW !== Math.floor((S.m + 1) / 12)){ S.econ.faultW = Math.floor((S.m + 1) / 12); addFault("maktab va bog'chalarda ko'mir yetmadi"); S.groups.oila = clamp(S.groups.oila - 4); S.groups.keksa = clamp(S.groups.keksa - 3); }
    if(S.econ.eksport && S.m % 12 === 11){ if(rnd() < .8){ S.econ.eksportOk = (S.econ.eksportOk || 0) + 1; S.budget += .6; flash(T("Eksport kooperativi soliq to'ladi: +{0} mlrd", f1(.6))); } else flash(T("Eksport bozori yo'qotildi: subsidiya qaytmadi")); }
    const led = lifeMonth(S, rnd);
    for(const ev of S.life.events.splice(0)){ if(ev === "piramida") S.hkQ.push("h_piramida_yopildi"); if(ev === "biz_kasod") flash(T("Do'stingizning biznesi kasod bo'ldi")); }
    if(S.life.sport){ S.meters.bosim = clamp(S.meters.bosim - 2); S.life.health = clamp(S.life.health + 1); }
    if(S.life.happy >= 70) S.meters.bosim = clamp(S.meters.bosim - 2); if(S.life.happy < 30) S.meters.bosim = clamp(S.meters.bosim + 3);
    if(S.life.health < 22){ S.life.cash -= 6; S.life.health += 25; S.meters.bosim = clamp(S.meters.bosim - 15); flash(T("Kasalxonada bir hafta yotdingiz: davolanish 6 mln")); }
    drawTop();
    await resultsModal();
    await ledgerModal(led, E);
    await cashCrisis();
    if(S.budget < 3 && (S.flags.kamM === undefined || S.m - S.flags.kamM >= 4)){ S.flags.kamM = S.m; await runKnot("b_kamomad"); }
    if(rnd() < auditRisk(S)){ await runKnot("m_xazina_fosh"); S.ended = "xazina"; return; }
    if((S.life.pora || 0) > 0 && rnd() < .01 + S.life.pora / 600){ await runKnot("m_pora_fosh"); S.ended = "pora"; return; }
    if(S.life.debt > 170 && S.life.cash < 5){ await runKnot("m_qarz_yakun"); S.ended = "qarz"; return; }
    if(S.pendJazo) await jazoFlow(); if(S.ended) return;
    if(discRelief(S, trust(S))) flash(T("Intizomiy jazo muddati o'tdi: yaxshi ish uchun"));
    drawTop();
  }
  const FAILS = ["Ijrochi muddatni o'tkazib yubordi, ish boshlanmadi.", "Mablag' o'z vaqtida yetib bormadi, ish yarim yo'lda qoldi.", "Mas'ul xodim hisobotda «bajarildi» deb yozgan, aslida o'zgarish yo'q.", "Pudratchi sifatsiz ishladi, aholi yana shikoyat qilmoqda.", "Tashkilotlar bir-biriga ishni yuklab, hech kim bajarmadi."];
  async function resultsModal(){
    const due = (S.pending || []).filter(p => p.due <= S.m); if(!due.length) return;
    S.pending = S.pending.filter(p => p.due > S.m);
    const rows = due.map((p, i) => { const ok = rnd() < p.p; return { p, ok, ev: ok ? p.ev : p.ev.filter(x => x[0] === "g").map(x => ["g", [x[1][0], -Math.ceil(x[1][1] / 2)]]), why: FAILS[(S.m + i) % FAILS.length] }; });
    const md = modal(`<h2>${T("Topshiriqlar natijasi")}</h2><p class="sub">${T("Bu oy bergan topshiriqlaringiz qanday bajarildi. Ba'zilari bajarilmaydi: ijro nazoratini kuchaytiring.")}</p>
      <div class="res">${rows.map((r, i) => `<div class="rs ${r.ok ? "ok" : "no"}"><div class="rh"><b>${esc(tt(r.p.t))}</b><em>${T(r.ok ? "Bajarildi" : "Bajarilmadi")}</em></div><small>${esc(tt(r.p.who || ""))}${r.p.opt ? ` · ${TL.li === 2 ? "“" : "«"}${esc(tt(r.p.opt, S.ayol))}${TL.li === 2 ? "”" : "»"}` : ""}</small><p>${esc(r.ok ? tt(r.p.okT || "Topshiriq bajarildi, aholi natijani ko'rdi.") : T(r.why))}</p><div class="fx" data-i="${i}"></div></div>`).join("")}</div>
      ${ok1("Davom etish")}`, "resm");
    rows.forEach((r, i) => applyEvents(r.ev, md.querySelector(`.fx[data-i="${i}"]`)));
    await btnWait(md, "[data-v]"); closeModal();
  }
  async function jazoFlow(){
    const lv = S.pendJazo; S.pendJazo = 0; S.curJazo = lv;
    if(lv >= 3){ await runKnot("m_intizom_ozod"); S.ended = "intizom"; return; }
    await runKnot("m_hayfsan"); if(lv === 2) S.hkQ.push("h_jarima_uyda");
  }
  async function cashCrisis(){
    const L = S.life; let guard = 0;
    while(L.cash < -0.05 && guard++ < 6 && !dead){
      const need = -L.cash, liquid = L.dep + L.gold + L.usd + L.aksiya; const ops = [];
      if(liquid > .5) ops.push(["sell", T("Jamg'armadan yopaman (omonat, dollar, oltin): {0} mln", f1(Math.min(liquid, need)))]);
      if(L.debt < 150) ops.push(["bank", T("Bank krediti: {0} mln, oyiga 2,8%", f1(need + 2))]);
      if(!S.flags.qq || S.m - S.flags.qq >= 12) ops.push(["rel", T("Qarindoshlardan qarz: {0} mln (oila baxti −6, 6 oyda qaytariladi)", f1(need + 1))]);
      ops.push(["xazina", T("Tuman budjetidan «vaqtincha» olaman: {0} mln", f1(need + 5))]);
      const md = modal(`<h2>${T("Pul yetmadi")}</h2><p class="sub">${T("Oy yakunida hamyon: {0}. To'lovlar kutib turmaydi.", `<b class="neg">${T("{0} mln so'm", f1(L.cash))}</b>`)}</p><div class="rest">${ops.map((o, i) => `<button class="op" data-v="${o[0]}"><i>${"ABCD"[i]}</i><span>${esc(o[1])}</span></button>`).join("")}</div>`);
      const v = await btnWait(md, "[data-v]"); closeModal();
      if(v === "sell"){ let n = need; for(const k of ["dep", "usd", "gold", "aksiya"]){ const t = Math.min(L[k], n); L[k] -= t; L.cash += t; n -= t; if(n <= 0) break; } }
      if(v === "bank"){ L.debt += need + 2; L.cash += need + 2; showCard("kredit"); }
      if(v === "rel"){ L.cash += need + 1; L.happy = clamp(L.happy - 6); S.flags.qq = S.m; L.rec.push({ t: "Qarindoshlarga qarz qaytarish", v: (need + 1) / 6, n: 6 }); }
      if(v === "xazina"){ L.cash += need + 5; if(L.taken <= 0) L.takenM = S.m; L.taken += need + 5; S.meters.halol = clamp(S.meters.halol - 10); }
      drawTop();
    }
  }
  async function ledgerModal(led, E){
    const L = S.life, y = 2027 + Math.floor(S.m / 12);
    const row = ([t, v]) => `<tr><td>${esc(T(t, { f: S.ayol }))}</td><td class="${v > 0 ? "pos" : v < 0 ? "neg" : ""}">${v > 0 ? "+" : v < 0 ? "−" : ""}${f1(Math.abs(v))}</td></tr>`;
    const tax = E.tax, pct = Math.round(tax.fact / tax.plan * 100);
    const trow = (n, v, c = "") => `<tr><td>${n}</td><td class="${c}">${v}</td></tr>`, neg = x => `<span class="neg">${x}</span>`;
    const md = modal(`<div class="yr">${T("{0} {1} · OY YAKUNI", oyn(S.m).toUpperCase(), y)}</div><h2>${T("Oy yakuni")}</h2>
      <div class="lg2"><section><h3>${T("Hamyoningiz, mln so'm")}</h3><table class="tb">${led.lines.map(row).join("")}</table>${led.wealth.length ? `<h4>${T("Jamg'arma va qarz o'zgarishi")}</h4><table class="tb">${led.wealth.map(row).join("")}</table>` : ""}
        <p class="tot">${T("Naqd")}: <b class="${L.cash < 0 ? "neg" : ""}">${f1(L.cash)}</b> · ${T("Jami boylik")}: <b>${f1(netWorth(L))}</b>${L.debt > .5 ? ` · ${T("Qarz")}: <b class="neg">${f1(L.debt)}</b>` : ""}</p>
        <p class="note">${T("Oila baxti")} ${Math.round(L.happy)} · ${T("Sog'liq")} ${Math.round(L.health)}${L.smoke ? " · " + T("chekasiz") : ""}${L.gamble >= 20 ? " · " + T("qimorga moyillik {0}", Math.round(L.gamble)) : ""}${L.taken > 0 ? " · " + neg(T("budjetdan olingan {0} mln qaytarilmagan", f1(L.taken))) : ""}</p></section>
      <section><h3>${T("Tuman budjeti, mlrd so'm")}</h3><table class="tb">${trow(T("Mahalliy soliq rejasi"), f1(tax.plan))}${trow(T("Haqiqiy tushum"), `${f1(tax.fact)} (${pct}%)`, pct >= 95 ? "pos" : pct < 88 ? "neg" : "")}
        ${E.komir ? trow(T("Qozonxonalar ko'miri"), T("{0} t sarflandi", fmt(E.komir.need)) + (E.komir.short ? "<br>" + neg(T("{0} t yetmadi: shoshilinch xarid {1} mlrd", fmt(E.komir.short), f1(E.komir.cost))) : "")) : ""}
        ${(E.mand || []).map(([t, v]) => trow(esc(T(t)), "−" + f1(v), "neg")).join("")}${E.mand ? trow(`<b>${T("Majburiy xarajatlar jami")}</b>`, `<b>−${f1(E.mandTot)}</b>`, "neg") + trow(T("Shu sur'atda budjet yetadi"), S.budget <= 0 ? T("tugadi") : T("~{0} oy", Math.floor(S.budget / E.mandTot)), S.budget / E.mandTot < 4 ? "neg" : "") : ""}
        ${trow(T("Ko'mir zaxirasi"), T("{0} t", fmt(S.econ.komir)))}${E.ombor ? trow(T("Ombor: saqlash va chirish"), "−" + f1(E.ombor.cost)) : ""}${trow(T("Budjet qoldig'i"), `<b>${f1(S.budget)}</b>`)}</table>
        <p class="note">${T("Intizom")}: <b>${T(S.disc.level ? SANCTION[S.disc.level] : "jazo yo'q")}</b> · ${T("ogohlantirish ballari {0}", S.disc.pts + "/3")}</p></section></div>
      <div class="acts"><button class="mbtn pri" data-v="1">${T("Keyingi oy")}</button><button class="mbtn" data-v="h">${T("Hamyon")}</button><button class="mbtn" data-v="b">${T("Budjet")}</button></div>`, "ledger");
    for(;;){ const v = await btnWait(md, "[data-v]"); if(v === "h") await hamyonPanel(); else if(v === "b") await budjetPanel(); else break; }
    closeModal();
  }
  // ---------- panels: wallet and district budget ----------
  function chart(series, o = {}){
    const w = o.w || 560, h = o.h || 170, pl = 44, pr = 10, pt = 10, pb = 22;
    const xs = series.flatMap(s => s.pts.map(p => p[0])).concat((o.band || []).map(p => p[0])), ys = series.flatMap(s => s.pts.map(p => p[1])).concat((o.band || []).flatMap(p => [p[1], p[2]]));
    const x0 = Math.min(...xs), x1 = Math.max(...xs, x0 + 1), y0 = Math.min(0, ...ys) * (o.zero ? 1 : 0) || Math.min(...ys) * .9, y1 = Math.max(...ys) * 1.06;
    const X = v => pl + (v - x0) / (x1 - x0) * (w - pl - pr), Y = v => pt + (1 - (v - y0) / (y1 - y0 || 1)) * (h - pt - pb);
    let g = `<svg viewBox="0 0 ${w} ${h}" class="ch" role="img" aria-label="${esc(o.label || "")}">`;
    for(let i = 0; i <= 3; i++){ const v = y0 + (y1 - y0) * i / 3; g += `<line x1="${pl}" x2="${w - pr}" y1="${Y(v)}" y2="${Y(v)}" class="gr"/><text x="${pl - 5}" y="${Y(v) + 4}" text-anchor="end">${o.fmtY ? o.fmtY(v) : f1(v)}</text>`; }
    for(let m = Math.ceil(x0); m <= x1; m++) if((m - Math.ceil(x0)) % Math.max(1, Math.round((x1 - x0) / 6)) === 0) g += `<text x="${X(m)}" y="${h - 6}" text-anchor="middle">${T(["Yan", "Fev", "Mar", "Apr", "May", "Iyn", "Iyl", "Avg", "Sen", "Okt", "Noy", "Dek"][((m % 12) + 12) % 12])}</text>`;
    if(o.band && o.band.length){ const up = o.band.map(p => `${X(p[0])},${Y(p[2])}`).join(" "), dn = o.band.slice().reverse().map(p => `${X(p[0])},${Y(p[1])}`).join(" "); g += `<polygon points="${up} ${dn}" class="band"/>`; }
    for(const s of series) g += `<polyline points="${s.pts.map(p => `${X(p[0])},${Y(p[1])}`).join(" ")}" fill="none" stroke="${s.c}" stroke-width="2.4" ${s.dash ? 'stroke-dasharray="5 4"' : ""}/>`;
    if(o.now !== undefined) g += `<line x1="${X(o.now)}" x2="${X(o.now)}" y1="${pt}" y2="${h - pb}" class="now"/>`;
    return g + `</svg>`;
  }
  function panel(html, cls = ""){ ov2.hidden = false; ov2.innerHTML = `<div class="md pn ${cls}"><button class="pn-x" data-p="close" aria-label="${T("Yopish")}">×</button>${html}</div>`; return ov2.firstElementChild; }
  async function panelLoop(render, onAct){
    for(;;){
      const md = panel(render());
      const v = await new Promise(res => { md.querySelectorAll("[data-p]").forEach(b => b.onclick = () => res(b.dataset.p)); });
      if(v === "close" || dead) break; onAct(v); drawTop();
    }
    ov2.hidden = true; ov2.innerHTML = "";
  }
  function hamyonPanel(){
    let msg = "";
    return panelLoop(() => {
      const L = S.life;
      const asset = k => `<div class="as"><b>${esc(T(ASSETS[k].t))}</b><span>${mln(f1(L[k]))}</span><small>${esc(T(ASSETS[k].d))}</small><div><button data-p="in:${k}">${mln("+5")}</button><button data-p="out:${k}" ${L[k] < .1 ? "disabled" : ""}>${mln("−5")}</button></div></div>`;
      const bar = (t, v, bad) => `<div class="br"><span>${T(t)}</span><i><u style="width:${clamp(v)}%" class="${bad ? "bad" : ""}"></u></i><b>${Math.round(v)}</b></div>`;
      return `<h2>${T("Hamyon")}</h2><p class="sub">${T("Shaxsiy pulingiz (mln so'm). Oylik: {0} mln. Har oy oxirida hisob-kitob chiqadi.", SALARY)}</p>
        <div class="kp"><div><small>${T("Naqd")}</small><b class="${L.cash < 0 ? "neg" : ""}">${f1(L.cash)}</b></div>${kp1("Jami boylik", f1(netWorth(L)))}<div><small>${T("Qarz")}</small><b class="${L.debt > .5 ? "neg" : ""}">${f1(L.debt)}</b></div>${kp1("Uy", T(L.uy === "hovli" ? "Hovli" : L.uy === "kvr" ? "Kvartira (remont)" : "Kvartira"))}${L.ipo > .5 ? `<div><small>${T("Ipoteka qoldig'i")}</small><b class="neg">${f1(L.ipo)}</b></div>` : ""}</div>
        ${msg ? `<p class="pmsg">${esc(msg)}</p>` : ""}
        <div class="ass">${["dep", "gold", "usd", "aksiya", "biz"].map(asset).join("")}</div>
        ${L.pir > 0 ? `<p class="note">${T("«Silk Profit» loyihasida: {0} mln. Oyiga 10% to'layapti... hozircha.", f1(L.pir))}</p>` : ""}
        <div class="row2">${L.debt > .5 ? `<button data-p="debt">${T("Qarzdan 5 mln to'lash")}</button>` : ""}${L.taken > 0 ? `<button data-p="repay" class="warn">${T("Budjetdan olingan {0} mln ni qaytarish", f1(L.taken))}</button>` : ""}${L.smoke ? `<button data-p="quit">${T("Chekishni tashlash (bosim +6)")}</button>` : ""}</div>
        <h3>${T("Oila va sog'liq")}</h3>${bar("Oila baxti", L.happy, L.happy < 35)}${bar("Sog'liq", L.health, L.health < 35)}${L.gamble > 0 ? bar("Qimorga moyillik", L.gamble, true) : ""}
        ${L.bukmeker ? `<h3>${T("Bukmeker ilovasi")}</h3><p class="note">${T("Yutish ehtimoli taxminan 45%, yutuq 1,9 baravar: o'rtacha har stavkadan 15% yo'qotasiz.")}</p><div class="row2"><button data-p="bet:1">${T("1 mln tikish")}</button><button data-p="bet:5">${T("5 mln tikish")}</button><button data-p="uninstall">${T("Ilovani o'chirish")}</button></div>` : ""}
        ${L.ledger ? `<h3>${T("O'tgan oy")}</h3><table class="tb">${L.ledger.lines.map(([t, v]) => `<tr><td>${esc(T(t, { f: S.ayol }))}</td><td class="${v > 0 ? "pos" : v < 0 ? "neg" : ""}">${v > 0 ? "+" : v < 0 ? "−" : ""}${f1(Math.abs(v))}</td></tr>`).join("")}</table>` : ""}`;
    }, v => {
      const L = S.life; const [a, k] = v.split(":"); msg = "";
      if(a === "in"){ const t = Math.min(5, L.cash); if(t <= 0) msg = T("Naqd pul yo'q"); else { L.cash -= t; L[k] += t; } }
      if(a === "out"){ const t = Math.min(5, L[k]); L[k] -= t; L.cash += t * (k === "biz" ? .92 : 1); if(k === "biz") msg = T("Biznesdan erta chiqish: 8% yo'qotish"); }
      if(a === "debt"){ const t = Math.min(5, L.debt, Math.max(0, L.cash)); L.debt -= t; L.cash -= t; if(!t) msg = T("Naqd pul yo'q"); }
      if(a === "repay"){ const t = Math.min(L.taken, Math.max(0, L.cash)); L.taken -= t; L.cash -= t; if(L.taken <= .01){ L.taken = 0; L.repaidM = S.m; msg = T("Pul qaytarildi. Xavf kamaydi, lekin hujjatlar izi qoldi."); } else msg = T("Qisman qaytarildi, yana {0} mln qoldi", f1(L.taken)); }
      if(a === "quit"){ L.smoke = false; S.meters.bosim = clamp(S.meters.bosim + 6); msg = T("Chekishni tashladingiz. Oyiga {0} mln tejaladi.", f2(.75)); }
      if(a === "bet"){ const r = bet(L, +k, rnd); msg = !r ? T("Naqd pul yo'q") : r.win ? T("Yutdingiz: +{0} mln. Yana tikkingiz keladi...", f1(r.v * .9)) : T("Yutqazdingiz: −{0} mln.", f1(r.v)); if(r && L.gamble >= 60) msg += " " + T("Qaramlik kuchaymoqda."); }
      if(a === "uninstall"){ L.bukmeker = false; L.gamble = clamp(L.gamble - 15); msg = T("Ilova o'chirildi."); }
    });
  }
  function budjetPanel(){
    let msg = "", tab = "soliq";
    return panelLoop(() => {
      const E = S.econ, m = S.m; ensurePrices();
      const hist = E.hist.slice(-12);
      const fut = [1, 2, 3].map(k => { const e = taxExpected(E, m + k, S.groups.tadbir); return [m + k, e * .93, e * 1.07]; });
      const tabs = `<div class="tabs">${[["soliq", "Soliqlar"], ["komir", "Ko'mir"], ["ombor", "Ombor va eksport"]].map(([k, t]) => `<button data-p="tab:${k}" aria-pressed="${tab === k}">${T(t)}</button>`).join("")}</div>`;
      let body = "";
      if(tab === "soliq"){
        body = `<p class="sub">${T("Tumanning o'z daromadlari (yer, mol-mulk solig'i, daromad solig'i ulushi), mlrd so'm/oy. Kulrang: reja, yashil: haqiqiy tushum, soya: keyingi 3 oy prognozi.")}</p>
          ${hist.length ? chart([{ pts: hist.map(h => [h[0], h[1]]), c: "#9aa3ad", dash: true }, { pts: hist.map(h => [h[0], h[2]]), c: "#0d6b74" }], { band: fut, now: m, label: T("Soliq tushumi") }) : `<p class="note">${T("Birinchi oy yakunidan keyin grafik paydo bo'ladi.")}</p>`}
          <h3>${T("Soliq nazorati")}</h3><div class="row3">${[["0", "Yumshoq", "Qochish ~22%. Tadbirkorlar mamnun."], ["1", "Me'yoriy", "Qochish ~15%."], ["2", "Qattiq", "Qochish ~10%. Tadbirkorlar norozi, tekshiruvchilarda pora xavfi."]].map(([k, t, d]) => `<button data-p="naz:${k}" aria-pressed="${E.nazorat === +k}"><b>${T(t)}</b><small>${T(d)}</small></button>`).join("")}</div>
          <p class="note">${T("Yer solig'i koeffitsiyenti: {0}. Tushum rejadan 13% dan ko'p kam bo'lsa, viloyat ogohlantirish beradi.", `<b>${T(E.koef === "prog" ? "tabaqalashgan (0,7–2,5)" : E.koef === "chek" ? "tabaqalashgan, 1,3x chegara bilan" : E.koef === "flat" ? "hammaga bir xil" : "hali Kengashda ko'rilmagan")}</b>`)}</p>`;
      }
      if(tab === "komir"){
        const fc = winterForecast(E, m), mo = m % 12; const need = [11, 0, 1, 10, 2].reduce((a, k) => a + komirNeed({ ...E }, m - mo + k + (k < mo && k <= 2 ? 12 : 0)), 0);
        body = `<p class="sub">${T("Maktab, bog'cha va poliklinika qozonxonalari qishda oyiga 800 tonnagacha ko'mir yoqadi. Yozda arzon, qishda qimmat.")}</p>
          <div class="kp">${kp1("Zaxira", T("{0} t", fmt(E.komir)))}${kp1("Hozirgi narx", somFmt(komirPrice(mo) * 1000), `<small>${T("1 tonna uchun")}</small>`)}${kp1("Kelgusi qish prognozi", `${Math.round(fc.mild * 100)}/${Math.round(fc.normal * 100)}/${Math.round(fc.harsh * 100)}%`, `<small>${T("iliq/odatiy/qattiq")}</small>`)}</div>
          <p class="note">${T("Odatiy qishga {0} t, qattiq qishga {1} t kerak. Ko'mir tugasa, qishda 1,5 baravar narxda shoshilinch olinadi va viloyat ogohlantiradi.", fmt(2400), fmt(3100))}</p>
          <div class="row2">${[300, 600].map(t => `<button data-p="komir:${t}">${T("+{0} t ({1} mlrd)", t, f1(t * komirPrice(mo) / 1000))}</button>`).join("")}</div>`;
      }
      if(tab === "ombor"){
        const used = E.ombor.kartoshka + E.ombor.piyoz;
        body = `<p class="sub">${T("Narxni barqarorlashtirish zaxirasi: sovutgichli ombor {0} t, band: {1} t. Mahsulot oyiga 2,5-3,5% chiriydi. Narx so'm/kg; soya: 6 oylik prognoz oralig'i.", fmt(OMBOR_CAP), fmt(used))}</p>` +
          Object.keys(GOODS).map(g => { const ph = E.priceHist[g].slice(-12); const fut2 = [1, 2, 3, 4, 5, 6].map(k => { const f = goodForecast(E, g, m, k); return [m + k, f.lo, f.hi]; });
            return `<div class="gd"><h3>${T("{0}: {1} so'm/kg · omborda {2} t", T(GOODS[g].t), fmt(E.price[g]), fmt(E.ombor[g]))}</h3>${chart([{ pts: (ph.length ? ph : [[m, E.price[g]]]), c: "#9a6a12" }, { pts: fut2.map(p => [p[0], (p[1] + p[2]) / 2]), c: "#9a6a12", dash: true }], { band: fut2, now: m, h: 140, label: T("{0}: narxi", T(GOODS[g].t)), fmtY: v => fmt(v) })}
              <div class="row3"><button data-p="buy:${g}">${T("Sotib olish 100 t ({0} mlrd)", f1(100 * E.price[g] * 1.02 / 1e6))}</button><button data-p="sell:${g}" ${E.ombor[g] < 1 ? "disabled" : ""}>${T("Ichki bozorga 100 t")}</button><button data-p="export:${g}" ${E.ombor[g] < 1 ? "disabled" : ""}>${T("Eksportga 100 t (+20%, logistika)")}</button></div></div>`; }).join("");
      }
      return `<h2>${T("Tuman budjeti")}</h2><div class="kp"><div><small>${T("Budjet qoldig'i")}</small><b class="${S.budget < 0 ? "neg" : ""}">${mlrd(f1(S.budget))}</b></div>${kp1("Shu oy soliq rejasi", mlrd(f1(taxPlan(E, m))))}${kp1("Kutilayotgan tushum", mlrd(f1(taxExpected(E, m, S.groups.tadbir))))}</div>${tabs}${msg ? `<p class="pmsg">${esc(msg)}</p>` : ""}${body}`;
    }, v => {
      const [a, k] = v.split(":"); msg = "";
      if(a === "tab") tab = k;
      if(a === "naz"){ S.econ.nazorat = +k; msg = T(["Yumshoq nazorat: tadbirkorlar ishonchi oshadi, tushum kamayadi.", "Me'yoriy nazorat.", "Qattiq nazorat: tushum oshadi, tadbirkorlar har oy norozi bo'ladi."][+k]); }
      if(a === "komir"){ const r = buyKomir(S, +k); msg = r.ok ? T("{0} t ko'mir olindi: {1} mlrd", k, f1(-r.mlrd)) : T(r.msg); }
      if(a === "buy" || a === "sell" || a === "export"){ const r = trade(S, k, 100, a); msg = r.ok ? T("{0}: {1} t, {2} mlrd", T(GOODS[k].t), fmt(r.t), (r.mlrd > 0 ? "+" : "−") + f1(Math.abs(r.mlrd))) : T(r.msg); if(r.ok && r.trust){ S.groups.oila = clamp(S.groups.oila + r.trust * 2); msg += ". " + T(r.trust > 0 ? "Bozorda narx biroz tushdi." : "Narx baland paytda eksport: odamlar norozi."); } }
    });
  }

  // ---------- main loop ----------
  async function monthLoop(){
    while(S.m < 60 && !S.ended){
      S.qi = Math.floor(S.m / 3); const mi = S.m % 3;
      if(S.phase === "start"){
        applyWorld(); drawTop(false);
        if(mi === 0){
          if(S.qi % 4 === 0 && S.qi > 0) S.budget = Math.round((S.budget + BUDGET_YEAR[S.qi / 4]) * 10) / 10;
          for(const [joy, s] of Object.entries(S.sites)) if(s.stage === "build" && s.done <= S.qi){ s.stage = "done"; W.setSite(joy, "done", s.kind, s.kind !== "savdo"); flash(T(s.kind === "savdo" ? "Savdo markazi qurib bitkazildi" : "Qurilish yakunlandi")); }
          await setMode("town"); W.setInset(0); W.focus("tuman", 1.4);
          await quarterReport();
          const due = S.sched.filter(x => x.at <= S.qi); S.sched = S.sched.filter(x => x.at > S.qi);
          for(const n of due){ await runKnot(n.knot); afterKnot(n.knot); }
          if(S.flags.charchoq){ S.flags.charchoq = false; await runKnot("m_charchoq"); }
        } else { await setMode("town"); W.setInset(0); W.focus("tuman", 1.4); await monthBanner(); }
        S.work = [...econItems(), ...monthItems()]; S.phase = "work"; S.step = 0; save();
      }
      if(S.phase === "work"){
        while(S.step < S.work.length){ const k = S.work[S.step]; await runKnot(k); afterKnot(k); S.step++; save(); const yk = V("yakun"); if(yk){ S.ended = yk; break; } }
        if(S.ended) break;
        S.phase = S.life.out ? "home" : "walk"; save();
      }
      if(S.phase === "walk"){ await walkDay(); S.phase = "home"; save(); }
      if(S.phase === "home"){ await homeEvening(); const yk = V("yakun"); if(yk){ S.ended = yk; break; } S.phase = "end"; save(); }
      if(S.phase === "end"){
        await monthEnd(); if(S.ended) break;
        if(mi === 2){
          const due = S.sched.filter(x => x.at <= S.qi + .5); S.sched = S.sched.filter(x => x.at > S.qi + .5);
          for(const n of due){ await runKnot(n.knot); afterKnot(n.knot); }
          await setMode("town"); W.setInset(0); W.focus("tuman", 1.4);
          tick();
          const arc = V("buyruq") === "rad" && S.qi >= 11 && S.qi <= 14;
          if(!arc && S.meters.viloyat < 30) addFault("viloyat topshiriqlari bajarilmadi");
          if(S.budget < 0) addFault("tuman budjeti kamomadda");
          if(trust(S) < 15){ await runKnot("m_istefo"); S.ended = "istefo"; break; }
          if(S.meters.viloyat < 3 && !arc){ await runKnot("m_ozod"); S.ended = "ozod"; break; }
          if(S.pendJazo){ await jazoFlow(); if(S.ended) break; }
          if(S.meters.bosim >= 100) S.flags.charchoq = true;
          await restModal();
          if(S.qi % 4 === 3) await quiz();
        }
        if(S.ijro) S.ijro = Math.abs(S.ijro) < .012 ? 0 : S.ijro - Math.sign(S.ijro) * .01;
        S.m++; S.phase = "start"; S.step = 0; save();
      }
    }
    await ending();
  }

  async function ending(){
    const key = S.ended || V("yakun") || "qayta"; const E = ENDINGS[key] || ENDINGS.qayta;
    await setMode("town"); W.setInset(0); W.setTime("eve"); W.focus("tuman", 2);
    const t = trust(S), I = S.ind;
    if(["yuksalish", "qayta"].includes(key)) W.crowd("end", "hokimiyat", "happy", 16, T("RAHMAT!")); else W.crowd("end", "hokimiyat", "angry", 10);
    const ach = [];
    if(S.panel >= 8) ach.push("Raqam bilan ishlovchi");
    if(S.meters.halol >= 75) ach.push("Halol rahbar");
    if(S.maxBosim < 80) ach.push("Bosimga chidamli");
    if(V("buyruq") === "rad" && !V("sotildi")) ach.push("Nomi oqlangan");
    if(t >= 65) ach.push("Xalq ishonchi");
    if(S.cards.length >= 12) ach.push("Bilimdon");
    const stars = ["yuksalish"].includes(key) ? 3 : key === "qayta" ? (t >= 55 ? 2 : 1) : 0;
    const keyLog = S.log.filter(l => /^m_|^k_/.test(l.k)).slice(-8);
    const md = modal(`<div class="yr">${T("BESH YILLIK YAKUN")}</div><h2>${esc(T(E.t))}</h2><p>${esc(T(E.d))}</p>
      <div class="kp">${kp1("Aholi ishonchi", Math.round(t))}${kp1("Halollik", Math.round(S.meters.halol))}${kp1("Bog'cha qamrovi", f1(I.mtt) + "%")}${kp1("Maktab yuklamasi", f2(I.oquvchi / I.orin) + "x")}${kp1("Ishsizlik", f1(I.ishsiz) + "%")}${kp1("Ichimlik suvi", f1(I.suv) + "%")}</div>
      ${ach.length ? `<div class="ach">${ach.map(a => `<span>${esc(T(a))}</span>`).join("")}</div>` : ""}
      ${keyLog.length ? `<h3 style="margin-top:12px;font-size:16px">${T("Sizning so'nggi katta qarorlaringiz")}</h3><ul class="log">${keyLog.map(l => `<li>${2027 + Math.floor(l.q / 4)}: ${esc(tx(l.t))}</li>`).join("")}</ul>` : ""}
      <div class="acts"><button class="mbtn pri" data-v="again">${T("Qaytadan boshlash")}</button><button class="mbtn" data-v="exit">${T("Kasblarga qaytish")}</button></div>`, "end");
    md.style.setProperty("--ec", E.c);
    try { localStorage.removeItem(KEY); } catch(e){}
    if(opts.onFinish) opts.onFinish({ stars, score: Math.round(t * 10), ending: key });
    const v = await btnWait(md, "[data-v]");
    if(v === "again"){ closeModal(); W.clearCrowds(); S = fresh(); story.ResetState(); await setup(); }
    else exit();
  }

  // ---------- start screen ----------
  async function setup(){
    if(opts.scene){
      try { await HKODAM.roomFile(); } catch(e){} // the single scenes of the tests show the realistic room too
      closeModal(); S = fresh(); S.ayol = !!opts.ayol; S.qi = opts.qi || 0; drawTop(false); applyWorld(); setupOfficeCast();
      window.HK = { runKnot, O, W, story, TL, spotSite, get S(){ return S; } };
      S.m = opts.m || 0; S.qi = Math.floor(S.m / 3); applyWorld(); drawTop(false);
      (async () => { try { for(const k of String(opts.scene).split(",")){
        if(k === "@late"){ S.lateNow = true; S.arrive = 21 * 60 + 10; S.lateStreak = 1; continue; }
        if(k.startsWith("@ow")){ S.overwork = +k.slice(3); S.lateNow = true; S.arrive = 21 * 60 + 30; continue; }
        if(k.startsWith("@b=")){ S.budget = +k.slice(3); continue; }
        if(k === "@nz"){ S.due = [{ id: "nz_test", m: S.m, ok: false, gen: { t: "Ko'cha chiroqlari yonmaydi", opt: "Elektr tarmoqlariga ta'mir topshirig'i", who: "raano", loc: "chinor", siteKey: "nz_test", ev: [["g", ["oila", 2]]], p: .6, grp: "oila", tries: 0 } }]; continue; }
        if(k === "@due"){ S.due = [{ id: "pandus_tek", m: S.m, ok: false }]; continue; }
        if(k === "@17"){ S.dbgClock = 17 * 60 + 35; continue; }
        if(k === "@walk") await walkDay(); else if(k === "@end") await monthEnd(); else if(k === "@hamyon") await hamyonPanel(); else if(k === "@budjet") await budjetPanel(); else if(k === "@home") await homeEvening(); else await runKnot(k);
      } } catch(e){ if(!dead) console.error(e); } window.SCENE_DONE = 1; })();
      return;
    }
    drawTop(false); ready = true;
    const pm = W.portrait({ seed: 8, female: false, age: "adult", skin: "#e0ac83", suit: true, tie: "#0d6b74", hair: "#2b211b", hat: "none", moustache: false, beard: false, eye: "#4a2c17" }, "happy");
    const pf = W.portrait({ seed: 7, female: true, age: "adult", skin: "#efc9a8", suit: true, tie: "#0d6b74", hair: "#3b2414", scarf: null, eye: "#4a2c17" }, "happy");
    prog(1); if(gone()) return exit(); const go = start0.go([pm, pf]); setTimeout(() => { W.focus("tuman", 2.5); W.rest(false); }, 40); // the town appears behind the window when it can already be used
    const v = await go, g = start0.st.ayol ? "f" : "m"; closeModal(); if(v !== "exit") roomLater();
    if(v === "exit") return exit();
    if(v === "cont"){
      S = Object.assign(fresh(), saved);
      try { story.state.LoadJson(S.ink); } catch(e){ S = fresh(); }
    } else { S = fresh(); S.ayol = g === "f"; story.ResetState(); }
    saved = null;
    drawTop(false); applyWorld();
    setupOfficeCast();
    pz = createPause({ tr: a => a[TL.li], onChange: p => voice.hold(p) }); // P or the «Pauza» button: the city, the timers and the voice stop
    monthLoop().catch(e => { if(!dead) console.error(e); });
  }

  // ---------- controls ----------
  root.addEventListener("click", e => {
    const a = e.target.closest("[data-a]"); if(!a) return;
    if(a.dataset.a === "data") toggleSide();
    if(a.dataset.a === "notes") notes();
    if(a.dataset.a === "pause" && pz) pz.toggle();
    if(a.dataset.a === "exit") exit();
    if(a.dataset.a === "hist") histModal();
    if(a.dataset.a === "hamyon" && ov2.hidden) hamyonPanel();
    if(a.dataset.a === "budjet" && ov2.hidden) budjetPanel();
    if(a.dataset.a === "doc") docModal();
    if(a.dataset.a === "voice"){
      if(voice.mode() === "none"){ flash(T("O'zbekcha ovoz topilmadi: Microsoft Edge'da oching yoki ovoz fayllarini qo'shing")); voice.on = !voice.on; }
      else voice.on = !voice.on;
      try { localStorage.setItem("kasb-hokim-voice", voice.on ? "1" : "0"); } catch(e){}
      drawVoice();
    }
  });
  [bub, cap].forEach(el => el.addEventListener("click", () => { if(typingDone) typingDone(); }));
  cv.addEventListener("pointerup", () => { if(typingDone) typingDone(); });
  const vb = $('[data-a="voice"]');
  drawVoice = () => { const m = voice.mode(); vb.setAttribute("aria-pressed", voice.on && m !== "none"); vb.title = T(m === "none" ? "Bu brauzerda o'zbekcha ovoz topilmadi. Microsoft Edge'da oching yoki ovoz fayllarini qo'shing." : voice.on ? "Ovoz yoqilgan" : "Ovoz o'chirilgan"); vb.classList.toggle("na", m === "none"); };
  voice.onChange(drawVoice); drawVoice();
  try { const vs = localStorage.getItem("kasb-hokim-voice"); if(vs === "0") voice.on = false; drawVoice(); } catch(e){}
  function exit(){ if(dead) return; dead = true; if(pz) pz.stop(); off_.abort(); save(); voice.close(); O.dispose(); Hm.dispose(); W.dispose(); letGo(HKODAM.closePeople(), kitKept(), carsKept(), peopleKept(), malibuKept(), lampKept()); root.remove(); if(opts.onExit) opts.onExit(); }

  await setup();
  return { exit };
}

if(typeof window !== "undefined") window.HokimGame = { start };
