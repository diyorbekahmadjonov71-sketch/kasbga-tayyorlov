// Taksi haydovchisi: 5 kunlik ish haftasi, Toshkent markazining haqiqiy ko'chalarida (OpenStreetMap). The player drives a white Chevrolet Cobalt
// with a roof sign: takes passengers and food deliveries from an app, pays commission and fuel, and is fined by cameras at crossings.
import { letGo } from "./yop.js"; import { lampKept } from "./shchiroq.js";
import CSS from "./style.css";
import UI_CSS from "./tkui.css";
import * as THREE from "three";
import { createWorld, createChase, QUALITY } from "./shdunyo.js";
import { createNav, createMap, latin, metroName } from "./shyol.js";
import { createSound } from "./shovoz.js";
import { createCareer } from "./tkmartaba.js";
import { createTashkent, TW, tashkentMin } from "./shvaqt.js";
import { createBlink, createAids, createRadar, createLines, limitOf } from "./shradar.js";
import { createTaxiCar, COBALT, SEATS, DOORS } from "./shtaksi.js";
import { createMusic } from "./musiqa.js";
import { warm, rehearse, createPace, ratioSteps } from "./isit.js";
import { fayl, fayllar, bigNow, bigLater } from "./yukla.js";
import { createStart } from "./boshoyna.js";
import { GR, lobby, createBoard, results } from "./guruh.js";
import { createPause, PZ, PZL, later } from "./pauza.js";
import { createBigMap, MAP_BUTTON, KXL, tapScreen } from "./shkatta.js";
import { BHM, FINES, fineSum, TARIFF, TARIFF2, MORE, COMMISSION, FUEL, TK, METERS, DAYS, NAMES_M, NAMES_F, NAMES_OLD, FOODS, HELLO, RUSH, THANKS, UPSET, TALK, UI, RULES, SOURCES } from "./taksidata.js";

const KEY = "kasb-taksi-v2", LKEY = "bilga-lang", LANGS = ["uz", "ru", "en"];
const BASE = (() => { try { return document.currentScript.src.replace(/[^/]*$/, ""); } catch(e){ return ""; } })();
const fmt = n => Math.round(n).toLocaleString("ru-RU");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c]));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t, ease = u => u * u * (3 - 2 * u), wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const hhmm = m => String(Math.floor(m / 60) % 24).padStart(2, "0") + ":" + String(Math.floor(m % 60)).padStart(2, "0");
const V3 = (x, y, z) => new THREE.Vector3(x, y, z), r100 = n => Math.round(n / 100) * 100;
const fresh = () => ({ v: 2, day: 0, ayol: false, m: { r: 4.8, h: 90 }, fuel: FUEL.tank * DAYS[0].fuel, fp: FUEL.prices[2], cng: 1.5, cp: FUEL.cngPrice, days: [], ended: false }); // fuel: petrol in litres, cng: methane in m³; fp, cp: what a unit of each cost
const MEN = ["man", "biz", "yigit", "bobo"], WOMEN = ["qiz", "opa"], dec = (v, n = 1) => v.toFixed(n).replace(".", ",");

