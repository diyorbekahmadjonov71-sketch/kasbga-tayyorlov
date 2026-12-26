// Chegarachi: 5 yil — a passport-control officer of the Border Troops, posted to a new checkpoint every year.
// Shifts at the booth (documents, the database, questions, a decision), briefings in the commander's room, home life that
// moves with every posting, story scenes from real events (ink).
import { fayllar, bigNow, bigLater } from "./yukla.js";
import { createStart } from "./boshoyna.js";
import { createPause, PZ, pwait } from "./pauza.js";
import { warm, rehearse } from "./isit.js";
import { Story } from "inkjs";
import STORY from "../build/cstory.json";
import { letGo } from "./yop.js";
import CSS from "./style.css";
import * as THREE from "three";
import { createStage } from "./chstage.js";
import { createCheckpoint, SITES } from "./chpost.js";
import { createHome } from "./chuy.js";
import { openPeople, openCars } from "./shmodel.js";
import { loadImage } from "./shtex.js";
import { addUniforms } from "./chodam.js";
import CAST0 from "../build/ccast.json";
const CAST = typeof CAST0 === "string" ? JSON.parse(CAST0) : CAST0;
import { Y0, OY, POSTS, RANKS, LIVING, CHARS, STAFF, BOSS, KIND, STAGE, PLAN, FAMILY, CARDS, ENDINGS, COUNTRIES, rulesText, makeTraveler, mrzLines, dstr, fullName } from "./cdata.js";

const KEY = "kasb-chegarachi-v1";
const BASE = (() => { try { return document.currentScript.src.replace(/[^/]*$/, ""); } catch(e){ return ""; } })();
const clamp = (v, a = 0, b = 100) => Math.max(a, Math.min(b, v));
const f1 = n => (Math.round(n * 10) / 10).toLocaleString("ru-RU");
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const sleep = ms => pwait(ms / 1000); // the pause (pauza.js) does not count
const sgn = v => (v > 0 ? "+" : "−") + f1(Math.abs(v));
const MET = [["rahbar", "Rahbariyat bahosi", "Rahbar."], ["xavf", "Xavfsizlik", "Xavfsiz."], ["oqim", "Navbat oqimi", "Navbat"], ["halol", "Halollik", "Halol"], ["charchoq", "Charchoq", "Charchoq"]];
const MNAME = { rahbar: "Rahbariyat bahosi", xavf: "Xavfsizlik", oqim: "Navbat oqimi", halol: "Halollik", charchoq: "Charchoq" };
const DEC = { pass: "O'tkazish", check: "Qo'shimcha tekshiruv", refuse: "Rad etish", detain: "Navbatchini chaqirish" };

function fresh(){
  return { v: 1, m: 0, step: "start", ayol: false, meters: { rahbar: 60, xavf: 60, oqim: 60, halol: 75, charchoq: 15 }, life: { cash: 14, happy: 66, health: 85, spouseJob: true }, rank: 0,
    flags: {}, sched: [], done: {}, log: [], cards: [], stats: { n: 0, right: 0, wrong: 0, missed: {}, caught: {} }, pora: 0, ink: null, ended: null, nightShifts: 0, kechRecent: [] };
}
export async function start(host, opts = {}){
  if(!document.getElementById("hk-css")){ const st = document.createElement("style"); st.id = "hk-css"; st.textContent = CSS; document.head.appendChild(st); }
  const off_ = new AbortController(), every = (f, ms) => { const id = setInterval(f, ms); off_.signal.addEventListener("abort", () => clearInterval(id)); return id; }; /* the page's listeners and the timers end with the game */
  let pz = null; // the pause (pauza.js), made when the game starts
  const root = document.createElement("div"); root.className = "hk cg"; root.setAttribute("role", "application"); root.setAttribute("aria-label", "Chegarachi: 5 yil");
  root.innerHTML = `
  <canvas class="hk-cv" tabindex="0" aria-label="Chegara o'tkazish punktining 3D ko'rinishi"></canvas>
  <header class="hk-top">
    <div class="hk-me"><img alt=""><div><b>Chegara nazorati inspektori</b><span class="hk-date">Yuklanmoqda…</span></div></div>
    <div class="hk-ms"></div>
    <div class="hk-btns"><button class="hk-b" data-a="rules">Qoidalar</button><button class="hk-b" data-a="notes">Daftar</button><button class="hk-b pz" data-a="pause" title="O'yinni to'xtatib turish (P)" aria-label="Pauza">Pauza</button><button class="hk-b" data-a="exit">Chiqish</button></div>
  </header>
  <div class="hk-case" hidden><span class="chip"></span><div class="ct"><b></b><small></small></div><button class="hk-b2" data-a="hist">Tarix</button></div>
  <div class="hk-fxs" aria-live="polite"></div>
  <div class="hk-cards"></div>
  <div class="cg-desk" hidden></div>
  <div class="hk-bub" hidden aria-live="polite"><div class="nm"><b></b><span></span></div><div class="tx"></div><i class="tl"></i></div>
  <div class="hk-bot"><div class="hk-cap" hidden aria-live="polite"><p></p></div><div class="hk-ch" hidden></div></div>
  <button class="hk-next" hidden>Davom etish</button>
  <div class="hk-fade"></div>
  <div class="hk-ov" hidden></div>`;
  host.appendChild(root);
  const extra = document.createElement("style");
  extra.textContent = `.cg{--cg:#1f4a2e}.cg .hk-top{background:linear-gradient(180deg,rgba(24,52,34,.95),rgba(24,52,34,.82))}
  .cg-desk{position:absolute;right:12px;top:calc(var(--topH,64px) + 10px);bottom:12px;width:min(440px,calc(100% - 24px));z-index:5;background:#f7f5ef;border-radius:18px;box-shadow:0 12px 40px rgba(0,0,0,.35);display:flex;flex-direction:column;overflow:hidden;font:14px Inter,system-ui,sans-serif;color:#1b2a22}
  .cg-load{height:8px;border-radius:5px;background:#e3e8e4;overflow:hidden;margin-top:12px}.cg-load u{display:block;height:100%;width:0;background:#1f4a2e;transition:width .25s}
  .cg-desk[hidden]{display:none}.cg-dh{display:flex;gap:8px;align-items:center;padding:10px 12px;background:#1f4a2e;color:#fff;flex-wrap:wrap}.cg-dh b{font:700 15px Rubik,sans-serif}.cg-dh .ln{background:#e2b33c;color:#1b2a22;border-radius:8px;padding:2px 8px;font:800 12px Rubik,sans-serif}.cg-dh .ck{margin-left:auto;font:700 14px Rubik,monospace}.cg-dh .qn{font-size:12.5px;opacity:.9}
  .cg-dh button{background:rgba(255,255,255,.16);color:#fff;border:1px solid rgba(255,255,255,.3);border-radius:9px;padding:4px 9px;font:600 12.5px Inter,sans-serif}
  .cg-tabs{display:flex;gap:4px;padding:8px 10px 0;flex-wrap:wrap}.cg-tabs button{border:1px solid #c9d3cc;background:#fff;border-radius:9px 9px 0 0;padding:6px 10px;font:600 12.5px Inter,sans-serif;color:#2c4a38}.cg-tabs button[aria-selected=true]{background:#e8efe9;border-bottom-color:#e8efe9;font-weight:800}
  .cg-body{flex:1;overflow:auto;padding:0 10px 10px}.cg-doc{background:#e8efe9;border-radius:0 12px 12px 12px;padding:10px}
  .pp{background:linear-gradient(160deg,#fbfaf4,#eef0e6);border:1px solid #b9c2b0;border-radius:10px;padding:10px;box-shadow:inset 0 0 0 4px rgba(255,255,255,.6)}.pp.AF{background:linear-gradient(160deg,#f6f1e8,#ece2cf)}.pp.KG,.pp.KZ{background:linear-gradient(160deg,#f2f6fb,#e0e9f3)}
  .pph{display:flex;justify-content:space-between;font:800 12px Rubik,sans-serif;color:#2c3d55;border-bottom:1px dashed #9aa7b5;padding-bottom:5px;margin-bottom:8px;letter-spacing:.04em}
  .ppb{display:grid;grid-template-columns:96px 1fr;gap:10px}.ppb img{width:96px;height:118px;object-fit:cover;border-radius:6px;background:#dfe5ea;border:1px solid #b4bec8}
  .ppb dl{display:grid;grid-template-columns:auto 1fr;gap:2px 8px;margin:0;font-size:12.5px}.ppb dt{color:#6a7a86}.ppb dd{margin:0;font-weight:700;font-family:ui-monospace,Menlo,monospace;font-size:12.5px}
  .mrz{margin-top:8px;font:600 11.2px/1.35 ui-monospace,Menlo,monospace;letter-spacing:.06em;background:#fff;border-radius:6px;padding:5px 6px;white-space:pre;overflow:auto;color:#222}
  .dk{background:#fff;border:1px solid #c9d3cc;border-radius:10px;padding:10px;font-size:13px}.dk h5{margin:0 0 6px;font:800 13px Rubik,sans-serif}.dk p{margin:3px 0}.dk .no{color:#a32b22;font-weight:700}
  .cg-tools{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:10px 0 6px}.cg-tools button{border:1px solid #b7c4bc;background:#fff;border-radius:11px;padding:8px;font:600 13px Inter,sans-serif;color:#1f4a2e;min-height:40px}.cg-tools button:disabled{opacity:.45}.cg-tools .db{grid-column:1/-1;background:#1f4a2e;color:#fff}
  .cg-out{display:grid;gap:6px}.cg-out .r{background:#fff;border-left:4px solid #2e8b57;border-radius:8px;padding:6px 9px;font-size:13px}.cg-out .r.no{border-left-color:#c0392b;background:#fff4f2}.cg-out .r.wa{border-left-color:#e0952a;background:#fff9ee}.cg-out .r.q{border-left-color:#1f5f8b}
  .cg-act{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:10px;border-top:1px solid #dfe5df;background:#fff}.cg-act button{min-height:46px;border-radius:12px;border:2px solid #1f4a2e;background:#fff;font:700 14px Rubik,sans-serif;color:#1f4a2e}.cg-act .ok{background:#1f4a2e;color:#fff}.cg-act .bad{border-color:#a32b22;color:#a32b22}
  .cg-desk .hint{background:#fff7dc;border:1px solid #e8c96a;border-radius:10px;padding:7px 9px;margin:8px 0 0;font-size:12.5px}
  .cg .orient{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin:8px 0}.cg .orient div{background:#fff;border:1px solid #d6ddd6;border-radius:12px;padding:8px;display:grid;grid-template-columns:54px 1fr;gap:8px;align-items:center;font-size:12.5px}.cg .orient img{width:54px;height:64px;border-radius:8px;object-fit:cover;background:#e3e9e4}
  .cg .tb2 td{padding:4px 6px;border-bottom:1px solid #e3e7e3;font-size:13px;vertical-align:top}.cg .tb2 .y{color:#1b8a4c;font-weight:800}.cg .tb2 .n{color:#c0392b;font-weight:800}
  @media (max-width:760px){.cg-desk{left:0;right:0;top:auto;bottom:0;width:auto;height:58%;border-radius:18px 18px 0 0}.ppb{grid-template-columns:78px 1fr}.ppb img{width:78px;height:96px}.cg-act button{min-height:42px;font-size:13px}.mrz{letter-spacing:.02em;font-size:11px}}
  @media (max-height:500px) and (min-width:761px){.cg-desk{right:8px;top:calc(var(--topH,44px) + 6px);bottom:6px;width:min(420px,50%);border-radius:14px}.cg-dh{padding:4px 10px;flex-wrap:nowrap}.cg-dh b{font-size:13.5px}.cg-tabs{padding:5px 8px 0}.cg-tabs button{padding:4px 9px}.cg-body{padding:0 8px 6px}.cg-doc{padding:6px}.pp{padding:7px 8px}.pph{margin-bottom:5px;padding-bottom:3px}.ppb{grid-template-columns:78px 1fr}.ppb img{width:78px;height:96px}.ppb dl{gap:0 8px;font-size:12px}.ppb dd{font-size:12px}.mrz{margin-top:5px;padding:3px 6px;letter-spacing:.02em}.cg-tools{gap:5px;margin:6px 0 4px}.cg-tools button{min-height:34px;padding:4px 6px}.cg-act{grid-template-columns:repeat(4,1fr);gap:4px;padding:5px}.cg-act button{min-height:40px;padding:2px 4px;font-size:12px;line-height:1.15;border-radius:10px}}`;
  root.appendChild(extra);
  const $ = s => root.querySelector(s);
  const cv = $(".hk-cv"), ov = $(".hk-ov"), bub = $(".hk-bub"), bubTx = $(".hk-bub .tx"), tailEl = $(".hk-bub .tl"), cap = $(".hk-cap"), capP = $(".hk-cap p"), chEl = $(".hk-ch"), bot = $(".hk-bot"), nextBtn = $(".hk-next"), fadeEl = $(".hk-fade"), caseEl = $(".hk-case"), fxs = $(".hk-fxs"), cardsEl = $(".hk-cards"), topEl = $(".hk-top"), desk = $(".cg-desk");
  let saved = null; try { saved = JSON.parse(localStorage.getItem(KEY) || "null"); } catch(e){}
  const can = saved && saved.v === 1 && !saved.ended && saved.ink;
  // the start window is open while the files are on their way and the post is being built (a test scene has none)
  if(opts.scene){ ov.hidden = false; ov.innerHTML = `<div class="md"><h2>Chegara posti yuklanmoqda…</h2></div>`; }
  const start0 = opts.scene ? null : createStart({ ov, t_: x => x, skin: "hk", load: "Yuklanmoqda…", can: can ? 1 : 0, cont: can ? `Davom ettirish (${OY[saved.m % 12]} ${Y0 + Math.floor(saved.m / 12)})` : "", leave: () => { root.remove(); if(opts.onExit) opts.onExit(); },
    UI: { sub: "KARYERA REJIMI · 5 YIL · 5 XIL CHEGARA", title: "Chegarachi: 5 yil", lead: "Siz DXX Chegara qo'shinlarining yosh ofitserisiz: o'tkazish punktida pasport nazorati inspektori. Har yili yangi postga: Termiz (Afg'oniston), Andijon (Qirg'iziston), Qoraqalpog'iston (Qozog'iston), G'ishtko'prik va Toshkent aeroporti. Oila ham siz bilan ko'chadi.", choose: "Inspektorni tanlang:", male: "Erkak", female: "Ayol", fresh: "Yangi o'yin", exit: "Chiqish" },
    feat: [["Kabinada", "Pasport, viza, bola hujjatlari, MRZ qatori, baza va savollar"], ["Real voqealar", "Hayraton ko'prigi, «Do'stlik» navbatlari, soxta pasportlar, odam savdosi"], ["Qoidalar", "MIB cheklovi, aliment polisi, E-notarius roziligi, kirish taqiqi"], ["Navbat", "Har bir savol vaqt: navbat uzaysa, boshliq ham, yo'lovchi ham norozi"], ["Vijdon", "«Choy puli», qarindoshning iltimosi, qo'shni postdagi korrupsiya"], ["Oila", "Har yili yangi shahar, yangi maktab, turmush o'rtog'ingiz ishsiz qolishi"]] });
  const gone = () => start0 && start0.st.gone, prog = v => { if(start0) start0.prog(v); }, NONE = { exit(){} };
  try { await document.fonts.load("800 40px Rubik"); } catch(e){}
  const lowPower = window.innerWidth < 760 || /Android|iPhone|iPad/i.test(navigator.userAgent);
  const big = !lowPower && bigNow("chegara.js"), FILES = ["odam", "mashina", "mashina2", "rasm", big ? "rasm-k1" : "rasm-s", "uy"];
  try { await fayllar(BASE, [...FILES.map(f => "shahar-" + f), "kasb-odam"], v => prog(v * .75)); if(gone()) return NONE; }
  catch(e){ if(gone()) return NONE; ov.innerHTML = `<div class="md"><h2>Faylni yuklab bo'lmadi</h2><p class="sub">${esc(e.message)}. Sahifani yangilang.</p><div class="acts"><button class="mbtn pri" data-v="x">Chiqish</button></div></div>`; ov.querySelector("button").onclick = () => { root.remove(); if(opts.onExit) opts.onExit(); }; return NONE; }
  const R0 = window.ShRasm, U0 = window.ShUy, tex = {};
  await Promise.all(["tuproq", "maysa", "asfalt", "bordyur", "plita", "yolak", "daraxt", "buta"].map(async k => { tex[k] = await loadImage(R0[k]); }).concat([["u_pol", "pol"], ["u_stenka", "stenka"], ["ficus", "ficus"]].map(async ([k, n]) => { tex[k] = await loadImage(U0[n]); })));
  for(const k of ["osmon", "shom"]){ const t = new THREE.Texture(await loadImage(R0[k])); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.needsUpdate = true; tex[k] = t; }
  prog(.80); const PD = await openPeople(window.ShOdam); { const B = await openPeople(window.ShKasb); for(const n in B.men) if(!PD.men[n]) PD.men[n] = B.men[n]; addUniforms(PD, true); } prog(.84); const CP = await openCars(window.ShMashina); prog(.88); await new Promise(r => setTimeout(r, 0)); if(gone()) return NONE;
  const setTopH = () => root.style.setProperty("--topH", topEl.offsetHeight + "px");
  new ResizeObserver(setTopH).observe(topEl); setTopH();
  const W = createStage(cv, { lowPower, keep: !!opts.keep });
  const rnd = () => Math.random();
  let S = fresh(); let dead = false;
  const C = createCheckpoint(W, { lowPower, tex, people: PD, cars: CP }); W.setPortrait(spec => C.portrait(spec));
  prog(.93); await new Promise(r => setTimeout(r, 0)); const Hm = await createHome(W.renderer, cv, U0, PD, { lowPower }); prog(.96); if(!opts.scene){ await C.warm(); prog(.98); await Hm.warm(); } if(gone()){ W.dispose(); return NONE; }
  if(opts.keep) window.CG = { W, C, Hm, get S(){ return S; } };
  // ---------- state ----------
  const story = new Story(STORY);
  let pending = [];
  ["m", "baxt", "hamyon", "sogliq", "pora", "ochish", "karta", "sahna", "keyin", "unvon", "oila", "navbat"].forEach(n => story.BindExternalFunction(n, (...a) => { pending.push([n, a]); return 0; }, false));
  const V = k => story.variablesState[k];
  const save = () => { try { S.ink = story.state.toJson(); localStorage.setItem(KEY, JSON.stringify(S)); } catch(e){} };
  const site = () => POSTS[Math.min(4, Math.floor(S.m / 12))];
  const rank = () => RANKS[Math.min(RANKS.length - 1, S.rank)];
  const meSpec = () => ({ seed: S.ayol ? 7 : 8, female: !!S.ayol, age: "adult", skin: S.ayol ? "#efc9a8" : "#e0ac83", uniform: "#4b5a2c", hat: "furaj", rank: rank().r, capBand: "#1f6b3a", hair: S.ayol ? "#3b2414" : "#2b211b", scarf: null, eye: "#4a2c17" });
  const spouse = () => S.ayol ? "akmal" : "malika";
  const resolveWho = w => w === "turmush" ? spouse() : w === "boshliq" ? BOSS[site()] : w;
  const dateOf = m => new Date(Y0 + Math.floor(m / 12), m % 12, 15);
  // ---------- top bar ----------
  $(".hk-ms").innerHTML = MET.map(([k, n, sh]) => `<div class="hk-m" data-m="${k}" title="${n}"><small><span class="lg">${n}</span><span class="sh">${sh}</span><b></b></small><i><u></u></i></div>`).join("");
  const last = {};
  function drawTop(anim = true){
    for(const [k] of MET){
      const el = root.querySelector(`[data-m="${k}"]`); const v = S.meters[k];
      el.querySelector("b").textContent = Math.round(v); el.querySelector("u").style.width = clamp(v) + "%";
      const bad = k === "charchoq" ? v >= 70 : v < 35; el.classList.toggle("bad", bad); el.classList.toggle("ok", !bad && (k === "charchoq" ? v < 30 : v >= 65));
      if(anim && last[k] !== undefined && Math.abs(last[k] - v) >= .5){ el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); const em = document.createElement("em"); const d = v - last[k]; em.className = (k === "charchoq" ? -d : d) > 0 ? "up" : "dn"; em.textContent = (d > 0 ? "+" : "") + Math.round(d); el.appendChild(em); setTimeout(() => em.remove(), 1600); }
      last[k] = v;
    }
    const S0 = SITES[site()];
    $(".hk-date").textContent = `${OY[S.m % 12]}, ${Y0 + Math.floor(S.m / 12)} · ${rank().n} · ${S0.n.replace(/'/g, "ʻ")} · ${f1(S.life.cash)} mln`;
    $(".hk-me img").src = W.portrait(meSpec(), "calm");
  }
  function applyEvents(evs, fxBox){
    const chips = [];
    for(const [n, a] of evs){
      switch(n){
        case "m": { const k = a[0]; if(S.meters[k] === undefined) break; S.meters[k] = clamp(S.meters[k] + a[1]); chips.push([MNAME[k], k === "charchoq" ? -a[1] : a[1], sgn(a[1])]); break; }
        case "baxt": S.life.happy = clamp(S.life.happy + a[0]); chips.push(["Oila", a[0], sgn(a[0])]); break;
        case "hamyon": S.life.cash += a[0]; chips.push(["Hamyon", a[0], sgn(a[0]) + " mln"]); break;
        case "sogliq": S.life.health = clamp(S.life.health + a[0]); chips.push(["Sog'liq", a[0], sgn(a[0])]); break;
        case "pora": S.pora += a[0]; S.life.cash += a[0]; break;
        case "ochish": S.flags[a[0]] = true; break;
        case "karta": showCard(a[0]); break;
        case "sahna": cue(a[0]); break;
        case "keyin": S.sched.push({ knot: a[0], at: S.m + Math.max(1, Math.round(a[1])) }); break;
        case "unvon": S.rank = Math.min(RANKS.length - 1, S.rank + a[0]); chips.push(["Unvon", 1, rank().n]); C.setMe(meSpec()); break;
        case "oila": if(a[0] === "ish") { S.life.spouseJob = !!a[1]; chips.push(["Turmush o'rtog'ingiz ishi", a[1] ? 1 : -1, a[1] ? "bor" : "yo'q"]); } break;
        case "navbat": C.setQueueCount(C.queueLen() + a[0]); break;
      }
    }
    if(chips.length){ const row = document.createElement("div"); row.className = "fxr"; row.innerHTML = chips.map(([n, good, t]) => `<span class="${good >= 0 ? "up" : "dn"}">${esc(n)} <b>${esc(t)}</b></span>`).join(""); if(fxBox) fxBox.innerHTML = row.innerHTML; else { fxs.appendChild(row); setTimeout(() => row.remove(), 3200); } }
    drawTop();
  }
  function cue(c){ const p = String(c).split(":"); if(p[0] === "tod") C.setTOD(p[1]); if(p[0] === "lane") C.setLane(p[1]); if(p[0] === "shot") C.shot(p[1], null, 1); }
  function showCard(id){
    const c = CARDS[id]; if(!c) return; if(!S.cards.includes(id)) S.cards.push(id);
    const el = document.createElement("div"); el.className = "card";
    el.innerHTML = `<button class="x" aria-label="Yopish">×</button><b>${esc(c.t)}</b><div class="cx">${esc(c.x)}<br><a href="${esc(c.src[1])}" target="_blank" rel="noopener">Manba: ${esc(c.src[0])}</a></div>`;
    el.querySelector(".x").onclick = e => { e.stopPropagation(); el.remove(); }; el.querySelector("b").onclick = () => el.classList.toggle("open");
    cardsEl.appendChild(el); while(cardsEl.children.length > 2) cardsEl.firstChild.remove();
  }
  const clearCards = () => { cardsEl.innerHTML = ""; };
  function parseTags(tags){ const o = {}; (tags || []).forEach(t => { const i = t.indexOf(":"); const k = (i < 0 ? t : t.slice(0, i)).trim(); o[k] = i < 0 ? true : t.slice(i + 1).trim(); }); return o; }
  // ---------- stage ----------
  let mode = "none", kindNow = "kabina", caseTitle = "", hist = [];
  async function fade(fn){ fadeEl.classList.add("on"); await sleep(opts.fast ? 0 : 240); fn(); await sleep(opts.fast ? 0 : 60); fadeEl.classList.remove("on"); }
  async function setMode(m){ if(m === mode) return; await fade(() => { W.setView(m === "home" ? Hm : C); mode = m; root.dataset.mode = m; }); }
  const room = () => mode === "home" ? Hm : C;
  const away = () => site() === "dovut"; // that year the family lives in Nukus, the officer in the dormitory at the post
  function setupHome(){
    const L = LIVING[site()]; Hm.clear(); Hm.setStyle(L.home); Hm.setTablet(false); Hm.setActor("hokim", { ...meSpec(), hat: "none" }, "hokim");
    if(away()) return;
    Hm.setActor(spouse(), CHARS[spouse()].spec, "turmush"); Hm.setActor("sabina", CHARS.sabina.spec, "s2", Math.min(.95, .78 + Math.floor(S.m / 12) * .04)); Hm.setActor("doniyor", CHARS.doniyor.spec, "s3", Math.min(.8, .6 + Math.floor(S.m / 12) * .04));
  }
  function setCase(kind, title){ caseTitle = title || caseTitle; caseEl.hidden = false; caseEl.className = "hk-case k-" + (kind === "uy" || kind === "kochish" ? "oila" : kind === "razvod" || kind === "xona" || kind === "attestatsiya" ? "kengash" : "qabul"); $(".hk-case .chip").textContent = KIND[kind] || "Xizmat"; $(".hk-case b").textContent = caseTitle; $(".hk-case small").textContent = `${OY[S.m % 12]}, ${Y0 + Math.floor(S.m / 12)} · ${SITES[site()].n.replace(/'/g, "ʻ")}`; }
  // ---------- speech bubble ----------
  const bubV = new W.THREE.Vector3(); let bubWho = null, bubPos = null;
  function showBubble(anchorId, name, role, cls){ bubWho = anchorId; bubPos = null; bub.className = "hk-bub " + (cls || ""); bub.hidden = false; bub.querySelector(".nm b").textContent = name; bub.querySelector(".nm span").textContent = role || ""; bubTx.textContent = ""; placeBubble(true); }
  function hideBubble(){ bub.hidden = true; bubWho = null; }
  function placeBubble(snap){
    if(bub.hidden || !bubWho){ Hm.setTopInset(topEl.offsetHeight); return; }
    const RM = room(); const p = RM.anchor ? RM.anchor(bubWho, bubV) : null, cam = RM.camera;
    const deskW = !desk.hidden && root.clientWidth > 760 ? desk.offsetWidth + 24 : 0;
    const w = root.clientWidth - deskW, h = root.clientHeight - (!desk.hidden && root.clientWidth <= 760 ? desk.offsetHeight : 0), bw = bub.offsetWidth, bh = bub.offsetHeight;
    let x = w / 2, y = h * .32, tail = false;
    if(p && cam){ p.project(cam); if(p.z < 1 && Math.abs(p.x) < 1.25 && Math.abs(p.y) < 1.25){ x = (p.x * .5 + .5) * root.clientWidth; y = (-p.y * .5 + .5) * root.clientHeight; tail = true; } }
    const low = root.clientHeight <= 500 && root.clientWidth > 560, side = low && !caseEl.hidden ? caseEl.offsetLeft + caseEl.offsetWidth + 8 : 8; // a phone held sideways: the bubble is wide and flat, beside the case card, so that the face under it stays in view
    const topMin = topEl.offsetHeight + (low ? 6 : caseEl.hidden ? 8 : caseEl.offsetHeight + 16), botMax = h - (desk.hidden ? bot.offsetHeight : 0) - 10; bub.style.maxWidth = low ? Math.max(260, w - side - 8) + "px" : ""; Hm.setTopInset(topMin + bh);
    let left = Math.max(side, Math.min(w - bw - 8, x - bw / 2)), top = y - bh - 18; if(top < topMin) top = topMin; if(top + bh > botMax) top = Math.max(topMin, botMax - bh);
    if(bubPos && !snap){ left = bubPos[0] + (left - bubPos[0]) * .25; top = bubPos[1] + (top - bubPos[1]) * .25; }
    bubPos = [left, top]; bub.style.transform = `translate(${left.toFixed(1)}px, ${top.toFixed(1)}px)`;
    tailEl.hidden = !tail || top + bh > y - 4 || y - (top + bh) > 260; tailEl.style.left = Math.max(14, Math.min(bw - 30, x - left - 8)) + "px";
  }
  W.onFrame(() => { placeBubble(false); });
  function setTalk(id, on){ if(id) room().talk(id, on); }
  function updateInset(){ const mob = root.clientWidth <= 760; const h = !desk.hidden && mob ? desk.offsetHeight : bot.offsetHeight; room().setBottomInset(h * .9); if(C.setRightInset) C.setRightInset(desk.hidden || mob ? 0 : desk.offsetWidth + 24); /* the traveller stays in the free part beside the desk */ }
  // ---------- typing + waiting ----------
  async function typeInto(el, text){
    const reduce = opts.fast || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if(reduce){ el.textContent = text; return; }
    el.classList.add("typing"); let i = 0, skip = false;
    const kd = e => { if((e.key === "Enter" || e.key === " ") && ov.hidden){ e.preventDefault(); skip = true; } };
    document.addEventListener("keydown", kd, { signal: off_.signal });
    while(i < text.length && !skip && !dead){ i = Math.min(text.length, i + 2); el.textContent = text.slice(0, i); await sleep(16); }
    document.removeEventListener("keydown", kd); el.textContent = text; el.classList.remove("typing");
  }
  function waitNext(o = {}){
    return new Promise(res => {
      let done = false, pd = null;
      nextBtn.hidden = false; nextBtn.textContent = o.label || "Davom etish";
      const go = () => { if(done) return; done = true; cleanup(); if(!dead) res(); };
      const kd = e => { if((e.key === "Enter" || e.key === " ") && ov.hidden){ e.preventDefault(); go(); } };
      const down = e => { pd = { x: e.clientX, y: e.clientY, t: performance.now() }; };
      const up = e => { if(pd && Math.hypot(e.clientX - pd.x, e.clientY - pd.y) < 8 && performance.now() - pd.t < 600) go(); pd = null; };
      nextBtn.onclick = go; bub.onclick = go; cap.onclick = go;
      cv.addEventListener("pointerdown", down); cv.addEventListener("pointerup", up); document.addEventListener("keydown", kd, { signal: off_.signal });
      if(!opts.fast) setTimeout(() => { if(!done) nextBtn.focus({ preventScroll: true }); }, 30);
      function cleanup(){ nextBtn.hidden = true; nextBtn.onclick = null; bub.onclick = null; cap.onclick = null; cv.removeEventListener("pointerdown", down); cv.removeEventListener("pointerup", up); document.removeEventListener("keydown", kd); }
    });
  }
  function waitChoice(choices, timer){
    return new Promise(res => {
      let tId = null, done = false; const t = timer ? Math.round(timer * (S.meters.charchoq >= 70 ? .8 : 1)) : 0;
      chEl.hidden = false;
      chEl.innerHTML = (t ? `<div class="tml"><span>Vaqt cheklangan</span><span class="tsec">${t} s</span></div><div class="tm"><i></i></div>` : `<div class="chh">Qaroringiz?</div>`) + `<div class="ops n${choices.length}">${choices.map((c, i) => `<button class="op" data-i="${i}"><i>${String.fromCharCode(65 + i)}</i><span>${esc(c.text)}</span></button>`).join("")}</div>`;
      updateInset();
      const fin = (i, timeout) => { done = true; clearInterval(tId); document.removeEventListener("keydown", kd); chEl.hidden = true; chEl.innerHTML = ""; updateInset(); res({ i, timeout }); };
      const pick = i => { if(done || dead) return; fin(i, false); };
      chEl.querySelectorAll(".op").forEach(b => b.onclick = () => pick(+b.dataset.i));
      const kd = e => { const n = parseInt(e.key, 10); if(ov.hidden && n >= 1 && n <= choices.length) pick(n - 1); };
      document.addEventListener("keydown", kd, { signal: off_.signal });
      if(!opts.fast) chEl.querySelector(".op").focus({ preventScroll: true });
      if(t){ const t0 = PZ.now(), bar = chEl.querySelector(".tm i"), sec = chEl.querySelector(".tsec"); tId = every(() => { const k = (PZ.now() - t0) / 1000 / t; bar.style.transform = `scaleX(${Math.max(0, 1 - k)})`; sec.textContent = Math.max(0, Math.ceil(t * (1 - k))) + " s"; if(k >= 1 && !done) fin(choices.length - 1, true); }, 100); }
    });
  }
  function syncVars(){
    const vs = story.variablesState;
    vs["yil"] = Math.floor(S.m / 12) + 1; vs["oy"] = S.m % 12; vs["ayol"] = !!S.ayol;
    vs["rahbar"] = Math.round(S.meters.rahbar); vs["xavf"] = Math.round(S.meters.xavf); vs["halol"] = Math.round(S.meters.halol); vs["charchoq"] = Math.round(S.meters.charchoq);
    vs["daraja"] = rank().n; vs["post"] = SITES[site()].n.replace(/'/g, "ʻ"); vs["hamyon_t"] = f1(S.life.cash); vs["pora_bor"] = S.pora > 0;
    vs["attest_ok"] = S.meters.rahbar >= 55 && S.meters.xavf >= 55 && S.rank < RANKS.length - 1;
    vs["xato_soni"] = S.stats.wrong; vs["toliq"] = S.stats.n;
  }
  const isFamily = w => ["malika", "akmal", "sabina", "doniyor", "ona"].includes(w);
  async function sayLine(L){
    const T = L.tags; const w0 = resolveWho(T.who); const who = w0 && CHARS[w0] ? w0 : null;
    if(!who){ hideBubble(); cap.hidden = false; capP.textContent = ""; updateInset(); if(room().shotKey() === "who") room().shot(mode === "home" ? "wide" : C.cur() === "kabina" ? "booth" : "wide", null, 1.2); hist.push({ n: "", t: L.text }); await typeInto(capP, L.text); return; }
    cap.hidden = true; updateInset();
    const c = CHARS[who]; const mood = T.mood === "sad" ? "worried" : (T.mood || "calm");
    let id = who, cls = "m-" + mood, role = c.r;
    const RM = room();
    const call = mode === "home" && (kindNow === "qongiroq" || (isFamily(who) && (away() || who === "ona")) || (!isFamily(who) && who !== "hokim"));
    if(call){ Hm.setTablet(true); Hm.tvCall(W.portrait(c.spec, mood), c.n, who === "ona" ? "Samarqand" : away() ? "Nukus" : ""); id = "tab"; cls += " call"; role = "Video qo'ng'iroq · " + c.r; Hm.lookAll("tab"); Hm.shot("tab", null, 1.0); }
    else {
      if(!RM.has(who)){ const pr = mode === "home" ? RM.enter(who, c.spec, null, 1) : C.enter(who, c.spec, STAFF.has(who), who === BOSS[site()]); RM.shot(mode === "home" ? "wide" : C.cur() === "kabina" ? "booth" : "wide", null, 1.0); await Promise.race([pr, sleep(opts.fast ? 0 : 3200)]); }
      RM.mood(who, mood); RM.lookAll(who); RM.shot("who", who, 1.0);
    }
    hist.push({ n: c.n, t: L.text });
    showBubble(id, c.n, role, cls); setTalk(id === "tab" ? null : id, true);
    await typeInto(bubTx, L.text);
    setTimeout(() => setTalk(id === "tab" ? null : id, false), opts.fast ? 0 : Math.min(3500, L.text.length * 30));
  }
  async function meSays(text, timeout){
    cap.hidden = true; updateInset();
    const RM = room(); if(RM.has("hokim")){ RM.lookAll("hokim"); RM.shot("who", "hokim", .9); }
    hist.push({ n: "Siz", t: text }); showBubble("hokim", "Siz", rank().n + ", pasport nazorati inspektori", "me");
    if(timeout) bub.querySelector(".nm span").textContent = "Vaqt tugadi · qaror sizsiz qabul qilindi";
    setTalk("hokim", true); await typeInto(bubTx, text); await waitNext(); setTalk("hokim", false);
  }
  async function gatherCast(lines, knot){
    if(mode === "home") return;
    const ids = [...new Set([...lines.map(l => l.tags.who), ...(CAST[knot] || [])].map(resolveWho).filter(w => w && CHARS[w] && w !== "hokim" && !isFamily(w) && !C.has(w)))].slice(0, 4);
    if(!ids.length) return;
    const all = []; for(const id of ids){ all.push(C.enter(id, CHARS[id].spec, STAFF.has(id), id === BOSS[site()], true)); if(!opts.fast && C.cur() === "kabina") await sleep(420); }
    await Promise.race([Promise.all(all), sleep(opts.fast ? 0 : 4200)]);
  }
  const batchLines = () => { const out = []; while(story.canContinue){ pending = []; const text = story.Continue().trim(); out.push({ text, tags: parseTags(story.currentTags), ev: pending }); } return out; };
  async function runKnot(knot){
    if(dead) throw new Error("closed");
    syncVars();
    try { story.ChoosePathString(knot); } catch(e){ console.warn("no knot", knot); return; }
    let lines = batchLines();
    const head = lines.find(l => l.tags.kind) || { tags: {} };
    const kind = head.tags.kind || "kabina"; kindNow = kind; caseTitle = head.tags.title || ""; hist = []; clearCards();
    if(kind === "yangilik"){ caseEl.hidden = true; return newsModal(lines); }
    const st = STAGE[kind] || "k";
    if(st === "h"){ await setMode("home"); setupHome(); Hm.shot("wide", null, .01); }
    else { await setMode("punkt"); const area = st === "x" ? "xona" : st === "t" ? "tekshiruv" : "kabina"; if(C.cur() !== area || !C.has("hokim")){ await fade(() => C.placeMe(area)); } C.shot(area === "kabina" ? "booth" : "wide", null, .01); if(area === "xona") C.shot("xona", null, .01); }
    setCase(kind, head.tags.title);
    await gatherCast(lines, knot);
    try {
      while(true){
        for(let li = 0; li < lines.length; li++){
          const L = lines[li];
          if(!L.text){ applyEvents(L.ev); if(L.tags.karta) showCard(L.tags.karta); continue; }
          await sayLine(L); applyEvents(L.ev); if(L.tags.karta) showCard(L.tags.karta);
          if(li < lines.length - 1 || !story.currentChoices.length) await waitNext({ label: li < lines.length - 1 || story.currentChoices.length ? "Davom etish" : "Keyingisi" });
        }
        if(!story.currentChoices.length) break;
        const timer = +([...lines].reverse().find(l => l.tags.timer)?.tags.timer || 0);
        const ch = story.currentChoices; const { i, timeout } = await waitChoice(ch, timer);
        if(timeout){ S.meters.charchoq = clamp(S.meters.charchoq + 4); drawTop(); }
        S.log.push({ m: S.m, k: knot, t: ch[i].text, title: caseTitle });
        story.ChooseChoiceIndex(i); await meSays(ch[i].text, timeout);
        lines = batchLines();
      }
    } finally {
      hideBubble(); cap.hidden = true; chEl.hidden = true; updateInset(); caseEl.hidden = true; clearCards();
      if(mode === "home"){ Hm.setTablet(false); Hm.leaveGuests && Hm.leaveGuests(); }
      else await Promise.race([C.leaveGuests(), sleep(opts.fast ? 50 : 2200)]);
      const y = V("yakun"); if(y && !S.ended) S.ended = y;
    }
  }
  function flash(msg){ const d = document.createElement("div"); d.className = "flashmsg"; d.textContent = msg; root.appendChild(d); setTimeout(() => d.remove(), 2600); }
  // ---------- modals ----------
  function modal(html, cls = ""){ ov.hidden = false; ov.innerHTML = `<div class="md ${cls}">${html}</div>`; return ov.firstElementChild; }
  function closeModal(){ ov.hidden = true; ov.innerHTML = ""; }
  function btnWait(el, sel){ return new Promise(res => { el.querySelectorAll(sel).forEach(b => b.onclick = () => res(b.dataset.v)); const f = el.querySelector(sel); if(f && !opts.fast) f.focus(); }); }
  async function newsModal(lines){
    const head = lines[0]; const body = (head.tags.title ? lines : lines.slice(1)).filter(l => l.text); const all = lines.flatMap(l => l.ev);
    const md = modal(`<div class="mast"><span>«Chegara axborotnomasi»</span><span>${OY[S.m % 12]}, ${Y0 + Math.floor(S.m / 12)}</span></div><h2>${esc(head.tags.title || head.text)}</h2>${body.map(l => `<p>${esc(l.text)}</p>`).join("")}<div class="fx" style="margin-left:0"></div><div class="acts"><button class="mbtn pri" data-v="1">Davom etish</button></div>`, "news");
    await sleep(300); applyEvents(all, md.querySelector(".fx")); await btnWait(md, "[data-v]"); closeModal();
  }
  async function histModal(){ const md = modal(`<h2>Suhbat tarixi</h2><p class="sub">${esc(caseTitle || "Joriy holat")}</p><div class="hist">${hist.length ? hist.map(h => `<p>${h.n ? `<b>${esc(h.n)}:</b> ` : ""}${esc(h.t)}</p>`).join("") : "<p>Hozircha bo'sh.</p>"}</div><div class="acts"><button class="mbtn pri" data-v="1">Yopish</button></div>`); await btnWait(md, "[data-v]"); closeModal(); }
  async function rulesModal(){ const md = modal(`<h2>Pasport nazorati qoidalari</h2><p class="sub">Bugungi zal: ${lane === "kirish" ? "KIRISH" : "CHIQISH"} · ${esc(SITES[site()].post.replace(/'/g, "ʻ"))}. O'yin uchun soddalashtirilgan, lekin real tartibga tayangan.</p><ol>${rulesText(lane, site()).map(r => `<li>${esc(r)}</li>`).join("")}</ol><div class="acts"><button class="mbtn pri" data-v="1">Yopish</button></div>`); await btnWait(md, "[data-v]"); closeModal(); }
  async function notesModal(){
    const md = modal(`<h2>Xizmat daftari</h2><div class="kp"><div><small>Tekshirilgan yo'lovchilar</small><b>${S.stats.n}</b></div><div><small>To'g'ri qarorlar</small><b>${S.stats.right}</b></div><div><small>Xato qarorlar</small><b class="${S.stats.wrong > 10 ? "neg" : ""}">${S.stats.wrong}</b></div><div><small>Unvon</small><b>${rank().n}</b></div></div><h4>Bilasizmi?</h4>${S.cards.length ? S.cards.map(id => CARDS[id]).filter(Boolean).map(c => `<p><b>${esc(c.t)}.</b> ${esc(c.x)} <a href="${esc(c.src[1])}" target="_blank" rel="noopener">${esc(c.src[0])}</a></p>`).join("") : "<p>Hali kartalar yo'q.</p>"}<h4>Qarorlar</h4><div class="hist">${S.log.slice(-30).reverse().map(l => `<p><b>${OY[l.m % 12]} ${Y0 + Math.floor(l.m / 12)}, ${esc(l.title || "")}:</b> ${esc(l.t)}</p>`).join("") || "<p>Hali qaror yo'q.</p>"}</div><div class="acts"><button class="mbtn pri" data-v="1">Yopish</button></div>`);
    await btnWait(md, "[data-v]"); closeModal();
  }
  // ---------- the inspection shift ----------
  let lane = "kirish";
  const fmtT = min => `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(Math.floor(min % 60)).padStart(2, "0")}`;
  function photoSpec(t){ return t.doc.photo === t.spec.seed ? t.spec : { ...t.spec, seed: t.doc.photo, female: t.female, not: t.spec }; }
  function passportHTML(t){
    const ctry = COUNTRIES[t.cit].n.toUpperCase().replace(/'/g, "ʻ"); const [l1, l2] = mrzLines(t);
    return `<div class="pp ${t.cit}"><div class="pph"><span>${esc(ctry)}</span><span>PASPORT · PASSPORT</span></div>
      <div class="ppb"><img alt="Pasportdagi rasm" src="${W.portrait(photoSpec(t), "calm")}"><dl>
      <dt>Familiyasi</dt><dd>${esc(t.sur.toUpperCase())}</dd><dt>Ismi</dt><dd>${esc(t.giv.toUpperCase())}</dd><dt>Fuqaroligi</dt><dd>${esc(COUNTRIES[t.cit].n)}</dd>
      <dt>Tug'ilgan sana</dt><dd>${dstr(t.birth)}</dd><dt>Jinsi</dt><dd>${t.female ? "A / F" : "E / M"}</dd><dt>Pasport №</dt><dd>${esc(t.doc.no)}</dd>
      <dt>Berilgan</dt><dd>${dstr(t.doc.issued)}</dd><dt>Amal qiladi</dt><dd>${dstr(t.doc.exp)}</dd></dl></div>
      <div class="mrz">${esc(l1)}\n${esc(l2)}</div></div>`;
  }
  function docsOf(t){
    const tabs = [["pp", "Pasport", passportHTML(t)]];
    if(t.lane === "kirish" && COUNTRIES[t.cit].visa){ tabs.push(["vz", "Viza", t.visa ? `<div class="dk"><h5>${esc(t.visa.type)} · O'zbekiston Respublikasi</h5><p>Raqami: <b>${esc(t.visa.no)}</b></p><p>Kimga: <b>${esc(fullName(t).toUpperCase())}</b></p><p>Amal qiladi: <b>${dstr(t.visa.from)} — ${dstr(t.visa.to)}</b></p><p>Kirishlar soni: <b>${esc(t.visa.entries)}</b></p></div>` : `<div class="dk"><p class="no">Yo'lovchi viza ko'rsata olmadi.</p></div>`]); }
    if(t.minor){ const m = t.minor; tabs.push(["mn", "Bola hujjatlari", `<div class="dk"><h5>Voyaga yetmagan: ${t.ageY} yosh</h5><p>Kim bilan: <b>${esc(m.with)}</b></p><p>Ota-ona roziligi: ${m.consent ? "<b>bor (notarial, E-notarius)</b>" : `<span class="no">yo'q</span>`}</p><p>Hamrohning notarial majburiyati: ${m.with === "onasi" || m.with === "otasi" ? "<b>kerak emas</b>" : m.commit ? "<b>bor</b>" : `<span class="no">yo'q</span>`}</p></div>`]); }
    if(t.lane === "chiqish" && t.db.reg) tabs.push(["rg", "Ro'yxat varaqasi", `<div class="dk"><h5>Vaqtincha ro'yxatga olish</h5><p>Manzil: ${esc(SITES[t.site].city)}</p><p>Amal qiladi: <b>${dstr(t.db.reg.end)} gacha</b></p></div>`]);
    return tabs;
  }
  function dbResult(t){
    const out = [];
    out.push(t.db.wanted ? ["no", `QIDIRUVDA: ${t.db.wanted.by}, ${t.db.wanted.what} bo'yicha.`] : ["", "Qidiruvda: yo'q."]);
    if(t.lane === "chiqish") out.push(t.db.mib ? [t.db.mib.insured ? "wa" : "no", `CHIQISH CHEKLANGAN: MIB, ${t.db.mib.what} — ${t.db.mib.sum} mln so'm.${t.db.mib.insured ? " Aliment sug'urta polisi: BOR (3 oygacha safarga ruxsat)." : ""}`] : ["", "Chiqish cheklovi: yo'q."]);
    if(t.lane === "kirish" && t.cit !== "UZ") out.push(t.db.ban ? ["no", `KIRISH TAQIQLANGAN: ${dstr(t.db.ban.since)} dan ${t.db.ban.years} yilga, ${t.db.ban.why}.`] : ["", "Kirish taqiqi: yo'q."]);
    if(t.db.today) out.push(["wa", `Bugun bu punktdan ${t.db.today} marta o'tgan.`]);
    out.push(["", `Pasport raqami bazada: ${t.issue === "forged" && rnd() < .5 ? "boshqa shaxsga berilgan" : "mos"}.`]);
    return out;
  }
  // a short scripted mentor during the first (training) shift
  const HINT = { expired: "Muddatiga qarang: «Amal qiladi» sanasi bugungi kundan oldin.", forged: "Rasmga va MRZ qatoridagi tug'ilgan sanaga diqqat qiling.", wanted: "Har doim bazani tekshiring.", mib: "Chiqishda MIB cheklovini bazada ko'ramiz.", minor: "Bola kim bilan ketyapti? Hujjatlari to'liqmi?", traffick: "Qayerga, kimga ketyapti — so'rab ko'ring.", cash: "Savollar bering: qancha pul olib ketyapti?" };
  async function inspect(t, idx, total, clockRef, training){
    if(opts.keep) window.CG.lastT = t;
    await C.callNext(t.spec); C.shot("booth", null, .8); C.lookAll && C.lookAll("win");
    let used = { db: false, q: {} }, tab = "pp"; const outs = [];
    const tabs = docsOf(t);
    const paint = (toEnd) => {
      desk.hidden = false;
      desk.innerHTML = `<div class="cg-dh"><b>Yo'lovchi ${idx + 1} / ${total}</b><span class="ln">${lane === "kirish" ? "KIRISH" : "CHIQISH"}</span><span class="qn">Navbat: ${C.queueLen()}</span><span class="ck">${fmtT(clockRef.t)}</span><button data-c="rules">Qoidalar</button></div>
        <div class="cg-tabs" role="tablist">${tabs.map(([k, n]) => `<button role="tab" data-t="${k}" aria-selected="${k === tab}">${esc(n)}</button>`).join("")}</div>
        <div class="cg-body"><div class="cg-doc">${tabs.find(x => x[0] === tab)[2]}</div>
        ${training && HINT[t.issue] ? `<p class="hint"><b>Ustoz:</b> ${esc(HINT[t.issue])}</p>` : ""}
        <div class="cg-tools"><button class="db" data-c="db" ${used.db ? "disabled" : ""}>Bazadan tekshirish (1 daq.)</button><button data-c="maqsad" ${used.q.maqsad ? "disabled" : ""}>Safar maqsadi?</button><button data-c="qayerda" ${used.q.qayerda ? "disabled" : ""}>Qayerda bo'lasiz?</button><button data-c="qachon" ${used.q.qachon ? "disabled" : ""}>Qachon qaytasiz?</button><button data-c="yuz">Yuzga qarash</button></div>
        <div class="cg-out">${outs.map(o => `<div class="r ${o[0]}">${esc(o[1])}</div>`).join("")}</div></div>
        <div class="cg-act"><button class="ok" data-d="pass">${DEC.pass}</button><button data-d="check">${DEC.check}</button><button data-d="refuse">${DEC.refuse}</button><button class="bad" data-d="detain">${DEC.detain}</button></div>`;
      if(toEnd){ const b = desk.querySelector(".cg-body"); if(b) b.scrollTop = b.scrollHeight; } // the newest answer stays in view
      updateInset();
    };
    paint();
    const dec = await new Promise(res => {
      desk.onclick = async e => {
        const b = e.target.closest("button"); if(!b || b.disabled) return;
        if(b.dataset.t){ tab = b.dataset.t; paint(); return; }
        if(b.dataset.d){ res(b.dataset.d); return; }
        const c = b.dataset.c;
        if(c === "rules"){ await rulesModal(); return; }
        if(c === "yuz"){ C.shot("booth", null, .6); flash("Yuzini pasportdagi rasm bilan solishtiring"); return; }
        if(c === "db"){ used.db = true; clockRef.t += 1; outs.push(["q", "Baza so'rovi yuborildi…"]); paint(); await sleep(opts.fast ? 0 : 700); outs.pop(); dbResult(t).forEach(o => outs.push(o)); paint(true); return; }
        if(t.talk[c]){ used.q[c] = true; clockRef.t += .6; const qn = { maqsad: "Safaringiz maqsadi?", qayerda: "Qayerda bo'lasiz?", qachon: "Qachon qaytasiz?" }[c]; outs.push(["q", `Siz: ${qn}  —  ${t.talk[c]}`]); paint(true);
          showBubble("win", fullName(t), COUNTRIES[t.cit].n + " fuqarosi", t.issue === "traffick" || t.issue === "wanted" ? "m-worried" : "m-calm"); C.talk("win", true); await typeInto(bubTx, t.talk[c]); setTimeout(() => { C.talk("win", false); }, 1200); setTimeout(() => hideBubble(), opts.fast ? 0 : 3200); }
      };
    });
    desk.onclick = null; hideBubble();
    clockRef.t += 1.2;
    const right = t.correct.includes(dec);
    const kind = dec === "pass" ? "pass" : dec === "refuse" ? "back" : "escort";
    desk.hidden = true; updateInset();
    await C.dismiss(kind);
    return { t, dec, right, used };
  }
  function scoreShift(res, clock0, clock1){
    let dx = 0, dq = 0, dr = 0, dh = 0;
    for(const r of res){
      const i = r.t.issue;
      S.stats.n++; if(r.right) S.stats.right++; else S.stats.wrong++;
      if(r.right){ if(i && i !== "mib_ok"){ dx += 2.2; S.stats.caught[i] = (S.stats.caught[i] || 0) + 1; } else dq += .6; }
      else {
        if(r.dec === "pass"){ dx -= i === "wanted" || i === "forged" || i === "traffick" ? 6 : 3.5; S.stats.missed[i] = (S.stats.missed[i] || 0) + 1; if(i === "wanted" || i === "forged" || i === "traffick") S.flags["oqibat_" + i] = (S.flags["oqibat_" + i] || 0) + 1; }
        else if(!i || i === "mib_ok"){ dq -= 2.5; dh -= .5; } else dx -= 1;
      }
    }
    const per = (clock1 - clock0) / Math.max(1, res.length); dq += per < 2.6 ? 2 : per > 3.6 ? -3 : 0;
    dr = (dx > 0 ? 1 : dx < -4 ? -3 : 0) + (dq < -3 ? -1 : 0);
    S.meters.xavf = clamp(S.meters.xavf + dx); S.meters.oqim = clamp(S.meters.oqim + dq); S.meters.rahbar = clamp(S.meters.rahbar + dr); S.meters.halol = clamp(S.meters.halol + dh);
    S.meters.charchoq = clamp(S.meters.charchoq + 3);
    return { dx, dq, dr, per };
  }
  const laneOf = m => S.flags.lane || (m % 2 ? "chiqish" : "kirish");
  function shiftList(training){
    const ln = training ? "kirish" : laneOf(S.m), date = dateOf(S.m), n = training ? 5 : lowPower ? 6 : 7;
    let sd = (S.m + 1) * 9301 + 49297 + (S.ayol ? 7 : 0); const r0 = () => (sd = (sd * 1664525 + 1013904223) >>> 0) / 4294967296;
    const TR = [{}, { issue: "expired", cit: "AF" }, { issue: null }, { issue: "forged" }, { issue: null }];
    const list = []; for(let i = 0; i < n; i++) list.push(makeTraveler(site(), ln, date, r0, training ? TR[i] : {}));
    return { ln, list };
  }
  async function shift(training){
    const { ln, list } = shiftList(training); lane = ln; C.setLane(lane); S.flags.lane = null;
    await setMode("punkt"); await fade(() => C.placeMe("kabina")); C.setTOD(S.flags.tun ? "night" : "day");
    C.setQueue(list.map(t => t.spec), 26 + Math.floor(rnd() * 20)); C.shot("hall", null, .01);
    cap.hidden = false; capP.textContent = training ? "O'quv smenasi. Ustoz inspektor yoningizda: bugun xatolar hisobga olinmaydi." : `Smena boshlandi. Siz ${lane === "kirish" ? "kirish" : "chiqish"} zalidagi 3-kabinadasiz. Navbatda ${C.queueLen()} kishi.`; updateInset();
    await waitNext({ label: "Kabinaga o'tish" }); cap.hidden = true; updateInset();
    const clock = { t: 9 * 60 }; const clock0 = clock.t; C.setClock(fmtT(clock.t));
    // a story scene at the booth happens in the middle of the shift
    const boothKnots = (S.boothKnots || []).slice(); S.boothKnots = [];
    const res = [];
    for(let i = 0; i < list.length && !dead; i++){
      if(i === 3 && boothKnots.length){ for(const k of boothKnots){ await runKnot(k); save(); } C.shot("booth", null, .6); }
      const t0 = clock.t; const r = await inspect(list[i], i, list.length, clock, training); res.push(r); C.setClock(fmtT(clock.t));
      C.setQueueCount(C.queueLen() + Math.round((clock.t - t0) * .5 + rnd() * .6)); // people keep coming while you work
    }
    // the shift report: what each decision really was
    const sc = training ? { dx: 0, dq: 0, dr: 0, per: 0 } : scoreShift(res, clock0, clock.t);
    const ok = res.filter(r => r.right).length;
    const md = modal(`<h2>${training ? "O'quv smenasi yakuni" : "Smena yakuni"}</h2><p class="sub">${ok} / ${res.length} to'g'ri qaror. ${training ? "Bu safar ball hisoblanmadi." : `O'rtacha ${f1(sc.per)} daqiqa bir yo'lovchiga.`}</p>
      <table class="tb2">${res.map(r => `<tr><td class="${r.right ? "y" : "n"}">${r.right ? "✓" : "✗"}</td><td><b>${esc(fullName(r.t))}</b>, ${esc(COUNTRIES[r.t.cit].n)}<br><small>Siz: ${DEC[r.dec]}. To'g'ri: ${r.t.correct.map(d => DEC[d]).join(" yoki ")}. ${esc(r.t.why)}</small></td></tr>`).join("")}</table>
      ${training ? "" : `<div class="kp"><div><small>Xavfsizlik</small><b>${sgn(sc.dx)}</b></div><div><small>Navbat oqimi</small><b>${sgn(sc.dq)}</b></div><div><small>Rahbariyat</small><b>${sgn(sc.dr)}</b></div></div>`}
      <div class="acts"><button class="mbtn pri" data-v="1">Davom etish</button></div>`, "rep");
    drawTop(); await btnWait(md, "[data-v]"); closeModal();
    if(!training){
      if(S.flags.oqibat_wanted && !S.done.oq_w){ S.done.oq_w = 1; await runKnot("cn_qidiruv_oqibat"); }
      else if(S.flags.oqibat_traffick && !S.done.oq_t){ S.done.oq_t = 1; await runKnot("cn_savdo_oqibat"); }
      else if(S.flags.oqibat_forged && !S.done.oq_f){ S.done.oq_f = 1; await runKnot("cn_soxta_oqibat"); }
    }
  }
  // ---------- the morning briefing ----------
  async function briefing(){
    await setMode("punkt"); await fade(() => C.placeMe("xona")); C.shot("xona", null, .01);
    const date = dateOf(S.m), r0 = (() => { let s = (S.m + 1) * 7919 + 13; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; })();
    const { ln, list } = shiftList(false); lane = ln;
    // the orientation lists the wanted people of today (they really come) and one more who does not
    const real = list.filter(t => t.issue === "wanted"); const w1 = real[0] || makeTraveler(site(), lane, date, r0, { issue: "wanted" }), w2 = real[1] || makeTraveler(site(), lane, date, r0, { issue: "wanted" });
    const boss = CHARS[BOSS[site()]];
    const md = modal(`<div class="yr">SMENA OLDIDAN YO'L-YO'RIQ</div><h2>${esc(boss.n)}: «Diqqat, smena!»</h2><p class="sub">Bugun siz ${lane === "kirish" ? "KIRISH" : "CHIQISH"} zalidasiz. Qidiruvdagi shaxslar ro'yxati yangilandi. Har bir hujjatni bazadan tekshiring, navbatni ham unutmang.</p>
      <h4>Orientirovka</h4><div class="orient">${[w1, w2].map(w => `<div><img alt="" src="${W.portrait(w.spec, "calm")}"><span><b>${esc(fullName(w))}</b><br>${dstr(w.birth)}<br>${esc(w.db.wanted.what)}</span></div>`).join("")}</div>
      <p class="note">${esc(rulesText(lane, site())[lane === "kirish" ? 4 : 3])}</p>
      <div class="acts"><button class="mbtn pri" data-v="1">Smenani boshlash</button></div>`, "rep");
    await btnWait(md, "[data-v]"); closeModal();
  }
  // ---------- one month ----------
  async function monthIntro(){
    const yr = Math.floor(S.m / 12), mo = S.m % 12, S0 = SITES[site()];
    const md = modal(`${mo === 0 ? `<div class="yr">${yr + 1}-YIL · ${esc(S0.post.replace(/'/g, "ʻ").toUpperCase())}</div>` : ""}<h2>${OY[mo]}, ${Y0 + yr}</h2><p class="sub">${S.m === 0 ? "Birinchi kun. Bugun muammo yo'q: postga kelasiz, boshliq va hamkasblar bilan tanishasiz, kabinangizni ko'rasiz. Keyin tajribali inspektor bilan o'quv smenasi." : mo === 0 ? `Yangi xizmat joyi: ${esc(S0.place.replace(/'/g, "ʻ"))}. Chegara: ${esc(S0.nb ? S0.nb.replace(/'/g, "ʻ") : "xalqaro reyslar")}.` : `${esc(S0.post.replace(/'/g, "ʻ"))} · ${esc(S0.place.replace(/'/g, "ʻ"))}`}</p>
      <div class="kp"><div><small>Unvon</small><b>${rank().n}</b></div><div><small>Hamyon</small><b class="${S.life.cash < 0 ? "neg" : ""}">${f1(S.life.cash)} mln</b></div><div><small>Oila kayfiyati</small><b>${Math.round(S.life.happy)}</b></div><div><small>To'g'ri qarorlar</small><b>${S.stats.n ? Math.round(S.stats.right / S.stats.n * 100) + "%" : "—"}</b></div></div>
      <div class="acts"><button class="mbtn pri" data-v="1">${S.m === 0 ? "Xizmatni boshlash" : "Oyni boshlash"}</button></div>`, "rep");
    await btnWait(md, "[data-v]"); closeModal();
  }
  async function evening(){
    const md = modal(`<h2>Smena tugadi</h2><p class="sub">Soat 18:00. Navbatchi qism kechki smenaga odam so'rayapti: kim qolsa, qo'shimcha haq to'lanadi.</p>
      <div class="acts"><button class="mbtn pri" data-v="home">Uyga ketaman</button><button class="mbtn" data-v="night">Tungi smenada qolaman (+0,6 mln)</button></div>`, "rep");
    const v = await btnWait(md, "[data-v]"); closeModal();
    if(v === "night"){ S.nightShifts++; S.life.cash += .6; S.meters.charchoq = clamp(S.meters.charchoq + 9); S.meters.rahbar = clamp(S.meters.rahbar + 1); S.life.happy = clamp(S.life.happy - 4); S.flags.tun = true;
      await setMode("punkt"); C.setTOD("night"); await fade(() => C.placeMe("kabina")); C.shot("hall", null, 1.2); flash("Tungi smena: zal bo'shroq, lekin ko'z yumilib ketadi"); await sleep(opts.fast ? 0 : 1800); C.setTOD("day"); S.flags.tun = false;
      if(S.nightShifts % 3 === 0){ await runKnot(pickLate(["ch_tun_qongiroq", "ch_tun_janjal"])); return; } }
    await homeEvening(v === "night");
  }
  function pickLate(list){ const rec = S.kechRecent; const ok = list.filter(k => !rec.includes(k)); const pool = ok.length ? ok : list; const k = pool[Math.floor(rnd() * pool.length)]; rec.push(k); if(rec.length > 4) rec.shift(); return k; }
  function famDue(){ for(const [m, k] of Object.entries(FAMILY)) if(+m <= S.m && !S.done["f_" + k]) return k; if(S.life.cash < -2 && S.m - (S.flags.qarzM ?? -99) >= 5) return "ch_pul_yetmaydi"; return null; }
  async function homeEvening(late){
    const k = famDue();
    if(k){ if(k === "ch_pul_yetmaydi") S.flags.qarzM = S.m; else S.done["f_" + k] = true; syncVars(); await runKnot(k); return; }
    await setMode("home"); setupHome(); Hm.shot("wide", null, .01); cap.hidden = false;
    capP.textContent = away() ? "Postdagi yotoqxona. Oila Nukusda: kechqurun video qo'ng'iroq, bolalar kun haqida gapirib berdi." : late ? "Tungi smenadan keyin uyga keldingiz. Bolalar maktabga ketib bo'lgan." : "Kechki ovqat. Bolalar kun haqida gapirib berdi.";
    updateInset(); S.life.happy = clamp(S.life.happy + (late ? 0 : away() ? .5 : 1.5)); S.meters.charchoq = clamp(S.meters.charchoq - (late ? 2 : 6));
    await waitNext({ label: "Oy yakuni" }); cap.hidden = true; updateInset();
  }
  async function monthEnd(){
    const L = LIVING[site()], R = rank();
    const pay = R.pay + L.remote, spouse = S.life.spouseJob && !away() ? 4.6 : S.life.spouseJob ? 3.8 : 0;
    const living = 7.4 + (S.m % 12 === 8 ? 2.4 : 0), kids = 1.6, rent = L.rent - L.comp, travel = away() ? 1.4 : 0, move = S.m % 12 === 0 && S.m > 0 ? 6.5 : 0;
    const net = pay + spouse - living - kids - rent - travel - move;
    S.life.cash += net; S.life.happy = clamp(S.life.happy + (S.life.happy < 50 ? .5 : -.3) - (S.life.cash < 0 ? 2 : 0)); S.life.health = clamp(S.life.health + (S.meters.charchoq > 70 ? -1.5 : .4));
    S.meters.charchoq = clamp(S.meters.charchoq - 4);
    const md = modal(`<h2>${OY[S.m % 12]} yakuni</h2><p class="sub">${esc(L.note)}. Pul summalari o'yin uchun taxminiy, mln so'm.</p>
      <table class="tb"><tr><td>Maosh (${R.n})${L.remote ? " va chekka hudud ustamasi" : ""}</td><td>+${f1(pay)}</td></tr>${spouse ? `<tr><td>Turmush o'rtog'ingiz maoshi</td><td>+${f1(spouse)}</td></tr>` : `<tr><td>Turmush o'rtog'ingiz ishsiz (yangi shaharda ish yo'q)</td><td>0</td></tr>`}
      <tr><td>Oziq-ovqat, kommunal${S.m % 12 === 8 ? ", maktabga tayyorgarlik" : ""}</td><td class="neg">−${f1(living)}</td></tr><tr><td>Bolalar</td><td class="neg">−${f1(kids)}</td></tr>${rent > 0 ? `<tr><td>Ijara (kompensatsiyadan keyin)</td><td class="neg">−${f1(rent)}</td></tr>` : ""}${travel ? `<tr><td>Oila oldiga borib kelish</td><td class="neg">−${f1(travel)}</td></tr>` : ""}${move ? `<tr><td>Ko'chish xarajatlari</td><td class="neg">−${f1(move)}</td></tr>` : ""}
      <tr><td><b>Hamyonda</b></td><td class="${S.life.cash < 0 ? "neg" : "pos"}"><b>${f1(S.life.cash)}</b></td></tr></table>
      <div class="kp"><div><small>Xavfsizlik</small><b>${Math.round(S.meters.xavf)}</b></div><div><small>Navbat oqimi</small><b>${Math.round(S.meters.oqim)}</b></div><div><small>Rahbariyat bahosi</small><b>${Math.round(S.meters.rahbar)}</b></div><div><small>Oila</small><b>${Math.round(S.life.happy)}</b></div></div>
      <div class="acts"><button class="mbtn pri" data-v="1">Davom etish</button></div>`, "rep");
    drawTop(); await btnWait(md, "[data-v]"); closeModal();
    if(S.pora > 0 && !S.ended && rnd() < Math.min(.25, S.pora / 60)) await runKnot("cn_pora_fosh");
  }
  function checkEnd(){
    if(S.ended) return S.ended;
    if(S.meters.rahbar < 12) return "boshatildi";
    if(S.life.happy < 8) return "oila";
    if(S.m >= 60){ const acc = S.stats.n ? S.stats.right / S.stats.n : 0; if(S.flags.ustoz && S.meters.halol >= 55) return "ustoz"; if(S.rank >= 3 && S.meters.halol >= 60 && acc >= .7) return "smena"; if(S.meters.halol >= 70 && acc >= .65) return "ustoz"; return "oddiy"; }
    return null;
  }
  async function endScreen(key){
    const E0 = ENDINGS[key] || ENDINGS.oddiy; const acc = S.stats.n ? Math.round(S.stats.right / S.stats.n * 100) : 0;
    const score = Math.round(S.meters.rahbar * .25 + S.meters.xavf * .25 + S.meters.halol * .25 + acc * .25); const stars = score >= 70 ? 3 : score >= 55 ? 2 : 1;
    const md = modal(`<div class="yr" style="color:${E0.c}">YAKUN</div><h2>${esc(E0.t)}</h2><p class="sub">${esc(E0.d)}</p>
      <div class="kp"><div><small>Unvon</small><b>${rank().n}</b></div><div><small>Tekshirilganlar</small><b>${S.stats.n}</b></div><div><small>To'g'ri qarorlar</small><b>${acc}%</b></div><div><small>Halollik</small><b>${Math.round(S.meters.halol)}</b></div><div><small>Oila</small><b>${Math.round(S.life.happy)}</b></div></div>
      <p class="note">Ball: ${score} · ${"★".repeat(stars)}${"☆".repeat(3 - stars)}</p>
      <div class="acts"><button class="mbtn pri" data-v="again">Qaytadan</button><button class="mbtn" data-v="exit">Chiqish</button></div>`, "rep");
    try { localStorage.removeItem(KEY); } catch(e){}
    if(opts.onFinish) opts.onFinish({ stars, score: score * 10, ending: key });
    const v = await btnWait(md, "[data-v]");
    if(v === "again"){ closeModal(); S = fresh(); story.ResetState(); await setup(); } else exit();
  }
  // ---------- main loop ----------
  async function loop(){
    while(!dead){
      const e = checkEnd(); if(e){ await endScreen(e); return; }
      const mo = S.m % 12, sk = site();
      if(C.site() !== sk) C.setSite(sk);
      C.setTOD("day"); drawTop(false);
      if(S.step === "start"){ await monthIntro(); S.step = "plan"; save(); }
      if(S.step === "plan"){
        const due = S.sched.filter(x => x.at <= S.m); S.sched = S.sched.filter(x => x.at > S.m);
        const list = [...due.map(x => x.knot), ...((PLAN[sk] || {})[mo] || [])];
        S.boothKnots = [];
        for(const k of list){ if(dead) return; if(/^c[tadgx]k?_/.test(k) && kindOf(k) === "kabina"){ S.boothKnots.push(k); continue; } await runKnot(k); save(); if(S.ended) break; }
        S.step = "brief"; save();
      }
      if(S.ended) continue;
      if(S.step === "brief"){ if(S.m > 0) await briefing(); S.step = "shift"; save(); }
      if(S.step === "shift"){ await shift(S.m === 0); S.step = "eve"; save(); }
      if(S.step === "eve"){ await evening(); S.step = "end"; save(); }
      if(S.step === "end"){ await monthEnd(); S.m++; S.step = "start"; save(); }
    }
  }
  const kindCache = {};
  function kindOf(knot){ if(kindCache[knot]) return kindCache[knot]; try { const st = story.state.toJson(); story.ChoosePathString(knot); let k = ""; while(story.canContinue){ story.Continue(); const tg = parseTags(story.currentTags); if(tg.kind){ k = tg.kind; break; } } story.state.LoadJson(st); return (kindCache[knot] = k || "kabina"); } catch(e){ return "kabina"; } }
  async function setup(){
    drawTop(false);
    if(opts.scene){ // test harness: #scene=knot1,knot2 (also @shift, @brief, @end, @eve, @intro)
      S = fresh(); S.ayol = !!opts.ayol; S.m = opts.m || 0; C.setSite(site()); C.setMe(meSpec()); C.placeMe("kabina"); drawTop(false); closeModal();
      window.CGH = { runKnot, get S(){ return S; } };
      (async () => { try { for(const k of String(opts.scene).split(",")){ if(k === "@shift") await shift(S.m === 0); else if(k === "@brief") await briefing(); else if(k === "@end") await monthEnd(); else if(k === "@eve") await evening(); else if(k === "@intro") await monthIntro(); else await runKnot(k); } } catch(e){ if(!dead) console.error(e); } window.SCENE_DONE = 1; })();
      return;
    }
    const pm = W.portrait({ seed: 8, female: false, age: "adult", skin: "#e0ac83", uniform: "#4b5a2c", hat: "furaj", rank: 1, capBand: "#1f6b3a", hair: "#2b211b" }, "happy");
    const pf = W.portrait({ seed: 7, female: true, age: "adult", skin: "#efc9a8", uniform: "#4b5a2c", hat: "furaj", rank: 1, capBand: "#1f6b3a", hair: "#3b2414", scarf: null }, "happy");
    await setMode("punkt"); C.setMe(meSpec()); C.placeMe("kabina"); C.shot("hall", null, .01);
    prog(1); if(gone()) return exit(); const v = await start0.go([pm, pf], () => { S.ayol = start0.st.ayol; }); closeModal();
    if(v === "exit") return exit();
    if(v === "cont" && can){ S = Object.assign(fresh(), saved); try { story.state.LoadJson(S.ink); } catch(e){} }
    else { const ay = S.ayol; S = fresh(); S.ayol = ay; story.ResetState(); }
    C.setSite(site()); C.setMe(meSpec()); C.placeMe("kabina"); drawTop(false);
    pz = createPause(); // P or the «Pauza» button: the post, the queue and the timers stop
    loop().catch(e => { if(!dead) console.error(e); });
  }
  function exit(){ if(dead) return; dead = true; if(pz) pz.stop(); off_.abort(); save(); if(Hm.dispose) Hm.dispose(); W.dispose(); letGo(); root.remove(); if(opts.onExit) opts.onExit(); }
  root.addEventListener("click", e => {
    const a = e.target.closest("[data-a]"); if(!a) return;
    if(a.dataset.a === "rules" && ov.hidden) rulesModal();
    if(a.dataset.a === "notes" && ov.hidden) notesModal();
    if(a.dataset.a === "hist" && ov.hidden) histModal();
    if(a.dataset.a === "pause" && pz) pz.toggle();
    if(a.dataset.a === "exit") exit();
  });
  await setup();
  return { exit };
}
if(typeof window !== "undefined") window.ChegaraGame = { start };