export async function start(host, opts = {}){
  let li = 0, D = null; try { li = Math.max(0, LANGS.indexOf(localStorage.getItem(LKEY))); } catch(e){}
  if(opts.lang) li = Math.max(0, LANGS.indexOf(opts.lang));
  const coarse = matchMedia("(pointer: coarse)").matches || opts.touch, t_ = a => { const s = Array.isArray(a) ? a[li] : a; return coarse && typeof s === "string" ? s.replace(/ \([A-Z]\)/g, "") : s; }; // the text in the chosen language; without the letters of the keyboard on a phone
  if(!document.getElementById("hk-css")){ const st = document.createElement("style"); st.id = "hk-css"; st.textContent = CSS; document.head.appendChild(st); }
  const off_ = new AbortController(); /* the page's listeners end with the game */
  const root = document.createElement("div"); root.className = "hk tk yp tx"; root.setAttribute("role", "application");
  root.innerHTML = `
  <canvas class="hk-cv" tabindex="0"></canvas>
  <header class="hk-top">
    <div class="hk-me"><img alt=""><div><b class="yp-ti"></b><span class="tk-date"></span></div><button class="tk-lv" type="button" data-a="career"><b></b><i><u></u></i></button></div>
    <div class="hk-ms yp-ms"></div>
    <div class="hk-btns"><button class="hk-b" data-a="belt" aria-pressed="false"></button><button class="hk-b" data-a="cam"></button><button class="hk-b" data-a="help"></button><button class="hk-b pz" data-a="pause"></button><button class="hk-b" data-a="exit"></button></div>
  </header>
  <canvas class="tk-map" width="340" height="340"></canvas>${MAP_BUTTON}<div class="yp-str"></div><div class="yp-osm">© OpenStreetMap contributors</div>
  <div class="tk-nav" hidden><b></b><span></span></div>
  <div class="tk-dash"><div class="tk-spd"><b>0</b><small></small></div><div class="tk-lim"><span>60</span></div><div class="tk-rad" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8h3l1.6-2.4h8.8L18 8h3v11H3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="13.2" r="3.4" fill="none" stroke="currentColor" stroke-width="2"/></svg><b></b></div><button class="tk-gas" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M6.5 7h6v4h-6zM15 10h2.2a1.6 1.6 0 0 1 1.6 1.6v5.2a1.4 1.4 0 0 0 2.8 0V8.4L19 5.8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"/></svg><span><small></small><b></b></span></button><div class="tk-belt yp-bar"></div></div>
  <section class="tk-phone" aria-live="polite"><div class="tk-ph-h"><b class="yp-r"></b><span class="tk-ph-s"></span></div><div class="tk-ph-b"></div></section>
  <div class="hk-fxs tk-toasts" aria-live="assertive"></div>
  <button class="tk-act" hidden></button>
  <div class="tk-bub" hidden><b></b><span></span></div>
  <div class="tk-touch" hidden><div class="l"><button data-k="left">◀</button><button data-k="right">▶</button></div><div class="r"><button data-k="brake"></button><button data-k="gas"></button></div></div>
  <section class="yp-talk" hidden></section>
  <div class="hk-fade"></div>
  <div class="hk-ov" hidden></div>`;
  host.appendChild(root);
  const extra = document.createElement("style");
  extra.textContent = UI_CSS + `
  .yp{--t:#1b2a4a;--t2:#13203a}.yp .hk-top{background:linear-gradient(180deg,rgba(16,26,48,.96),rgba(27,42,74,.88))}
  .yp-ms .hk-m{min-width:108px}.yp .hk-b[data-a=siren][aria-pressed=true]{background:#e0282a;color:#fff;border-color:#fff}
  .yp .tk-ph-b .st{line-height:1.35}.yp .tk-ph-b button{border-color:#1b2a4a;color:#1b2a4a}.yp .tk-ph-b button.ok{background:#1b2a4a;color:#fff}
  .yp .tk-ph-b .bar{height:9px;border-radius:5px;background:#dfe5ea;overflow:hidden;margin:7px 0}.yp .tk-ph-b .bar u{display:block;height:100%;background:#e0282a;width:0}
  .yp .tk-phone.hot{border-color:#e0282a}
  .yp-talk{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);z-index:5;width:min(860px,calc(100vw - 24px));max-height:calc(100% - var(--topH,64px) - 28px);overflow:auto;background:rgba(255,253,246,.97);border-radius:20px;padding:14px 16px;box-shadow:0 24px 50px -20px rgba(0,0,0,.7)}
  .yp-talk[hidden]{display:none}.yp-talk .w{font:700 13.5px Rubik,sans-serif;color:#1b2a4a}.yp-talk .s{font-size:16.5px;line-height:1.45;margin:3px 0 10px}
  .yp-talk .doc{background:#eef2f7;border-left:4px solid #1b2a4a;border-radius:10px;padding:7px 11px;font-size:13.5px;margin:0 0 10px}.yp-talk .doc b{display:block;font:700 12.5px Rubik,sans-serif}
  .yp-talk .os{display:grid;gap:7px}.yp-talk .os button{display:grid;grid-template-columns:26px 1fr;gap:9px;align-items:center;text-align:left;min-height:46px;padding:8px 12px;border-radius:13px;border:2px solid #d3dbe4;background:#fff;color:#10242a;font:600 14.5px/1.35 Inter,sans-serif}
  .yp-talk .os button i{font:800 13px Rubik,sans-serif;background:#1b2a4a;color:#fff;border-radius:8px;height:26px;display:grid;place-items:center}.yp-talk .os button:hover{border-color:#1b2a4a}
  .yp-talk .ch{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 10px}.yp-talk .ch span{font:700 12.5px Rubik,sans-serif;border-radius:9px;padding:3px 9px;background:#dff3e6;color:#1b6e3c}.yp-talk .ch span.n{background:#fbe2df;color:#a32b22}.yp-talk .ch span.f{background:#fff0c7;color:#6b4a00}
  .yp-reg{display:flex;gap:8px;flex-wrap:wrap}.yp-reg button{flex:1;min-height:54px;border-radius:14px;border:2px solid #1b2a4a;background:#fff;color:#1b2a4a;font:800 15px Rubik,sans-serif;padding:6px 12px}.yp-reg button[aria-pressed=true]{background:#2f9a5c;border-color:#2f9a5c;color:#fff}.yp-reg button:disabled{opacity:.5}
  .yp-sg{font-size:13px;color:#45566b;margin:0 0 8px;line-height:1.35}.yp.cb .tk-map,.yp.cb .tk-spd,.yp.ft .tk-map,.yp.ft .tk-dash,.yp.ft .tk-phone,.yp.ft .tk-nav,.yp.ft .tk-touch,.yp.ft .tk-act,.yp.hm .tk-map,.yp.hm .tk-dash,.yp.hm .tk-phone,.yp.hm .tk-nav,.yp.hm .tk-touch,.yp.hm .tk-act,.yp.hm [data-a=siren],.yp.hm [data-a=body],.yp.hm [data-a=cam]{display:none}
  .yp-st{display:flex;gap:16px;flex-wrap:wrap;font-size:13.5px;margin:0 0 9px}.yp-st b{font:800 16px Rubik,sans-serif}
  .yp-lang{display:flex;gap:6px;margin:0 0 10px}.yp-lang button{min-height:38px;padding:4px 14px;border-radius:11px;border:2px solid var(--line);background:#fff;font:700 13.5px Rubik,sans-serif}.yp-lang button[aria-pressed=true]{background:#1b2a4a;color:#fff;border-color:#1b2a4a}
  .yp .tk-map{width:206px;height:206px;border-radius:50%;background:#1c242b;border:3px solid rgba(255,255,255,.85)}.yp .tk-phone{top:calc(var(--topH,64px) + 262px)}
  .yp-str{position:absolute;right:12px;top:calc(var(--topH,64px) + 222px);width:206px;text-align:center;z-index:3;font:700 12.5px Rubik,sans-serif;color:#fff;text-shadow:0 1px 4px rgba(0,0,0,.85);pointer-events:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.yp-osm{position:absolute;right:12px;top:calc(var(--topH,64px) + 240px);width:206px;text-align:center;z-index:2;font:500 9.5px Inter,sans-serif;color:rgba(255,255,255,.82);text-shadow:0 1px 3px rgba(0,0,0,.8);pointer-events:none}
  .yp .yp-reg small{display:block;font:600 11.5px Inter,sans-serif;opacity:.8}.yp-load{height:12px;border-radius:7px;background:#dfe5ea;overflow:hidden;margin:14px 0 4px}.yp-load u{display:block;height:100%;width:3%;background:#1b2a4a;border-radius:7px;transition:width .4s}
  .yp.cb .yp-str,.yp.cb .yp-osm,.yp.ft .yp-str,.yp.ft .yp-osm,.yp.hm .yp-str,.yp.hm .yp-osm,.yp.sc .yp-str,.yp.sc .yp-osm{display:none}
  .yp.sc .tk-map,.yp.sc .tk-dash,.yp.sc .tk-phone,.yp.sc .tk-nav,.yp.sc .tk-touch,.yp.sc .tk-act{display:none}
  @media (max-width:900px),(pointer:coarse){.yp-ms .hk-m{min-width:76px;padding:4px 7px}.yp-talk{bottom:8px;padding:11px 12px}.yp-talk .s{font-size:15px}.yp-talk .os button{font-size:13.5px;min-height:44px}
    .yp .tk-map{width:132px;height:132px;right:8px;bottom:100px;top:auto}.yp .yp-str,.yp .yp-osm{width:auto;max-width:200px;right:8px;top:auto;text-align:right}.yp .yp-str{bottom:236px;font-size:11.5px}.yp .yp-osm{bottom:252px;font-size:8.5px}
    .yp .tk-phone{left:8px;right:auto;top:calc(var(--topH,64px) + 8px);width:min(262px,calc(100vw - 16px))}.yp .tk-ph-b{min-height:0}.yp .tk-dash{left:8px;bottom:100px;top:auto;max-width:none;flex-wrap:nowrap}.yp .tk-spd{width:62px;height:62px}.yp .tk-spd b{font-size:22px}.yp .yp-bar{display:none}
    .yp .tk-nav{left:8px;bottom:172px;top:auto;transform:none;max-width:calc(100vw - 164px);white-space:normal;font-size:12px;padding:6px 10px;line-height:1.25}.yp .tk-act{bottom:276px}.yp .tk-toasts{top:calc(var(--topH,64px) + 178px)}.yp .tk-fine{font-size:12.5px;max-width:min(420px,calc(100vw - 24px))}}
  .yp .hk-me{flex:none}.yp .hk-me img,.yp .hk-me .hk-av{flex:none}
  @media (max-width:620px){.yp .hk-me div{display:none}.yp .hk-top{gap:6px;padding:6px 8px;flex-wrap:wrap}.yp-ms{grid-template-columns:repeat(4,minmax(0,1fr))}.yp-ms .hk-m{min-width:0;flex:1}.yp-ms .hk-m small{font-size:10px}.yp .hk-btns{width:100%;justify-content:space-between}}
  @media (max-height:500px) and (pointer:coarse),(max-height:500px) and (max-width:1000px){.yp .hk-top{padding:4px 8px;min-height:0;flex-wrap:nowrap}.yp .hk-me div{display:none}.yp-ms{flex-wrap:nowrap}.yp-ms .hk-m{min-width:66px;padding:2px 6px}.yp .tk-map{top:calc(var(--topH,64px) + 6px);bottom:auto;width:116px;height:116px}.yp .yp-str{bottom:auto;top:calc(var(--topH,64px) + 126px)}.yp .yp-osm{bottom:auto;top:calc(var(--topH,64px) + 141px)}
    .yp .tk-phone{width:226px}.yp .tk-ph-b .st{font-size:12.5px}.yp .tk-ph-b{padding:7px 9px;font-size:12px}.yp .tk-nav{left:50%;transform:translateX(-50%);bottom:auto;top:calc(var(--topH,64px) + 6px);max-width:none;white-space:nowrap}.yp .tk-dash{left:50%;transform:translateX(-50%);bottom:10px}.yp .tk-act{bottom:86px;min-height:44px}.yp .tk-toasts{top:calc(var(--topH,64px) + 44px)}.yp-talk{max-height:calc(100% - 20px)}.yp-talk .s{margin:2px 0 7px;font-size:14px}.yp-talk .os{grid-template-columns:repeat(auto-fit,minmax(230px,1fr))}.yp-talk .os button{min-height:40px;font-size:13px}.yp-reg button{min-height:44px}}
  .tx{--t:#20232a;--t2:#15171c}.tx .hk-top{background:linear-gradient(180deg,rgba(21,23,28,.96),rgba(32,35,42,.9));border-bottom:3px solid #ffcf1f}
  .tx .hk-b[data-a=belt][aria-pressed=true]{background:#2f9a5c;color:#fff;border-color:#fff}.tx .tk-phone{border-color:#20232a}.tx .tk-ph-h{background:#ffcf1f;color:#15171c}.tx .tk-ph-h b{color:#15171c}.tx .tk-ph-s{color:#15171c;opacity:.75}
  .tx .tk-ph-b button{border-color:#20232a;color:#20232a}.tx .tk-ph-b button.ok{background:#20232a;color:#ffcf1f}.tx .tk-ph-b .ty i{background:#20232a;color:#ffcf1f}.tx .tk-ph-b .ty i.f{background:#c2410c;color:#fff}
  .tx .tk-ph-b .tm{height:7px;border-radius:4px;background:#e4e7ea;overflow:hidden;margin:6px 0}.tx .tk-ph-b .tm u{display:block;height:100%;background:#ffcf1f}.tx .yp-load u{background:#ffcf1f}
  .tx .tk-bub{bottom:96px;width:max-content}.tx.cb .tk-bub{bottom:120px}
  /* telefon va planshet: yo'lovchining gapi navigator, spidometr, xarita va sariq tugmadan yuqorida; yotiq telefonda ilova kartasi bilan xarita orasida */
  @media (max-width:900px),(pointer:coarse){.tx .tk-bub,.tx.cb .tk-bub{bottom:282px;max-width:min(520px,calc(100vw - 24px));font-size:13.5px;line-height:1.4}.tx .tk-act{width:max-content;max-width:calc(100vw - 24px)}.tx .tk-act:not([hidden])~.tk-bub{bottom:342px}}
  @media (max-height:500px) and (pointer:coarse),(max-height:500px) and (max-width:1000px){.tx .tk-bub,.tx.cb .tk-bub{left:252px;right:150px;transform:none;margin:0 auto;max-width:calc(100% - 402px);bottom:86px;font-size:12.5px}.tx .tk-act:not([hidden])~.tk-bub{bottom:138px}}
  .tx .tk-lv{margin-left:4px;align-self:center;border:1.5px solid #ffcf1f;background:rgba(255,207,31,.14);color:#fff;border-radius:9px;padding:3px 8px 4px;font:700 12px Rubik,sans-serif;cursor:pointer;display:grid;gap:3px;white-space:nowrap}.tx .tk-lv i{display:block;height:3px;border-radius:2px;background:rgba(255,255,255,.25);overflow:hidden}.tx .tk-lv u{display:block;height:100%;background:#ffcf1f}
  .tx .md .lvbar{height:10px;border-radius:5px;background:#e4e7ea;overflow:hidden;margin:4px 0 2px}.tx .md .lvbar u{display:block;height:100%;background:#ffcf1f}.tx .md tr.ok td{color:#2f7a4a}
  .tx .tk-ph-b .wl{margin:3px 0 1px}.tx .tk-ph-b .wi{display:inline-block;background:#e4eefc;color:#1d4f91;border-radius:7px;padding:1px 7px;font-size:12px;font-weight:700;white-space:nowrap}.tx .tk-ph-b .eta.late b,.tx .tk-ph-b .eta.late span{color:#c62828}
  .tx .tk-ph-b .bz{display:grid;grid-template-columns:1fr 1fr;margin-top:8px;border:1.5px solid #20232a;border-radius:9px;overflow:hidden}.tx .tk-ph-b .bz button{border:0;border-radius:0;margin:0;min-height:30px;padding:4px 6px;background:#fff;color:#20232a;font-weight:700}.tx .tk-ph-b .bz button[aria-pressed=true]{background:#20232a;color:#ffcf1f}
  .tx .yp-lang button[aria-pressed=true]{background:#20232a;border-color:#20232a}.tx .tk-ph-b .sg{background:#ffe7a3;color:#6b4a00;border-radius:7px;padding:1px 6px;margin-left:6px;font-size:12px}
  .tx .md .fuelo{display:grid;gap:8px;margin:10px 0}.tx .md .fuelo button{display:flex;justify-content:space-between;gap:12px;min-height:50px;padding:8px 14px;border-radius:13px;border:2px solid #d3dbe4;background:#fff;font:700 15px Rubik,sans-serif;color:#15171c}.tx .md .fuelo button:hover{border-color:#20232a}.tx .md .fuelo button small{font:600 13px Inter,sans-serif;color:#4a5560}@media (max-width:620px){.tx .tk-toasts{top:auto;bottom:calc(216px + env(safe-area-inset-bottom))}.tx .yp-ms{grid-template-columns:repeat(5,minmax(0,1fr))}}`;
  root.appendChild(extra);
  const $ = s => root.querySelector(s);
  const cv = $(".hk-cv"), ov = $(".hk-ov"), topEl = $(".hk-top"), msEl = $(".yp-ms"), phone = $(".tk-phone"), phoneB = $(".tk-ph-b"), phoneS = $(".tk-ph-s"), toasts = $(".tk-toasts"), actBtn = $(".tk-act"), mapCv = $(".tk-map"), navEl = $(".tk-nav"), fadeEl = $(".hk-fade"), talkEl = $(".yp-talk"), bub = $(".tk-bub");
  const lowPower = window.innerWidth < 760 || /Android|iPhone|iPad/i.test(navigator.userAgent), touch = matchMedia("(pointer: coarse)").matches || opts.touch;
  const tx_ = (a, kb) => { const s = t_(a); return touch ? s.replace(/ \([A-Z]\)$/, "") : kb ? s + " (" + kb + ")" : s; };
  const music = createMusic(root, { lang: () => li, touch, signal: off_.signal }); // YouTube musiqasi: panel va yuqoridagi tugma (musiqa.js)
  let pz = null, bigMap = null; // the pause (pauza.js), made when the game starts; the large map (shkatta.js)
  const career = createCareer({ t_, li: () => li }); // tajriba ballari va darajalar (tkmartaba.js)
  const blink = createBlink({ dash: $(".tk-dash"), spd: $(".tk-spd"), snd: { tick: k => snd && snd.tick(k) }, label: k => t_(UI.blink[k - 1]) }), aids = createAids({ dash: $(".tk-dash"), lim: $(".tk-lim"), snd: { horn: k => snd && snd.horn(k) }, t_, blink, toRoad: () => toRoad(), toast: m => toast(m, "", "ok"), focus: () => cv.focus() }), gasEl = $(".tk-gas"); let radar = null; // povorotnik va antiradar (shradar.js)
  let grp = null; /* playing as a group (guruh.js): { net, code, day, name, board, iv }; the week is not saved then */
  function labels(){
    document.documentElement.lang = LANGS[li]; root.setAttribute("aria-label", t_(UI.title)); $(".yp-ti").textContent = t_(UI.title); $(".yp-r").textContent = t_(UI.app); $(".tk-spd small").textContent = t_(UI.kmh);
    const b = a => root.querySelector(`.hk-btns [data-a=${a}]`); b("belt").textContent = tx_(UI.belt, "B"); b("cam").textContent = tx_(UI.view, "C"); b("help").textContent = t_(UI.rules); b("pause").textContent = t_(PZL.btn) + (touch ? "" : " (P)"); b("pause").setAttribute("aria-label", t_(PZL.btn)); b("exit").textContent = t_(UI.exit);
    root.querySelectorAll(".tk-touch button").forEach(q => { const n = t_(UI.touch[q.dataset.k]); q.setAttribute("aria-label", n); if(q.dataset.k === "gas" || q.dataset.k === "brake") q.textContent = n; });
    music.labels(); blink.labels(); aids.labels(); if(bigMap) bigMap.labels(); gasEl.querySelector("small").textContent = t_(UI.range); gasEl.title = t_(UI.rangeT); gasEl.setAttribute("aria-label", t_(UI.range) + ". " + t_(UI.rangeT));
  }
  labels();
  let saved = null; try { saved = JSON.parse(localStorage.getItem(KEY) || "null"); } catch(e){}
  const can = saved && saved.v === 2 && !saved.ended && saved.day < DAYS.length && (saved.day > 0 || !!saved.mid), mid0 = !!(can && saved.mid && saved.mid.d === saved.day); let snd = null;
  const tash = createTashkent({ test: !!opts.test }); tash.now();
  const start0 = createStart({ ov, t_, UI, opts: [{ v: "otw", t: TW.opt, get: () => tash.on, set: v => { tash.on = v; if(v) tash.now(); } }], feat: [UI.f1, UI.f2, UI.f3, UI.f4], load: UI.loadS, skin: "yp", can: can && !mid0 ? saved.day : 0, at: mid0 ? saved.day : null, lang: { get: () => li, set: v => { li = v; try { localStorage.setItem(LKEY, LANGS[li]); } catch(e){} } }, redraw: () => { labels(); if(D) drawTop(); }, wake: () => { if(snd) snd.wake(); }, leave: () => { root.remove(); if(opts.onExit) opts.onExit(); }, extra: [{ v: "xona", t: GR.btn }] });
  try { await document.fonts.load("800 40px Rubik"); } catch(e){}
  await new Promise(r => setTimeout(r, 30));
  const setTopH = () => root.style.setProperty("--topH", topEl.offsetHeight + "px"); new ResizeObserver(setTopH).observe(topEl); setTopH();

  // ---------- the city: the same files as the patrol game, then the streets round the start are built ----------
  const qName = opts.sifat || (lowPower ? ((navigator.deviceMemory || 4) >= 6 && (navigator.hardwareConcurrency || 4) >= 8 ? "mid" : "low") : (navigator.hardwareConcurrency || 4) >= 6 ? "high" : "mid"), q = { ...QUALITY[qName] }, big = q.tex; q.tex = big && bigNow("taksi.js");
  const prog = v => start0.prog(v), file = f => fayl(BASE, "shahar-" + f), FILES = ["odam", "xarita", "patrul", "mashina", "mashina2", "rasm", "obida", ...(q.tex ? ["rasm-k1", "rasm-k2"] : ["rasm-s"])];
  try { await fayllar(BASE, FILES.map(f => "shahar-" + f), v => prog(v * .75)); if(start0.st.gone) return { exit(){} }; }
  catch(e){ if(start0.st.gone) return { exit(){} }; ov.innerHTML = `<div class="md"><h2>${t_(UI.noFile)}</h2><p class="sub">${esc(e.message)}</p><div class="acts"><button class="mbtn pri">${t_(UI.exit)}</button></div></div>`; ov.querySelector("button").onclick = () => { root.remove(); if(opts.onExit) opts.onExit(); }; return { exit(){} }; }
  const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: qName !== "low", powerPreference: "high-performance", preserveDrawingBuffer: !!opts.keep });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, q.ratio)); renderer.shadowMap.enabled = true; renderer.shadowMap.type = q.hi ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .82;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(58, 1, .25, 6500);
  const bye = () => { try { renderer.dispose(); renderer.forceContextLoss(); } catch(e){} return { exit(){} }; }; // the player left while the city was being built
  const resize = () => { const w = cv.clientWidth, h = cv.clientHeight; if(w && h) renderer.setSize(w, h, false); }; const ro = new ResizeObserver(resize); ro.observe(cv); resize();
  let simT = 0, dead = false;
  const W = await createWorld({ scene, renderer, q, packs: { map: window.ShXarita, tex: window.ShRasm, patrol: window.ShPatrul }, on: { busStop: () => {} }, car: COBALT, patrol: false }); prog(.82); if(start0.st.gone) return bye();
  const M = W.M, traffic = W.traffic, net = traffic.net, car = W.drive, nav = createNav(M), map = createMap(M, mapCv), names = i => (i < 0 ? "" : latin(M.names[i].replace("Srkver", "Skver").replace(/\u200b/g, "").replace(/\s+/g, " ")).replace(/([oOgG])['’ʻ‘`]/g, "$1ʻ").replace(/['’‘`]/g, "ʼ"));
  const o1 = {}, R = Math.random, dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), sin = Math.sin, cos = Math.cos, pick = a => a[Math.floor(R() * a.length)];
  /** a place by road e, s metres along it, off metres to the right for those who go in direction d */
  const by = (e, s, off, d = 1) => { M.at(e, clamp(s, 0, e.len), o1); const dx = o1.dx * d, dz = o1.dz * d; return { x: o1.x - dz * off, z: o1.z + dx * off, h: Math.atan2(dx, dz), e, s, d }; };
  const gy = (x, z, ref = 0) => W.ground(x, z, ref).y;
  const inMap = (p, m = 140) => p.x > M.R0[0] + m && p.z > M.R0[1] + m && p.x < M.R0[2] - m && p.z < M.R0[3] - m;

  // ---------- places: where a person waits on the pavement and where the car stops next to the kerb ----------
  const roadOk = e => e && !e.inner && !e.prof && e.w >= 6 && e.len > 36 && e.cls < 2;
  /** sd: which side of the road (1 = right of its own direction). Returns null if the pavement there is blocked */
  function spotAt(e, s, sd, kind, label, loose = false){
    if(loose ? !e || e.inner || e.prof || e.len < 30 : !roadOk(e)) return null; const d = e.one ? 1 : sd, side = e.one ? sd : 1, lw = Math.min(e.lw || 3.3, e.w / 2);
    for(const ds of [0, 7, -7, 14, -14, 22, -22, 32, -32]){
      const ss = s + ds; if(ss < 12 || ss > e.len - 12) continue; const p = by(e, ss, side * (e.w / 2 + 1.3), d), c = by(e, ss, side * (e.w / 2 - lw / 2), d);
      if(M.inB(p.x, p.z) >= 0 || M.wallD(p.x, p.z, 1.8) < 1.2 || W.ground(p.x, p.z).k !== "g" || !inMap(p)) continue;
      return { x: p.x, z: p.z, cx: c.x, cz: c.z, ch: c.h, h: Math.atan2(c.x - p.x, c.z - p.z), d, e, s: ss, off: side * (e.w / 2 + 1.3), side, kind, label };
    }
    return null;
  }
  const streetOf = e => e.name >= 0 ? names(e.name) : "";
  /** a random place on a named street, r0..r1 metres from p */
  function streetSpot(p, r0, r1, kind = "uy", label = null, tries = 160){
    const l = traffic.near(p.x, p.z, r1 + 60).filter(e => roadOk(e) && e.name >= 0);
    for(let i = 0; i < tries && l.length; i++){ const e = pick(l), s = 14 + R() * (e.len - 28), sd = R() < .5 ? 1 : -1; M.at(e, s, o1); const dd = Math.hypot(o1.x - p.x, o1.z - p.z); if(dd < r0 || dd > r1) continue; const sp = spotAt(e, s, sd, kind, label || [streetOf(e), streetOf(e), streetOf(e)]); if(sp) return sp; }
    return null;
  }
  /** a hospital, school, kindergarten or metro station r0..r1 metres from p */
  function placeSpot(p, r0, r1, kinds = "mhsk"){
    const l = M.places.filter(q => kinds.includes(q.kind) && Math.hypot(q.x - p.x, q.z - p.z) > r0 && Math.hypot(q.x - p.x, q.z - p.z) < r1);
    for(let i = 0; i < 12 && l.length; i++){ const q = pick(l), e = M.E[q.e], st = streetOf(e);
      const label = q.kind === "m" ? UI.metroSt.map(x => `«${metroName(q)}» ${x}`) : (q.kind === "h" ? UI.hosp : q.kind === "s" ? UI.school : UI.kinder).map(x => st ? `${x}, ${st}` : x);
      const sp = spotAt(e, q.s, q.side, q.kind === "m" ? "metro" : q.kind, label); if(sp) return sp; }
    return null;
  }

  // ---------- filling stations: the five of the map (OpenStreetMap); canopy, pumps and the price board are drawn here ----------
  const mt = (c, o = {}) => (q.hi ? new THREE.MeshStandardMaterial({ color: c, roughness: .55, envMapIntensity: .8, ...o }) : new THREE.MeshLambertMaterial({ color: c, emissive: o.emissive || "#000" }));
  const STATIONS = [];
  { let k = 0, n = -1; for(const pl of M.places.filter(p => p.kind === "f")){ n++; const e = M.E[pl.e]; if(!e) continue; const sp = spotAt(e, pl.s, pl.side, "fuel", UI.station, true) || spotAt(e, pl.s, -pl.side, "fuel", UI.station, true); if(!sp) continue; const metan = FUEL.metan.includes(n), price = metan ? FUEL.cngPrice : FUEL.prices[k++ % FUEL.prices.length];
    sp.label = (metan ? UI.metanSt : UI.station).map(x => `${x}, ${streetOf(e) || ""}`.replace(/, $/, "")); const back = by(e, sp.s, sp.off / Math.abs(sp.off) * (e.w / 2 + 4.6), sp.d), rs = sp.off > 0 ? 1 : -1, g = new THREE.Group(); g.position.set(back.x, gy(back.x, back.z), back.z); g.rotation.y = back.h; scene.add(g);
    const roomy = M.wallD(back.x, back.z, 6) > 4.2 && M.inB(back.x, back.z) < 0, add = (w, h, d, x, y, z, m) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; g.add(b); return b; };
    const white = mt("#f1f2ef"), red = mt(metan ? "#1f8a4c" : "#d8262c"), dark = mt("#2a2f35"), lit = mt("#fff7e2", { emissive: "#fff2cc", emissiveIntensity: .6 }), solid = [];
    if(roomy){ add(4.6, .34, 7.6, 0, 4.7, 0, white); add(4.66, .14, 7.66, 0, 4.48, 0, red); add(4.0, .03, 7.0, 0, 4.36, 0, lit); for(const [x, z] of [[-1.6, -3.1], [1.6, -3.1], [-1.6, 3.1], [1.6, 3.1]]){ add(.24, 4.4, .24, x, 2.2, z, white); solid.push([x, z, .3]); } }
    for(const z of [-1.7, 1.7]){ const x = roomy ? rs * .9 : 0; add(.42, 1.55, .62, x, .78, z, white); add(.44, .3, .64, x, 1.62, z, red); add(.03, .26, .42, x + rs * .215, 1.2, z, dark); solid.push([x, z, .45]); }
    { const cs = document.createElement("canvas"); cs.width = 256; cs.height = 384; const x = cs.getContext("2d"); x.fillStyle = "#1d2024"; x.fillRect(0, 0, 256, 384); x.fillStyle = metan ? "#1f8a4c" : "#d8262c"; x.fillRect(0, 0, 256, 96); x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = "800 46px Rubik,Arial"; x.fillText(metan ? ["METAN", "МЕТАН", "CNG"][li] : ["AYoQSh", "АЗС", "FUEL"][li], 128, 50); x.font = "700 40px Rubik,Arial"; x.fillText(metan ? "CNG" : "AI-92", 128, 160); x.fillStyle = "#ffcf1f"; x.font = "800 64px Rubik,Arial"; x.fillText(fmt(price), 128, 250); x.fillStyle = "#c9d1d8"; x.font = "500 26px Inter,Arial"; x.fillText(t_(UI.som) + (metan ? " / m³" : " / l"), 128, 320); const t = new THREE.CanvasTexture(cs); t.colorSpace = THREE.SRGBColorSpace;
      const bm = new THREE.MeshLambertMaterial({ map: t, emissive: "#fff", emissiveMap: t, emissiveIntensity: .35 }), bz = roomy ? 4.6 : 3, bx = rs * 1.4; for(const r of [0, Math.PI]){ const b = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.8), bm); b.position.set(bx, 3.5, bz + (r ? -.03 : .03)); b.rotation.y = r; g.add(b); } add(1.26, 1.86, .04, bx, 3.5, bz, dark); add(.14, 2.6, .14, bx, 1.3, bz, dark); solid.push([bx, bz, .2]); }
    g.updateMatrixWorld(true); const wv = V3(0, 0, 0); W.addSolids(solid.map(([x, z, r]) => { wv.set(x, 0, z).applyMatrix4(g.matrixWorld); return [wv.x, wv.z, r]; }));
    W.S.block(back.x, back.z, roomy ? 6.5 : 3.5); if(W.S.noFence) W.S.noFence(back.x, back.z, roomy ? 7 : 4);
    STATIONS.push({ ...sp, price, g, back, kind: metan ? "metan" : "benzin" }); } }
  const nearestStation = p => STATIONS.reduce((b, s) => (!b || dist(s, p) < dist(b, p) ? s : b), null);

  // ---------- start: a lane by the metro at Amir Temur square ----------
  function laneNear(x, z, h = 0){ const n = M.near(x, z, 220, e => !e.inner && !e.prof && e.len > 40 && e.cls === 0 && e.w >= 7); if(!n) return null; M.at(n.e, n.s, o1); const d = n.e.one ? 1 : o1.dx * sin(h) + o1.dz * cos(h) >= 0 ? 1 : -1, k = d > 0 ? n.e.lf : n.e.lb; if(!k) return null; const L = net.lane(n.e, d, k - 1), t = clamp((d > 0 ? n.s : n.e.len - n.s) - L.t0, 6, L.len - 6), p = net.lanePos(L, t, {}); return { x: p.x, z: p.z, h: Math.atan2(p.dx, p.dz), y: p.y || 0, L, t }; }
  const START = (() => { const m = M.places.find(p => p.kind === "m" && /Amir Temur/.test(p.name)) || M.places.find(p => p.kind === "m") || { x: 0, z: 0 }, n = M.near(m.x, m.z, 260, e => roadOk(e) && e.cls === 0 && e.w >= 7 && e.len > 60);
    if(n) for(const sd of [1, -1]){ const sp = spotAt(n.e, clamp(n.s, 24, n.e.len - 24), sd, "uy", null); if(sp) return { x: sp.cx, z: sp.cz, h: sp.ch, sp }; } return laneNear(m.x, m.z, 0) || { x: 0, z: 0, h: 0 }; })();
  /** where the driver comes from in the morning: a little way along the pavement */
  const homeOf = () => { const sp = START.sp; if(!sp) return null; for(const k of [-14, 14, -9, 9]){ const t = by(sp.e, clamp(sp.s + k, 2, sp.e.len - 2), sp.off, sp.d); if(M.inB(t.x, t.z) < 0 && M.wallD(t.x, t.z, 1.2) > .8) return t; } return { x: sp.x, z: sp.z }; };
  car.set(START.x, START.z, START.h); W.setTime(9); W.S.start(); prog(.82); await new Promise(r => setTimeout(r, 0));
  for(let k = 0; k < 400 && W.S.stream(car.x, car.z, 120) > 0; k++){ prog(.85 + Math.min(.06, k * .003)); await new Promise(r => setTimeout(r, 0)); if(start0.st.gone) return bye(); }
  await W.addModels({ cars: window.ShMashina, people: window.ShOdam }); prog(.94); if(start0.st.gone) return bye(); const people = W.people, P = people.Odam;
  const taxi = createTaxiCar(scene, W.cars.C, W.PC, W.env, { hi: q.hi, glow: W.S.furn.glow, soft: W.S.furn.soft, plate: "IMRS.uz" }); taxi.setMap(mapCv);
  snd = createSound(); const chase = createChase(M); radar = createRadar({ M, el: $(".tk-rad"), snd, label: () => t_(UI.radar), far: d => `${Math.round(d / 10) * 10} ${t_(UI.metre)}` });

  // markers: a light column on a place, an arrow over a person
  const mk = new THREE.Group(); mk.visible = false; scene.add(mk);
  const beamM = new THREE.MeshBasicMaterial({ color: "#30d158", transparent: true, opacity: .26, depthWrite: false, side: THREE.DoubleSide, fog: false }), ringM = new THREE.MeshBasicMaterial({ color: "#30d158", transparent: true, opacity: .5, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5 });
  { const b = new THREE.Mesh(new THREE.CylinderGeometry(.7, .7, 30, 18, 1, true), beamM); b.position.y = 15; mk.add(b); const r = new THREE.Mesh(new THREE.RingGeometry(1.7, 2.0, 40), ringM); r.rotation.x = -Math.PI / 2; r.position.y = .05; mk.add(r); }
  let goal = null, route = null, navT = 0; // goal: { x, z, d } the navigator leads here
  const setGoal = (p, col = "#30d158") => { if(D && p !== D.fuelNav) D.fuelNav = null; goal = p ? { x: p.cx ?? p.x, z: p.cz ?? p.z, d: p.d || 0, px: p.x, pz: p.z } : null; navT = 0; if(!p) route = null; mk.visible = !!p; if(p){ mk.position.set(p.x, gy(p.x, p.z), p.z); beamM.color.set(col); ringM.color.set(col); } };
  // a paper bag that follows a hand
  const bag = new THREE.Mesh(new THREE.BoxGeometry(.3, .34, .17), mt("#b98b55")); bag.visible = false; scene.add(bag); let bagHand = null; const tv = V3(0, 0, 0);

  // ---------- state ----------
  let S = fresh();
  const save = () => { if(grp) return; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e){} };
  let running = false, camMode = 0, idleT = 0, busy = false, shot = null, warnT = {}, talkLook = null;
  const keys = {}, tweens = [], riders = [], walkers = []; // riders: people sitting in the car; walkers: people of the current order on foot
  const tween = (sec, fn) => new Promise(res => tweens.push({ t: 0, sec: opts.fast ? .01 : sec, fn, res })), wait = sec => tween(sec, () => {});
  const runTweens = dt => { for(let i = tweens.length - 1; i >= 0; i--){ const w = tweens[i]; w.t += dt; const u = Math.min(1, w.t / w.sec); w.fn(u); if(u >= 1){ tweens.splice(i, 1); w.res(); } } };
  const fade = async fn => { fadeEl.classList.add("on"); await wait(.35); await fn(); await wait(.15); fadeEl.classList.remove("on"); };
  // the light follows the clock of the shift
  const hourOf = () => { if(tash.on) return tash.hour(); const d = DAYS[Math.min(S.day, 4)], h = D ? D.t / 60 : 0; return d.light === "night" ? Math.min(23.4, 21 + h * .5) : d.light === "eve" ? Math.min(19.7, 17.5 + h * .7) : Math.min(16.5, d.h + .4 + h); }; let lightH = -1;
  const setLight = () => { const h = hourOf(); if(Math.abs(h - lightH) > .02){ lightH = h; W.setTime(h); } };

  // ---------- messages ----------
  function toast(title, text, cls = ""){ const d = document.createElement("div"); d.className = "tk-fine " + cls; d.innerHTML = `<b>${esc(title)}</b>${esc(text || "")}`; toasts.prepend(d); later(() => d.remove(), 4600); while(toasts.children.length > 3) toasts.lastChild.remove(); }
  function warn(id, ti, tx){ if(warnT[id] && simT - warnT[id] < 9) return; warnT[id] = simT; toast(t_(UI[ti]), tx ? t_(UI[tx]) : "", "w"); }
  let bubT = 0; function say(who, text, sec = 4.2){ bub.hidden = false; bub.querySelector("b").textContent = t_(who); bub.querySelector("span").textContent = t_(text); bubT = sec; }
  function eff(d){ const out = []; if(d.r){ S.m.r = clamp(S.m.r + d.r * .25, 1, 5); out.push([t_(METERS[0][1]), d.r]); } if(d.h){ S.m.h = clamp(S.m.h + d.h, 0, 100); out.push([t_(METERS[1][1]), d.h]); } drawTop(); return out; }
  const chips = out => (out.length ? `<div class="ch">${out.map(([n, v]) => `<span class="${v < 0 ? "n" : ""}">${n} ${v > 0 ? "+" : "−"}${Math.abs(v)}</span>`).join("")}</div>` : "");
  // one screen of a conversation: resolves with the index of the chosen answer
  function ask(who, text, list, more = ""){
    talkEl.hidden = false; root.classList.add("sc"); bub.hidden = true;
    talkEl.innerHTML = `${who ? `<div class="w">${esc(t_(who))}</div>` : ""}<div class="s">${esc(t_(text))}</div>${more}<div class="os">${list.map((o, i) => `<button data-i="${i}"><i>${i + 1}</i><span>${esc(t_(o))}</span></button>`).join("")}</div>`;
    return new Promise(res => { talkEl.querySelectorAll("[data-i]").forEach(b => b.onclick = () => res(+b.dataset.i)); const f = talkEl.querySelector("[data-i]"); if(f && !touch) f.focus({ preventScroll: true }); talkEl.scrollTop = 0; });
  }
  const closeTalk = () => { talkEl.hidden = true; talkEl.innerHTML = ""; root.classList.remove("sc"); };
  const mix = list => list.map((o, i) => [o, i, R()]).sort((a, b) => a[2] - b[2]).map(q => q[0]);
  /** a conversation from TALK: the person speaks, the player answers, the person answers back */
  async function talk(o, id){
    const T = TALK[id], list = mix(T.opts), i = await ask(o.who, S.ayol && T.sayF ? T.sayF : T.say, list.map(x => x.t)), op = list[i], out = eff(op.d);
    await ask(o.who, op.r, [UI.next], chips(out)); closeTalk(); return op;
  }

  // ---------- money ----------
  const netOf = () => D ? D.gross - D.comm + D.tips - D.fuel - D.fines.reduce((a, f) => a + fineSum(f) / 2, 0) : 0;
  /** a group game has started (guruh.js): the board in the corner, and every 2 seconds the money of today goes to the others when it changes (at least every 30 s) */
  function startGroup(g){
    grp = { ...g, lg: null, lk: null, lt: 0 }; grp.board = createBoard(root, t_, g.net);
    grp.iv = setInterval(() => { if(dead || !D || !running) return; const gg = Math.round(netOf()), k = D.trips, n = Date.now(); if(gg === grp.lg && k === grp.lk && n - grp.lt < 30000) return; grp.lg = gg; grp.lk = k; grp.lt = n; grp.net.me({ n: grp.name, g: gg, k, f: false }).catch(() => {}); }, 2000);
  }
  /** the order whose passenger sits in the car now, or null. With a delivery, on the way to a client and in an empty car nobody sees how he drives: then a knock or a camera costs money, not stars */
  const aboard = () => (D && D.order && D.order.st === "ride" && !D.order.food ? D.order : null);
  const fineCool = {};
  const artOf = (id, pre = "") => FINES[id].a ? `${pre}${FINES[id].a}-${t_(UI.art)}` : "";
  function fine(id){ if(fineCool[id] && simT - fineCool[id] < 40) return; fineCool[id] = simT; D.fines.push(id); const o = aboard(); if(o){ o.ev.cam++; if(id === "red" || id === "lane") o.ev.red++; } snd.beep(); toast(`${t_(UI.camera)}: ${t_(FINES[id].n)}`, `${t_(UI.fineT)} ${fmt(fineSum(id))} ${t_(UI.som)} (${FINES[id].k} ${t_(UI.bhm)}${artOf(id, ", ")}) · ${t_(UI.half)}`, "w"); drawTop(); }

  // ---------- the phone ----------
  function radio(text, status = "", html = ""){ phoneB.innerHTML = `${text ? `<div class="st">${esc(t_(text))}</div>` : ""}${html}`; phoneS.textContent = t_(status) || ""; }
  const tfLine = f => `«${f.name}»: ${fmt(f.min)} ${t_(UI.som)} + ${fmt(f.km)} ${t_(UI.som)}/${t_(UI.km)} + ${fmt(f.minute)} ${t_(UI.som)}/${t_(UI.min)}`;
  const tariffNote = () => `<div class="mu">${tfLine(TARIFF)}<br>${tfLine(TARIFF2)} · ${t_(UI.comm)} ~${Math.round(COMMISSION * 100)}%</div>`;
  const phoneIdle = () => D && D.offline ? radio(UI.offline, UI.busy, bz()) : radio(UI.wait, UI.online, tariffNote() + (D ? bz() : ""));
  const kmT = m => (m / 1000).toFixed(1).replace(".", li === 2 ? "." : ",") + " " + t_(UI.km);
  const who_ = o => o.food ? `<i class="f">${t_(UI.food)}</i>${esc(t_(o.shop))}` : `<i>${t_(UI.pass)}</i>${esc(t_(o.who))}`, wishRow = o => o.wish ? `<div class="wl"><span class="wi">${esc(t_(UI.wish[o.wish]))}</span></div>` : "";
  /** the driver's switch in the app: busy (no new orders) or free */
  const bz = () => `<div class="bz" role="group"><button data-a="busy" aria-pressed="${!!D.offline}">${t_(UI.busy)}</button><button data-a="free" aria-pressed="${!D.offline}">${t_(UI.free)}</button></div>`;
  function setOffline(v){ if(!D || !!D.offline === v) return; D.offline = v; if(v && D.offer){ D.offer = null; D.gap = 4; } if(!D.order && !D.ret && !busy) phoneIdle(); else phoneS.textContent = t_(v ? UI.busy : UI.online); cv.focus(); }
  function phoneOffer(o){
    phoneB.innerHTML = `<div class="ty">${who_(o)}</div>${wishRow(o)}
      <div class="pr">${fmt(o.price)} ${t_(UI.som)}${o.tf && o.tf !== TARIFF.name ? `<span class="sg">«${o.tf}»</span>` : ""}${o.surge > 1 ? `<span class="sg">${t_(UI.surge)} ×${String(o.surge).replace(".", li === 2 ? "." : ",")}</span>` : ""}</div>
      <div class="ln"><span>${t_(o.food ? UI.toShop : UI.toClient)}</span><b>${kmT(o.toPick)}</b></div><div class="ln"><span>${t_(UI.trip)}</span><b>${kmT(o.len)} · ~${Math.round(o.mins)} ${t_(UI.min)}</b></div>
      <div class="ln"><span>${t_(UI.from)}</span><b>${esc(t_(o.from.label))}</b></div><div class="ln"><span>${t_(UI.to)}</span><b>${esc(t_(o.to.label))}</b></div><div class="ln"><span>${t_(UI.pay)}</span><b>${t_(o.cash ? UI.cash : UI.card)}</b></div>
      <div class="tm"><u style="width:${o.t / o.t0 * 100}%"></u></div><div class="bt"><button data-a="no">${tx_(UI.decline)}</button><button class="ok" data-a="yes">${tx_(UI.accept)}</button></div>${bz()}`;
    phoneS.textContent = t_(UI.newOrder);
  }
  function phoneOrder(){
    const o = D.order; if(!o) return phoneIdle(); const st = o.st, ret = st === "return";
    const head = { pick: o.food ? UI.goShop : UI.goClient, board: o.food ? UI.loadFood : UI.board, ride: o.food ? UI.goFood : UI.goDrop, out: UI.next, return: UI.goReturn }[st], tgt = st === "pick" || st === "board" ? o.from : o.to;
    phoneB.innerHTML = `<div class="ty">${who_(o)}</div>${wishRow(o)}<div class="st">${esc(t_(head))}</div>${st === "pick" && !o.food ? `<div class="ln eta"><span>${t_(UI.waits)}</span><b class="tk-eta">…</b></div>` : ""}
      <div class="ln"><span>${t_(UI.address)}</span><b>${esc(t_(tgt.label))}</b></div>${ret ? "" : `<div class="ln"><span>${t_(UI.price)}</span><b>${fmt(o.price)} ${t_(UI.som)} · ${t_(o.cash ? UI.cash : UI.card).toLowerCase()}</b></div>`}
      <div class="ln"><span>${t_(UI.left)}</span><b class="tk-left">…</b></div>${st === "pick" ? `<div class="bt" style="grid-template-columns:1fr"><button data-a="cancel">${t_(UI.cancel)}</button></div>` : ""}`;
    phoneS.textContent = t_(st === "ride" ? UI.trip : UI.newOrder);
  }
  /** touching the phone while moving: dangerous, and a camera at the next crossing may see it */
  function usedPhone(){ if(Math.abs(car.u) * 3.6 < 5) return; if(camNear(45)) fine("phone"); else warn("phone", "phoneW", "phoneT"); }
  const camNear = r => { const n = M.near(car.x, car.z, r, null, car.y); if(!n) return false; for(const k of [n.e.a, n.e.b]){ const nd = M.N[k]; if(nd && nd.c >= 0 && M.C[nd.c].lit && Math.hypot(nd.x - car.x, nd.z - car.z) < r) return true; } return false; };

  // ---------- orders ----------
  const personOf = kind => kind === "bags" ? pick(["opa", "bobo"]) : R() < .5 ? pick(WOMEN) : pick(MEN);
  function makeOffer(kind){
    const food = kind === "food", type = food ? null : personOf(kind), fem = WOMEN.includes(type); let from = null, to = null, shop = null;
    if(food){ shop = pick(FOODS); from = streetSpot(car, 260, 900, "shop"); if(from) from.label = shop.map((n, i) => `${n}, ${from.label[i]}`); to = from && streetSpot(from, 600, 2000); }
    else if(kind === "bags"){ from = placeSpot(car, 220, 1100, "m") || placeSpot(car, 220, 3000, "m"); to = from && streetSpot(from, 700, 2100); } // after a long ride the nearest metro may be farther
    else if(kind === "far"){ from = streetSpot(car, 220, 850); to = from && (R() < .5 ? placeSpot(from, 4300, 7000) : null) || (from && streetSpot(from, 4300, 7000, "uy", null, 400)) || (from && streetSpot(from, 3000, 7000, "uy", null, 400)); }
    else { from = streetSpot(car, 220, 850); to = from && (R() < .55 ? placeSpot(from, 1200, 3400) : null) || (from && streetSpot(from, 1200, 3200, "uy", null, 240)); }
    if(!from || !to) return null;
    const g = nav.plan(from.cx, from.cz, from.ch, to.cx, to.cz, to.d), len = g ? g.len : dist(from, to) * 1.35, gp = nav.plan(car.x, car.z, car.h, from.cx, from.cz, from.d, car.y), toPick = gp ? gp.len : dist(car, from) * 1.35;
    // a long ride usually comes in the Comfort fare; at rush hour the trip takes longer and the fare grows with the minutes
    const km = len / 1000, mins = km / (DAYS[S.day].kmh || FUEL.kmh) * 60 + 1.5, surge = DAYS[S.day].peak && (kind === "far" || R() < .55) ? pick(kind === "far" ? [1.2, 1.3, 1.4, 1.5] : [1.2, 1.3, 1.4]) : 1, tf = kind === "far" ? TARIFF2 : TARIFF, price = r100((tf.min + km * tf.km + mins * tf.minute) * surge);
    const who = food ? null : type === "opa" || type === "bobo" ? (kind === "bags" ? pick(NAMES_OLD[type]) : pick(NAMES_OLD[type])) : pick(fem ? NAMES_F : NAMES_M);
    const wish = food || kind === "rush" || R() > .6 ? null : pick(["smooth", "fast", "quiet"]); // what the passenger asks for on the card (UI.wish)
    return { kind, food, type, fem, who: food ? null : [who, who, who], wish, shop, from, to, len, km, mins, price, surge, tf: tf.name, cash: R() < .45, toPick, t: 24, t0: 24, ev: { hit: 0, wall: 0, red: 0, cam: 0, harsh: 0, ped: 0 }, flags: {} };
  }
  function nextOffer(){ const id = DAYS[S.day].orders[D.k + 1]; if(!id){ D.over = true; return; } let o = null; for(let i = 0; i < 6 && !o; i++) o = makeOffer(id); if(!o){ D.gap = 3; return; } D.offer = o; phoneOffer(o); snd.beep(); }
  function accept(){
    const o = D.offer; if(!o || D.order) return; usedPhone(); D.offer = null; D.k++; D.order = o; o.st = "pick"; o.t0 = simT; o.eta = o.toPick / 7.5 + 50;
    // the passenger waits on the pavement; for a delivery the driver goes into the restaurant himself
    if(!o.food){ const p = new P(o.type, { x: o.from.x, z: o.from.z, y: gy(o.from.x, o.from.z), h: o.from.h, clip: "tur" }); walkers.push(p); o.ped = p; }
    setGoal(o.from, "#30d158"); phoneOrder(); navT = 0;
  }
  function decline(){ if(!D.offer) return; usedPhone(); D.offer = null; S.m.r = clamp(S.m.r - .01, 1, 5); D.gap = 4 + R() * 3; phoneIdle(); drawTop(); }
  function dropPeople(){ offFoot(); for(const p of walkers.splice(0)) { const i = traffic.obst.indexOf(p.ob); if(i > 2) traffic.obst.splice(i, 1); p.remove(); } for(const p of riders.splice(0)) p.remove(); bag.visible = false; bagHand = null; }
  function cancelOrder(byClient){ const o = D.order; if(!o) return; if(!byClient) usedPhone(); dropPeople(); D.order = null; setGoal(null); D.k--; D.gap = 5; if(byClient){ S.m.r = clamp(S.m.r - .05, 1, 5); toast(t_(UI.cancelled), "", "w"); } phoneIdle(); drawTop(); }

  // ---------- walking ----------
  const boxes = () => [{ x: car.x, z: car.z, h: car.h, L: COBALT.L, W: COBALT.W }, ...traffic.cars.filter(c => dist(c, car) < 45 && c.v < .5)].map(b => ({ ...b, s: sin(b.h), c: cos(b.h), a: b.L / 2 + .38, b: b.W / 2 + .38 }));
  const crosses = (b, x0, z0, x1, z1) => { // does the line go through the box?
    const u0 = (x0 - b.x) * b.s + (z0 - b.z) * b.c, v0 = (x0 - b.x) * b.c - (z0 - b.z) * b.s, u1 = (x1 - b.x) * b.s + (z1 - b.z) * b.c, v1 = (x1 - b.x) * b.c - (z1 - b.z) * b.s; let t0 = 0, t1 = 1; for(const [p, d, m] of [[u0, u1 - u0, b.a - .03], [v0, v1 - v0, b.b - .03]]){ if(Math.abs(d) < 1e-6){ if(Math.abs(p) > m) return false; continue; } let a = (-m - p) / d, c = (m - p) / d; if(a > c) [a, c] = [c, a]; t0 = Math.max(t0, a); t1 = Math.min(t1, c); if(t0 >= t1) return false; } return t1 - t0 > .001; };
  function footPath(x0, z0, x1, z1){
    const B = boxes(), V = [[x0, z0], [x1, z1]]; for(const b of B) for(const [i, j] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]){ const u = i * (b.a + .12), v = j * (b.b + .12), p = [b.x + b.s * u + b.c * v, b.z + b.c * u - b.s * v]; if(!B.some(q => Math.abs((p[0] - q.x) * q.s + (p[1] - q.z) * q.c) < q.a && Math.abs((p[0] - q.x) * q.c - (p[1] - q.z) * q.s) < q.b) && M.inB(...p) < 0) V.push(p); }
    const n = V.length, D0 = Array(n).fill(1e9), Q = Array(n).fill(-1), F = Array(n).fill(false); D0[0] = 0; const free = (i, j) => !B.some(b => crosses(b, ...V[i], ...V[j]));
    for(;;){ let k = -1; for(let i = 0; i < n; i++) if(!F[i] && D0[i] < 1e9 && (k < 0 || D0[i] < D0[k])) k = i; if(k < 0 || k === 1) break; F[k] = true; for(let j = 0; j < n; j++) if(!F[j]){ const d = D0[k] + Math.hypot(V[k][0] - V[j][0], V[k][1] - V[j][1]); if(d < D0[j] && free(k, j)){ D0[j] = d; Q[j] = k; } } }
    if(Q[1] < 0) return [V[1]]; const r = []; for(let k = 1; k > 0; k = Q[k]) r.unshift(V[k]); return r; }
  async function walkTo(p, x, z, sp = 1.45){ if(!p.ob){ p.ob = { x: p.x, z: p.z, r: .45, v: 0, vx: 0, vz: 0 }; traffic.obst.push(p.ob); } for(const [a, b] of footPath(p.x, p.z, x, z)) await walkLine(p, a, b, sp); p.walk(0); }
  function walkLine(p, x, z, sp){ const x0 = p.x, z0 = p.z, L = Math.hypot(x - x0, z - z0); if(L < .05) return Promise.resolve(); const h1 = Math.atan2(x - x0, z - z0); let last = 0; return tween(L / sp, u => { const m = (u - last) * L; last = u; p.x = lerp(x0, x, u); p.z = lerp(z0, z, u); p.h += wrap(h1 - p.h) * Math.min(1, .06 + m * 2.4); p.y += (gy(p.x, p.z, p.y) - p.y) * .3; p.walk(sp); if(p.ob){ p.ob.x = p.x; p.ob.z = p.z; } }); }
  const turnTo = (p, x, z, sec = .35) => { const h0 = p.h, d = wrap(Math.atan2(x - p.x, z - p.z) - h0); return tween(sec, u => { p.h = h0 + d * ease(u); }); };
  const doorAt = k => { const v = taxi.world(DOORS[k].x, 0, DOORS[k].z); return { x: v.x, z: v.z }; }, side = (a, b, c) => taxi.world(a, b, c);
  /** a person on a seat: the head goes where the eyes of someone sitting there would be; follows the car every frame */
  function seatIn(p, seat){ p.play("otirm", .01); p.old = null; p.f = 1; p.x = p.y = p.z = p.h = 0; p.j = p.joint("Head").clone(); p.seat = seat; if(p.ob){ const i = traffic.obst.indexOf(p.ob); if(i > 2) traffic.obst.splice(i, 1); p.ob = null; } placeSeated(p); riders.push(p); }
  function placeSeated(p){ const e = taxi.world(p.seat.x, p.seat.y, p.seat.z), h = car.h, j = p.j, dy = -j.y - .11, dz = -j.z - .10; p.h = h; p.x = e.x + sin(h) * dz - cos(h) * j.x; p.z = e.z + cos(h) * dz + sin(h) * j.x; p.y = e.y + dy; }
  function unseat(p){ const i = riders.indexOf(p); if(i >= 0) riders.splice(i, 1); const d = doorAt("rearR"); p.x = d.x; p.z = d.z; p.y = gy(d.x, d.z, car.y); p.h = car.h - Math.PI / 2; p.play("tur", .3); walkers.push(p); }
  const setShot = (p, l, fov = 44) => { shot = { p, l, fov }; };
  // ---------- the driver on foot ----------
  let me = null; const SH_ME = [[4.0, 1.6, 2.5], [3.6, 1.8, -3.2], [4.8, 2.2, .2], [0, 2.4, 6.5]];
  const sitAt = (p, seat) => { p.clip = "otirm"; p.old = null; p.f = 1; p.x = p.y = p.z = p.h = 0; p.j = p.joint("Head").clone(); p.seat = seat; placeSeated(p); };
  const followMe = () => { shot = { f: me, fov: 52 }; };
  const offFoot = () => { if(me){ const i = traffic.obst.indexOf(me.ob); if(i > 2) traffic.obst.splice(i, 1); if(bagHand === me){ bagHand = null; bag.visible = false; } me.remove(); me = null; } taxi.setDoor(0); };
  /** the door opens in full view, then the driver steps out and straightens up */
  async function getOut(){ busy = true; car.u = car.v = car.r = 0; blink.off(); aids.off(); taxi.update(car, .01, simT); me = new P(S.ayol ? "qiz" : "yigit", { far: true }); sitAt(me, SEATS.driver);
    shotAt(SH_ME, [.8, .95, -.1], 46); cut = true; await wait(.35); await tween(.6, u => taxi.setDoor(ease(u))); const a = [me.x, me.y, me.z, me.h], b = doorAt("driver"), y1 = gy(b.x, b.z, car.y), h1 = car.h + Math.PI * .5; me.play("tur", .85);
    await tween(1.05, u => { const e = ease(u); me.x = lerp(a[0], b.x, e); me.z = lerp(a[2], b.z, e); me.y = lerp(a[1], y1, Math.min(1, e * 1.25)); me.h = a[3] + wrap(h1 - a[3]) * ease(Math.min(1, u * 1.5)); });
    tween(.5, u => taxi.setDoor(1 - ease(u))); await wait(.3); followMe(); return me; }
  /** back to the door, which opens; he sits down and pulls it shut */
  async function getIn(){ const b = doorAt("driver"); await walkTo(me, b.x, b.z, 1.55); shotAt(SH_ME, [.75, .95, -.1], 46); cut = true; me.h = car.h + Math.PI * .5; await tween(.45, u => taxi.setDoor(ease(u)));
    const a = [me.x, me.y, me.z, me.h], k = {}; { const q = [me.clip, me.old, me.f, me.t]; sitAt(me, SEATS.driver); Object.assign(k, { x: me.x, y: me.y, z: me.z }); [me.clip, me.old, me.f, me.t] = q; [me.x, me.y, me.z, me.h] = a; }
    me.play("otirm", .8); await tween(.9, u => { const e = ease(u); me.x = lerp(a[0], k.x, e); me.z = lerp(a[2], k.z, e); me.y = lerp(a[1], k.y, Math.max(0, e * 1.25 - .25)); me.h = a[3] + wrap(car.h - a[3]) * ease(Math.max(0, u * 1.4 - .4)); });
    await tween(.45, u => taxi.setDoor(1 - ease(u))); offFoot(); shot = null; chase.first = true; cut = true; }
  /** the door of a shop by a place on the pavement: the last free step towards the building */
  const shopDoor = sp => { let dx = sp.x - sp.cx, dz = sp.z - sp.cz; const n = Math.hypot(dx, dz) || 1; dx /= n; dz /= n; let x = sp.x, z = sp.z; for(let k = 0; k < 28; k++){ const nx = x + dx * .5, nz = z + dz * .5; if(M.inB(nx, nz) >= 0 || M.wallD(nx, nz, .6) < .45) break; x = nx; z = nz; } return { x, z }; };
  /** the first of the places (in the car's own space) that is out of buildings and sees the car; l: where it looks */
  const clearTo = (p, l) => { for(let k = 0; k <= 8; k++){ const x = lerp(p.x, l.x, k / 8), z = lerp(p.z, l.z, k / 8); if(M.inB(x, z) >= 0 || STATIONS.some(q => Math.hypot(q.back.x - x, q.back.z - z) < 4.4)) return false; } return M.wallD(p.x, p.z, 1) > .5; };
  const shotAt = (list, l, fov = 44) => { const L = l.isVector3 ? l : side(...l); for(const q of list){ const p = side(...q); if(clearTo(p, L)) return setShot(p, L, fov); } setShot(side(0, 2.6, -6.5), L, fov); };
  const SH_DOOR = [[-4.6, 1.7, 3.6], [-4.2, 1.8, -4.6], [3.9, 2.1, 4.4], [3.6, 2.1, -4.8], [0, 2.4, -6.5]], SH_PUMP = [[-5, 1.8, -3.6], [-4.4, 1.9, 3.8], [4.4, 2.0, -4.2], [0, 2.4, -6.5]];
  /** the person walks off along the pavement and goes when nobody looks */
  function leave(p, sp){
    let tx = sp.x, tz = sp.z; for(const k of R() < .5 ? [10, -10] : [-10, 10]){ const t = by(sp.e, clamp(sp.s + k, 2, sp.e.len - 2), sp.off, sp.d); if(M.inB(t.x, t.z) < 0 && M.wallD(t.x, t.z, 1.2) > .8){ tx = t.x; tz = t.z; break; } }
    const gone = () => { const i = walkers.indexOf(p); if(i < 0) return; walkers.splice(i, 1); const j = traffic.obst.indexOf(p.ob); if(j > 2) traffic.obst.splice(j, 1); if(bagHand === p){ bagHand = null; bag.visible = false; } p.remove(); };
    walkTo(p, sp.x, sp.z, 1.35).then(() => walkTo(p, tx, tz, 1.25)).then(() => { const k = setInterval(() => { if(dead || !walkers.includes(p) || dist(p, car) > 30){ clearInterval(k); gone(); } }, 500); }); }

  // ---------- picking up and dropping off ----------
  async function board(){
    const o = D.order, p = o.ped; busy = true; car.u = car.v = car.r = 0; o.st = "board"; phoneOrder(); o.wait = simT - o.t0;
    if(!o.food) shotAt(SH_DOOR, [-1.0, 1.0, -.7], 46);
    if(o.food){ await getOut(); const dr = shopDoor(o.from); await walkTo(me, dr.x, dr.z, 1.5); await fade(async () => { D.t += 3; bagHand = me; bag.visible = true; }); toast(t_(o.shop), t_(UI.inShop), "ok"); await getIn(); bagHand = null; bag.visible = false; o.bagIn = true;
      // the client waits at the address
      const c = new P(personOf("std"), { x: o.to.x, z: o.to.z, y: gy(o.to.x, o.to.z), h: o.to.h, clip: "tur" }); walkers.push(c); o.client = c; }
    else {
      if(o.kind === "bags"){ shotAt([[-4.2, 1.65, 2.8], [-3.8, 1.7, -3.4], [3.6, 2.0, 3.8]], V3(p.x, p.y + 1.45, p.z), 40); const op = await talk(o, "bags"); if(op.flag === "help"){ o.flags.help = true; await fade(async () => { D.t += 2; }); toast(t_(UI.helpLoad), "", "ok"); } shotAt(SH_DOOR, [-1.0, 1.0, -.7], 46); }
      say(o.who, o.kind === "rush" ? pick(RUSH) : pick(HELLO[o.to.kind] || HELLO.uy)); const d = doorAt("rearR"); await walkTo(p, d.x, d.z, o.kind === "bags" ? 1.0 : 1.5); await turnTo(p, car.x, car.z, .25); snd.crash(.05); seatIn(p, SEATS.rearR); o.ped = null; o.rider = p; await wait(.4); }
    shot = null; o.st = "ride"; o.t1 = simT; taxi.free = false; setGoal(o.to, "#2f8cff"); phoneOrder(); busy = false; cv.focus();
    if(o.wish) later(() => { if(D.order === o && o.st === "ride") say(o.who, UI.wishSay[o.wish], 4.5); }, 4600); // after the hello
    if(o.kind === "rush"){ talkLook = true; const op = await talk(o, "rush"); talkLook = null; if(op.flag) o.flags.fast = true; }
  }
  async function dropOff(){
    const o = D.order; busy = true; car.u = car.v = car.r = 0; o.st = "out"; phoneOrder(); const trip = (simT - o.t1) / 60 * TK, late = trip > o.mins * 1.8 + 6;
    // the passenger's stars go by the drive; for a delivery (o.ev stays empty) only by how long it took and whether the food is still hot
    let r = 5 - Math.min(2, o.ev.hit) - Math.min(1, o.ev.wall * .5) - Math.min(1.5, o.ev.red) - Math.min(1, o.ev.cam * .5) - Math.min(1, o.ev.harsh * .25) - Math.min(1, o.ev.ped * .5) - (late ? 1 : 0) - (o.wait > o.eta * 1.5 ? .5 : 0) - (D.smoke && !o.food ? .3 : 0) + (o.flags.help ? .3 : 0);
    // the wish on the card: smooth (sharp braking and hits count twice), in a hurry (late sooner), no music
    let wishOk = null; if(o.wish === "smooth"){ r -= Math.min(1, o.ev.harsh * .25) + Math.min(1, o.ev.hit * .5); wishOk = !o.ev.harsh && !o.ev.hit && !o.ev.wall; } if(o.wish === "fast"){ if(!late && trip > o.mins * 1.3 + 2) r -= .5; wishOk = trip <= o.mins + 1.5; } if(o.wish === "quiet"){ if(o.music) r -= 1; wishOk = !o.music; } o.wishOk = wishOk;
    r = clamp(Math.round(r * 2) / 2, 1, 5); let tip = 0; if(wishOk) tip += { smooth: 3000, fast: 4000, quiet: 2000 }[o.wish];
    if(o.kind === "rush" && trip <= o.mins + 1.5) tip += 5000; if(o.flags.bribe && o.ev.red) tip += 20000;
    if(!o.food) shotAt(SH_DOOR, [-1.2, .95, -.9], 46);
    if(o.food){ const c = o.client; await getOut(); bagHand = me; bag.visible = true; const dd = Math.hypot(me.x - c.x, me.z - c.z) || 1; await walkTo(me, c.x + (me.x - c.x) / dd * .85, c.z + (me.z - c.z) / dd * .85, 1.5); turnTo(c, me.x, me.z); await turnTo(me, c.x, c.z); await wait(.4); bagHand = c; const hot = trip <= o.mins * 1.6 + 4; if(!hot) r = clamp(r - 1, 1, 5); say(UI.food, hot ? UI.hot : UI.cold, 3); toast(t_(UI.handed), "", "ok"); leave(c, o.to); o.client = null; await wait(.5); await getIn(); }
    else { const p = o.rider; unseat(p); say(o.who, r >= 4 ? pick(THANKS) : pick(UPSET), 3.2); leave(p, o.to); o.rider = null; }
    await wait(.7); shot = null;
    D.gross += o.price; D.comm += o.price * COMMISSION; D.tips += tip; D.trips++; if(o.food) D.deliv++; D.ratings.push(r); S.m.r = clamp((S.m.r * 30 + r) / 31, 1, 5);
    toast(`+${fmt(o.price)} ${t_(UI.som)} · ${t_(o.cash ? UI.cash : UI.card).toLowerCase()}`, `${t_(UI.comm)} ${fmt(o.price * COMMISSION)} ${t_(UI.som)}. ${t_(UI.stars)}: ${"★".repeat(Math.floor(r))}${r % 1 ? "½" : ""}${o.wish ? ` · ${t_(wishOk ? UI.wishOk : UI.wishNo)}` : ""}${tip ? ` · ${t_(o.flags.bribe ? UI.bribePaid : UI.tip)}: ${fmt(tip)} ${t_(UI.som)}` : ""}`, "ok");
    for(const [a, b] of o.food ? career.deliv() : career.ride({ r, wishOk: o.wishOk, far: o.kind === "far" })) toast(a, b, "ok");
    taxi.free = true; setGoal(null); D.order = null; busy = false; drawTop(); cv.focus();
    if(o.kind === "forgot"){ await wait(1.2); const op = await talk({ who: UI.app }, "forgot"); if(op.flag === "return"){ const p = new P(o.type, { x: o.to.x, z: o.to.z, y: gy(o.to.x, o.to.z), h: o.to.h, clip: "tur" }); walkers.push(p); D.ret = { spot: o.to, p, who: o.who }; setGoal(o.to, "#ffcf1f"); radio(UI.goReturn, UI.online, `<div class="ln"><span>${t_(UI.left)}</span><b class="tk-left">…</b></div>`); D.gap = 1e9; return; } if(op.flag === "kept"){ D.kept = true; toast(t_(UI.honest), t_(UI.keptT), "w"); } }
    if(D.k + 1 >= DAYS[S.day].orders.length){ D.over = true; radio(UI.shiftOver, UI.online, `<div class="mu">${esc(t_(UI.shiftOverT))}</div>`); await wait(2.2); dayEnd(); return; }
    busy = true; await moreRides(); busy = false; mark(); D.gap = 3 + R() * 3; phoneIdle();
  }
  // the ordinary rides of the shift between two shown orders: counted, not played (taxminiy). Each is priced by the Start fare
  // (on average it comes near the average check), the fuel is methane, the clock moves on and the car waits where it stopped
  async function moreRides(){
    const dd = DAYS[S.day], n = (dd.more || 0) + (R() < .5 ? 1 : 0); if(!n) return; let g = 0, f = 0, t = 0;
    for(let i = 0; i < n; i++){ const km = MORE.km[0] + R() * (MORE.km[1] - MORE.km[0]), mins = km / FUEL.kmh * 60 + 1.5, sg = dd.peak && R() < .25 ? pick([1.2, 1.3]) : 1; // most of the shift is outside the rush hour
      g += r100((TARIFF.min + km * TARIFF.km + mins * TARIFF.minute) * sg); f += (km + MORE.empty) * FUEL.cng100 / 100 * FUEL.cngPrice; t += mins + MORE.wait; }
    car.u = car.v = car.r = 0; await fade(async () => { D.t += t; setLight(); });
    D.gross += g; D.comm += g * COMMISSION; D.fuel += f; D.trips += n; D.more += n; D.moreG += g; drawTop();
    toast(`+${fmt(g)} ${t_(UI.som)} · ${t_(UI.moreN).replace("{0}", n)}`, t_(UI.moreT).replace("{0}", hm(t)).replace("{1}", fmt(g * COMMISSION)).replace("{2}", fmt(f)), "ok"); await wait(1.6);
  }
  const hm = m => { const h = Math.floor(m / 60), r = Math.round(m % 60); return t_(UI.hm).replace("{0}", h).replace("{1}", r); };
  async function giveBack(){ const r = D.ret; busy = true; car.u = car.v = car.r = 0; const w = doorAt("front"); shotAt(SH_DOOR, [-1.2, .95, -.6], 46); await walkTo(r.p, w.x, w.z, 1.7); await turnTo(r.p, car.x, car.z); await wait(.4); say(r.who, TALK.forgot.opts[0].r, 3); toast(t_(UI.returned), "", "ok"); leave(r.p, r.spot); await wait(.6); shot = null; D.ret = null; setGoal(null); busy = false;
    if(D.k + 1 >= DAYS[S.day].orders.length){ D.over = true; await wait(1.5); dayEnd(); return; } D.gap = 3; phoneIdle(); }

  // ---------- filling up ----------
  async function refuel(st){
    if(st.kind === "metan") return refuelCng(st);
    busy = true; car.u = car.v = car.r = 0; const room = FUEL.tank - S.fuel, list = [[10, UI.litre], [20, UI.litre], [Math.floor(room * 10) / 10, UI.full]].filter(([l]) => l >= 1 && l <= room + .01);
    const md = modal(`<div class="yr">${esc(t_(st.label)).toUpperCase()}</div><h2>${t_(UI.howMuch)}</h2><p class="sub">${t_(UI.ai92)} · ${fmt(st.price)} ${t_(UI.som)}/${t_(UI.litre)} (${t_(UI.estimate)}) · ${t_(UI.inTank)}: ${Math.round(S.fuel)} / ${FUEL.tank} ${t_(UI.litre)}</p>
      <div class="fuelo">${list.map(([l, n], i) => `<button data-v="${i}"><span>${n === UI.full ? t_(UI.full) + " · " : ""}${String(l).replace(".", li === 2 ? "." : ",")} ${t_(UI.litre)}</span><small>${fmt(l * st.price)} ${t_(UI.som)}</small></button>`).join("")}</div><div class="acts"><button class="mbtn" data-v="x">${t_(UI.cancel)}</button></div>`);
    const v = await btnWait(md, "[data-v]"); closeModal(); if(v === "x"){ busy = false; return; } const L = list[+v][0];
    await getOut(); const cap = taxi.world(-1.2, 0, -1.55); await walkTo(me, cap.x, cap.z, 1.4); await turnTo(me, car.x, car.z); shotAt(SH_PUMP, [-.9, .9, -1.1], 44);
    radio(UI.filling, UI.station, `<div class="tm"><u style="width:0%"></u></div>`); const u = phoneB.querySelector(".tm u"), f0 = S.fuel; S.fp = (f0 * S.fp + L * st.price) / (f0 + L); await tween(3.2, k => { S.fuel = f0 + L * k; if(u) u.style.width = Math.round(k * 100) + "%"; drawTop(); }); D.paid += L * st.price; D.t += 6;
    toast(t_(UI.filled), `${dec(L)} ${t_(UI.litre)} · ${fmt(L * st.price)} ${t_(UI.som)} ${t_(UI.paid)}`, "ok"); followMe(); await getIn(); busy = false; if(D.fuelNav) backToOrder(); if(D.order) phoneOrder(); else phoneIdle(); drawTop(); cv.focus(); }
  async function refuelCng(st){
    busy = true; car.u = car.v = car.r = 0; const room = Math.floor((FUEL.cng - S.cng) * 10) / 10, qn = FUEL.queue[0] + Math.floor(R() * (FUEL.queue[1] - FUEL.queue[0] + 1)), wt = qn * FUEL.qMin, full = !!aboard();
    const md = modal(`<div class="yr">${esc(t_(st.label)).toUpperCase()}</div><h2>${t_(UI.metan)}</h2><p class="sub">${fmt(st.price)} ${t_(UI.som)}/${t_(UI.m3)} · ${t_(UI.cylinder)}: ${dec(S.cng)} / ${FUEL.cng} ${t_(UI.m3)}</p><p>${t_(UI.queueT).replace("{0}", qn).replace("{1}", wt)}</p><p class="sub">${t_(full ? UI.noPass : UI.allOut)}</p>
      <div class="fuelo"><button data-v="ok" ${full || room < .5 ? "disabled" : ""}><span>${t_(UI.full)} · ${dec(room)} ${t_(UI.m3)}</span><small>${fmt(room * st.price)} ${t_(UI.som)}</small></button></div><div class="acts"><button class="mbtn" data-v="x">${t_(UI.cancel)}</button></div>`);
    const v = await btnWait(md, "[data-v]:not([disabled])"); closeModal(); if(v !== "ok"){ busy = false; return; }
    await fade(async () => { D.t += wt; }); await getOut(); await walkTo(me, st.x, st.z, 1.4); await turnTo(me, car.x, car.z);
    const a = new P("yigit", { x: st.back.x, z: st.back.z, y: gy(st.back.x, st.back.z), h: st.h, clip: "tur" }); walkers.push(a); shotAt(SH_PUMP, [-.9, .9, -1.1], 44); const cap = taxi.world(-1.2, 0, -1.55); await walkTo(a, cap.x, cap.z, 1.6); await turnTo(a, car.x, car.z);
    radio(UI.filling, UI.metanSt, `<div class="tm"><u style="width:0%"></u></div>`); const u = phoneB.querySelector(".tm u"), c0 = S.cng; S.cp = (c0 * S.cp + room * st.price) / (c0 + room); await tween(3.6, k => { S.cng = c0 + room * k; if(u) u.style.width = Math.round(k * 100) + "%"; drawTop(); }); D.paid += room * st.price; D.t += 6;
    toast(t_(UI.metanFilled), `${dec(room)} ${t_(UI.m3)} · ${fmt(room * st.price)} ${t_(UI.som)} ${t_(UI.paid)}, ${t_(UI.waited).replace("{0}", wt)}`, "ok"); for(const [x, y] of career.metan()) toast(x, y, "ok"); leave(a, st); followMe(); await getIn(); busy = false; if(D.fuelNav) backToOrder(); if(D.order) phoneOrder(); else phoneIdle(); drawTop(); cv.focus(); }
  async function outOfFuel(){ if(D.empty || busy) return; D.empty = true; busy = true; const was = running; running = false; const md = modal(`<h2>${t_(UI.empty)}</h2><p>${t_(UI.emptyT)}</p><p class="sub">5 ${t_(UI.litre)} × ${fmt(FUEL.prices[FUEL.prices.length - 1])} = ${fmt(5 * FUEL.prices[FUEL.prices.length - 1])} ${t_(UI.som)}</p><div class="acts"><button class="mbtn pri" data-v="ok">${t_(UI.next)}</button></div>`);
    await btnWait(md, "[data-v]"); closeModal(); S.fuel = 5; S.fp = FUEL.prices[FUEL.prices.length - 1]; D.paid += 5 * S.fp; D.t += 40; if(D.order && D.order.st === "pick") cancelOrder(true); busy = false; running = was; D.empty = false; drawTop(); }

  // ---------- per-frame flow ----------
  let fuelWarn = 0, rideTalk = 0;
  function flow(dt){
    if(bubT > 0 && (bubT -= dt) <= 0) bub.hidden = true;
    const kmh = Math.abs(car.u) * 3.6, km = Math.abs(car.u) * dt / 1000; if(S.cng > 0){ const b = Math.min(S.cng, km * FUEL.cng100 / 100); S.cng -= b; D.fuel += b * S.cp; } else { const b = Math.min(S.fuel, km * FUEL.per100 / 100); S.fuel -= b; D.fuel += b * S.fp; } D.m += Math.abs(car.u) * dt;
    if(S.fuel <= 0 && S.cng <= 0 && !busy){ outOfFuel(); return; } if(S.fuel / FUEL.tank < .12 && S.cng < 1 && simT - fuelWarn > 50){ fuelWarn = simT; toast(t_(UI.lowFuel), t_(UI.lowFuelT), "w"); }
    if(D.offer){ D.offer.t -= dt; const u = phoneB.querySelector(".tm u"); if(u) u.style.width = Math.max(0, D.offer.t / D.offer.t0 * 100) + "%"; if(D.offer.t <= 0){ D.offer = null; D.gap = 4; phoneIdle(); } return; }
    const o = D.order;
    if(!o && !D.ret){ if(!D.over && !D.offline && (D.gap -= dt) <= 0) nextOffer(); return; }
    if(o && o.st === "pick" && !o.food){ const e = phoneB.querySelector(".tk-eta"); if(e){ const r = Math.round(o.eta - (simT - o.t0)), a = Math.abs(r), tx = `${r < 0 ? "+" : ""}${Math.floor(a / 60)}:${String(a % 60).padStart(2, "0")}`; if(e.textContent !== tx){ e.textContent = tx; e.parentNode.classList.toggle("late", r < 0); if(r < 0) e.previousSibling.textContent = t_(UI.lateBy); } } }
    if(o && o.st === "ride" && music.playing) o.music = true;
    const left = phoneB.querySelector(".tk-left"), tg = D.ret ? D.ret.spot : o.st === "pick" ? o.from : o.to; if(left && (navT > 0 || !goal)) left.textContent = route && !D.fuelNav ? kmT(Math.max(0, route.len - Math.hypot(car.x - route.at.x, car.z - route.at.z))) : Math.round(dist(car, tg)) + " " + t_(UI.metre);
    if(!o) return;
    if(o.st === "pick"){ const w = simT - o.t0; if(w > o.eta * 1.3 + 40 && !o.warned){ o.warned = true; toast(t_(UI.late), t_(UI.lateT), "w"); } if(w > o.eta * 1.9 + 100) return cancelOrder(true); if(o.ped && !o.ped.ob && dist(car, o.from) < 70) turnTowards(o.ped, dt); }
    if(o.st === "ride"){
      if(!o.food && car.lon < -7.5 && kmh > 25){ if(!o.hb){ o.ev.harsh++; o.hb = true; } } else if(car.lon > -3) o.hb = false;
      // a question of the passenger comes while the car stands still (a red light, a jam)
      if(!o.asked && (o.kind === "bribe" || o.kind === "smoke") && !busy && (simT - o.t1 > 8 && kmh < 2 || simT - o.t1 > 30 && kmh < 12)){ o.asked = true; rideTalk = 1; (async () => { busy = true; talkLook = true; const op = await talk(o, o.kind); talkLook = null; busy = false; if(op.flag === "bribe") o.flags.bribe = true; if(op.flag === "smoke"){ D.smoke = true; toast(t_(UI.honest), t_(UI.smokeT), "w"); } cv.focus(); })(); }
    }
  }
  const turnTowards = (p, dt) => { const h = Math.atan2(car.x - p.x, car.z - p.z); p.h += wrap(h - p.h) * Math.min(1, dt * 2); };
  // what the main button would do now
  function action(){
    if(!running || busy || !D || !ov.hidden || !talkEl.hidden) return null; const still = Math.abs(car.u) < .7;
    if(D.offer) return ["accept", accept];
    const o = D.order;
    if(D.ret){ const d = dist(car, D.ret.spot); if(d < 13) return still ? ["giveBack", giveBack] : ["stopHere", null]; }
    if(o && (o.st === "pick" || o.st === "ride")){ const sp = o.st === "pick" ? o.from : o.to, d = dist(car, sp); if(d < 12) return still ? [o.st === "pick" ? (o.food ? "pickFood" : "pick") : (o.food ? "give" : "drop"), o.st === "pick" ? board : dropOff] : ["stopHere", null]; if(d < 22) return ["nearer", null]; }
    if(!o || o.st !== "ride"){ const st = nearestStation(car); if(st && dist(car, st) < 12 && (st.kind === "metan" ? S.cng < FUEL.cng - .5 : S.fuel < FUEL.tank - 1)) return still ? ["fuel", () => refuel(st)] : ["stopHere", null]; }
    return null;
  }
  function act(){ const a = action(); if(a && a[1]) a[1](); }

  // ---------- windows ----------
  function modal(html, cls = ""){ ov.hidden = false; ov.innerHTML = `<div class="md ${cls}">${html}</div>`; return ov.firstElementChild; }
  function closeModal(){ ov.hidden = true; ov.innerHTML = ""; cv.focus(); }
  const btnWait = (el, sel) => new Promise(res => { el.querySelectorAll(sel).forEach(b => b.onclick = () => res(b.dataset.v)); const f = el.querySelector(sel); if(f && !opts.fast) f.focus({ preventScroll: true }); });
  async function careerModal(){ if(!ov.hidden) return; const was = running; running = false; const md = modal(career.html(), "pn"); await btnWait(md, "[data-v]"); closeModal(); running = was; cv.focus(); }
  async function helpModal(){
    if(!ov.hidden) return; const was = running; running = false;
    const md = modal(`<div class="yr">${t_(UI.rules).toUpperCase()}</div><h2>${t_(UI.title)}</h2>${touch ? "" : `<div class="keys">${UI.keys.map(([k, n]) => `<kbd>${k}</kbd><span>${t_(n)}</span>`).join("")}</div>`}
      <table>${RULES.map(([a, b]) => `<tr><td><b>${t_(a)}</b></td><td style="text-align:left;font-weight:400;white-space:normal">${t_(b)}</td></tr>`).join("")}</table>
      <table><tr><td colspan="2" style="text-align:left"><b>1 ${t_(UI.bhm)} = ${fmt(BHM)} ${t_(UI.som)} (2026)</b></td></tr>${Object.keys(FINES).map(k => `<tr><td>${t_(FINES[k].n)} ${FINES[k].a ? `<small>(${artOf(k)})</small>` : ""}</td><td>${fmt(fineSum(k))}</td></tr>`).join("")}</table>
      <p class="src"><b>${t_(UI.source)}:</b> ${SOURCES[li]}</p><div class="acts"><button class="mbtn pri" data-v="ok">${t_(UI.next)}</button></div>`, "pn");
    await btnWait(md, "[data-v]"); closeModal(); running = was;
  }
  const dayName = d => (d = Math.min(d, 4), `${li === 2 ? "Day " + (d + 1) : d + 1 + t_(UI.day)} · ${t_(DAYS[d].n)}`);
  function drawTop(){
    if(!D) return; const dd = DAYS[Math.min(S.day, 4)]; $(".tk-date").textContent = `${dayName(S.day)}, ${hhmm(tash.on ? tashkentMin() : dd.h * 60 + D.t)}`;
    const n = netOf(), g = dd.goal, f = S.fuel / FUEL.tank, rr = S.m.r.toFixed(2).replace(".", li === 2 ? "." : ",");
    const m = [[UI.today, fmt(n), n / g * 100, n >= g ? "ok" : n < 0 ? "bad" : ""], [METERS[0][1], "★ " + rr, (S.m.r - 1) / 4 * 100, S.m.r < 4.5 ? "bad" : S.m.r >= 4.85 ? "ok" : ""], [UI.fuelM, Math.round(f * 100) + "%", f * 100, f < .15 ? "bad" : ""], [UI.metan, dec(S.cng) + " " + t_(UI.m3), S.cng / FUEL.cng * 100, S.cng < 1 ? "bad" : ""], [METERS[1][1], Math.round(S.m.h), S.m.h, S.m.h < 45 ? "bad" : S.m.h >= 75 ? "ok" : ""]];
    { const c = career.chip(), b = $(".tk-lv"); if(b.firstChild.textContent !== c.text){ b.firstChild.textContent = c.text; b.title = t_(career.T.career); } b.querySelector("u").style.width = Math.round(c.pct) + "%"; }
    const h = m.map(([k, v, w, c]) => `<div class="hk-m ${c}"><small><span>${esc(t_(k))}</span><b>${esc(v)}</b></small><i><u style="width:${clamp(w, 0, 100)}%"></u></i></div>`).join(""); if(msEl.innerHTML !== h) msEl.innerHTML = h;
  }
  const rangeKm = () => S.fuel / FUEL.per100 * 100 + S.cng / FUEL.cng100 * 100;
  function drawGas(){ const km = rangeKm(), t = `${km < 10 ? dec(km) : Math.round(km)} ${t_(UI.km)}`, b = gasEl.querySelector("b"); if(b.textContent !== t) b.textContent = t; gasEl.classList.toggle("low", km < 40); gasEl.classList.toggle("bad", km < 15); gasEl.classList.toggle("on", !!(D && D.fuelNav)); }
  function backToOrder(){ const o = D.order; D.fuelNav = null; if(D.ret) setGoal(D.ret.spot, "#ffcf1f"); else if(o) setGoal(o.st === "ride" ? o.to : o.from, o.st === "ride" ? "#2f8cff" : "#30d158"); else setGoal(null); }
  function gasNav(){ if(!D || !running) return; snd.wake(); if(D.fuelNav){ backToOrder(); toast(t_(UI.gasOff), "", "ok"); drawGas(); cv.focus(); return; } const st = nearestStation(car); if(!st) return; D.fuelNav = st; setGoal(st, "#ffcf1f"); toast(`${t_(st.label)} · ${kmT(dist(car, st))}`, t_(UI.gasGo), "w"); drawGas(); cv.focus(); }
  gasEl.addEventListener("click", e => { e.preventDefault(); gasNav(); });
  function drawBelt(){ const e = $(".tk-belt"); e.classList.toggle("on", !!D && D.belt); e.textContent = t_(D && D.belt ? UI.beltOn : UI.beltOff); root.querySelector("[data-a=belt]").setAttribute("aria-pressed", !!(D && D.belt)); }
  function toggleBelt(){ if(!D) return; D.belt = !D.belt; drawBelt(); }

  // ---------- input ----------
  const kmap = { ArrowUp: "gas", KeyW: "gas", ArrowDown: "brake", KeyS: "brake", ArrowLeft: "left", KeyA: "left", ArrowRight: "right", KeyD: "right", Space: "hand", KeyH: "horn" }, look = { x: 0, y: 0, t: 0 };
  const onKey = e => {
    if(!root.isConnected) return; const down = e.type === "keydown"; if(down) snd.wake();
    if(!talkEl.hidden && down && /^(Digit|Numpad)[1-5]$/.test(e.code)){ const b = talkEl.querySelector(`[data-i="${+e.code.slice(-1) - 1}"]`); if(b) b.click(); return; }
    if(kmap[e.code]){ if(!down || talkEl.hidden){ keys[kmap[e.code]] = down; if(ov.hidden && talkEl.hidden) e.preventDefault(); } }
    if(!down || e.repeat || !ov.hidden || !talkEl.hidden) return;
    if(e.code === "KeyE"){ if(D && D.offer) accept(); else act(); } if(e.code === "KeyQ" && D && D.offer) decline(); if(e.code === "KeyB") toggleBelt(); if(e.code === "KeyC") nextCam(); { const v = Math.abs(car.u) * 3.6; if(e.code === "Slash") aids.hazard(); if(e.code === "KeyF") aids.lights(); if(e.code === "KeyI") aids.cruiseSet(v); if(e.code === "KeyT") aids.road(v); } if(e.code === "Comma" || e.code === "BracketLeft") blink.set(1); if(e.code === "Period" || e.code === "BracketRight") blink.set(2); if(e.code === "KeyN" && bigMap) bigMap.open(); if(e.code === "Escape") helpModal();
  };
  function nextCam(){ if(busy || shot) return; camMode = (camMode + 1) % 2; look.x = look.y = 0; chase.first = true; cut = true; }
  let drag = null; cv.addEventListener("pointerdown", e => { snd.wake(); drag = [e.clientX, e.clientY]; try { cv.setPointerCapture(e.pointerId); } catch(q){} });
  cv.addEventListener("pointermove", e => { if(!drag || shot || busy) return; const inn = camMode === 1, kx = inn ? .0042 : .0052; look.x = clamp(look.x - (e.clientX - drag[0]) * kx, inn ? -2.5 : -3.1, inn ? 2.5 : 3.1); look.y = clamp(look.y + (e.clientY - drag[1]) * kx * -.7, inn ? -.6 : -.5, inn ? .45 : .7); look.t = 1.8; drag = [e.clientX, e.clientY]; });
  for(const n of ["pointerup", "pointercancel"]) cv.addEventListener(n, () => { drag = null; });
  tapScreen(cv, cam, () => bigMap && taxi.inside && !busy && !shot ? taxi.screen : null, () => bigMap.open());
  { const on = { signal: off_.signal }; window.addEventListener("keydown", onKey, on); window.addEventListener("keyup", onKey, on); window.addEventListener("blur", () => { for(const k in keys) keys[k] = false; }, on); }
  root.querySelectorAll(".tk-touch button").forEach(b => { const k = b.dataset.k, on = e => { e.preventDefault(); snd.wake(); keys[k] = true; b.classList.add("on"); }, off_ = e => { e.preventDefault(); keys[k] = false; b.classList.remove("on"); }; b.addEventListener("pointerdown", on); for(const n of ["pointerup", "pointercancel", "pointerleave"]) b.addEventListener(n, off_); });
  if(touch) $(".tk-touch").hidden = false;
  root.addEventListener("click", e => { const a = e.target.closest("[data-a]"); if(!a) return; const v = a.dataset.a;
    if(v === "belt" && ov.hidden) toggleBelt(); if(v === "cam") nextCam(); if(v === "help") helpModal(); if(v === "pause" && pz) pz.toggle(); if(v === "exit") exit(); if(v === "yes") accept(); if(v === "no") decline(); if(v === "career") careerModal(); if(v === "busy") setOffline(true); if(v === "free") setOffline(false); if(v === "cancel") cancelOrder(false); if(a.closest(".hk-top")) a.blur(); });
  actBtn.onclick = act;

  // ---------- driving: what the road, the lights and the cameras say about it ----------
  let bumpT = 0, hitT = 0, ruleT = 0, here = null, lastApp = null, stuckT = 0; const wig = { x: 0, z: 0, t: 0 }, lines = createLines(M);
  function drivingRules(dt){
    const kmh = Math.abs(car.u) * 3.6, o = aboard();
    if(car.hitWall > 1.2) snd.crash(Math.min(1, car.hitWall / 12)); if(car.hitWall > 5 && simT - bumpT > 1.5){ bumpT = simT; chase.shake = Math.min(1, car.hitWall / 12); warn("kerb", "kerb"); if(o) o.ev.wall++; }
    if(car.hitWho && car.hit > 1){ const w = car.hitWho; snd.crash(Math.min(1, car.hit / 10)); chase.shake = Math.max(chase.shake, Math.min(1, car.hit / 12)); w.v = 0; if(car.hit > 3 && simT - hitT > 2){ hitT = simT; warn("hit", "hit", o ? "hitT" : null); if(o) o.ev.hit++; } }
    for(const p of W.walkers.list) if(p.near){ p.near = false; if(kmh > 14){ warn("ped", "ped", "pedT"); if(o) o.ev.ped++; } }
    // someone is on the zebra in front of the car and the car does not stop
    if(kmh > 12) for(const p of W.walkers.list){ if(p.st !== "c") continue; const dx = p.x - car.x, dz = p.z - car.z; if(dx * dx + dz * dz > 81) continue; const f = dx * sin(car.h) + dz * cos(car.h), sd = -dx * cos(car.h) + dz * sin(car.h); if(f > -.5 && f < 5 && Math.abs(sd) < 3.4){ if(camNear(60)) fine("ped"); else warn("pedZ", "ped", "pedT"); if(o) o.ev.ped++; break; } }
    if(kmh > 10 && !D.belt){ D.noBelt = (D.noBelt || 0) + dt; if(D.noBelt > 6) warn("belt", "beltW", touch ? "beltTT" : "beltT"); } else D.noBelt = 0;
    if((ruleT -= dt) > 0) return; ruleT = .1; here = M.near(car.x, car.z, 28, null, car.y);
    if(here && !here.e.inner){ const e = here.e; D.limit = limitOf(e); D.street = e.name; }
    // the left half of a two-way street, away from the crossings where one turns
    if(here && !here.e.inner && !here.e.one && here.e.cls < 2 && here.e.w >= 7 && here.s > 16 && here.s < here.e.len - 16 && car.u > 3){ M.at(here.e, here.s, o1); const d = o1.dx * sin(car.h) + o1.dz * cos(car.h) >= 0 ? 1 : -1; if(here.side * d < -1.1){ if((D.laneT = (D.laneT || 0) + .1) > 1.2){ D.laneT = 0; if(camNear(70)) fine("lane"); else warn("lane", "laneW", "laneT"); } } else D.laneT = 0; } else D.laneT = 0;
    // a crossing with lights passed: he was before the stop line a moment ago and is behind it now; the camera there looks at everything
    const ln = lines.step(car, here, simT); lastApp = ln.app;
    if(ln.pass){ const j = ln.pass.c, s = W.S.signals.state(j, ln.pass.g, simT), lim = Math.max(limitOf(ln.pass.e), here && !here.e.inner ? limitOf(here.e) : 0);
      if(!j.dead && s.c === "r" && s.left > .4) fine("red"); if(kmh > lim + 10) fine(kmh > lim + 40 ? "sp3" : kmh > lim + 20 ? "sp2" : "sp1"); if(!D.belt) fine("belt"); }
    if((keys.gas || keys.brake) && Math.abs(car.u) < .35) stuckT += .1; else stuckT = Math.max(0, stuckT - .3); if(stuckT > 5.5){ stuckT = 0; toRoad(); }
    // to and fro in a yard between walls, pedals pressed, but he gets nowhere: that is stuck too
    const off = !here || Math.abs(here.side) > here.e.w / 2 + 1.2; if(!off || Math.hypot(car.x - wig.x, car.z - wig.z) > 4){ wig.x = car.x; wig.z = car.z; wig.t = 0; } else if((keys.gas || keys.brake) && (wig.t += .1) > 9){ wig.t = 0; toRoad(); }
  }
  function toRoad(){ const p = laneNear(car.x, car.z, car.h); if(!p) return; let t = p.t; for(const k of [0, 8, -8, 16, -16, 24]){ const q = clamp(p.t + k, 3, p.L.len - 3); if(traffic.freeAt(p.L, q, 7, 7)){ t = q; break; } } const c = net.lanePos(p.L, t, {}); fade(async () => { car.set(c.x, c.z, Math.atan2(c.dx, c.dz), c.y); chase.first = true; cut = true; }); }

  // ---------- navigation and what is on the screen ----------
  function navigate(dt){
    navT -= dt; if(goal && navT <= 0){ navT = 1.1; const g = nav.plan(car.x, car.z, car.h, goal.x, goal.z, goal.d || 0, car.y) || nav.plan(car.x, car.z, car.h, goal.x, goal.z, 0, car.y); route = g || { p: [car.x, car.z, goal.x, goal.z], len: dist(car, goal), turns: [] }; route.at = { x: car.x, z: car.z }; }
    if(!goal || !route){ navEl.hidden = true; return; } const gone = Math.hypot(car.x - route.at.x, car.z - route.at.z), n = route.turns.find(q => q.d > gone + 2 && (q.k !== "n" || q.d > 60)), left = Math.max(0, Math.round((n ? n.d : route.len) - gone)); navEl.hidden = false;
    navEl.querySelector("b").textContent = !n ? "◎" : { s: "↑", n: "↑", r: "↱", l: "↰", u: "↶" }[n.k]; navEl.querySelector("span").textContent = !n ? `${left} ${t_(UI.nav.a)} ${t_(UI.nav.e)}` : `${left} ${t_(UI.nav.a)} ${n.k === "u" ? t_(UI.nav.u) : t_(UI.nav[n.k === "n" ? "s" : n.k])}${n.name >= 0 ? ": " + names(n.name) : ""}`;
  }
  let hudT = 0, mapT = 0; const north = ["Sh", "С", "N"], strEl = $(".yp-str");
  function drawMap(){
    const dots = []; for(const c of traffic.cars) if(dist(c, car) < 210) dots.push({ x: c.x, z: c.z, c: "#7e8d99", r: 3 }); radar.dots(car, dots); for(const s of STATIONS) dots.push({ x: s.x, z: s.z, c: s.kind === "metan" ? "#2f9a5c" : "#ffcf1f", r: 6 });
    const o = D.order; map.draw(car, { route: goal && route ? route.p : null, col: D.fuelNav ? "#ffcf1f" : o && o.st === "ride" ? "#2f8cff" : "#30d158", goal: goal ? { x: goal.px, z: goal.pz } : null, goalCol: D.fuelNav ? "#ffcf1f" : o && o.st === "ride" ? "#2f8cff" : D.ret ? "#ffcf1f" : "#30d158", pulse: 0, dots, north: north[li], zoom: 1 + Math.min(.55, Math.abs(car.u) * .02) });
  }
  /** what the large map shows (shkatta.js): the address of the order, the way to it, cameras and filling stations */
  function mapView(){
    const o = D.order, ride = o && o.st === "ride", sp = D.fuelNav || (D.ret ? D.ret.spot : o ? (ride ? o.to : o.from) : null), col = D.fuelNav || D.ret && !o ? "#ffcf1f" : ride ? "#2f8cff" : "#30d158", way = goal && route ? route : null, st = phoneB.querySelector(".st");
    return { x: car.x, z: car.z, h: car.h, title: goal && sp ? t_(sp.label) : D.street >= 0 ? names(D.street) : t_(KXL.title), sub: way ? `${o && !D.fuelNav && st ? st.textContent + ": " : ""}${kmT(Math.max(0, way.len - Math.hypot(car.x - way.at.x, car.z - way.at.z)))}` : "", route: way, col, goal: goal ? { x: goal.px, z: goal.pz, name: sp ? t_(sp.label) : "" } : null, goalCol: col,
      cams: M.C.filter(c => c.lit).map(c => ({ x: c.cx, z: c.cz })), marks: STATIONS.map(s => ({ x: s.x, z: s.z, c: s.kind === "metan" ? "#2f9a5c" : "#ffcf1f", icon: "fuel" })), legend: [{ c: "#ffcf1f", icon: "fuel", name: t_(UI.fuelM) }, { c: "#2f9a5c", icon: "fuel", name: t_(UI.metan) }] };
  }
  function drawHud(){ drawGas(); const kmh = Math.abs(car.u) * 3.6, lim = D.limit || 60; $(".tk-spd b").textContent = Math.round(kmh); $(".tk-spd").classList.toggle("over", kmh > lim + 5); $(".tk-lim span").textContent = lim; const s = D.street >= 0 ? names(D.street) : ""; if(strEl.textContent !== s) strEl.textContent = s; const a = action(); actBtn.hidden = !a; if(a){ actBtn.textContent = tx_(UI[a[0]] || UI.next); actBtn.disabled = !a[1]; actBtn.style.opacity = a[1] ? 1 : .8; } drawTop(); }

  // ---------- camera ----------
  const camPos = V3(0, 5, 0), camLook = V3(0, 1, 0), tq = V3(0, 0, 0); let orbit = 0, lift = 0, fovNow = 58, gT = 0, cut = false;
  const wallAt = (x, z) => M.inB(x, z) >= 0 || M.wallD(x, z, .4) < .4;
  function updateCam(dt){
    const moving = Math.abs(car.u) > .5 || keys.gas || keys.brake; idleT = moving ? 0 : idleT + dt; let p, l, k = 0, fov = 58, up = null; const inside = (camMode === 1 || talkLook) && !shot, tall = cv.clientWidth < cv.clientHeight;
    if(inside !== taxi.inside){ taxi.inside_(inside); root.classList.toggle("cb", inside); cut = true; }
    if(look.t > 0) look.t -= dt; else { const f = Math.exp(-dt * 2.6); look.x *= f; look.y *= f; }
    if(shot && shot.f){ const w = shot.f, h = w.h, y = w.y || 0; let px = w.x - sin(h) * 3.6 + cos(h) * 1.1, pz = w.z - cos(h) * 3.6 - sin(h) * 1.1; for(let n = 0; n < 6 && (M.inB(px, pz) >= 0 || M.wallD(px, pz, .5) < .4); n++){ px = lerp(px, w.x, .3); pz = lerp(pz, w.z, .3); } p = V3(px, y + 1.85, pz); l = V3(w.x + sin(h) * 2, y + 1.15, w.z + cos(h) * 2); k = 2.4; fov = shot.fov; }
    else if(shot){ p = shot.p; l = shot.l; k = 2.6; fov = shot.fov || 44; }
    else if(inside){ // the driver's eyes; during a talk the head turns to the passenger behind
      const g = taxi.group.matrixWorld, e = taxi.eye, lx0 = talkLook ? -2.35 : look.x, ly = lx0 + (talkLook ? 0 : car.steer * .55), lx = clamp(-car.lat * .006, -.04, .04) + (Math.abs(lx0) > 1.2 ? Math.sign(lx0) * .07 : 0); p = tq.set(e.x + lx, e.y + car.bump * .012 + sin(simT * 11) * Math.min(.0035, Math.abs(car.u) * .00018), e.z - car.lon * .004).applyMatrix4(g).clone(); const a = car.h + ly, pit = (talkLook ? -.24 : -.175 + look.y) - car.pitch * .6; l = V3(p.x + sin(a) * cos(pit), p.y + sin(pit), p.z + cos(a) * cos(pit)); up = V3(-sin(car.roll * .5) * cos(a), 1, sin(car.roll * .5) * sin(a)); fov = 64 + Math.min(6, Math.abs(car.u) * .16); k = talkLook ? 4 : 0; }
    else if(idleT > 5 && running && !busy && !look.t && !D.offer){ orbit += dt * .16; const a = car.h + 2.2 + sin(orbit) * .5; p = V3(car.x + sin(a) * 6.6, car.y + 1.7, car.z + cos(a) * 6.6); if(wallAt(p.x, p.z)) p.set(car.x - sin(car.h) * 7, car.y + 2.4, car.z - cos(car.h) * 7); l = V3(car.x, car.y + .85, car.z); k = 1.5; fov = 46; chase.first = true; }
    else { orbit = 0; const f = chase.first; chase.update(car, dt, look.x, look.y); p = chase.p; l = chase.l; fov = chase.fov; k = f && !cut ? 3 : 0; }
    if(k && !cut && camPos.distanceTo(p) < 70){ camPos.lerp(p, 1 - Math.exp(-dt * k)); camLook.lerp(l, 1 - Math.exp(-dt * k * 1.4)); } else { camPos.copy(p); camLook.copy(l); } const jump = cut; cut = false;
    if(inside && (gT -= dt) <= 0){ gT = .05; taxi.gauges({ rpm: car.rpm, kmh: Math.abs(car.u) * 3.6, gear: car.gear, tl: car.tl, tlOn: car.tlOn, rev: car.u < -.3, limit: D && D.limit || 60, siren: false, t: simT, unit: t_(UI.kmh) }); }
    cam.position.copy(camPos); if(up) cam.up.copy(up); else cam.up.set(0, 1, 0); cam.lookAt(camLook); if(opts.test && window.TKG && window.TKG.camAt){ const [a, b, f] = window.TKG.camAt; cam.position.set(...a); cam.lookAt(...b); if(f) fov = f; }
    const w = cv.clientWidth, h = cv.clientHeight, near = inside ? .05 : .25; if(w && h){ const as = w / h; fov = fov * (as < 1 ? (shot ? 1.46 : 1.28) : 1); fovNow = jump || Math.abs(cam.aspect - as) > .001 ? fov : fovNow + (fov - fovNow) * Math.min(1, dt * 5); cam.aspect = as; cam.fov = fovNow; cam.near = near; }
    const ph = (shot || talkLook) && !talkEl.hidden ? Math.min(talkEl.offsetHeight, h * .62) * .46 : 0; lift = jump ? ph : lift + (ph - lift) * Math.min(1, dt * 6); if(lift > 1 && w && h) cam.setViewOffset(w, h, 0, lift, w, h); else if(cam.view && cam.view.enabled) cam.clearViewOffset(); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    W.focus = inside ? null : shot ? [camLook.x, camLook.y, camLook.z, 1.2] : [car.x, car.y + .8, car.z, 1.75]; // trees and posts do not hide the car
    void tall;
  }

  // ---------- quality: less detail when frames are slow ----------
  // on a slow device the picture gets lighter step by step; no step changes the number of lights or shadows, otherwise every program would have to be built anew
  const lighter = ratioSteps(renderer, () => resize(), { min: .75, more: [
    () => { const v = { view: q.view, trees: q.trees, near3d: q.near3d }; q.view = Math.min(q.view, 420); q.trees = Math.min(q.trees, 260); q.near3d = Math.min(q.near3d, 34); return () => Object.assign(q, v); },
    () => { const a = traffic.max, b = W.walkers.max; traffic.max = Math.min(a, 26); W.walkers.max = Math.min(b, 14); return () => { traffic.max = a; W.walkers.max = b; }; },
    () => { const s = W.S.env.sun.shadow, m = s.mapSize.x, v = q.view, set = n => { s.mapSize.set(n, n); if(s.map){ s.map.dispose(); s.map = null; } }; set(1024); q.view = Math.min(v, 300); return () => { set(m); q.view = v; }; } ] }), pace = createPace(lighter.down, lighter.up); let raw = 0;
  function tuneQuality(){ if(!opts.test && running) pace(raw); }

  // ---------- main loop ----------
  function step(dt, t){
    runTweens(dt); if(!D) return; setLight(); wxLook();
    if(running){ simT += dt; const inp = busy ? null : { gas: keys.gas && (S.fuel > 0 || S.cng > 0) ? 1 : 0, brake: keys.brake ? 1 : 0, steer: (keys.left ? 1 : 0) - (keys.right ? 1 : 0), hand: keys.hand ? 1 : 0 };
      aids.apply(inp, Math.abs(car.u) * 3.6); if(inp && !(S.fuel > 0 || S.cng > 0)) inp.gas = 0; W.step(dt, simT, inp); aids.tick(dt, car, keys.horn && !busy); if(!busy) drivingRules(dt); blink.tick(dt, car); radar.update(dt, car, Math.abs(car.u) * 3.6, D.limit || 60, lastApp, busy || !ov.hidden); flow(dt); D.t += dt / 60 * TK; }
    snd.drive({ rpm: car.rpm, thr: car.thr, v: Math.abs(car.u), skid: running && !busy ? car.skid : 0, on: running && !dead && ov.hidden, inside: taxi.inside, rain: running && !dead && ov.hidden ? W.wx.rain : 0, siren: false, wail: false }, dt);
  }
  function pose(dt, t){ taxi.update(car, dt, t); for(const p of riders) placeSeated(p); if(bagHand && bag.visible){ bagHand.joint("RightHand", tv); bag.position.set(tv.x, tv.y - .2, tv.z); bag.rotation.y = bagHand.h; } }
  let view = null, clockT = performance.now(), frameN = 0;
  function drawWorld(dt, t){ const f = cam.getWorldDirection(tq); W.draw(cam, dt, t, simT); W.S.light(cam.position.x, cam.position.z, f.x, f.z); taxi.mirror(renderer, scene, dt); renderer.render(scene, cam); music.follow(taxi.screen, cam, cv, taxi.inside); }
  const mainView = { render(dt, t){ if(dead || (opts.test && window.TKG && window.TKG.mute)) return; step(dt, t); pose(dt, t); updateCam(dt); if(D){ if((hudT -= dt) <= 0){ hudT = .12; drawHud(); } navigate(dt); if((mapT -= dt) <= 0){ mapT = busy ? .25 : lowPower ? .12 : .05; /* now and then while he walks to the car or talks too: otherwise an empty black circle stands there */ drawMap(); } if(goal) mk.visible = !busy; if(mk.visible) mk.children[1].scale.setScalar(1 + sin(t * 3) * .06); } tuneQuality(); drawWorld(dt, t); } };
  function frame(){ if(dead) return; requestAnimationFrame(frame); const n = performance.now(); raw = (n - clockT) / 1000; const dt = Math.min(.05, raw); clockT = n; if(PZ.on) return; frameN++; if(view) view.render(dt, n / 1000); }

  // ---------- days ----------
  // after each finished order the day so far is kept: «Davom ettirish» goes on from the next order (the taxi starts from the garage again)
  const MID = ["t", "k", "trips", "deliv", "more", "moreG", "gross", "comm", "tips", "fuel", "paid", "fines", "ratings", "m", "before", "kept"];
  const mark = () => { const k = {}; for(const n of MID) k[n] = D[n]; S.mid = { d: S.day, D: k }; save(); };
  function newDay(){
    dropPeople(); traffic.cars.slice().forEach(c => traffic.remove(c)); W.walkers.clear(); setGoal(null); closeTalk(); bub.hidden = true; shot = null; talkLook = null;
    D = { xp0: career.xp, day: S.day, t: 0, k: -1, gap: 4, offer: null, order: null, ret: null, over: false, trips: 0, deliv: 0, more: 0, moreG: 0, gross: 0, comm: 0, tips: 0, fuel: 0, paid: 0, fines: [], ratings: [], m: 0, belt: false, smoke: false, kept: false, before: { ...S.m } }; if(S.mid && S.mid.d === S.day) Object.assign(D, S.mid.D);
    W.wx.set(tash.on && tash.data ? tash.data.kind : DAYS[S.day].wx || ""); car.set(START.x, START.z, START.h); chase.first = true; cut = true; lightH = -1; setLight(); traffic.fill(car.x, car.z, car.h); W.walkers.fill(car.x, car.z, car.h); taxi.free = true; blink.off(); aids.off(); radar.reset(); taxi.update(car, .01, simT); drawBelt(); drawGas(); phoneIdle();
  }
  /** the weather line of the day window: the plan's, or Tashkent's now (with its advice for rain and snow) */
  const wxLine = dd => { if(!tash.on) return dd.wx ? `<p><b>${t_(UI["wx_" + dd.wx])}</b></p>` : ""; const k = tash.data ? tash.data.kind : dd.wx; return `<p><b>${esc(tash.line(t_))}</b>${k === "rain" || k === "snow" ? " " + t_(UI["wx_" + k]) : ""}</p>`; };
  let wxT = 0; const wxLook = () => { if(!tash.on || simT - wxT < 600) return; wxT = simT; tash.now().then(d => { if(!dead && d && D && W.wx.kind !== d.kind) W.wx.set(d.kind, false); }); };
  async function dayIntro(){
    if(tash.on) await tash.now(); if(dead) return; const dd = DAYS[S.day]; await fade(async () => { newDay(); for(let k = 0; k < 60 && W.S.stream(car.x, car.z, 60) > 0; k++) if(k % 4 === 3) await new Promise(r => setTimeout(r, 0)); }); drawTop(); running = true; busy = true;
    shotAt([[5.2, 1.7, 4.8], [-4.8, 1.6, 4.6], [-4.6, 1.7, -4.8], [0, 2.4, 7]], [0, .9, 0], 46); cut = true;
    const md = modal(`<div class="yr">${dayName(S.day).toUpperCase()} · ${hhmm(tash.on ? tashkentMin() : dd.h * 60)}</div><h2>${t_(S.day ? UI.shift : UI.first)}</h2><p>${t_(dd.note)}</p>${S.day ? "" : `<p class="how">${esc(aids.how(touch))}</p>`}${wxLine(dd)}<table><tr><td>${t_(UI.goal)}</td><td>${fmt(dd.goal)} ${t_(UI.som)}</td></tr><tr><td>${t_(UI.ordersN)}</td><td>${dd.orders.length}</td></tr><tr><td>${t_(UI.fuelM)}</td><td>${Math.round(S.fuel)} / ${FUEL.tank} ${t_(UI.litre)}</td></tr><tr><td>${t_(METERS[0][1])}</td><td>★ ${S.m.r.toFixed(2)}</td></tr></table><p class="sub">${touch ? t_(UI.tip2) : t_(S.day ? UI.tip2 : UI.tip1)}</p><div class="acts"><button class="mbtn pri" data-v="go">${t_(UI.begin)}</button><button class="mbtn" data-v="help">${t_(UI.rules)}</button></div>`);
    const v = await btnWait(md, "[data-v]"); closeModal(); if(v === "help") await helpModal(); shot = null; cut = true; const hm = homeOf(); if(hm){ me = new P(S.ayol ? "qiz" : "yigit", { x: hm.x, z: hm.z, y: gy(hm.x, hm.z), h: car.h, clip: "tur" }); followMe(); cut = true; await getIn(); } busy = false; cv.focus(); if(!S.day) aids.show();
  }
  async function dayEnd(){
    running = false; dropPeople(); toasts.innerHTML = ""; bub.hidden = true; navEl.hidden = true; setGoal(null); const d = S.day, n = netOf(), dd = DAYS[d], fines = D.fines.reduce((a, f) => a + fineSum(f) / 2, 0), avgR = D.ratings.length ? D.ratings.reduce((a, b) => a + b, 0) / D.ratings.length : 5;
    const res = { day: d, trips: D.trips, more: D.more, moreG: D.moreG, deliv: D.deliv, gross: D.gross, comm: D.comm, fuel: D.fuel, paid: D.paid, fines: D.fines.length, fineSum: fines, tips: D.tips, net: n, goal: dd.goal, r: Math.round(avgR * 10) / 10, kept: D.kept }; S.days[d] = res; S.day++; S.mid = null; save(); const cm = career.day({ clean: !D.fines.length, plan: n >= dd.goal, last: d === 4 }), cx = career.xp - (D.xp0 ?? career.xp), cc = career.chip(); if(grp){ clearInterval(grp.iv); grp.net.me({ n: grp.name, g: Math.round(n), k: D.trips, f: true }).catch(() => {}); }
    const md = modal(`<div class="yr">${t_(UI.dayEnd)} · ${dayName(d).toUpperCase()}</div><h2>${t_(n >= dd.goal && avgR >= 4.5 ? UI.good : n >= dd.goal * .7 ? UI.mid : UI.poor)}</h2><table>
      <tr><td>${t_(UI.trips)}</td><td>${D.trips}${D.deliv ? ` (${t_(UI.deliv).toLowerCase()}: ${D.deliv})` : ""}</td></tr><tr><td>${t_(UI.gross)}</td><td>${fmt(D.gross)}</td></tr>${D.more ? `<tr><td><small>${t_(UI.moreRow).replace("{0}", D.more)}</small></td><td><small>${fmt(D.moreG)}</small></td></tr>` : ""}<tr><td>${t_(UI.comm)} (~${Math.round(COMMISSION * 100)}%)</td><td class="neg">−${fmt(D.comm)}</td></tr><tr><td>${t_(UI.fuelCost)}</td><td class="neg">−${fmt(D.fuel)}</td></tr>
      ${D.fines.map(f => `<tr><td><small>${t_(FINES[f].n)} ${FINES[f].a ? `(${artOf(f)}) ` : ""}· ${t_(UI.half).toLowerCase()}</small></td><td class="neg"><small>−${fmt(fineSum(f) / 2)}</small></td></tr>`).join("")}${D.tips ? `<tr><td>${t_(UI.tips)}</td><td class="pos">+${fmt(D.tips)}</td></tr>` : ""}
      <tr class="t"><td>${t_(UI.net)}</td><td class="${n < 0 ? "neg" : "pos"}">${fmt(n)} ${t_(UI.som)}</td></tr><tr><td>${t_(UI.goal)}</td><td>${fmt(dd.goal)} · ${t_(n >= dd.goal ? UI.goalOk : UI.goalNo)}</td></tr><tr><td>${t_(UI.ratingD)}</td><td>★ ${avgR.toFixed(1)}</td></tr><tr><td>${t_(career.T.dayXp)}</td><td class="pos">+${cx} · ${cc.text}</td></tr>
      ${METERS.map(([k, nm]) => { const c = Math.round((S.m[k] - D.before[k]) * (k === "r" ? 100 : 1)) / (k === "r" ? 100 : 1); return `<tr><td>${t_(nm)}</td><td class="${c < 0 ? "neg" : "pos"}">${k === "r" ? S.m.r.toFixed(2) : Math.round(S.m[k])} (${c < 0 ? "−" : "+"}${Math.abs(c)})</td></tr>`; }).join("")}</table>${cm.map(([a, b]) => `<p class="sub"><b>${esc(a)}</b> · ${esc(b)}</p>`).join("")}${D.kept ? `<p class="sub">${t_(UI.keptT)}</p>` : ""}
      <div class="acts">${grp ? `<button class="mbtn pri" data-v="grp">${t_(GR.res)}</button>` : `<button class="mbtn pri" data-v="go">${t_(UI.next)}</button><button class="mbtn" data-v="exit">${t_(UI.exit)}</button>`}</div>`, "resm");
    const v = await btnWait(md, "[data-v]"); closeModal(); if(grp){ await results({ modal, t_, net: grp.net }); closeModal(); return exit(); } if(v === "exit") return exit(); if(S.day >= DAYS.length) return weekEnd(); dayIntro();
  }
  async function weekEnd(){
    const netSum = S.days.reduce((a, d) => a + d.net, 0), goalSum = S.days.reduce((a, d) => a + (d.goal || DAYS[d.day].goal), 0) || 1, stars = netSum >= goalSum && S.m.r >= 4.75 && S.m.h >= 80 ? 3 : netSum >= goalSum * .7 && S.m.r >= 4.4 && S.m.h >= 55 ? 2 : 1; S.ended = true; save();
    if(opts.onFinish) opts.onFinish({ score: Math.round(Math.max(0, Math.min(1, netSum / goalSum)) * 500 + Math.max(0, Math.min(1, (S.m.r - 3) / 1.9)) * 250 + S.m.h * 2.5), stars });
    const md = modal(`<div class="yr">${t_(UI.week).toUpperCase()}</div><h2>${"★".repeat(stars)}${"☆".repeat(3 - stars)} ${t_(UI.weekT)}</h2><table>${S.days.map(d => `<tr><td>${dayName(d.day)}</td><td class="${d.net < d.goal ? "neg" : "pos"}">${fmt(d.net)} / ${fmt(d.goal)}</td></tr>`).join("")}<tr class="t"><td>${t_(UI.net)}</td><td>${fmt(netSum)} ${t_(UI.som)}</td></tr><tr><td>${t_(UI.trips)}</td><td>${S.days.reduce((a, d) => a + d.trips, 0)}</td></tr><tr><td>${t_(UI.fines)}</td><td>${S.days.reduce((a, d) => a + d.fines, 0)}</td></tr><tr><td><b>${t_(METERS[0][1])}</b></td><td>★ ${S.m.r.toFixed(2)}</td></tr><tr><td><b>${t_(METERS[1][1])}</b></td><td>${Math.round(S.m.h)}</td></tr></table><p>${t_(UI.endText)}</p><div class="acts"><button class="mbtn pri" data-v="new">${t_(UI.fresh)}</button><button class="mbtn" data-v="exit">${t_(UI.exit)}</button></div>`, "resm");
    const v = await btnWait(md, "[data-v]"); closeModal(); if(v === "exit") return exit(); const ay = S.ayol; S = fresh(); S.ayol = ay; save(); dayIntro();
  }
  // the first order of the day waits until the tank is filled

  // small pictures of the driver for the top bar and the choice at the start
  function portrait(type){ const w = 256, y = 420, p = new P(type, { x: car.x, y, z: car.z, h: .28, far: true, clip: "tur", t: .3, sh: false }), c = new THREE.PerspectiveCamera(18.5, 1, .1, 900); p.pose = t => { t.aim("neck", 0, 1, .16, 1); t.aim("Head", 0, 1, .08, 1); }; const hy = p.joint("Head").y; W.setTime(11); c.position.set(car.x + .30, hy + .04, car.z + 1.24); c.lookAt(car.x + .012, hy + .10, car.z); c.updateMatrixWorld(); W.S.env.follow(c); people.update(0, c); W.S.light(car.x, car.z); const s = renderer.getSize(new THREE.Vector2()), r = renderer.getPixelRatio(), au = renderer.shadowMap.autoUpdate; renderer.shadowMap.autoUpdate = false; renderer.setPixelRatio(1); renderer.setSize(w, w, false); renderer.render(scene, c); const u = cv.toDataURL("image/jpeg", .85); p.remove(); renderer.shadowMap.autoUpdate = au; renderer.setPixelRatio(r); renderer.setSize(s.x, s.y, false); lightH = -1; return u; }
  async function setup(){
    W.setTime(11); await warm(renderer, scene, cam, { all: true }); prog(.98); const pm = portrait("yigit"), pf = portrait("qiz"); newDay(); running = true; busy = true; D.gap = 1e9; taxi.update(car, .01, 0); { shotAt([[5.2, 1.6, 5.0], [-4.8, 1.5, 5.0], [0, 2.4, 7]], [0, .9, 0], 44); cut = true; } W.draw(cam, .016, 0, 0); rehearse(renderer, scene, cam); taxi.ready(renderer, scene); prog(1);
    if(opts.test) window.TKG = { wx: k => W.wx.set(k), tash, get W(){ return W; }, end: () => dayEnd(), get grp(){ return grp; }, sim(sec, inp = {}, fps = 30){ Object.assign(keys, inp); for(let k = 0; k < Math.round(sec * fps); k++){ step(1 / fps, simT + 1 / fps); pose(1 / fps, simT); if(people && k % 3 === 0) people.update(3 / fps, cam); } for(const k of Object.keys(inp)) keys[k] = false; if(D && running) navigate(sec); },
      shotNow(all = true){ pose(.016, simT); for(let k = 0; k < 90; k++) updateCam(.05); if(D){ drawHud(); navT = 0; navigate(.01); map.draw(car, { all: true }); drawMap(); } if(all) W.S.fill(cam.position.x, cam.position.z); taxi.gauges({ rpm: car.rpm, kmh: Math.abs(car.u) * 3.6, gear: car.gear, tl: car.tl, tlOn: car.tlOn, limit: D.limit, t: simT }); gT = -1; updateCam(.01); pose(.016, simT); drawWorld(.016, simT); drawWorld(.016, simT); return renderer.info.render; },
      /** puts the car where the current order (or a station) wants it, stopped */
      park(sp){ const t = sp || (D.ret ? D.ret.spot : D.order ? (D.order.st === "pick" ? D.order.from : D.order.to) : nearestStation(car)); car.set(t.cx, t.cz, t.ch, 0); car.u = car.v = car.r = 0; chase.first = true; cut = true; for(let k = 0; k < 40 && W.S.stream(car.x, car.z, 60) > 0; k++); },
      jump(d){ S.day = d; newDay(); running = true; busy = false; shot = null; }, get S(){ return S; }, get D(){ return D; }, offerOf: k => makeOffer(k), get busy(){ return busy; }, get shot(){ return shot; }, get running(){ return running; }, setCam: v => { camMode = v; }, get goal(){ return goal; }, get route(){ return route; }, get talkOpen(){ return !talkEl.hidden; }, get modalOpen(){ return !ov.hidden; },
      car, taxi, W, M, nav, net, traffic, people, keys, act, action, accept, decline, toggleBelt, nextOffer, STATIONS, blink, aids, career, drawTop, get bigMap(){ return bigMap; }, get radar(){ return radar; }, gasNav, fine, rangeKm, START, scene, cam, look, renderer, step, updateCam, drawWorld, riders, walkers, setRun: v => { running = v; }, get simT(){ return simT; }, DATA: { TALK, DAYS, UI } };
    // the pause: P or the top-bar button; keys held at that moment are let go, the frame loop does nothing while paused
    pz = createPause({ tr: t_, touch, onChange: p => { if(p) for(const k in keys) keys[k] = false; } });
    bigMap = createBigMap({ root, M, map, small: mapCv, names, place: metroName, tr: t_, touch, signal: off_.signal, can: () => !!D && running && !dead && ov.hidden && talkEl.hidden && !root.classList.contains("sc"), hold: k => pz.hold(k), back: () => cv.focus(), view: mapView }); view = mainView; frame();
    if(start0.st.gone) return exit(); labels(); drawTop(); drawBelt(); const v = await start0.go([pm, pf], () => { S.ayol = start0.st.ayol; $(".hk-me img").src = S.ayol ? pf : pm; });
    let v2 = v; while(v2 === "xona"){ const g = await lobby({ modal, closeModal, t_, days: DAYS.map(d => t_(d.n)), game: "taksi", local: /[?&]guruh=local/.test(location.search), signal: off_.signal, fast: !!opts.fast }); if(dead) return; if(g){ startGroup(g); break; } start0.back(); v2 = await start0.go([]); }
    closeModal(); if(v2 === "exit") return exit(); const ay = S.ayol; S = v2 === "cont" && can ? Object.assign(fresh(), saved) : fresh(); S.ayol = ay; if(grp) S.day = grp.day; shot = null; save(); dayIntro(); setTimeout(() => { if(!dead) (big && !q.tex ? bigLater(BASE, ["shahar-rasm-k1", "shahar-rasm-k2"]) : Promise.resolve()); }, 9000);
  }
  function exit(){ dead = true; running = false; tash.dispose(); if(grp){ clearInterval(grp.iv); grp.board.remove(); grp.net.close(); } if(pz) pz.stop(); snd.stop(); off_.abort(); ro.disconnect(); try { renderer.dispose(); renderer.forceContextLoss(); } catch(e){} letGo(lampKept()); root.remove(); if(opts.onExit) opts.onExit(); }
  await setup();
  return { exit };
}
if(typeof window !== "undefined") window.TaksiGame = { start };
