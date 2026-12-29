// YPX inspektori: 5 kunlik xizmat, Toshkent markazining haqiqiy ko'chalarida. The player is a road patrol inspector: drives a patrol
// car on the real street map, stops offenders, chases those who flee, deals with crashes, directs a crossing whose lights have failed.
import { letGo } from "./yop.js"; import { lampKept } from "./shchiroq.js";
import CSS from "./style.css";
import UI_CSS from "./tkui.css";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { createWorld, createChase, QUALITY } from "./shdunyo.js";
import { createNav, createMap, latin, metroName } from "./shyol.js";
import { createHome } from "./shuy.js";
import { atHome } from "./shalmash.js";
import { warm, rehearse, createPace, ratioSteps } from "./isit.js";
import { fayl, fayllar, bigNow, bigLater } from "./yukla.js";
import { createStart } from "./boshoyna.js";
import { createPause, PZ, PZL, later } from "./pauza.js";
import { createBigMap, MAP_BUTTON, KXL, tapScreen } from "./shkatta.js";
import { createSound } from "./shovoz.js";
import { createTashkent, TW, tashkentMin } from "./shvaqt.js";
import { createBlink, createAids, createRadar, createLines, limitOf } from "./shradar.js";
import { createMotor } from "./shmotor.js";
import { createSportCar, SPORT } from "./shsport.js";
import { HOME, HUI, FAMILY } from "./ypxhome.js";
import { BHM, FINES, fineSum, METERS, WEEKS, AREAS, CASES, FATHER, CRASH, UI, RULES, SOURCES } from "./ypxdata.js";
import { createMusic } from "./musiqa.js";

// WKEY: nechanchi hafta boshlangani; har yangi hafta keyingi reja bilan (WEEKS), uchinchisidan keyin birinchisiga qaytadi
const WKEY = "kasb-ypx-hafta-v1";
// FKEY: bajarilgan chaqiruvlar soni haftadan haftaga saqlanadi; FAST_N tasidan keyin keyingi smenadan tezkor patrul mashinasi beriladi
const FKEY = "kasb-ypx-tezkor-v1", FAST_N = 20, KEY = "kasb-ypx-v1", LKEY = "bilga-lang", LANGS = ["uz", "ru", "en"];
const BASE = (() => { try { return document.currentScript.src.replace(/[^/]*$/, ""); } catch(e){ return ""; } })();
const fmt = n => Math.round(n).toLocaleString("ru-RU");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c]));
const FLEE_K = 1.3; // the runaway drives this much faster than its own pace in the data (cs.flee, m/s): 80–96 km/h in town
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t, ease = u => u * u * (3 - 2 * u), wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const hhmm = m => String(Math.floor(m / 60) % 24).padStart(2, "0") + ":" + String(Math.floor(m % 60)).padStart(2, "0");
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const NAVY = "#1b2a4a";
const fresh = () => ({ v: 1, w: 0, day: 0, ayol: false, m: { i: 60, x: 65, q: 70, h: 90 }, days: [], bribe: 0, ended: false, fam: 70 });
// which figure plays the driver of a stopped car
const figure = w => w.age === "child" ? "bola" : w.female ? (w.age === "old" ? "opa" : "qiz") : w.age === "old" ? "bobo" : w.age === "young" || w.hat === "cap" ? "yigit" : w.suit ? "biz" : "man";
const CARS = { phone: "cobalt", belt: "vaz", birth: "gentra", docs: "spark", relative: "tracker", teen: "gentra", blogger: "cobalt", bribe: "gentra", drunk: "gentra", clean: "spark", stolen: "cobalt", tint: "tracker", racer: "gentra" };

export async function start(host, opts = {}){
  let li = 0, D = null; try { li = Math.max(0, LANGS.indexOf(localStorage.getItem(LKEY))); } catch(e){}
  if(opts.lang) li = Math.max(0, LANGS.indexOf(opts.lang));
  const coarse = matchMedia("(pointer: coarse)").matches || opts.touch, t_ = a => { const s = Array.isArray(a) ? a[li] : a; return coarse && typeof s === "string" ? s.replace(/ \([A-Z]\)/g, "") : s; }; // the text in the chosen language; without the letters of the keyboard on a phone
  if(!document.getElementById("hk-css")){ const st = document.createElement("style"); st.id = "hk-css"; st.textContent = CSS; document.head.appendChild(st); }
  const off_ = new AbortController(); /* the page's listeners end with the game */
  const root = document.createElement("div"); root.className = "hk tk yp"; root.setAttribute("role", "application");
  root.innerHTML = `
  <canvas class="hk-cv" tabindex="0"></canvas>
  <header class="hk-top">
    <div class="hk-me"><img alt=""><div><b class="yp-ti"></b><span class="tk-date"></span></div></div>
    <div class="hk-ms yp-ms"></div>
    <div class="hk-btns"><button class="hk-b" data-a="siren" aria-pressed="false"></button><button class="hk-b" data-a="body" aria-pressed="false"></button><button class="hk-b" data-a="cam"></button><button class="hk-b" data-a="help"></button><button class="hk-b pz" data-a="pause"></button><button class="hk-b" data-a="exit"></button></div>
  </header>
  <canvas class="tk-map" width="340" height="340"></canvas>${MAP_BUTTON}<div class="yp-str"></div><div class="yp-osm">© OpenStreetMap contributors</div>
  <div class="tk-nav" hidden><b></b><span></span></div>
  <div class="tk-dash"><div class="tk-spd"><b>0</b><small></small></div><div class="tk-lim"><span>60</span></div><div class="tk-rad" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8h3l1.6-2.4h8.8L18 8h3v11H3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="13.2" r="3.4" fill="none" stroke="currentColor" stroke-width="2"/></svg><b></b></div><div class="tk-belt yp-bar"></div></div>
  <section class="tk-phone" aria-live="polite"><div class="tk-ph-h"><b class="yp-r"></b><span class="tk-ph-s"></span></div><div class="tk-ph-b"></div></section>
  <div class="hk-fxs tk-toasts" aria-live="assertive"></div>
  <button class="tk-act" hidden></button>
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
    .yp .tk-phone{width:226px}.yp .tk-ph-b .st{font-size:12.5px}.yp .tk-ph-b{padding:7px 9px;font-size:12px}.yp .tk-nav{left:50%;transform:translateX(-50%);bottom:auto;top:calc(var(--topH,64px) + 6px);max-width:none;white-space:nowrap}.yp .tk-dash{left:50%;transform:translateX(-50%);bottom:10px}.yp .tk-act{bottom:86px;min-height:44px}.yp .tk-toasts{top:calc(var(--topH,64px) + 44px)}.yp-talk{max-height:calc(100% - 20px)}.yp-talk .s{margin:2px 0 7px;font-size:14px}.yp-talk .os{grid-template-columns:repeat(auto-fit,minmax(230px,1fr))}.yp-talk .os button{min-height:40px;font-size:13px}.yp-reg button{min-height:44px}}`;
  root.appendChild(extra);
  const $ = s => root.querySelector(s);
  const cv = $(".hk-cv"), ov = $(".hk-ov"), topEl = $(".hk-top"), msEl = $(".yp-ms"), phone = $(".tk-phone"), phoneB = $(".tk-ph-b"), phoneS = $(".tk-ph-s"), toasts = $(".tk-toasts"), actBtn = $(".tk-act"), mapCv = $(".tk-map"), navEl = $(".tk-nav"), fadeEl = $(".hk-fade"), talkEl = $(".yp-talk");
  const lowPower = window.innerWidth < 760 || /Android|iPhone|iPad/i.test(navigator.userAgent), touch = matchMedia("(pointer: coarse)").matches || opts.touch;
  const label = (uk, kb) => t_(UI[uk]) + (touch || !kb ? "" : " (" + kb + ")");
  const music = createMusic(root, { lang: () => li, touch, signal: off_.signal }); // YouTube musiqasi: panel va yuqoridagi tugma (musiqa.js)
  let pz = null, bigMap = null; // the pause (pauza.js), made when the game starts; the large map (shkatta.js)
  const blink = createBlink({ dash: $(".tk-dash"), spd: $(".tk-spd"), snd: { tick: k => snd && snd.tick(k) }, label: k => t_(UI.blink[k - 1]) }), aids = createAids({ dash: $(".tk-dash"), lim: $(".tk-lim"), snd: { horn: k => snd && snd.horn(k) }, t_, blink, toRoad: () => toRoad(), toast: m => toast(m, "", "ok"), focus: () => cv.focus() }); let radar = null; // povorotnik va antiradar (shradar.js)
  function labels(){
    document.documentElement.lang = LANGS[li]; root.setAttribute("aria-label", t_(UI.title)); $(".yp-ti").textContent = t_(UI.title); $(".yp-r").textContent = t_(UI.radio); $(".tk-spd small").textContent = t_(UI.kmh);
    const b = a => root.querySelector(`.hk-btns [data-a=${a}]`); b("siren").textContent = label("siren", "L"); b("body").textContent = label("body", "K"); b("cam").textContent = label("view", "C"); b("help").textContent = t_(UI.rules); b("pause").textContent = t_(PZL.btn) + (touch ? "" : " (P)"); b("pause").setAttribute("aria-label", t_(PZL.btn)); b("exit").textContent = t_(UI.exit);
    root.querySelectorAll(".tk-touch button").forEach(q => { const n = t_(UI.touch[q.dataset.k]); q.setAttribute("aria-label", n); if(q.dataset.k === "gas" || q.dataset.k === "brake") q.textContent = n; });
    music.labels(); blink.labels(); aids.labels(); if(bigMap) bigMap.labels();
  }
  labels();
  let saved = null; try { saved = JSON.parse(localStorage.getItem(KEY) || "null"); } catch(e){}
  const can = saved && saved.v === 1 && !saved.ended && saved.day < 5 && (saved.day > 0 || !!saved.mid), mid0 = !!(can && saved.mid && saved.mid.d === saved.day); let snd = null;
  const tash = createTashkent({ test: !!opts.test }); tash.now();
  const start0 = createStart({ ov, t_, UI, opts: [{ v: "otw", t: TW.opt, get: () => tash.on, set: v => { tash.on = v; if(v) tash.now(); } }], feat: [UI.f1, UI.f2, UI.f3, UI.f4], load: UI.loadS, skin: "yp", can: can && !mid0 ? saved.day : 0, at: mid0 ? saved.day : null, lang: { get: () => li, set: v => { li = v; try { localStorage.setItem(LKEY, LANGS[li]); } catch(e){} } }, redraw: () => { labels(); if(D) drawTop(); }, wake: () => { if(snd) snd.wake(); }, leave: () => { root.remove(); if(opts.onExit) opts.onExit(); } });
  try { await document.fonts.load("800 40px Rubik"); } catch(e){}
  await new Promise(r => setTimeout(r, 30));
  const setTopH = () => root.style.setProperty("--topH", topEl.offsetHeight + "px"); new ResizeObserver(setTopH).observe(topEl); setTopH();

  // ---------- the city: files come one after another, then the streets round the post are built ----------
  const qName = opts.sifat || (lowPower ? ((navigator.deviceMemory || 4) >= 6 && (navigator.hardwareConcurrency || 4) >= 8 ? "mid" : "low") : (navigator.hardwareConcurrency || 4) >= 6 ? "high" : "mid"), q = { ...QUALITY[qName] }, big = q.tex; q.tex = big && bigNow("ypx.js");
  const prog = v => start0.prog(v), file = f => fayl(BASE, "shahar-" + f), FILES = ["odam", "xarita", "patrul", "mashina", "mashina2", "rasm", "obida", ...(q.tex ? ["rasm-k1", "rasm-k2"] : ["rasm-s"])];
  try { await fayllar(BASE, FILES.map(f => "shahar-" + f), v => prog(v * .75)); if(start0.st.gone) return { exit(){} }; }
  catch(e){ if(start0.st.gone) return { exit(){} }; ov.innerHTML = `<div class="md"><h2>${t_(UI.noFile)}</h2><p class="sub">${esc(e.message)}</p><div class="acts"><button class="mbtn pri">${t_(UI.exit)}</button></div></div>`; ov.querySelector("button").onclick = () => { root.remove(); if(opts.onExit) opts.onExit(); }; return { exit(){} }; }
  const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: qName !== "low", powerPreference: "high-performance", preserveDrawingBuffer: !!opts.keep });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, q.ratio)); renderer.shadowMap.enabled = true; renderer.shadowMap.type = q.hi ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .82;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(58, 1, .25, 6500);
  const bye = () => { try { renderer.dispose(); renderer.forceContextLoss(); } catch(e){} return { exit(){} }; }; // the player left while the city was being built
  const resize = () => { const w = cv.clientWidth, h = cv.clientHeight; if(w && h) renderer.setSize(w, h, false); }; const ro = new ResizeObserver(resize); ro.observe(cv); resize();
  let simT = 0, dead = false, mark = null; // mark: the car the current call is about
  const W = await createWorld({ scene, renderer, q, packs: { map: window.ShXarita, tex: window.ShRasm, patrol: window.ShPatrul }, on: { busStop: () => {} }, fast: { make: createSportCar, spec: SPORT } }); prog(.82); if(start0.st.gone) return bye();
  const M = W.M, traffic = W.traffic, net = traffic.net, car = W.drive, pat = W.patrol, nav = createNav(M), map = createMap(M, mapCv), names = i => (i < 0 ? "" : latin(M.names[i].replace("Srkver", "Skver").replace(/\u200b/g, "").replace(/\s+/g, " ")).replace(/([oOgG])['’ʻ‘`]/g, "$1ʻ").replace(/['’‘`]/g, "ʼ"));
  const o1 = {}, R = Math.random, dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), sin = Math.sin, cos = Math.cos;
  /** a place by road e, s metres along it, off metres to the right for those who go in direction d */
  const by = (e, s, off, d = 1) => { M.at(e, clamp(s, 0, e.len), o1); const dx = o1.dx * d, dz = o1.dz * d; return { x: o1.x - dz * off, z: o1.z + dx * off, h: Math.atan2(dx, dz), e, s, d }; };
  /** from a point with a heading: u metres to the right, f metres ahead */
  const off = (p, u, f) => ({ x: p.x + f * sin(p.h) - u * cos(p.h), z: p.z + f * cos(p.h) + u * sin(p.h) });
  const gy = (x, z, ref = 0) => W.ground(x, z, ref).y;

  // the post: a small cabin at the back of the pavement by the square (the cabin itself is invented). Found by its place on Mustaqillik avenue: the numbers of the streets change when the map is renewed
  const POST = (() => { const n0 = M.near(1687, 1364.3, 60, (v) => !v.inner && !v.cls && !v.prof), e = n0.e, a = by(e, n0.s, e.w / 2 + 5.4), r = by(e, n0.s - 6, e.w / 2 - e.lw / 2), g = new THREE.Group(); g.position.set(a.x, .15, a.z); g.rotation.y = a.h + Math.PI / 2; scene.add(g); W.S.block(a.x, a.z, 6.5); W.S.block(r.x, r.z, 9); W.S.noFence(r.x, r.z, 13);
    const mt = (c, o = {}) => (q.hi ? new THREE.MeshStandardMaterial({ color: c, roughness: .6, envMapIntensity: .8, ...o }) : new THREE.MeshLambertMaterial({ color: c })), add = (w, h, d, x, y, z, m) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; g.add(b); return b; }, white = mt("#eef0ee"), navy = mt(NAVY), glass = mt("#2c4350", { roughness: .08, metalness: .4 }), grey = mt("#8d9496");
    add(5.4, 2.55, 2.1, 0, 1.36, 0, white); add(5.7, .16, 2.5, 0, 2.7, .1, navy); add(5.46, .42, 2.16, 0, .36, 0, navy); add(5.9, .1, 2.6, 0, .05, 0, grey); add(2.7, 1.05, .06, -.95, 1.66, 1.05, glass); add(.9, 2.02, .06, 1.75, 1.12, 1.05, navy); add(.62, .7, .07, 1.75, 1.6, 1.06, glass); add(.05, .9, 1.2, 2.72, 1.7, 0, glass); add(.05, .9, 1.2, -2.72, 1.7, 0, glass); add(.12, .5, .1, 2.2, 2.45, 1.1, grey);
    const cs = document.createElement("canvas"); cs.width = 512; cs.height = 88; const x = cs.getContext("2d"); x.fillStyle = NAVY; x.fillRect(0, 0, 512, 88); x.fillStyle = "#fff"; x.font = "800 62px Rubik,Arial"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("YPX", 256, 48); const st = new THREE.CanvasTexture(cs); st.colorSpace = THREE.SRGBColorSpace; const s = new THREE.Mesh(new THREE.PlaneGeometry(3.3, .56), new THREE.MeshLambertMaterial({ map: st, emissive: "#fff", emissiveMap: st, emissiveIntensity: .25 })); s.position.set(0, 3.06, .95); g.add(s);
    const c = Math.cos(a.h), n = Math.sin(a.h); W.S.solids = [[a.x, a.z, 1.5], [a.x + n * 1.7, a.z + c * 1.7, 1.3], [a.x - n * 1.7, a.z - c * 1.7, 1.3]]; W.addSolids(W.S.solids);
    return { x: a.x, z: a.z, h: a.h, group: g, door: off(a, -2.1, -1.75), front: off(a, -2.6, .6), road: r }; })();
  car.set(POST.road.x, POST.road.z, POST.road.h); W.setTime(9); W.S.start(); prog(.85); await new Promise(r => setTimeout(r, 0));
  for(let k = 0; k < 400 && W.S.stream(car.x, car.z, 120) > 0; k++){ prog(.85 + Math.min(.06, k * .003)); await new Promise(r => setTimeout(r, 0)); if(start0.st.gone) return bye(); }
  await W.addModels({ cars: window.ShMashina, people: window.ShOdam }); prog(.94); if(start0.st.gone) return bye(); const people = W.people, P = people.Odam; pat.setMap(mapCv);
  snd = createSound({ motor: createMotor }); const chase = createChase(M); radar = createRadar({ M, el: $(".tk-rad"), snd, label: () => t_(UI.radar), far: d => `${Math.round(d / 10) * 10} ${t_(UI.metre)}` });

  // a soft light on faces during a conversation in the dark
  const face = new THREE.PointLight("#fff1dc", 0, 9, 1.5); if(q.hi) scene.add(face);
  // markers: a light column on a place, an arrow over a car
  const mk = new THREE.Group(); mk.visible = false; scene.add(mk);
  const beamM = new THREE.MeshBasicMaterial({ color: "#2f8cff", transparent: true, opacity: .26, depthWrite: false, side: THREE.DoubleSide, fog: false }), ringM = new THREE.MeshBasicMaterial({ color: "#2f8cff", transparent: true, opacity: .5, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5 });
  { const b = new THREE.Mesh(new THREE.CylinderGeometry(.7, .7, 30, 18, 1, true), beamM); b.position.y = 15; mk.add(b); const r = new THREE.Mesh(new THREE.RingGeometry(1.7, 2.0, 40), ringM); r.rotation.x = -Math.PI / 2; r.position.y = .05; mk.add(r); }
  const arrow = new THREE.Mesh(new THREE.ConeGeometry(.5, 1.1, 4).rotateX(Math.PI), new THREE.MeshBasicMaterial({ color: "#ff8a1f", fog: false })); arrow.visible = false; scene.add(arrow);
  let goal = null; // { x, z, d } the navigator leads here
  const setGoal = (p, beam = true) => { goal = p; navT = 0; if(!p) route = null; mk.visible = !!p && beam; if(p) mk.position.set(p.x, 0, p.z); };
  let route = null, navT = 0;

  // ---------- state ----------
  const days = () => WEEKS[(S.w || 0) % WEEKS.length];
  /** a new week takes the next plan: the tasks don't repeat for three weeks */
  const newWeek = () => { const f = fresh(); let n = 0; try { n = Number(localStorage.getItem(WKEY)) || 0; } catch(e){} if(opts.hafta) n = Number(opts.hafta) - 1; f.w = ((n % WEEKS.length) + WEEKS.length) % WEEKS.length; try { localStorage.setItem(WKEY, String(f.w + 1)); } catch(e){} return f; };
  let S = fresh();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e){} };
  let F = { n: 0, own: false, met: false }; try { Object.assign(F, JSON.parse(localStorage.getItem(FKEY) || "{}")); } catch(e){} if(opts.tezkor || /tezkor/.test(location.hash)) F.own = true;
  const saveF = () => { try { localStorage.setItem(FKEY, JSON.stringify(F)); } catch(e){} };
  let running = false, camMode = 0, idleT = 0, busy = false, shot = null, warnT = {}, siren = false, me = null; // me: the inspector while he is out of the car
  const keys = {}, tweens = [], extras = []; // extras: how to take away the people and things of the current scene
  const tween = (sec, fn) => new Promise(res => tweens.push({ t: 0, sec: opts.fast ? .01 : sec, fn, res })), wait = sec => tween(sec, () => {});
  const runTweens = dt => { for(let i = tweens.length - 1; i >= 0; i--){ const w = tweens[i]; w.t += dt; const u = Math.min(1, w.t / w.sec); w.fn(u); if(u >= 1){ tweens.splice(i, 1); w.res(); } } };
  const fade = async fn => { fadeEl.classList.add("on"); await wait(.35); await fn(); await wait(.15); fadeEl.classList.remove("on"); };
  // the light follows the clock of the shift
  const hourOf = () => { if(tash.on) return tash.hour(); const d = days()[Math.min(S.day, 4)], h = D ? D.t / 60 : 0; return d.light === "night" ? 21.5 : d.light === "eve" ? Math.min(19.7, 17.9 + h * .6) : Math.min(17, d.h + .6 + h); }; let lightT = 0, lightH = -1;
  const setLight = () => { const h = hourOf(); if(Math.abs(h - lightH) > .02){ lightH = h; W.setTime(h); } };

  // ---------- messages ----------
  function toast(title, text, cls = ""){ const d = document.createElement("div"); d.className = "tk-fine " + cls; d.innerHTML = `<b>${esc(title)}</b>${esc(text || "")}`; toasts.prepend(d); later(() => d.remove(), 4300); while(toasts.children.length > 3) toasts.lastChild.remove(); }
  function warn(id, ti, tx, d){ if(warnT[id] && simT - warnT[id] < 9) return; warnT[id] = simT; toast(t_(UI[ti]), tx ? t_(UI[tx]) : "", "w"); if(d) eff(d); }
  let radioSt = { h: "", s: "" };
  function radio(text, status = "", html = "", hot = false){ phone.classList.toggle("hot", hot); phoneB.innerHTML = `<div class="st">${esc(t_(text))}</div>${html}`; phoneS.textContent = t_(status) || ""; }
  function eff(d){ const out = []; for(const [k, n] of METERS){ let v = d[k]; if(!v) continue; if(v > 0) v = Math.max(1, Math.round(v * .6)); // trust is lost faster than it is won
      S.m[k] = clamp(S.m[k] + v, 0, 100); out.push([t_(n), v]); } drawTop(); return out; }
  const chips = (out, f) => (out.length || f ? `<div class="ch">${f ? `<span class="f">${t_(UI.report)}: ${t_(FINES[f].n)} · ${FINES[f].a.replace(/(\d)q$/, "$1")}-${t_(UI.art)} · ${fmt(fineSum(f))} ${t_(UI.som)}${FINES[f].court ? " · " + t_(UI.court) : ""}</span>` : ""}${out.map(([n, v]) => `<span class="${v < 0 ? "n" : ""}">${n} ${v > 0 ? "+" : "−"}${Math.abs(v)}</span>`).join("")}</div>` : "");
  // one screen of a conversation: resolves with the index of the chosen answer
  function ask(who, text, list, more = ""){
    talkEl.hidden = false; root.classList.add("sc");
    talkEl.innerHTML = `${who ? `<div class="w">${esc(t_(who))}</div>` : ""}<div class="s">${esc(t_(text))}</div>${more}<div class="os">${list.map((o, i) => `<button data-i="${i}"><i>${i + 1}</i><span>${esc(t_(o))}</span></button>`).join("")}</div>`;
    return new Promise(res => { talkEl.querySelectorAll("[data-i]").forEach(b => b.onclick = () => res(+b.dataset.i)); const f = talkEl.querySelector("[data-i]"); if(f && !touch) f.focus({ preventScroll: true }); talkEl.scrollTop = 0; });
  }
  const closeTalk = () => { talkEl.hidden = true; talkEl.innerHTML = ""; root.classList.remove("sc"); };
  const mix = list => list.map((o, i) => [o, i, Math.random()]).sort((a, b) => a[2] - b[2]).map(q => q[0]);

  // ---------- calls ----------
  function newDay(){
    clearScene(); mark = null; traffic.cars.slice().forEach(c => traffic.remove(c)); W.walkers.clear();
    D = { day: S.day, t: 0, k: -1, gap: 7, call: null, phase: "patrol", stops: 0, reps: [], chases: 0, helped: 0, over: false, before: { ...S.m } }; if(S.mid && S.mid.d === S.day) Object.assign(D, S.mid.D);
    S.body = false; setSiren(false); blink.off(); aids.off(); radar.reset(); W.wx.set(tash.on && tash.data ? tash.data.kind : days()[S.day].wx || ""); car.set(POST.road.x, POST.road.z, POST.road.h); chase.first = true; setLight(); traffic.fill(car.x, car.z, car.h); W.walkers.fill(car.x, car.z, car.h);
  }
  function clearScene(){
    for(const f of extras.splice(0)) f(); W.extraCars.length = 0; W.mateAt.on = false; traffic.obst.length = 3; // the first three are the player's own car
    if(mark){ traffic.remove(mark); mark = null; } for(const c of traffic.cars) if(c.frozen && !c.keep) c.frozen = false;
    if(D && D.nd){ D.nd.hold = false; D.nd.over = null; D.nd.dead = false; D.nd = null; } if(D && D.zeb){ D.zeb.hold = false; D.zeb = null; }
    setGoal(null); arrow.visible = false; phone.classList.remove("hot"); face.intensity = 0; lampAt(0, 0, 0);
  }
  function nextCall(){ D.k++; const id = days()[S.day].calls[D.k]; if(!id){ D.over = true; dayEnd(); return; }
    D.call = id; D.hint = D.near = false; D.pullT = 0;
    if(id === "father") return beginFather(); // he comes to the post
    goArea(id); }
  /** the task itself, once the car is in the place it was called to */
  function startCase(id){
    if(CASES[id]) beginStop(id); else if(id === "accident" || id === "accident2") beginCrash(id === "accident" ? "a" : "b"); else if(id.startsWith("crash_")) beginCrash(id.slice(6)); else if(id === "lights") beginLights(); else if(id === "school") beginSchool(); }
  // ---------- where a call comes from: named places all over the map (AREAS), the street from the map itself ----------
  const caseRadio = id => CASES[id] ? CASES[id].radio : id === "accident" ? CRASH.a.radio : id === "accident2" ? CRASH.b.radio : id.startsWith("crash_") ? CRASH[id.slice(6)].radio : id === "lights" ? UI.lights : UI.school;
  const streetAt = (x, z) => { const h = M.near(x, z, 160, e => !e.inner && e.name >= 0); return h ? names(h.e.name) : ""; };
  function pickArea(){
    const last = S.areas || [], c = AREAS.map((a, i) => ({ a, i, d: Math.hypot(a.x - car.x, a.z - car.z) })).filter(o => !last.includes(o.i));
    let l = c.filter(o => o.d > 650 && o.d < 2600); if(!l.length) l = c.filter(o => o.d > 300); if(!l.length) l = c;
    const o = l[Math.floor(R() * l.length)]; S.areas = [o.i, ...last].slice(0, 4); return o.a;
  }
  function goArea(id){
    const A = pickArea(), pl = lanePlace(25, 190, null, 600, A) || lanePlace(25, 420, null, 900, A), p = pl ? pl.p : { x: A.x, z: A.z }, st = streetAt(A.x, A.z);
    D.area = { ...A, street: st }; D.phase = "area"; D.stopAt = { x: p.x, z: p.z, d: pl ? pl.L.d : 0 }; setGoal(D.stopAt);
    const where = [0, 1, 2].map(k => UI.callAt[k].replace("{0}", A.n[k]).replace("{1}", st ? ", " + st : ""));
    radio(where.map((w, k) => w + " " + caseRadio(id)[k]), UI.duty, `<div class="ln"><span>${t_(UI.toGo)}</span><b class="tk-left"></b></div>`, true); snd.beep();
  }
  // after each finished call the day so far is kept: «Davom ettirish» goes on from the next call (the shift starts at the post again)
  const keepDay = () => { const k = {}; for(const n of ["t", "k", "stops", "reps", "chases", "helped", "before"]) k[n] = D[n]; S.mid = { d: S.day, D: k }; save(); };
  function done(){ // back on patrol
    clearScene(); D.phase = "patrol"; D.gap = 6; D.t += 38; keepDay(); radio(UI.wait, UI.patrol); running = true; busy = false; shot = null; closeTalk(); cv.focus();
    F.n++; if(!F.own && F.n >= FAST_N){ F.own = true; toast(t_(UI.fastT), t_(UI.fastX), "ok"); } saveF();
  }
  /** people and things of a scene */
  const person = (type, x, z, h, clip = "tur", o = {}) => { const p = new P(type, { x, z, h, y: gy(x, z), clip, still: clip === "otir" ? "otir" : undefined, ...o }); extras.push(() => p.remove()); return p; };
  const obst = (x, z, r) => { const b = { x, z, r, v: 0, vx: 0, vz: 0 }; traffic.obst.push(b); return b; };
  const thing = (m, x, z, h = 0, r = 0) => { m.position.set(x, gy(x, z), z); m.rotation.y = h; scene.add(m); extras.push(() => scene.remove(m)); if(r) obst(x, z, r); return m; };
  const parkCar = (type, x, z, h, col, o = {}) => { const k = { cobalt: [4.48, 1.74], gentra: [4.52, 1.73], ambu: [5.98, 2.08] }[type], c = { type, x, y: 0, z, h, L: k[0], W: k[1], v: 0, col, spin: 0, steer: 0, plate: Math.floor(R() * 64), ...o }; W.extraCars.push(c); for(const f of [-.3, .3]) obst(x + sin(h) * f * k[0], z + cos(h) * f * k[0], k[1] * .62); return c; };
  const coneG = (() => { const col = (g, c) => { const n = g.attributes.position.count, a = new Float32Array(n * 3), k = new THREE.Color(c); for(let i = 0; i < n; i++) a.set([k.r, k.g, k.b], i * 3); g.setAttribute("color", new THREE.BufferAttribute(a, 3)); return g; }; return mergeGeometries([col(new THREE.CylinderGeometry(.035, .16, .66, 14).translate(0, .36, 0), "#ff5a14"), col(new THREE.CylinderGeometry(.092, .118, .13, 14).translate(0, .36, 0), "#ffffff"), col(new THREE.BoxGeometry(.4, .04, .4).translate(0, .02, 0), "#ff5a14")]); })(), coneM = new THREE.MeshLambertMaterial({ vertexColors: true });
  /** a free place on a lane near the player: ok(L, t, p) may refuse or give points */
  function lanePlace(r0, r1, ok, tries = 420, at = null){
    const o = at || car, l = traffic.near(o.x, o.z, r1 + 60), c = [], fx = sin(car.h), fz = cos(car.h);
    for(let i = 0; i < tries; i++){ const e = l[Math.floor(R() * l.length)]; if(!e || e.cls || e.prof || e.w < 6.8) continue; const d = e.one || R() < .5 ? 1 : -1, n = d > 0 ? e.lf : e.lb; if(!n) continue; const L = net.lane(e, d, Math.floor(R() * n)); if(L.len < 46) continue; const t = 14 + R() * (L.len - 40), p = net.lanePos(L, t, {}), dd = Math.hypot(p.x - o.x, p.z - o.z); if(dd < r0 || dd > r1 || p.x < M.R0[0] + 60 || p.z < M.R0[1] + 60 || p.x > M.R0[2] - 60 || p.z > M.R0[3] - 60) continue;
      const s = ok ? ok(L, t, p) : 0; if(s === false) continue; const a = (p.x - car.x) * fx + (p.z - car.z) * fz; c.push([(a > 0 ? 40 : 0) - Math.abs(dd - (r0 + r1) / 2.4) * .3 + (p.dx * fx + p.dz * fz) * 25 + (s || 0), L, t, p]); }
    c.sort((a, b) => b[0] - a[0]); let best = null; for(const k of c.slice(0, 7)){ const g = nav.plan(car.x, car.z, car.h, k[3].x, k[3].z, k[1].d, car.y), v = (g ? g.len : 1e4) - k[0] * 3; if(!best || v < best[0]) best = [v, k[1], k[2], k[3]]; } return best && { L: best[1], t: best[2], p: best[3] };
  }

  // ---------- a car to stop ----------
  const ahead = (c, l) => { let b = null, s = -1; for(const w of l){ const e = w.e, m = w.d > 0 ? N(e.b) : N(e.a); if(w.turn === "u" && l.length > 1) continue; let v = (w.turn === "s" ? 5 : w.turn === "r" ? 1.8 : 1.4) * (e.cls ? .06 : 1) * Math.min(1.5, e.w / 9) * (.5 + R()); if(m.x < M.R0[0] + 120 || m.z < M.R0[1] + 120 || m.x > M.R0[2] - 120 || m.z > M.R0[3] - 120) v *= .01; if(v > s){ s = v; b = w; } } return b; }, N = i => M.N[i];
  const putMark = (c, pl) => { for(const o of traffic.cars.slice()) if(o !== c && !o.keep && Math.hypot(o.x - pl.p.x, o.z - pl.p.z) < 10) traffic.remove(o); traffic.put(c, pl.L, pl.t, 8); }; // never into another car, also where no free place was found
  function beginStop(id){
    const cs = CASES[id], pl = lanePlace(70, 210, (L, t, p) => (traffic.freeAt(L, t, 11, 13) && traffic.clearOf(p.x, p.z, 8) ? 0 : false)) || lanePlace(40, 330), c = traffic.add(cs.car || CARS[id] || "cobalt", { kind: "mark", keep: true, cs, id, pace: .82, col: cs.col, want: ahead });
    if(pl) putMark(c, pl); if(cs.viol === "red") c.jump = true;
    mark = c; D.phase = "find"; D.tail = 0; D.findT = 0; radio(cs.radio, UI.duty, `<div class="ln"><span>${t_(UI.dist)}</span><b class="tk-left">…</b></div>`); snd.beep();
  }
  function flowStop(dt){
    const c = mark, cs = c.cs, d = dist(c, car), left = phoneB.querySelector(".tk-left"); if(left) left.textContent = Math.round(d) + " " + t_(UI.metre);
    if(!goal) navT = 0; goal = { x: c.x, z: c.z, y: c.y || 0, d: c.seg && c.seg.lane ? c.seg.d : 0 }; mk.visible = false; arrow.visible = true; arrow.position.set(c.x, c.y + 2.75 + sin(simT * 4) * .18, c.z); arrow.rotation.y += dt * 2;
    if(cs.viol === "weave" && !c.seg2 && !c.pull) c.offT = sin(simT * 1.5) * .55;
    if(c.gone || !c.seg){ // it reached the edge of the map: it comes back into play nearer
      const pl = lanePlace(70, 210, (L, t, p) => (traffic.clearOf(p.x, p.z, 8) ? 0 : false)); if(pl){ c.gone = false; putMark(c, pl); } }
    if(D.phase === "find"){
      D.findT += dt;
      if(D.findT > 38 && !D.near && d > 130 && route && route.len > 380){ // it went the wrong way round: the next report about it comes from a nearer street, out of sight
        const fx = sin(car.h), fz = cos(car.h), pl = lanePlace(60, 190, (L, t, p) => { const dx = p.x - car.x, dz = p.z - car.z, m = Math.hypot(dx, dz); return (dx * fx + dz * fz > m * .45 && m < 150) || !traffic.freeAt(L, t, 11, 13) || !traffic.clearOf(p.x, p.z, 8) ? false : 0; }); if(pl){ D.near = true; traffic.put(c, pl.L, pl.t, 8); navT = 0; } } c.pace = (D.findT > 90 ? .4 : D.findT > 45 ? .58 : .82) * (cs.over && D.findT < 30 ? Math.min(1.35, cs.over) : 1); // the longer the search, the slower it goes: nobody should have to circle for minutes
      const back = (car.x - c.x) * sin(c.h) + (car.z - c.z) * cos(c.h);
      if(siren && (d < 17 || (d < 24 && back < 2))) D.tail += dt; else D.tail = Math.max(0, D.tail - dt * .5);
      if(D.tail > 1.1){
        if(cs.flee){ c.kind = "flee"; c.fast = D.fleeV = cs.flee * FLEE_K; D.phase = "chase"; D.chases++; D.prog = 0; D.helpT = -1; D.chT = 0; D.far = 0; D.risk = 0; D.trail = []; D.cop = D.block = null; D.copT = D.blkT = 0; c.want = fleeWant;
          radio(UI.chaseT, UI.chase, `<div class="ln"><span>${t_(UI.dist)}</span><b class="tk-left">…</b></div><div class="bar"><u></u></div><div class="bt"><button class="ok" data-a="backup">${label("help", "").replace(" (R)", touch ? "" : " (R)")}</button><button data-a="quit">${touch ? t_(UI.quit).replace(" (X)", "") : t_(UI.quit)}</button></div>`, true); snd.beep(); }
        else { c.pull = true; c.jump = false; c.pace = .8; D.phase = "pull"; radio(UI.pulling, UI.duty); }
      } else if(d < 55 && !D.hint){ D.hint = true; radio(UI.behind, UI.duty, `<div class="ln"><span>${t_(UI.dist)}</span><b class="tk-left">…</b></div>`); }
    }
    if(D.phase === "chase") chaseFlow(dt, c, d);
    if(D.phase === "pull"){ D.pullT = (D.pullT || 0) + dt; if(D.pullT > 32 && c.v < 1.5 && c.seg.lane) c.parked = true; if(c.parked){ c.frozen = true; D.phase = "walk"; radio(UI.parkB, UI.duty); } }
    // he stands, but the way to him is a long loop (we shot past, or he is on the road next to ours): the game takes us round instead of a drive round the blocks
    if(D.phase === "walk" && !busy){ D.wayT = d > 24 && route && route.len > d + 110 ? (D.wayT || 0) + dt : 0; if(D.wayT > (D.why ? 3.5 : 12)){ D.wayT = -1e9; comeRound(c); } }
  }
  function comeRound(c){ // puts the patrol car behind the stopped one, on the road and clear of the other cars; ordinary cars in the way are taken off while the screen is dark
    const spots = []; for(const u of [0, 3.3, -3.3]) for(const f of [-12, -13.5, -15, -16.5, -18]){ const p = off(c, u, f), n = M.near(p.x, p.z, 14, e => !e.inner); if(!n || Math.abs(n.side) > n.e.w / 2 - .9 || M.inB(p.x, p.z) >= 0) continue; const o = traffic.cars.filter(q => q !== c && Math.hypot(q.x - p.x, q.z - p.z) < 3 + q.L / 2); if(!o.some(q => q.keep || q.cop || q.kind === "bus")) spots.push([o.length * 3 + Math.abs(u) * .2 + Math.abs(f + 13) * .05, p, o]); }
    if(!spots.length) return; const [, p, o] = spots.sort((a, b) => a[0] - b[0])[0]; fade(async () => { if(D.phase !== "walk" || mark !== c) return; for(const q of o) traffic.remove(q); car.set(p.x, p.z, c.h, gy(p.x, p.z, c.y)); chase.first = true; cut = true; navT = 0; toast(t_(D.why ? UI.chase : UI.duty), t_(UI.round), "ok"); });
  }
  // the chase: the runaway drives fast and takes its own turns; close behind it with the siren the bar fills, a second crew joins (sooner if called),
  // and when the bar is full a third crew stands across the road ahead and the runaway has to stop there
  const lkey = (e, d) => e.i * 2 + (d > 0 ? 0 : 1);
  function copWant(c){ return (q, l) => { // a crew takes the same roads as the runaway, then the turn it has already chosen; off its way, the road that leads closest to it
    const P = D.trail.map(x => x.key); if(c.seg && c.seg.lane && c.way) P.push(lkey(c.way.e, c.way.d)); const L = q.seg, i = L ? P.lastIndexOf(lkey(L.e, L.d)) : -1;
    if(i >= 0 && i + 1 < P.length){ const w = l.find(v => lkey(v.e, v.d) === P[i + 1]); if(w) return w; }
    let best = null, bd = 1e9; for(const v of l){ const p = v.e.p, n = p.length, x = v.d > 0 ? p[n - 2] : p[0], z = v.d > 0 ? p[n - 1] : p[1], dd = Math.hypot(x - c.x, z - c.z); if(dd < bd){ bd = dd; best = v; } } return best; }; }
  function fleeWant(q, l){ // the runaway keeps to big roads that go on, mostly straight, and turns back into town near the edge of the map
    const [x0, z0, x1, z1] = M.R0, m = 260, g = l.map(w => { const e = w.e, n = w.d > 0 ? N(e.b) : N(e.a);
      let v = (w.turn === "s" ? 3 : w.turn === "u" ? .03 : 1.2) * (e.cls ? .3 : 1) * ((w.d > 0 ? e.lf : e.lb) >= 2 ? 1.6 : .2); /* two lanes or more: room to overtake */ if(!net.nexts(e, w.d).length) v = 0; if(n.x < x0 + m || n.z < z0 + m || n.x > x1 - m || n.z > z1 - m) v *= .04; return v; });
    let t = g.reduce((a, b) => a + b, 0); if(t <= 0) return null; let r = R() * t; for(let i = 0; i < l.length; i++) if((r -= g[i]) <= 0) return l[i]; return l[0];
  }
  function copCar(){ const q = traffic.add("gentra", { kind: "chase", cop: true, keep: true, col: "#f4f6f8", pace: 1, L: 4.92, W: 1.86, wb: 2.77 }); extras.push(() => traffic.remove(q)); return q; } // the size of the patrol car it is drawn as
  function joinCop(c){ // behind the runaway: on the next lane, on its own lane, or at the end of the road it has just left; never on top of us
    const S = c.seg; if(!S || !S.lane) return null; const tries = [];
    for(const k of [S.k + 1, S.k - 1]) if(k >= 0 && k < S.n) tries.push([net.lane(S.e, S.d, k), c.t - 11]);
    tries.push([S, c.t - 16]); const pv = D.trail[D.trail.length - 2]; if(pv){ const n = pv.d > 0 ? pv.e.lf : pv.e.lb; if(n){ const L = net.lane(pv.e, pv.d, n >> 1); tries.push([L, L.len - 14]); } }
    for(const [L, t] of tries){ if(t < 3 || t > L.len - 2) continue; const p = net.lanePos(L, t, {}); if(Math.hypot(p.x - car.x, p.z - car.z) < 10 || !traffic.freeAt(L, t, 7, 9) || !traffic.clearOf(p.x, p.z, 3)) continue;
      const q = copCar(); traffic.put(q, L, t, Math.max(8, c.v * .9)); q.fast = c.fast * 1.08; q.want = copWant(c); return q; }
    return null;
  }
  function sideCop(c){ // a crew left far behind comes back from a side street into the junction the runaway is heading for, out of our sight
    const S = c.seg; if(!S || !S.lane) return null; const m0 = S.d > 0 ? S.e.b : S.e.a, seen = new Set([m0]), q = [m0], tries = [];
    while(q.length){ const m = q.pop(); for(const i of M.N[m].e){ const f = M.E[i]; if(f.inner){ const b = f.a === m ? f.b : f.a; if(!seen.has(b)){ seen.add(b); q.push(b); } continue; } if(f === S.e) continue;
      for(const g of f.one ? [1] : [1, -1]){ if((g > 0 ? f.b : f.a) !== m) continue; const n = g > 0 ? f.lf : f.lb; for(let k = 0; k < n; k++){ const L = net.lane(f, g, k); if(L.len > 36) tries.push([L, L.len - 30]); } } } }
    for(const [L, t] of tries){ const p = net.lanePos(L, t, {}); if(Math.hypot(p.x - car.x, p.z - car.z) < 70 || !traffic.freeAt(L, t, 7, 9) || !traffic.clearOf(p.x, p.z, 3)) continue;
      const k = copCar(); traffic.put(k, L, t, 9); k.fast = c.fast * 1.15; k.want = copWant(c); return k; }
    return null;
  }
  function blockRoad(c){ // ahead of the runaway, on the road it is about to take, across the lanes
    const S = c.seg; if(!S) return null; let L = null, t = 0;
    if(S.lane && S.len - c.t > 80){ L = S; t = c.t + 62; } else { const B = S.lane ? c.cv && c.cv.B : S.B; if(B && B.lane && B.len > 34){ L = B; t = Math.min(46, B.len - 8); } }
    if(!L) return null; const p = net.lanePos(L, t, {}), by = traffic.cars.filter(o => o !== c && Math.hypot(o.x - p.x, o.z - p.z) < 9); if(by.some(o => o.cop || o.keep)) return null; for(const o of by) traffic.remove(o); /* the other crew is just there: a moment later */
    const q = copCar(); traffic.put(q, L, t, 0); q.frozen = true; q.h += R() < .5 ? 1.15 : -1.15; q.blink = 2; return q;
  }
  function chaseFlow(dt, c, d){
    const help = D.helpT >= 0; D.chT += dt; D.prog = clamp(D.prog + dt * (d < 38 && siren ? .022 : d < 75 ? .012 : d > 120 ? -.03 : 0) * (help ? 1.3 : 1), 0, 1);
    if(help) D.helpT += dt; D.far = d > 230 ? D.far + dt : 0; const u = phoneB.querySelector(".bar u"); if(u) u.style.width = D.prog * 100 + "%";
    if(c.seg && c.seg.lane){ const k = lkey(c.seg.e, c.seg.d), l = D.trail[D.trail.length - 1]; if(!l || l.key !== k){ D.trail.push({ key: k, e: c.seg.e, d: c.seg.d }); if(D.trail.length > 40) D.trail.shift(); } }
    if(schoolNear || W.walkers.list.some(p => p.st === "c" && dist(p, car) < 16)) D.risk = 14; D.risk = Math.max(0, D.risk - dt);
    // he hits somebody: the chase is over
    for(const o of traffic.cars) if(o !== c && !o.cop && Math.abs(o.x - c.x) < 14 && Math.abs(o.z - c.z) < 14 && D.chT > 3 && traffic.touch(c, o, 0, 0)){ o.frozen = true; D.stay = o; snd.crash(.8); caught(c, UI.crashed); eff({ x: -4 }); return; }
    if(!D.cop && (D.prog > .45 || (help && D.helpT > 6)) && (D.copT -= dt) <= 0){ D.copT = 1; const q = joinCop(c); if(q){ D.cop = q; radio(UI.joined, UI.duty); snd.beep(); } }
    if(D.cop && !D.cop.frozen){ const s = dist(D.cop, c); D.cop.fast = c.fast * (s > 80 ? 1.3 : s > 30 ? 1.15 : .98);
      if(s > 150 && dist(D.cop, car) > 90 && (D.reT = (D.reT || 0) - dt) <= 0){ D.reT = 1; const q = sideCop(c); if(q){ traffic.remove(D.cop); D.cop = q; } } } // catches up, then keeps behind it
    D.jam = c.v < 1 && !D.block ? (D.jam || 0) + dt : 0; if(D.jam > 6 && d < 45 && D.chT > 20){ caught(c, UI.jammed); return; } // stuck in traffic with us right behind
    if(D.prog >= 1 && !D.block && (D.blkT -= dt) <= 0){ D.blkT = .5; const q = blockRoad(c); if(q){ D.block = q; radio(UI.ahead, UI.duty); snd.beep(); } }
    if(D.block){ const b = D.block, s = dist(b, c), ahead = (b.x - c.x) * sin(c.h) + (b.z - c.z) * cos(c.h) > 0;
      if(s < 48 && ahead){ c.kind = "chase"; c.fast = Math.max(1.2, (s - 9) * .75); } // he sees the crew across the road and brakes
      if(s < 11 || (c.kind === "chase" && c.v < 1.2 && s < 24)){ caught(c, UI.blocked); return; }
      if(!ahead && s > 30){ traffic.remove(b); D.block = null; D.blkT = 0; c.kind = "flee"; c.fast = D.fleeV; } // slipped past: the crew goes ahead again
    }
    if(D.far > 8 || D.chT > 220) endChase(UI.lost, { x: -1, i: -3 });
  }
  function caught(c, text){
    D.why = text[0]; c.kind = "mark"; c.pull = false; c.frozen = c.parked = true; c.v = 0; c.blink = 2; D.phase = "walk"; if(D.cop){ D.cop.frozen = true; D.cop.v = 0; }
    if(!D.block){ // the second crew stands across the lanes in front of it
      const f = off(c, 0, 7.2), m = W.mateAt; Object.assign(m, { on: true, x: f.x, z: f.z, y: gy(f.x, f.z, c.y), h: c.h + 1.2 }); W.extraCars.push(m); obst(f.x, f.z, 2.3);
      for(const o of traffic.cars.slice()) if(o !== c && !o.keep && Math.hypot(o.x - f.x, o.z - f.z) < 6.5) traffic.remove(o); }
    radio(text, UI.duty); toast(t_(UI.chase), t_(text), "ok"); snd.beep();
  }
  function endChase(text, d){ const out = eff(d); toast(t_(UI.chase), t_(text), out.some(q => q[1] < 0) ? "w" : "ok"); done(); radio(text, UI.duty); }
  function quitChase(){ if(D && D.phase === "chase") endChase(UI.quitR, D.risk > 0 ? { x: 6, i: 2, q: 2 } : { x: 2, i: -2 }); }
  function backup(){ if(D && D.phase === "chase" && D.helpT < 0){ D.helpT = 0; const b = phoneB.querySelector("[data-a=backup]"); if(b){ b.disabled = true; b.textContent = t_(UI.helpOn); } eff({ q: 2 }); snd.beep(); } }

  // ---------- walking and talking ----------
  // the way on foot goes round the cars, never through them
  const boxes = () => [{ x: car.x, z: car.z, h: car.h, L: 4.92, W: 2.0 }, ...W.extraCars, ...traffic.cars.filter(c => dist(c, car) < 45 && c.v < .5)].map(b => ({ ...b, s: sin(b.h), c: cos(b.h), a: b.L / 2 + .38, b: b.W / 2 + .38 }));
  const crosses = (b, x0, z0, x1, z1) => { // does the line go through the box?
    const u0 = (x0 - b.x) * b.s + (z0 - b.z) * b.c, v0 = (x0 - b.x) * b.c - (z0 - b.z) * b.s, u1 = (x1 - b.x) * b.s + (z1 - b.z) * b.c, v1 = (x1 - b.x) * b.c - (z1 - b.z) * b.s; let t0 = 0, t1 = 1; for(const [p, d, m] of [[u0, u1 - u0, b.a - .03], [v0, v1 - v0, b.b - .03]]){ if(Math.abs(d) < 1e-6){ if(Math.abs(p) > m) return false; continue; } let a = (-m - p) / d, c = (m - p) / d; if(a > c) [a, c] = [c, a]; t0 = Math.max(t0, a); t1 = Math.min(t1, c); if(t0 >= t1) return false; } return t1 - t0 > .001; };
  function footPath(x0, z0, x1, z1){
    const B = boxes(), V = [[x0, z0], [x1, z1]]; for(const b of B) for(const [i, j] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]){ const u = i * (b.a + .12), v = j * (b.b + .12), p = [b.x + b.s * u + b.c * v, b.z + b.c * u - b.s * v]; if(!B.some(q => Math.abs((p[0] - q.x) * q.s + (p[1] - q.z) * q.c) < q.a && Math.abs((p[0] - q.x) * q.c - (p[1] - q.z) * q.s) < q.b) && M.inB(...p) < 0) V.push(p); }
    const n = V.length, D0 = Array(n).fill(1e9), Q = Array(n).fill(-1), F = Array(n).fill(false); D0[0] = 0; const free = (i, j) => !B.some(b => crosses(b, ...V[i], ...V[j]) && !((i < 2 || j < 2) && B.length && inside(b, V[i]) !== inside(b, V[j]) && false)), inside = () => false;
    for(;;){ let k = -1; for(let i = 0; i < n; i++) if(!F[i] && D0[i] < 1e9 && (k < 0 || D0[i] < D0[k])) k = i; if(k < 0 || k === 1) break; F[k] = true; for(let j = 0; j < n; j++) if(!F[j]){ const d = D0[k] + Math.hypot(V[k][0] - V[j][0], V[k][1] - V[j][1]); if(d < D0[j] && free(k, j)){ D0[j] = d; Q[j] = k; } } }
    if(Q[1] < 0) return [V[1]]; const r = []; for(let k = 1; k > 0; k = Q[k]) r.unshift(V[k]); return r; }
  async function walkTo(p, x, z, sp = 1.65){ for(const [a, b] of footPath(p.x, p.z, x, z)) await walkLine(p, a, b, sp); p.walk(0); }
  function walkLine(p, x, z, sp){ const x0 = p.x, z0 = p.z, L = Math.hypot(x - x0, z - z0); if(L < .05) return Promise.resolve(); const h1 = Math.atan2(x - x0, z - z0); let last = 0; return tween(L / sp, u => { const m = (u - last) * L; last = u; p.x = lerp(x0, x, u); p.z = lerp(z0, z, u); p.h += wrap(h1 - p.h) * Math.min(1, .06 + m * 2.4); p.y += (gy(p.x, p.z, p.y) - p.y) * .3; p.walk(sp); }); }
  const turnTo = (p, x, z, sec = .35) => { const h0 = p.h, d = wrap(Math.atan2(x - p.x, z - p.z) - h0); return tween(sec, u => { p.h = h0 + d * ease(u); }); };
  // while the inspector is on foot the camera walks behind his shoulder; it never ends up inside a wall or a car
  const foot = { on: false, h: 0 }; let cut = false; // cut: a film cut, so the camera does not fly through his head or the car
  const seatIn = p => { p.clip = "otirm"; p.old = null; p.f = 1; p.x = p.y = p.z = p.h = 0; const j = p.joint("Head"), e = pat.eye.clone().applyMatrix4(pat.group.matrixWorld), dy = -j.y - .11, dz = -j.z - .10; p.h = car.h; p.x = e.x + sin(p.h) * dz - cos(p.h) * j.x; p.z = e.z + cos(p.h) * dz + sin(p.h) * j.x; p.y = e.y + dy; };
  const doorPt = () => { const [x, , z] = car.world(1.62, 0, -.12); return { x, z }; }, side = (a, b, c) => { const [x, y, z] = car.world(a, b, c); return V3(x, y, z); };
  async function getOut(){ busy = true; car.u = car.v = car.r = 0; blink.off(); aids.off(); W.pose(.01, simT); me = new P(S.ayol ? "ypxf" : "ypx", { far: true }); seatIn(me); me.ob = obst(me.x, me.z, .1);
    // first the door opens in full view, then he steps out and straightens up
    setShot(side(4.0, 1.6, 2.5), side(.8, .95, -.1), 46); await wait(.35); await tween(.6, u => pat.setDoor(ease(u))); const a = [me.x, me.y, me.z, me.h], b = doorPt(), y1 = gy(b.x, b.z, car.y), h1 = car.h + Math.PI * .5; me.play("tur", .85); await tween(1.05, u => { const e = ease(u); me.x = lerp(a[0], b.x, e); me.z = lerp(a[2], b.z, e); me.y = lerp(a[1], y1, Math.min(1, e * 1.25)); me.h = a[3] + (h1 - a[3]) * ease(Math.min(1, u * 1.5)); });
    tween(.5, u => pat.setDoor(1 - ease(u))); await wait(.3); foot.on = true; foot.h = me.h; shot = null; cut = true; return me; }
  async function getIn(){ const b = doorPt(); await walkTo(me, b.x, b.z, 2.3); foot.on = false; setShot(side(3.9, 1.55, 2.4), side(.75, .95, -.1), 46); cut = true; me.h = car.h + Math.PI * .5; await tween(.45, u => pat.setDoor(ease(u))); const a = [me.x, me.y, me.z, me.h], k = {}; { const p = me, s = [p.clip, p.old, p.f, p.t]; seatIn(p); Object.assign(k, { x: p.x, y: p.y, z: p.z }); [p.clip, p.old, p.f, p.t] = s; [p.x, p.y, p.z, p.h] = a; } me.play("otirm", .8); await tween(.9, u => { const e = ease(u); me.x = lerp(a[0], k.x, e); me.z = lerp(a[2], k.z, e); me.y = lerp(a[1], k.y, Math.max(0, e * 1.25 - .25)); me.h = a[3] + (car.h - a[3]) * ease(Math.max(0, u * 1.4 - .4)); }); await tween(.45, u => pat.setDoor(1 - ease(u))); offFoot(); busy = false; shot = null; chase.first = true; cut = true; }
  const offFoot = () => { if(me){ const i = traffic.obst.indexOf(me.ob); if(i > 2) traffic.obst.splice(i, 1); me.remove(); me = null; } foot.on = false; pat.setDoor(0); };
  /** some street light on the place of a scene in the evening and at night */
  const lampAt = (x, z, k) => { const L = W.S.lampLight; L.extra = k ? [[x, z, k]] : []; L.dirty = true; pat.dim = k ? .3 : 1; };
  const setShot = (p, l, fov = 42) => { shot = { p, l, lift: 1, fov }; };
  /** a view of a point from somewhere free: the first of the wanted places that is not in a wall, a tree or a car */
  /** lamp posts, traffic lights, signs and bus stops round a place: [x, z, how much room each needs] */
  const POSTS = [["lamp", .45], ["lamp2", .5], ["sigpole", .8], ["sigarm", .8], ["signpole", .65], ["stop", 2.6]];
  const postsNear = (x, z, R = 45) => { const l = [], seen = new Set(); for(const [u, v] of [[0, 0], [R, 0], [-R, 0], [0, R], [0, -R]]){ const t = M.tileAt(x + u, z + v), T = W.S.tiles.get(t); if(seen.has(t) || !T || !T.furn) continue; seen.add(t); for(const [n, r] of POSTS){ const f = T.furn[n]; if(f) for(let i = 0; i < f.length; i += 5) if(Math.abs(f[i] - x) < R && Math.abs(f[i + 1] - z) < R) l.push([f[i], f[i + 1], r]); } } return l; };
  /** the first place of the list from which the scene is really seen: not in a building, no trunk, post, traffic light or car in the way; if every place has something in the way, the one with the least */
  const clearView = (l, list) => { const posts = postsNear(l.x, l.z), a = W.S.trunks.get(M.tileAt(l.x, l.z)) || [], B = boxes();
    const inWay = (x, z, px, pz, r) => { const vx = x - l.x, vz = z - l.z, L = vx * vx + vz * vz || 1, u = clamp(((px - l.x) * vx + (pz - l.z) * vz) / L, 0, 1); return u * Math.sqrt(L) > 1.2 && Math.hypot(l.x + vx * u - px, l.z + vz * u - pz) < r; };
    let best = null, bn = 1e9; for(const [x, y, z] of list){ if(M.inB(x, z) >= 0 || M.wallD(x, z, .5) < .5) continue; let n = 0; for(let i = 0; i < a.length; i += 5) if(inWay(x, z, a[i], a[i + 1], .55)) n += 2; for(const [px, pz, r] of posts) if(inWay(x, z, px, pz, r)) n += Math.hypot(px - x, pz - z) < 3 ? 4 : 1; if(B.some(b => crosses({ ...b, a: b.a - .1, b: b.b - .1 }, x, z, l.x + (x - l.x) * .35, l.z + (z - l.z) * .35))) n += 2; if(n < bn){ bn = n; best = V3(x, y, z); } if(!n) break; }
    return best || V3(...list[0]); };
  const mood = (p, k) => p.play(k === "talk" ? "gap" : k === "angry" ? "jahl" : p.still || "tur", .3);

  async function talk(){
    const c = mark, cs = c.cs; D.phase = "talk"; D.stops++; arrow.visible = false; setGoal(null); c.frozen = true; siren = siren; const w = await getOut();
    // the driver gets out and they talk behind his car (or before it, if there is no room)
    const B = boxes().filter(b => Math.hypot(b.x - c.x, b.z - c.z) > .5), room = f => { const p = off(c, 0, f); return !B.some(b => Math.abs((p.x - b.x) * b.s + (p.z - b.z) * b.c) < b.a + .75 && Math.abs((p.x - b.x) * b.c - (p.z - b.z) * b.s) < b.b + .75); }, back = c.L / 2 + 1.45, f0 = room(-back) ? -back : room(back) ? back : -back, A = off(c, .62, f0), Z = off(c, -.62, f0), mid = off(c, 0, f0);
    await walkTo(w, Z.x, Z.z, 2.5); await turnTo(w, A.x, A.z); const drv = person(figure(cs.who), A.x, A.z, Math.atan2(Z.x - A.x, Z.z - A.z)), ob = obst(mid.x, mid.z, 1.1), sg = f0 < 0 ? -1 : 1, V = (u, f, y) => { const p = off(c, u, f0 + sg * f); return [p.x, y, p.z]; };
    setShot(clearView(mid, [V(1.9, 3.0, 1.62), V(-1.9, 3.0, 1.62), V(3.2, 1.2, 1.6), V(-3.2, 1.2, 1.6), V(.4, 3.6, 1.7)]), V3(mid.x, gy(mid.x, mid.z) + 1.36, mid.z), 40); cut = true; foot.on = false; lampAt(mid.x, mid.z, 1.1); if(W.env.night.value > .2){ face.position.set(shot.p.x, 2.2, shot.p.z); face.intensity = 2.6; }
    if(!cs.flee){
      mood(w, "talk"); const g = await ask(UI.duty, UI.greetQ, [UI.greetA, UI.greetB]);
      mood(w, ""); mood(drv, "talk"); const o = eff(g === 0 ? { i: 3, q: 2 } : { i: -6, q: -5 }); await ask(cs.name === "?" ? "" : cs.name, g === 0 ? UI.greetAr : UI.greetBr, [UI.next], chips(o));
      if(!S.body){ setBody(true); mood(drv, "angry"); const o2 = eff({ q: -7, i: -4 }); await ask(cs.name, UI.noCam, [UI.next], chips(o2)); }
    } else if(!S.body){ setBody(true); eff({ q: -5 }); toast(t_(UI.camOff), "", "w"); }
    let step = cs, res = null, bribe = 0;
    while(step){
      mood(w, ""); mood(drv, step === cs ? "talk" : "angry"); const list = mix(step.opts), k = await ask(cs.name === "?" ? "—" : cs.name, S.ayol && step.sayF ? step.sayF : step.say, list.map(o => o.t), step.base ? `<div class="doc"><b>${t_(UI.papers)}</b>${esc(t_(step.base))}</div>` : "");
      const op = list[k]; res = op; const out = eff(op.d); if(op.f){ D.reps.push(op.f); } if(op.bribe){ bribe = 1; S.bribe++; }
      mood(w, "talk"); mood(drv, (op.d.i || 0) < -3 ? "angry" : ""); await ask("", op.r, [UI.next], chips(out, op.f)); step = op.next ? { ...op.next } : null;
    }
    closeTalk(); mood(w, ""); face.intensity = 0; lampAt(0, 0, 0); drv.remove(); traffic.obst.splice(traffic.obst.indexOf(ob), 1); foot.on = true; foot.h = w.h; shot = null; cut = true;
    if(res.end === "escort") return escort(c);
    if(res.end === "tow") await fade(async () => { offFoot(); busy = false; traffic.remove(c); mark = null; }); else await getIn();
    if(D.stay){ D.stay.frozen = false; D.stay = null; }
    if(bribe) return bribeEnd();
    if(mark){ // it drives away and disappears once far off
      Object.assign(c, { frozen: false, parked: false, pull: false, pullT: undefined, keep: false, jump: false, kind: "car", pace: .9, blink: 1, want: null, fast: 0, wait: 0 }); mark = null; }
    done();
  }

  // ---------- escort to the maternity hospital ----------
  // the maternity hospitals of the map; the escort goes to the nearest one (the call can come from anywhere in the city)
  const WARDS = M.places.filter(p => p.kind === "h" && /tug.?u?ruqxona|родильн|роддом/i.test(p.name)), WARD0 = M.places.find(p => p.kind === "h"); let trail = [];
  async function escort(c){
    await getIn(); const WARD = WARDS.length ? WARDS.reduce((a, b) => (dist(car, a) < dist(car, b) ? a : b)) : WARD0, e = M.E[WARD.e], d = e.one ? 1 : WARD.side, n = d > 0 ? e.lf : e.lb, L = net.lane(e, d, n - 1), sp = by(e, WARD.s, L.u * d, d), g = nav.plan(car.x, car.z, car.h, sp.x, sp.z, d, car.y); D.left = (g ? g.len : dist(car, sp) * 1.4) / 11.5 + 28;
    traffic.detach(c); c.manual = true; c.frozen = false; c.parked = false; c.blink = 2; trail = [{ x: c.x, z: c.z }, { x: car.x, z: car.z }]; D.phase = "escort"; D.ob = obst(c.x, c.z, 1.7); if(!siren) setSiren(true); setGoal({ x: sp.x, z: sp.z, d });
    // the car behind first lets the patrol car go ahead
    if((car.x - c.x) * sin(c.h) + (car.z - c.z) * cos(c.h) < 4) await fade(async () => { const p = off(c, 0, 8.5); car.set(p.x, p.z, c.h, c.y); chase.first = true; });
    trail = [{ x: c.x, z: c.z }, { x: car.x, z: car.z }]; radio(UI.escort, UI.duty, `<div class="ln"><span>${t_(UI.left)}</span><b class="yp-left"></b></div><div class="ln"><span>${t_(UI.toGo)}</span><b class="tk-left"></b></div>`, true); snd.beep();
  }
  function flowEscort(dt){
    // the family's car drives along our own track, 9.6 m behind; it waits for a car in its way, never through it (after a moment such a car, behind our back, is taken off)
    const c = mark, l = trail[trail.length - 1]; if(Math.hypot(car.x - l.x, car.z - l.z) > .6) trail.push({ x: car.x, z: car.z });
    let left = Math.hypot(car.x - trail[trail.length - 1].x, car.z - trail[trail.length - 1].z) - 9.6, px = c.x, pz = c.z; for(const q of trail){ left += Math.hypot(q.x - px, q.z - pz); px = q.x; pz = q.z; }
    let v = left > .02 ? Math.min((c.v || 0) + 7 * dt, Math.max(Math.abs(car.u) * (left > 8 ? 1.35 : 1.1) + 4, left > 8 ? 14 : 0), left / dt) : 0; px = c.x; pz = c.z;
    if(left > 55) v = Math.max(v, (left - 20) / dt); // it fell far behind, out of our sight: it catches up at once, to a free place on the same track
    if(v > .01){ let go = v * dt, k = 0; while(k < trail.length){ const q = trail[k], m = Math.hypot(q.x - px, q.z - pz); if(m > go){ px += (q.x - px) * go / m; pz += (q.z - pz) * go / m; break; } go -= m; px = q.x; pz = q.z; k++; }
      const h = c.h + wrap(Math.atan2(px - c.x, pz - c.z) - c.h) * Math.min(1, dt * 9), by = (x, z, a) => { const q = { x, z, h: a, L: c.L, W: c.W }; return traffic.cars.find(o => o !== c && Math.abs(o.x - x) < 13 && Math.abs(o.z - z) < 13 && Math.abs((o.y || 0) - c.y) < 2.5 && traffic.touch(q, o, 0, 0)); }, b = by(px + sin(h) * .8, pz + cos(h) * .8, h) || by(px, pz, h);
      if(b || Math.hypot(car.x - px, car.z - pz) < 6){ v = 0; if(b && !b.keep && Math.hypot(b.x - c.x, b.z - c.z) < 14 && (D.stuck = (D.stuck || 0) + dt) > (by(c.x, c.z, c.h) ? .1 : 1.6)){ traffic.remove(b); D.stuck = 0; } }
      else { D.stuck = 0; const mv = Math.hypot(px - c.x, pz - c.z); trail.splice(0, Math.min(k, trail.length - 1)); c.h = h; c.x = px; c.z = pz; c.spin += mv / .31; c.y = gy(px, pz, c.y); } }
    c.v = Math.min(v, 40);
    D.ob.x = c.x; D.ob.z = c.z; D.ob.v = c.v; D.ob.vx = sin(c.h); D.ob.vz = cos(c.h); D.left -= dt; const e = phoneB.querySelector(".yp-left"), g = phoneB.querySelector(".tk-left"), d = dist(car, goal);
    if(e) e.textContent = Math.max(0, Math.ceil(D.left)) + " " + t_(UI.sec); if(g) g.textContent = Math.round(route ? route.len : d) + " " + t_(UI.metre);
    if(d < 16 && Math.abs(car.u) < 2 && (left < 6 || (D.arr = (D.arr || 0) + dt) > 5)){ const ok = D.left > 0; eff(ok ? { i: 8, x: 4, q: 2 } : { i: 3 }); D.helped++; toast(t_(UI.duty), t_(ok ? UI.escortOk : UI.escortLate), "ok"); done(); radio(ok ? UI.escortOk : UI.escortLate, UI.duty); }
  }

  // ---------- a crash ----------
  function beginCrash(id){
    const okL = (L, t) => { const e = L.e, s = L.t0 + t, S0 = L.d > 0 ? s : e.len - s; if(L.k !== L.n - 1 || L.len < 80 || t < 32 || L.len - t < 26 || L.n < 2) return false; if((e.stops || []).some(b => Math.abs(b.s - S0) < 26) || (e.zeb || []).some(z => Math.abs(z.s - S0) < 20)) return false; const a = net.lanePos(L, t - 14, {}), b = net.lanePos(L, t + 14, {}); return a.dx * b.dx + a.dz * b.dz > .992 ? 0 : false; };
    const pl = lanePlace(160, 430, okL, 900) || lanePlace(90, 700, okL, 2000) || lanePlace(90, 600), L = pl.L, w = L.e.lw / 2, p0 = net.lanePos(L, pl.t, {}), c = { x: p0.x, z: p0.z, h: Math.atan2(p0.dx, p0.dz) }, at = (u, f) => off(c, u, f); clearRoad(c.x, c.z, 34);
    { const p = at(.25, -2.5); parkCar("cobalt", p.x, p.z, c.h - .05, "#c9ced4", { blink: 2 }); } { const p = at(.05, 2.5); parkCar("gentra", p.x, p.z, c.h - .52, "#8a2a2a", { blink: 2 }); }
    { const g = new THREE.InstancedMesh(new THREE.TetrahedronGeometry(.045), new THREE.MeshLambertMaterial({ color: "#cfe3ec" }), 60), o = new THREE.Object3D(); for(let i = 0; i < 60; i++){ const p = at((R() - .5) * 3.2, (R() - .5) * 3); o.position.set(p.x, .03, p.z); o.rotation.set(R() * 6, R() * 6, 0); o.scale.setScalar(.4 + R() * .9); o.updateMatrix(); g.setMatrixAt(i, o.matrix); } g.frustumCulled = false; scene.add(g); extras.push(() => { scene.remove(g); g.dispose(); }); }
    const hurt = CRASH[id].hurt, face_ = (p, x, z) => { p.h = Math.atan2(x - p.x, z - p.z); }; { const p = at(w + (hurt ? .18 : 1.1), -1.6); D.hurt = person("qiz", p.x, p.z, 0, hurt ? "otir" : "tur"); face_(D.hurt, c.x, c.z); if(hurt){ D.hurt.y += .13 - (D.hurt.joint("Hips").y - D.hurt.y); D.hurt.pose = t => { for(const [q, e] of [["Left", .16], ["Right", -.16]]){ t.aim(q + "UpLeg", e, .42, 1); t.aim(q + "Leg", e * .4, -1, .12); t.foot(q, e); } t.spin("Spine", "x", .16); }; } /* sits on the ground, the knees up */ }
    { const p = at(w + 1.3, 3.0), q = person("man", p.x, p.z, 0, "gap"); face_(q, D.hurt.x, D.hurt.z); } { const p = at(w + 1.9, .9), q = person("bobo", p.x, p.z, 0); face_(q, c.x, c.z); }
    const st = net.lanePos(L, pl.t - 15, {}); D.cr = { id, c, at, w, L, t: pl.t }; D.phase = "go"; D.scene = doCrash; D.stopAt = { x: st.x, z: st.z, h: c.h, d: L.d }; setGoal(D.stopAt); radio(CRASH[id].radio, UI.duty, `<div class="ln"><span>${t_(UI.toGo)}</span><b class="tk-left"></b></div>`, true); snd.beep();
  }
  const clearRoad = (x, z, r) => { for(const c of traffic.cars.slice()) if(!c.keep && Math.hypot(c.x - x, c.z - z) < r){ if(c.lineNo) c.lineNo.n--; traffic.remove(c); } };
  async function doCrash(){
    const C = D.cr, c = C.c, at = C.at, w0 = C.w, qd = CRASH[C.id]; D.phase = "scene"; setGoal(null); for(const f of [-6, -10]){ const p = at(0, f); obst(p.x, p.z, 1.3); } // the closed lane: nobody drives in between the patrol car and the crash
    const w = await getOut(), p1 = at(-1.6, -5.2), l = at(.2, -.6); await walkTo(w, p1.x, p1.z, 2.7); await turnTo(w, c.x, c.z); const V = (u, f, y) => { const p = at(u, f); return [p.x, y, p.z]; };
    lampAt(c.x, c.z, 1.2); setShot(clearView({ x: l.x, z: l.z }, [V(-4.6, -8.2, 3.0), V(-6.2, -3.5, 3.0), V(w0 + 3.4, -8.5, 2.8), V(-4.6, 7.5, 3.0)]), V3(l.x, .85, l.z), 44); cut = true; foot.on = false;
    const rank = { cones: 0, call: 0, aid: 1, photo: 2, clear: 3 }; let rest = qd.hurt ? ["cones", "call", "aid", "photo", "clear"] : ["cones", "photo", "clear"], first = true;
    while(rest.length){
      const list = rest.length === 1 ? rest : mix(rest), k = list[await ask(UI.duty, first ? UI.crashQ : UI.crashN, list.map(s => CRASH.steps[s]))]; first = false;
      const missed = rest.find(s => rank[s] < rank[k]);
      if(missed){ await act1(missed); const out = eff(missed === "call" || missed === "aid" ? { x: -7, i: -5 } : missed === "cones" ? { x: -7 } : { q: -7 }); rest = rest.filter(s => s !== missed); await ask("", CRASH.bad[missed], [UI.next], chips(out)); continue; }
      await act1(k); const out = eff({ cones: { x: 3 }, call: { x: 3, i: 2 }, aid: { i: 4 }, photo: { q: 4 }, clear: { x: 2 } }[k]); rest = rest.filter(s => s !== k); await ask("", CRASH.good[k], [UI.next], chips(out));
    }
    async function act1(k){
      closeTalk(); root.classList.add("sc");
      if(k === "cones") for(let n = 0; n < 6; n++){ const p = at(-w0 + .15 + (n === 0 ? w0 * 1.4 : n === 1 ? w0 * .7 : 0), -13 + n * 3.4); thing(new THREE.Mesh(coneG, coneM), p.x, p.z, 0, .4); await wait(.16); }
      if(k === "call"){ mood(w, "talk"); await wait(1.2); mood(w, ""); const p = at(.2, 10.5); clearRoad(p.x, p.z, 7); parkCar("ambu", p.x, p.z, c.h, "#fff", { siren: true, blink: 2 }); const m = at(w0 + .9, .5), d = person("qiz", m.x, m.z, 0, "tur", { tint: [.8, 1, 1] }); d.h = Math.atan2(D.hurt.x - m.x, D.hurt.z - m.z); }
      if(k === "aid"){ const p = at(w0 - .75, -2.7); await walkTo(w, p.x, p.z, 2.6); await turnTo(w, D.hurt.x, D.hurt.z); mood(w, "talk"); await wait(1.1); mood(w, ""); }
      if(k === "photo"){ const p = at(-1.75, .2); await walkTo(w, p.x, p.z, 2.6); await turnTo(w, c.x, c.z); fadeEl.style.background = "#fff"; fadeEl.classList.add("on"); await wait(.12); fadeEl.classList.remove("on"); await wait(.25); fadeEl.style.background = ""; }
      if(k === "clear") await fade(async () => { for(const f of extras.splice(0)) f(); W.extraCars.length = 0; traffic.obst.length = 3; me.ob = obst(me.x, me.z, .4); });
    }
    closeTalk(); D.helped++; shot = null; foot.on = true; foot.h = w.h; cut = true; await getIn(); toast(t_(UI.duty), t_(UI.crashEnd), "ok"); done();
  }

  // ---------- directing a crossing ----------
  // junctions with lights where two roads really cross
  const CROSS = M.C.filter(c => c.lit && c.two && c.app.length >= 3 && c.r > 6 && c.r < 34 && c.app.every(a => a.e.len > 30) && c.app.filter(a => a.g === 0).length && c.app.filter(a => a.g === 1).length && c.cx > M.R0[0] + 150 && c.cx < M.R0[2] - 150 && c.cz > M.R0[1] + 150 && c.cz < M.R0[3] - 150);
  function beginLights(){
    const c = CROSS.map(j => [Math.abs(Math.hypot(j.cx - car.x, j.cz - car.z) - 380) + (j.app.length > 3 ? 0 : 160) + (j.r > 24 ? 90 : 0) + (j.app.every(a => !a.e.cls) ? 0 : 120), j]).sort((a, b) => a[0] - b[0])[0][1]; D.nd = c; c.dead = true; D.phase = "go"; D.scene = doLights;
    // stop at the kerb just before the crossing, on the side the player comes from
    const s = c.app.map(a => { const L = net.lane(a.e, a.dir, a.lanes - 1), t = Math.max(6, L.stop - 13), p = net.lanePos(L, t, {}), g = nav.plan(car.x, car.z, car.h, p.x, p.z, a.dir, car.y); return { x: p.x, z: p.z, h: Math.atan2(p.dx, p.dz), d: a.dir, a, L, t, len: g ? g.len : 1e5 }; }).filter(p => p.L.len > 24).sort((a, b) => a.len - b.len); D.stopAt = s[0]; setGoal(D.stopAt);
    radio(UI.lights, UI.duty, `<div class="ln"><span>${t_(UI.toGo)}</span><b class="tk-left"></b></div>`, true); snd.beep();
  }
  // the inspector's arms: up = everybody stops; straight out = traffic at his shoulders goes, one forearm beckons now and then
  const arm = { r: V3(-.12, -1, 0), l: V3(.12, -1, 0), rf: V3(-.05, -1, .1), lf: V3(.05, -1, .1), head: 0 }, baton = (() => { const g = new THREE.Group(), w = new THREE.MeshLambertMaterial({ color: "#f4f4f0" }), k = new THREE.MeshLambertMaterial({ color: "#16181b" }); for(let i = 0; i < 6; i++){ const m = new THREE.Mesh(new THREE.CylinderGeometry(.017, .017, .075, 10), i % 2 ? k : w); m.position.y = .05 + i * .075; m.castShadow = true; g.add(m); } g.visible = false; scene.add(g); return g; })();
  function signal(w, sg, dt){
    sg.t += dt; const to = (v, x, y, z, sp = 7) => { v.lerp(tv.set(x, y, z), Math.min(1, dt * sp)); }; if(sg.mode === "up"){ to(arm.r, -.10, 1, .06); to(arm.rf, -.03, 1, .03); to(arm.l, .14, -1, .04); to(arm.lf, .08, -1, .12); arm.head += (0 - arm.head) * Math.min(1, dt * 4); }
    else { const c = sg.t % 5.2, right = c < 2.6, u = c % 2.6, b = sg.t > .9 && u < 1.9 ? Math.pow(sin(u / 1.9 * Math.PI * 2), 2) * 1.7 : 0, br = right ? b : 0, bl = right ? 0 : b; to(arm.r, -1, .02, .06); to(arm.l, 1, .02, .06); to(arm.rf, -cos(br), .05 + sin(br) * .12, sin(br) + .04, 14); to(arm.lf, cos(bl), .05 + sin(bl) * .12, sin(bl) + .04, 14); arm.head += ((right ? -.95 : .95) - arm.head) * Math.min(1, dt * 4); }
  }
  const tv = V3(0, 0, 0), sigPose = t => { t.aim("RightArm", arm.r.x, arm.r.y, arm.r.z); t.aim("RightForeArm", arm.rf.x, arm.rf.y, arm.rf.z); t.aim("RightHand", arm.rf.x, arm.rf.y, arm.rf.z); t.aim("LeftArm", arm.l.x, arm.l.y, arm.l.z); t.aim("LeftForeArm", arm.lf.x, arm.lf.y, arm.lf.z); t.aim("LeftHand", arm.lf.x, arm.lf.y, arm.lf.z); t.spin("Head", "y", arm.head); if(me && me.v < .1) for(const [k, q] of [["Left", .07], ["Right", -.07]]){ t.aim(k + "UpLeg", q, -1, .02, .85); t.aim(k + "Leg", q * .3, -1, -.04, .85); } };
  function holdBaton(){ baton.visible = !!(me && me.pose); if(!baton.visible) return; me.joint("RightHand", tv); baton.position.copy(tv); const f = V3(arm.rf.x, arm.rf.y, arm.rf.z).normalize().applyAxisAngle(V3(0, 1, 0), me.h); baton.position.addScaledVector(f, .05); baton.quaternion.setFromUnitVectors(V3(0, 1, 0), f); }
  /** where the crossing is watched from: a corner between two roads, high enough to see his arms and the queues; every corner is tried nearer and further from the kerb and a little to both sides, because the lights stand exactly at the corners */
  const crossEye = c => { const x = c.cx, z = c.cz, dirs = c.app.map(a => Math.atan2(-a.dx, -a.dz)).sort((a, b) => a - b), corners = dirs.map((a, i) => { const b = i + 1 < dirs.length ? dirs[i + 1] : dirs[0] + Math.PI * 2; return [b - a, (a + b) / 2]; }).filter(k => k[0] > .6).sort((a, b) => b[0] - a[0]).map(k => k[1]);
    return clearView({ x, z }, [[.6, 0], [2.2, 0], [.8, .12], [.8, -.12], [2.4, .16], [2.4, -.16], [3.8, 0], [3.8, .2], [3.8, -.2]].flatMap(([out, da]) => corners.map(a0 => { const a = a0 + da; let r = 8; while(r < 34 && M.onRoad(x + sin(a) * r, z + cos(a) * r, .8)) r += .7; return [x + sin(a) * (r + out), 3.4, z + cos(a) * (r + out)]; }))); };
  async function doLights(){
    const c = D.nd, x = c.cx, z = c.cz, ways = [0, 1].map(g => c.app.filter(a => a.g === g)), axis = ways.map(l => { const a = l[0]; return Math.atan2(a.dx, a.dz); }), street = g => { const n = {}; for(const a of ways[g]) if(a.e.name >= 0) n[a.e.name] = (n[a.e.name] || 0) + 1; const k = Object.keys(n).sort((a, b) => n[b] - n[a])[0]; return k === undefined ? "" : names(+k); }; D.phase = "scene"; setGoal(null); c.hold = true; c.over = null;
    const w = await getOut(), sg = { mode: "up", t: 0 };
    await fade(async () => { const s = D.stopAt, p = net.lanePos(s.L, s.t, {}); car.set(p.x, p.z, Math.atan2(p.dx, p.dz)); w.x = x; w.z = z; w.y = gy(x, z); w.h = axis[0] + Math.PI / 2; w.ob.x = x; w.ob.z = z; w.ob.r = .9; w.pose = sigPose; foot.on = false; pat.setDoor(0);
      // queues on all approaches
      clearRoad(x, z, c.r + 4); for(const a of c.app) for(let k = 0; k < a.lanes; k++) for(let n = 0; n < (q.name === "low" ? 1 : 2); n++){ const L = net.lane(a.e, a.dir, k), t = L.stop - n * 7.4 - 1; if(t < 7 || (a === s.a && Math.abs(L.u - s.L.u) < 1 && Math.abs(t - s.t) < 16) || !traffic.freeAt(L, t, 5.5, 7)) continue; traffic.put(traffic.add(["cobalt", "gentra", "spark", "damas", "tracker", "vaz"][Math.floor(R() * 6)]), L, t, 0); } });
    // C gives the view from above
    const eye = crossEye(c);
    let high = false; const view = () => { const tall = cv.clientWidth < cv.clientHeight; if(high){ const a = Math.atan2(eye.x - x, eye.z - z); setShot(V3(x + sin(a) * 13, tall ? 34 : 24, z + cos(a) * 13), V3(x, 0, z), 52); } else { setShot(eye.clone(), V3(x, 1.15, z), clamp(2 * Math.atan(3.3 / Math.hypot(eye.x - x, eye.z - z)) * 57.3, 20, 46)); shot.lift = .55; } shot.k = 1.5; }; view(); cut = true; D.view = () => { high = !high; view(); };
    lampAt(x, z, 1.5); D.sign = sg; root.classList.add("sc"); talkEl.hidden = false; let T = 60, cur = null, want = null, wt = 0, passed = 0, worst = 0, amb = null, ambW = 0, refill = 2; const last = new Set(), held2 = [0, 0];
    talkEl.innerHTML = `<div class="w">${t_(UI.regT)}</div><div class="yp-st"><span>${t_(UI.left)}: <b class="a"></b></span><span>${t_(UI.passed)}: <b class="b"></b></span><span>${t_(UI.longest)}: <b class="c"></b></span></div><div class="yp-sg"></div><div class="yp-reg">${[0, 1].map(g => `<button data-x="${g}"><span>${esc(street(g) || t_(g ? UI.ew : UI.ns))}</span> <b></b><small></small></button>`).join("")}</div>`;
    const bs = talkEl.querySelectorAll("[data-x]"), sgEl = talkEl.querySelector(".yp-sg"), say = k => { sgEl.textContent = t_(HUI[k]); }; say("sgUp"); if(street(0) === street(1)) bs.forEach((b, g) => { b.querySelector("span").textContent = (street(g) + " " + (g ? "2" : "1")).trim(); });
    const set = g => { g = +g; if(g === want) return; want = g; c.hold = true; c.over = null; wt = 2; sg.mode = "up"; sg.t = 0; say("sgUp"); bs.forEach(b => b.setAttribute("aria-pressed", +b.dataset.x === g));
      // arm up first, then he turns his shoulders to the road that may go
      const h0 = w.h, h1 = axis[g] + Math.PI / 2, d = [wrap(h1 - h0), wrap(h1 + Math.PI - h0)].sort((a, b) => Math.abs(a) - Math.abs(b))[0]; wait(.7).then(() => tween(.9, u => { w.h = h0 + d * ease(u); w.walk(u < 1 ? .5 : 0); })); }; bs.forEach(b => b.onclick = () => set(b.dataset.x)); D.setAxis = set;
    const wayOf = k => c.app.find(a => k.seg && k.seg.lane && a.e === k.seg.e && a.dir === k.seg.d);
    await new Promise(res => { D.tick = dt => {
      T -= dt; if(wt > 0 && (wt -= dt) <= 0){ c.hold = false; c.over = cur = want; sg.mode = "side"; sg.t = 0; say("sgSide"); }
      const n = [0, 0]; for(const k of traffic.cars){ const a = wayOf(k); if(k.seg && !k.seg.lane && k.seg.cl === c){ if(!last.has(k)){ last.add(k); passed++; } } else { last.delete(k); if(a && k.v < .5 && k.seg.len - k.t < 62) n[a.g]++; } } for(const g of [0, 1]) held2[g] = cur === g && !c.hold ? 0 : n[g] ? held2[g] + dt : held2[g]; const mx = Math.max(...held2); worst = Math.max(worst, mx); bs.forEach(b => { b.querySelector("b").textContent = "· " + n[+b.dataset.x]; });
      if((refill -= dt) <= 0 && T > 8){ refill = 2.2; const a = c.app[Math.floor(R() * c.app.length)], L = net.lane(a.e, a.dir, Math.floor(R() * a.lanes)), t = Math.max(8, L.stop - 62); if(L.stop > 30 && traffic.freeAt(L, t, 11, 9)) traffic.put(traffic.add(["cobalt", "gentra", "spark", "damas", "tracker"][Math.floor(R() * 5)]), L, t, 8); }
      if(!amb && T < 36 && cur !== null){ const a = ways[1 - cur].filter(v => v.e.len > 40).sort((p, k) => k.e.len - p.e.len)[0], L = a && net.lane(a.e, a.dir, 0), t = a && Math.max(9, L.stop - 55); if(a && traffic.freeAt(L, t, 10, 8)){ amb = traffic.add("ambu", { kind: "ambu", keep: true, siren: true, pace: 1.1 }); traffic.put(amb, L, t, 9); toast(t_(UI.duty), t_(UI.ambu), "w"); snd.beep(); } }
      if(amb && !amb.okd){ if(amb.v < .4) ambW += dt; if(amb.seg && !amb.seg.lane){ amb.okd = true; const ok = ambW < 8; eff(ok ? { x: 5, i: 3 } : { x: -6 }); if(ok) toast(t_(UI.duty), t_(UI.ambuOk), "ok"); } }
      talkEl.querySelector(".a").textContent = Math.max(0, Math.ceil(T)) + " " + t_(UI.sec); talkEl.querySelector(".b").textContent = passed; talkEl.querySelector(".c").textContent = Math.round(mx) + " " + t_(UI.sec); if(T <= 0){ D.tick = null; res(); }
    }; });
    const ok = worst < 30 && passed >= 8, out = eff(ok ? { x: 6, i: 6, q: 2 } : { x: -3, i: -5 }); D.helped++; D.reg = { passed, worst };
    await ask(UI.duty, ok ? UI.regGood : UI.regBad, [UI.next], chips(out)); closeTalk();
    await fade(async () => { if(amb){ amb.keep = false; amb.kind = "car"; } offFoot(); shot = null; chase.first = true; cut = true; }); D.setAxis = D.view = D.sign = null; done();
  }

  // ---------- children on the way to school ----------
  const schoolFor = (cx, cz) => { let b = null; for(const p of M.places) if(p.kind === "s") for(const z of M.Z){ const d = Math.hypot(z.x - p.x, z.z - p.z), e = M.E[z.e], n = M.N[z.s > e.len / 2 ? e.b : e.a]; if(d > 260 || e.w > 17 || e.prof || z.kind === 2 || (z.kind === 0 && n.c >= 0 && M.C[n.c].lit) || z.s < 22 || e.len - z.s < 22) continue; const v = d + Math.hypot(p.x - cx, p.z - cz) * .35 + (e.cls ? 60 : 0) + (z.kind ? 0 : 40); if(!b || v < b.v) b = { v, z, p, e }; } return b; };
  let SCHOOL = schoolFor(1650, 1400), schoolNear = false; // the school call goes to the school by the place it was called to
  function beginSchool(){
    SCHOOL = schoolFor(car.x, car.z) || SCHOOL; const { z, e } = SCHOOL, i = M.W.length * 2 + z.i * 2, a = M.ends[i], b = M.ends[i + 1], from = Math.hypot(a.x - car.x, a.z - car.z) > Math.hypot(b.x - car.x, b.z - car.z) ? [a, b] : [b, a], dx = (from[1].x - from[0].x), dz = (from[1].z - from[0].z), l = Math.hypot(dx, dz), u = { x: dx / l, z: dz / l }; D.sc = { z, e, a: from[0], b: from[1], u, l, kids: [] }; D.zeb = z;
    for(let k = 0; k < 6; k++){ const s = (k % 2 ? .5 : -.5), f = -.5 - Math.floor(k / 2) * .95, x = from[0].x + u.x * f - u.z * s, y = from[0].z + u.z * f + u.x * s, p = person(k === 5 ? "qiz" : k % 2 ? "qizcha" : "bola", x, y, Math.atan2(u.x, u.z), "tur", { tint: [[1, 1, 1], [.75, .85, 1], [1, .85, .8], [.85, 1, .85], [1, 1, .8], [1, 1, 1]][k], k: .94 + R() * .12 }); p.f0 = f; p.s0 = s; D.sc.kids.push(p); }
    const cand = (e.one ? [1] : [1, -1]).map(d => { const n = d > 0 ? e.lf : e.lb, L = net.lane(e, d, n - 1), t = (d > 0 ? z.s : e.len - z.s) - L.t0 - 14, p = net.lanePos(L, Math.max(5, t), {}), g = nav.plan(car.x, car.z, car.h, p.x, p.z, d, car.y); return { x: p.x, z: p.z, h: Math.atan2(p.dx, p.dz), d, len: g ? g.len : 1e5 }; }).sort((p, k) => p.len - k.len)[0];
    D.phase = "go"; D.scene = doSchool; D.stopAt = cand; setGoal(cand); radio(UI.school, UI.duty, `<div class="ln"><span>${t_(UI.toGo)}</span><b class="tk-left"></b></div>`); snd.beep();
  }
  async function doSchool(){
    const { z, e, a, b, u, l, kids } = D.sc; D.phase = "scene"; setGoal(null); const w = await getOut(), h = D.stopAt.h, mid = { x: z.x, z: z.z, h }, st = off(mid, 0, -2.2); await walkTo(w, st.x, st.z, 2.7); await turnTo(w, st.x - sin(h) * 5, st.z - cos(h) * 5); w.ob.r = .8;
    const V = (r, f, y) => { const p = off(mid, r, f); return [p.x, y, p.z]; }, hw = e.w / 2; setShot(clearView(mid, [V(hw + 2.4, -8.5, 3.0), V(-hw - 2.4, -8.5, 3.0), V(hw + 2.4, 9, 3.0), V(-hw - 2.4, 9, 3.0), V(0, -12, 3.6)]), V3(z.x, .85, z.z), 44); cut = true; foot.on = false;
    root.classList.add("sc"); const danger = () => traffic.cars.some(c => { if(c.v < .8 || Math.abs(c.x - z.x) > 32 || Math.abs(c.z - z.z) > 32) return false; const f = (z.x - c.x) * sin(c.h) + (z.z - c.z) * cos(c.h), s = Math.abs((z.x - c.x) * cos(c.h) - (z.z - c.z) * sin(c.h)); return f > -c.L / 2 - 1 && f < 26 && s < hw + 1.5; });
    await ask(UI.schT, UI.schT, [UI.schStop]); z.hold = true; const sg = { mode: "up", t: 0 }; w.pose = sigPose; D.sign = sg; const t0 = simT; let bad = false;
    talkEl.innerHTML = `<div class="w">${t_(UI.schT)}</div><div class="s"></div><div class="yp-reg"><button>${t_(UI.schGo)}</button></div>`; talkEl.hidden = false;
    await new Promise(res => { talkEl.querySelector("button").onclick = () => { bad = danger(); res(); }; D.tick = () => { talkEl.querySelector(".s").textContent = danger() ? t_(UI.schWait) : ""; }; }); D.tick = null; closeTalk(); root.classList.add("sc");
    if(bad){ const out = eff({ x: -9, i: -4 }); await ask(UI.duty, UI.schBad, [UI.next], chips(out)); closeTalk(); root.classList.add("sc"); await new Promise(res => { D.tick = () => { if(!danger() || simT - t0 > 25){ D.tick = null; res(); } }; }); }
    const far = l + 1.6; await Promise.all(kids.map((p, k) => { const s0 = p.f0, s1 = far + 2.4 - Math.floor(k / 2) * .95, sp = 1.55; return wait(Math.floor(k / 2) * .25).then(() => tween((s1 - s0) / sp, v => { const f = s0 + (s1 - s0) * v; p.x = a.x + u.x * f - u.z * p.s0; p.z = a.z + u.z * f + u.x * p.s0; p.y += (gy(p.x, p.z) - p.y) * .3; p.walk(sp); })).then(() => p.walk(0)); }));
    await turnTo(kids[5], w.x, w.z); mood(kids[5], "talk"); z.hold = false; D.sign = null; w.pose = null; D.helped++;
    if(!bad){ const out = eff({ x: 7, i: 6 }); await ask(UI.duty, UI.schOk, [UI.next], chips(out)); } closeTalk(); shot = null; foot.on = true; foot.h = w.h; cut = true; await getIn(); done();
  }

  // ---------- the father at the post ----------
  function beginFather(){ const p = person("man", POST.front.x, POST.front.z, POST.h + Math.PI / 2); D.fa = p; D.phase = "go"; D.scene = doFather; D.stopAt = { ...POST.road }; setGoal(D.stopAt); radio(FATHER.radio, UI.duty, `<div class="ln"><span>${t_(UI.toGo)}</span><b class="tk-left"></b></div>`); snd.beep(); }
  async function doFather(){
    D.phase = "scene"; setGoal(null); const p = D.fa, w = await getOut(), F = { x: p.x, z: p.z, h: POST.h }, t = off(F, 0, 1.25); await walkTo(w, t.x, t.z, 2.5); await turnTo(w, p.x, p.z); turnTo(p, w.x, w.z); const m = off(F, 0, .62), V = (u, f, y) => { const k = off(F, u, f); return [k.x, y, k.z]; };
    setShot(clearView(m, [V(-3.1, 2.4, 1.7), V(-3.3, .2, 1.7), V(-3.0, -1.6, 1.7)]), V3(m.x, 1.45, m.z), 40); cut = true; foot.on = false; if(W.env.night.value > .2){ face.position.set(shot.p.x, 2.2, shot.p.z); face.intensity = 9; }
    if(!S.body){ setBody(true); eff({ q: -5 }); toast(t_(UI.camOff), "", "w"); }
    mood(p, "talk"); const list = mix(FATHER.opts), op = list[await ask(FATHER.name, FATHER.say, list.map(o => o.t))]; mood(p, op.bribe ? "" : "angry"); mood(w, "talk"); const out = eff(op.d); if(op.bribe) S.bribe++;
    await ask("", op.r, [UI.next], chips(out)); closeTalk(); mood(w, ""); face.intensity = 0; shot = null; foot.on = true; foot.h = w.h; cut = true; await getIn(); if(op.bribe) return bribeEnd(); done();
  }

  // ---------- per-frame flow ----------
  function flow(dt){
    if(D.phase === "patrol"){ if(!D.over && (D.gap -= dt) <= 0) nextCall(); return; }
    if(D.phase === "area"){ const e = phoneB.querySelector(".tk-left"), d = Math.min(route ? route.len : 1e9, dist(car, D.stopAt)); if(e) e.textContent = Math.round(d) + " " + t_(UI.metre); if(d < 230 || dist(car, D.area) < 260){ setGoal(null); startCase(D.call); } return; }
    if(D.phase === "find" || D.phase === "pull" || D.phase === "chase" || D.phase === "walk") return flowStop(dt);
    if(D.phase === "escort") return flowEscort(dt);
    if(D.phase === "go"){ const e = phoneB.querySelector(".tk-left"); if(e) e.textContent = Math.round(route ? route.len : dist(car, D.stopAt)) + " " + t_(UI.metre); }
  }
  // what the main button would do now
  function action(){
    if(!running || busy || !D) return null;
    if(D.phase === "walk" && mark){ const d = dist(mark, car); if(d < 21) return Math.abs(car.u) < .8 ? ["goTalk", talk] : ["stopHere", null]; return null; }
    if(D.phase === "go"){ const d = dist(car, D.stopAt); if(d < 15) return Math.abs(car.u) < .8 ? ["goScene", D.scene] : ["stopHere", null]; }
    return null;
  }
  function act(){ const a = action(); if(a && a[1]) a[1](); }

  // ---------- siren, body camera ----------
  function setSiren(on){ siren = on; pat.siren = on; root.querySelector("[data-a=siren]").setAttribute("aria-pressed", on); }
  function setBody(on){ S.body = on; root.querySelector("[data-a=body]").setAttribute("aria-pressed", on); drawBar(); }
  function drawBar(){ const e = $(".yp-bar"); e.classList.toggle("on", !!S.body); e.textContent = t_(UI.body) + ": " + t_(S.body ? UI.on : UI.off); }

  // ---------- windows ----------
  function modal(html, cls = ""){ ov.hidden = false; ov.innerHTML = `<div class="md ${cls}">${html}</div>`; return ov.firstElementChild; }
  function closeModal(){ ov.hidden = true; ov.innerHTML = ""; cv.focus(); }
  const btnWait = (el, sel) => new Promise(res => { el.querySelectorAll(sel).forEach(b => b.onclick = () => res(b.dataset.v)); const f = el.querySelector(sel); if(f && !opts.fast) f.focus({ preventScroll: true }); });
  async function helpModal(){
    if(!ov.hidden) return; const was = running; running = false;
    const md = modal(`<div class="yr">${t_(UI.rules).toUpperCase()}</div><h2>${t_(UI.title)}</h2>${touch ? "" : `<div class="keys">${UI.keys.map(([k, n]) => `<kbd>${k}</kbd><span>${t_(n)}</span>`).join("")}</div>`}
      <table>${RULES.map(([a, b]) => `<tr><td><b>${t_(a)}</b></td><td style="text-align:left;font-weight:400;white-space:normal">${t_(b)}</td></tr>`).join("")}</table>
      <table><tr><td colspan="2" style="text-align:left"><b>1 BHM = ${fmt(BHM)} ${t_(UI.som)} (2026)</b></td></tr>${Object.keys(FINES).map(k => `<tr><td>${t_(FINES[k].n)} <small>(${FINES[k].a.replace(/(\d)q$/, "$1")})</small></td><td>${fmt(fineSum(k))}</td></tr>`).join("")}</table>
      <p class="src"><b>${t_(UI.source)}:</b> ${SOURCES[li]}</p><div class="acts"><button class="mbtn pri" data-v="ok">${t_(UI.next)}</button></div>`, "pn");
    await btnWait(md, "[data-v]"); closeModal(); running = was;
  }
  let homeTxt = "";
  function drawTop(){
    if(!D) return; const dd = days()[Math.min(S.day, 4)]; $(".tk-date").textContent = homeTxt || `${li === 2 ? "Day " + (S.day + 1) : S.day + 1 + t_(UI.day)} · ${t_(dd.n)}, ${hhmm(tash.on ? tashkentMin() : dd.h * 60 + D.t)}`;
    msEl.innerHTML = METERS.map(([k, n]) => `<div class="hk-m ${S.m[k] < 45 ? "bad" : S.m[k] >= 75 ? "ok" : ""}"><small><span>${t_(n)}</span><b>${Math.round(S.m[k])}</b></small><i><u style="width:${S.m[k]}%"></u></i></div>`).join("");
  }

  // ---------- input ----------
  const kmap = { ArrowUp: "gas", KeyW: "gas", ArrowDown: "brake", KeyS: "brake", ArrowLeft: "left", KeyA: "left", ArrowRight: "right", KeyD: "right", Space: "hand", KeyH: "horn" }, look = { x: 0, y: 0, t: 0 };
  const onKey = e => {
    if(!root.isConnected) return; const down = e.type === "keydown"; if(down) snd.wake();
    if(!talkEl.hidden && down && /^(Digit|Numpad)[1-5]$/.test(e.code)){ const b = talkEl.querySelector(`[data-i="${+e.code.slice(-1) - 1}"]`); if(b) b.click(); return; }
    if(e.code === "KeyC" && down && !e.repeat && D && D.view && ov.hidden){ D.view(); return; }
    if(kmap[e.code]){ if(!down || talkEl.hidden){ keys[kmap[e.code]] = down; if(ov.hidden && talkEl.hidden) e.preventDefault(); } }
    if(!down || e.repeat || !ov.hidden || !talkEl.hidden) return;
    if(e.code === "KeyE") act(); if(e.code === "KeyL") setSiren(!siren); if(e.code === "KeyK") setBody(!S.body); if(e.code === "KeyC") nextCam(); if(e.code === "KeyR") backup(); if(e.code === "KeyX") quitChase(); { const v = Math.abs(car.u) * 3.6; if(e.code === "Slash") aids.hazard(); if(e.code === "KeyF") aids.lights(); if(e.code === "KeyI") aids.cruiseSet(v); if(e.code === "KeyT") aids.road(v); } if(e.code === "Comma" || e.code === "BracketLeft") blink.set(1); if(e.code === "Period" || e.code === "BracketRight") blink.set(2); if(e.code === "KeyN" && bigMap) bigMap.open(); if(e.code === "Escape") helpModal();
  };
  function nextCam(){ if(D && D.view) return D.view(); if(busy || shot) return; camMode = (camMode + 1) % 2; look.x = look.y = 0; chase.first = true; cut = true; }
  // drag to look round (inside the car and outside)
  let drag = null; cv.addEventListener("pointerdown", e => { snd.wake(); drag = [e.clientX, e.clientY]; try { cv.setPointerCapture(e.pointerId); } catch(q){} });
  cv.addEventListener("pointermove", e => { if(!drag || shot || busy) return; const inn = camMode === 1, kx = inn ? .0042 : .0052; look.x = clamp(look.x - (e.clientX - drag[0]) * kx, inn ? -2.5 : -3.1, inn ? 2.5 : 3.1); look.y = clamp(look.y + (e.clientY - drag[1]) * kx * -.7, inn ? -.6 : -.5, inn ? .45 : .7); look.t = 1.8; drag = [e.clientX, e.clientY]; });
  for(const n of ["pointerup", "pointercancel"]) cv.addEventListener(n, () => { drag = null; });
  tapScreen(cv, cam, () => bigMap && pat.inside && !busy && !shot && !me ? pat.screen : null, () => bigMap.open());
  { const on = { signal: off_.signal }; window.addEventListener("keydown", onKey, on); window.addEventListener("keyup", onKey, on); window.addEventListener("blur", () => { for(const k in keys) keys[k] = false; }, on); }
  root.querySelectorAll(".tk-touch button").forEach(b => { const k = b.dataset.k, on = e => { e.preventDefault(); snd.wake(); keys[k] = true; b.classList.add("on"); }, off_ = e => { e.preventDefault(); keys[k] = false; b.classList.remove("on"); }; b.addEventListener("pointerdown", on); for(const n of ["pointerup", "pointercancel", "pointerleave"]) b.addEventListener(n, off_); });
  if(touch) $(".tk-touch").hidden = false;
  root.addEventListener("click", e => { const a = e.target.closest("[data-a]"); if(!a) return; const v = a.dataset.a;
    if(v === "siren" && ov.hidden) setSiren(!siren); if(v === "body" && ov.hidden) setBody(!S.body); if(v === "cam") nextCam(); if(v === "help") helpModal(); if(v === "pause" && pz) pz.toggle(); if(v === "backup") backup(); if(v === "quit") quitChase(); if(v === "exit") exit(); if(a.closest(".hk-top")) a.blur(); });
  actBtn.onclick = act;

  // ---------- driving: what the road, the lights and the others say about it ----------
  let bumpT = 0, hitT = 0, ruleT = 0, here = null, lastApp = null, stuckT = 0; const wig = { x: 0, z: 0, t: 0 }, lines = createLines(M); const held = [];
  function drivingRules(dt){
    const kmh = Math.abs(car.u) * 3.6;
    if(car.hitWall > 1.2) snd.crash(Math.min(1, car.hitWall / 12)); if(car.hitWall > 5 && simT - bumpT > 1.5){ bumpT = simT; chase.shake = Math.min(1, car.hitWall / 12); warn("kerb", "kerb", null, { x: -1 }); }
    if(car.hitWho && car.hit > 1){ const o = car.hitWho; snd.crash(Math.min(1, car.hit / 10)); chase.shake = Math.max(chase.shake, Math.min(1, car.hit / 12)); if(o === mark && D.phase === "chase"){ o.v *= .5; D.prog = Math.min(1, D.prog + .06); } else { o.v = 0; if(o.seg && !o.keep && !o.frozen){ o.frozen = true; held.push([o, simT + 2.5]); } if(car.hit > 3 && simT - hitT > 2){ hitT = simT; warn("hit", "hit", "hitT", { x: -5, i: -2 }); } } }
    for(let i = held.length - 1; i >= 0; i--) if(simT > held[i][1]){ held[i][0].frozen = false; held.splice(i, 1); }
    for(const p of W.walkers.list) if(p.near){ p.near = false; if(kmh > 14) warn("ped", "ped", "pedT", { x: -8, i: -4 }); }
    if((ruleT -= dt) > 0) return; ruleT = .1; here = M.near(car.x, car.z, 28, null, car.y);
    if(here && !here.e.inner){ const e = here.e; D.limit = schoolNear ? 30 : limitOf(e); D.street = e.name; }
    schoolNear = Math.hypot(car.x - SCHOOL.z.x, car.z - SCHOOL.z.z) < 95;
    // a red light passed: he was before the stop line a moment ago and is behind it now
    const ln = lines.step(car, here, simT); lastApp = ln.app;
    if(ln.pass){ const j = ln.pass.c, s = W.S.signals.state(j, ln.pass.g, simT); if(!siren && !j.dead && s.c === "r" && s.left > .4) warn("red", "ownRed", "ownRedT", { q: -4, x: -2 }); }
    if(!siren && kmh > (D.limit || 60) + 20){ D.sp = (D.sp || 0) + .1; if(D.sp > 2.5){ D.sp = 0; warn("sp", "ownSp", "ownRedT", { q: -2 }); } } else D.sp = 0;
    // stuck somewhere off the road: put back on the nearest lane
    if((keys.gas || keys.brake) && Math.abs(car.u) < .35) stuckT += .1; else stuckT = Math.max(0, stuckT - .3); if(stuckT > 5.5){ stuckT = 0; toRoad(); }
    // to and fro in a yard between walls, pedals pressed, but he gets nowhere: that is stuck too
    const off = !here || Math.abs(here.side) > here.e.w / 2 + 1.2; if(!off || Math.hypot(car.x - wig.x, car.z - wig.z) > 4){ wig.x = car.x; wig.z = car.z; wig.t = 0; } else if((keys.gas || keys.brake) && (wig.t += .1) > 9){ wig.t = 0; toRoad(); }
  }
  function toRoad(){ const n = M.near(car.x, car.z, 160, e => !e.inner && !e.prof && e.len > 30); if(!n) return; M.at(n.e, n.s, o1); const d = n.e.one ? 1 : o1.dx * sin(car.h) + o1.dz * cos(car.h) >= 0 ? 1 : -1, k = d > 0 ? n.e.lf : n.e.lb, L = net.lane(n.e, d, k - 1), t0 = clamp((d > 0 ? n.s : n.e.len - n.s) - L.t0, 4, L.len - 4); let best = t0; for(const q of [0, 8, -8, 16, -16, 24]){ const t = clamp(t0 + q, 3, L.len - 3); if(traffic.freeAt(L, t, 7, 7)){ best = t; break; } } const p = net.lanePos(L, best, {}); fade(async () => { car.set(p.x, p.z, Math.atan2(p.dx, p.dz), p.y); chase.first = true; cut = true; }); }

  // ---------- navigation and what is on the screen ----------
  function navigate(dt){
    navT -= dt; if(goal && navT <= 0){ navT = mark ? .8 : 1.1; const g = nav.plan(car.x, car.z, car.h, goal.x, goal.z, goal.d || 0, car.y, goal.y ?? null) || nav.plan(car.x, car.z, car.h, goal.x, goal.z, 0, car.y, goal.y ?? null); route = g || { p: [car.x, car.z, goal.x, goal.z], len: dist(car, goal), turns: [] }; route.at = { x: car.x, z: car.z }; }
    if(!goal || !route){ navEl.hidden = true; return; } const gone = Math.hypot(car.x - route.at.x, car.z - route.at.z), n = route.turns.find(q => q.d > gone + 2 && (q.k !== "n" || q.d > 60)), left = Math.max(0, Math.round((n ? n.d : route.len) - gone)); navEl.hidden = false;
    navEl.querySelector("b").textContent = !n ? "◎" : { s: "↑", n: "↑", r: "↱", l: "↰", u: "↶" }[n.k]; navEl.querySelector("span").textContent = !n ? `${left} ${t_(UI.nav.a)} ${t_(UI.nav.e)}` : `${left} ${t_(UI.nav.a)} ${n.k === "u" ? t_(UI.nav.u) : t_(UI.nav[n.k === "n" ? "s" : n.k])}${n.name >= 0 ? ": " + names(n.name) : ""}`;
  }
  let hudT = 0, mapT = 0; const north = ["Sh", "С", "N"], strEl = $(".yp-str");
  function drawMap(){
    const dots = []; for(const c of traffic.cars) if(c !== mark && dist(c, car) < 210) dots.push(c.cop ? { x: c.x, z: c.z, c: "#4f86e0", r: 5 } : { x: c.x, z: c.z, c: "#7e8d99", r: 3 }); radar.dots(car, dots); dots.push({ x: POST.x, z: POST.z, c: "#4f86e0", r: 6 }); if(W.mateAt.on) dots.push({ x: W.mateAt.x, z: W.mateAt.z, c: "#4f86e0", r: 6 });
    map.draw(car, { route: goal && route ? route.p : null, col: D.phase === "chase" ? "#ff5a4a" : "#3b9bff", goal, goalCol: mark ? "#ff8a1f" : "#2f8cff", pulse: mark ? sin(simT * 6) : 0, dots, north: north[li], zoom: 1 + Math.min(.55, Math.abs(car.u) * .02) });
  }
  /** what the large map shows (shkatta.js): the call and the way to it, cameras, the post and the partner's car */
  function mapView(){
    const st = phoneB.querySelector(".st"), way = goal && route ? route : null, n = goal ? M.near(goal.x, goal.z, 70, e => !e.inner && e.name >= 0) : null, at = n ? names(n.e.name) : "", len = way ? Math.max(0, way.len - (way.at ? Math.hypot(car.x - way.at.x, car.z - way.at.z) : 0)) : 0, col = D.phase === "chase" ? "#ff5a4a" : "#3b9bff";
    return { x: car.x, z: car.z, h: car.h, title: st && st.textContent || t_(KXL.title), sub: way ? `${at ? at + ": " : ""}${len < 1000 ? Math.round(len / 10) * 10 + " " + t_(UI.metre) : (len / 1000).toFixed(1).replace(".", li === 2 ? "." : ",") + " " + t_(KXL.km)}` : D.street >= 0 ? names(D.street) : "", route: way, col, goal: goal ? { x: goal.x, z: goal.z, name: at } : null, goalCol: mark ? "#ff8a1f" : "#2f8cff",
      cams: M.C.filter(c => c.lit).map(c => ({ x: c.cx, z: c.cz })), marks: [{ x: POST.x, z: POST.z, c: "#4f86e0" }, ...(W.mateAt.on ? [{ x: W.mateAt.x, z: W.mateAt.z, c: "#4f86e0" }] : [])], legend: [{ c: "#4f86e0", name: t_(UI.post) }] };
  }
  function drawHud(){ const kmh = Math.abs(car.u) * 3.6, lim = D.limit || 60; $(".tk-spd b").textContent = Math.round(kmh); $(".tk-spd").classList.toggle("over", kmh > lim + 5 && !siren); $(".tk-lim span").textContent = lim; const s = D.street >= 0 ? names(D.street) : ""; if(strEl.textContent !== s) strEl.textContent = s; const a = action(); actBtn.hidden = !a; if(a){ const q = t_(UI[a[0]]); actBtn.textContent = touch ? q.replace(" (E)", "") : q; actBtn.disabled = !a[1]; actBtn.style.opacity = a[1] ? 1 : .8; } drawTop(); }

  // ---------- camera ----------
  const camPos = V3(0, 5, 0), camLook = V3(0, 1, 0), tq = V3(0, 0, 0); let orbit = 0, lift = 0, fovNow = 58, gT = 0;
  const wallAt = (x, z) => M.inB(x, z) >= 0 || M.wallD(x, z, .4) < .4, carAt = (x, z) => boxes().some(b => Math.abs((x - b.x) * b.s + (z - b.z) * b.c) < b.a + .1 && Math.abs((x - b.x) * b.c - (z - b.z) * b.s) < b.b + .1);
  function updateCam(dt){
    const moving = Math.abs(car.u) > .5 || keys.gas || keys.brake; idleT = moving ? 0 : idleT + dt; let p, l, k = 0, fov = 58, up = null; const inside = camMode === 1 && !busy && !shot, tall = cv.clientWidth < cv.clientHeight;
    if(inside !== pat.inside){ pat.inside_(inside); root.classList.toggle("cb", inside); cut = true; W.pose(0, simT); } root.classList.toggle("ft", busy);
    if(look.t > 0) look.t -= dt; else { const f = Math.exp(-dt * 2.6); look.x *= f; look.y *= f; }
    if(foot.on && me && !shot){ // over the shoulder, a little to the side; the heading is followed smoothly
      foot.h += wrap(me.h - foot.h) * (1 - Math.exp(-dt * 3.0)); const hx = sin(foot.h), hz = cos(foot.h); let back = 2.7, u = 1.72; const at = b => [me.x - hx * b - hz * .62, me.z - hz * b + hx * .62]; while(back > 1.1 && wallAt(...at(back))) back -= .3; if(carAt(...at(back))) u = 2.4; const [px, pz] = at(back); p = V3(px, me.y + u, pz); l = V3(me.x + hx * 1.8, me.y + 1.22, me.z + hz * 1.8); k = 3.6; fov = 52; }
    else if(shot){ p = shot.p; l = shot.l; k = shot.k || 2.6; fov = shot.fov || 44; }
    else if(inside){ // the driver's eyes: the head leans a little into the turn, the mouse or a finger looks round
      const g = pat.group.matrixWorld, e = pat.eye, ly = look.x + car.steer * .55, lx = clamp(-car.lat * .006, -.04, .04) + (Math.abs(look.x) > 1.2 ? Math.sign(look.x) * .07 : 0); p = tq.set(e.x + lx, e.y + car.bump * .012 + sin(simT * 11) * Math.min(.0035, Math.abs(car.u) * .00018), e.z - car.lon * .004).applyMatrix4(g).clone(); const a = car.h + ly, pit = -.175 + look.y - car.pitch * .6; l = V3(p.x + sin(a) * cos(pit), p.y + sin(pit), p.z + cos(a) * cos(pit)); up = V3(-sin(car.roll * .5) * cos(a), 1, sin(car.roll * .5) * sin(a)); fov = 64 + Math.min(6, Math.abs(car.u) * .16); k = 0; }
    else if(idleT > 5 && D && D.phase === "patrol" && !look.t && running){ orbit += dt * .16; const a = car.h + 2.2 + sin(orbit) * .5; p = V3(car.x + sin(a) * 6.6, car.y + 1.7, car.z + cos(a) * 6.6); if(wallAt(p.x, p.z)) p.set(car.x - sin(car.h) * 7, car.y + 2.4, car.z - cos(car.h) * 7); l = V3(car.x, car.y + .85, car.z); k = 1.5; fov = 46; chase.first = true; }
    else { orbit = 0; const f = chase.first; chase.update(car, dt, look.x, look.y); p = chase.p; l = chase.l; fov = chase.fov; k = f && !cut ? 3 : 0; }
    if(k && !cut && camPos.distanceTo(p) < 70){ camPos.lerp(p, 1 - Math.exp(-dt * k)); camLook.lerp(l, 1 - Math.exp(-dt * k * 1.4)); } else { camPos.copy(p); camLook.copy(l); } const jump = cut; cut = false;
    if(inside && (gT -= dt) <= 0){ gT = .05; pat.gauges({ rpm: car.rpm, kmh: Math.abs(car.u) * 3.6, gear: car.gear, tl: car.tl, tlOn: car.tlOn, rev: car.u < -.3, limit: D && D.limit || 60, siren, t: simT, unit: t_(UI.kmh) }); }
    cam.position.copy(camPos); if(up) cam.up.copy(up); else cam.up.set(0, 1, 0); cam.lookAt(camLook); if(opts.test && window.YPG && window.YPG.camAt){ const [a, b, f] = window.YPG.camAt; cam.position.set(...a); cam.lookAt(...b); if(f) fov = f; }
    const w = cv.clientWidth, h = cv.clientHeight, near = inside ? .05 : .25; if(w && h){ const as = w / h; fov = fov * (as < 1 ? (shot ? 1.46 : 1.28) : 1); fovNow = jump || Math.abs(cam.aspect - as) > .001 ? fov : fovNow + (fov - fovNow) * Math.min(1, dt * 5); cam.aspect = as; cam.fov = fovNow; cam.near = near; }
    const ph = shot && !talkEl.hidden ? Math.min(talkEl.offsetHeight, h * .62) * .46 * (shot.lift ?? 1) : 0; lift = jump ? ph : lift + (ph - lift) * Math.min(1, dt * 6); if(lift > 1 && w && h) cam.setViewOffset(w, h, 0, lift, w, h); else if(cam.view && cam.view.enabled) cam.clearViewOffset(); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    W.focus = inside ? null : foot.on && me && !shot ? [me.x, me.y + 1.1, me.z, .9] : shot ? [camLook.x, camLook.y, camLook.z, 1.2] : [car.x, car.y + .8, car.z, 1.75]; // trees and posts do not hide him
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
    if(running){ simT += dt; const inp = busy ? null : { gas: keys.gas ? 1 : 0, brake: keys.brake ? 1 : 0, steer: (keys.left ? 1 : 0) - (keys.right ? 1 : 0), hand: keys.hand ? 1 : 0 };
      if(me && me.ob){ me.ob.x = me.x; me.ob.z = me.z; me.ob.r = foot.on || shot ? .5 : .1; } aids.apply(inp, Math.abs(car.u) * 3.6); W.step(dt, simT, inp); aids.tick(dt, car, keys.horn && !busy); blink.tick(dt, car); radar.update(dt, car, Math.abs(car.u) * 3.6, D.limit || 60, lastApp, busy || siren || !ov.hidden || !!foot.on); if(!busy){ drivingRules(dt); flow(dt); D.t += dt / 9; } if(D.tick) D.tick(dt); if(D.sign && me) signal(me, D.sign, dt); }
    snd.drive({ rpm: car.rpm, thr: car.thr, v: Math.abs(car.u), skid: running && !busy ? car.skid : 0, on: running && !dead && ov.hidden, inside: pat.inside, rain: running && !dead && ov.hidden ? W.wx.rain : 0, sport: W.fast, shifted: car.shifted, red: SPORT.red, siren: siren && running && !busy && ov.hidden, wail: D.phase === "chase" }, dt);
  }
  let view = null, clockT = performance.now(), frameN = 0;
  function drawWorld(dt, t){ const f = cam.getWorldDirection(tq); W.draw(cam, dt, t, simT); W.S.light(cam.position.x, cam.position.z, f.x, f.z); if(W.cars) holdBaton(); pat.mirror(renderer, scene, dt); renderer.render(scene, cam); music.follow(pat.screen, cam, cv, pat.inside && !me); }
  const mainView = { render(dt, t){ if(dead || (opts.test && window.YPG && window.YPG.mute)) return; step(dt, t); W.pose(dt, t); updateCam(dt); if(D){ if((hudT -= dt) <= 0){ hudT = .12; drawHud(); } navigate(dt); if((mapT -= dt) <= 0 && !busy){ mapT = lowPower ? .12 : .05; drawMap(); } if(mk.visible) mk.children[1].scale.setScalar(1 + sin(t * 3) * .06); } tuneQuality(); drawWorld(dt, t); } };
  function frame(){ if(dead) return; requestAnimationFrame(frame); const n = performance.now(); raw = (n - clockT) / 1000; const dt = Math.min(.05, raw); clockT = n; if(PZ.on) return; frameN++; if(view) view.render(dt, n / 1000); }

  // ---------- days ----------
  const dayName = d => (d = Math.min(d, 4), `${li === 2 ? "Day " + (d + 1) : d + 1 + t_(UI.day)} · ${t_(days()[d].n)}`);
  /** the weather line of the day window: the plan's, or Tashkent's now (with its advice for rain and snow) */
  const wxLine = dd => { if(!tash.on) return dd.wx ? `<p><b>${t_(UI["wx_" + dd.wx])}</b></p>` : ""; const k = tash.data ? tash.data.kind : dd.wx; return `<p><b>${esc(tash.line(t_))}</b>${k === "rain" || k === "snow" ? " " + t_(UI["wx_" + k]) : ""}</p>`; };
  let wxT = 0; const wxLook = () => { if(!tash.on || simT - wxT < 600) return; wxT = simT; tash.now().then(d => { if(!dead && d && D && W.wx.kind !== d.kind) W.wx.set(d.kind, false); }); };
  async function dayIntro(){
    if(tash.on) await tash.now(); if(dead) return; const dd = days()[S.day], first = F.own && !F.met; await fade(async () => { W.useCar(F.own ? "fast" : "std"); newDay(); for(let k = 0; k < 60 && W.S.stream(car.x, car.z, 60) > 0; k++) if(k % 4 === 3) await new Promise(r => setTimeout(r, 0)); }); drawTop(); setBody(false); radio(UI.wait, UI.patrol); W.pose(.01, simT);
    offFoot(); me = new P(S.ayol ? "ypxf" : "ypx", { x: POST.door.x, z: POST.door.z, y: .15, h: POST.h + Math.PI / 2, far: true }); me.ob = obst(me.x, me.z, .3); busy = true; running = true;
    { const F = { x: POST.x, z: POST.z, h: POST.h }, a = off(F, -7.2, 7.5), b = off(F, -1.4, -.6); setShot(clearView(b, [[a.x, 2.3, a.z], ...[[-8.5, 3], [-7, -7.5], [-9.5, 0]].map(([u, f]) => { const p = off(F, u, f); return [p.x, 2.3, p.z]; })]), V3(b.x, 1.35, b.z), 50); cut = true; }
    const md = modal(`<div class="yr">${dayName(S.day).toUpperCase()} · ${hhmm(tash.on ? tashkentMin() : dd.h * 60)}</div><h2>${t_(S.day ? UI.shift : UI.first)}</h2><p>${t_(dd.note)}</p>${S.day ? "" : `<p class="how">${esc(aids.how(touch))}</p>`}${wxLine(dd)}${first ? `<p><b>${t_(UI.fastT)}.</b> ${t_(UI.fastDay)}</p>` : ""}<table><tr><td>${t_(UI.callsN)}</td><td>${dd.calls.length}</td></tr>${METERS.map(([k, n]) => `<tr><td>${t_(n)}</td><td>${Math.round(S.m[k])}</td></tr>`).join("")}</table><p class="sub">${touch ? t_(S.day ? UI.tip2 : UI.tip1).replace(" (K)", "") : t_(S.day ? UI.tip2 : UI.tip1)}</p><div class="acts"><button class="mbtn pri" data-v="go">${t_(UI.begin)}</button><button class="mbtn" data-v="help">${t_(UI.rules)}</button></div>`);
    let v = await btnWait(md, "[data-v]"); closeModal(); if(first){ F.met = true; saveF(); } if(v === "help") await helpModal();
    // out of the post, round the car, in at the driver's door
    const w = me; shot = null; cut = true; foot.on = true; foot.h = w.h; await getIn(); cv.focus(); if(!S.day) aids.show();
  }
  async function dayEnd(){
    running = false; setSiren(false); homeReady().catch(() => {}); const d = S.day, sum = D.reps.reduce((a, f) => a + fineSum(f), 0), now = METERS.map(([k]) => S.m[k]), avg = now.reduce((a, b) => a + b, 0) / 4, diff = METERS.reduce((a, [k]) => a + S.m[k] - D.before[k], 0);
    const res = { day: d, stops: D.stops, reps: D.reps.length, sum, chases: D.chases, helped: D.helped, avg: Math.round(avg), diff: Math.round(diff) }; S.days[d] = res; const before = D.before; S.day++; S.mid = null; save();
    const md = modal(`<div class="yr">${t_(UI.dayEnd)} · ${dayName(d).toUpperCase()}</div><h2>${t_(diff > 8 || (avg >= 82 && diff > -12) ? UI.good : diff > -12 ? UI.mid : UI.poor)}</h2><table>
      <tr><td>${t_(UI.stops)}</td><td>${D.stops}</td></tr><tr><td>${t_(UI.reps)}</td><td>${D.reps.length}</td></tr>${D.reps.map(f => `<tr><td><small>${t_(FINES[f].n)} (${FINES[f].a.replace(/(\d)q$/, "$1")})${FINES[f].court ? " · " + t_(UI.court) : ""}</small></td><td><small>${fmt(fineSum(f))}</small></td></tr>`).join("")}<tr><td>${t_(UI.sum)}</td><td>${fmt(sum)} ${t_(UI.som)}</td></tr><tr><td>${t_(UI.chases)}</td><td>${D.chases}</td></tr><tr><td>${t_(UI.helped)}</td><td>${D.helped}</td></tr>
      ${METERS.map(([k, n]) => { const c = Math.round(S.m[k] - before[k]); return `<tr><td>${t_(n)}</td><td class="${c < 0 ? "neg" : "pos"}">${Math.round(S.m[k])} (${c < 0 ? "−" : "+"}${Math.abs(c)})</td></tr>`; }).join("")}</table>
      <div class="acts"><button class="mbtn pri" data-v="go">${t_(HUI.goHome)}</button><button class="mbtn" data-v="exit">${t_(UI.exit)}</button></div>`, "resm");
    const v = await btnWait(md, "[data-v]"); closeModal(); if(v === "exit") return exit(); await homeEvening(d); if(S.day >= days().length) return weekEnd(); dayIntro();
  }
  // ---------- the evening at home ----------
  let Hm = null, HmP = null; const homeReady = () => HmP || (HmP = file("uy").then(() => { const m = people.data.men; m.uyda ||= atHome(m, "ypx", "man"); m.uydaf ||= atHome(m, "ypxf", "qiz"); return createHome(renderer, cv, window.ShUy, people.data, { lowPower }); }).then(async h => { await h.warm(); Hm = h; }).catch(e => { HmP = null; throw e; }));
  async function homeEvening(d){
    const E = HOME[d]; if(!E) return; busy = true; setSiren(false); fadeEl.classList.add("on"); await wait(.35); root.classList.add("hm"); offFoot();
    try { await homeReady(); } catch(e){ console.warn(e); root.classList.remove("hm"); busy = false; fadeEl.classList.remove("on"); return; } Hm.clear(); const expo = renderer.toneMappingExposure; renderer.toneMappingExposure = 1; homeTxt = `${dayName(d)} · ${t_(E.night ? HUI.night : HUI.home)}`; drawTop();
    const F = k => FAMILY[k === "wife" && S.ayol ? "husband" : k]; for(const k of E.who) Hm.setActor(k, k === "wife" && S.ayol ? "husband" : k, F(k).seat);
    const fast = () => (opts.test && window.YPG && window.YPG.mute ? 4 : 1); view = { render(dt, t){ if(dead) return; runTweens(dt * fast()); Hm.setBottomInset(talkEl.hidden ? 0 : Math.min(talkEl.offsetHeight, cv.clientHeight * .5) * .5); Hm.render(dt * fast(), t); } }; Hm.shot("wide", null, .01); await wait(.2); fadeEl.classList.remove("on");
    // he comes in through the door, the uniform and the cap already off, and sits down with them
    await Hm.enter("me", S.ayol ? "uydaf" : "uyda", "hokim"); Hm.lookAll("me"); await wait(.5);
    const say = async (k, text, list, more, how) => { Hm.lookAll(k); Hm.shot("who", k, .9); Hm.talk(k, true, how); later(() => { if(Hm) Hm.talk(k, false); }, 3200); return ask(F(k).n, text, list, more); };
    for(const st of E.steps){
      const list = mix(st.opts), op = list[await say(st.who, S.ayol && st.sayF ? st.sayF : st.say, list.map(o => o.t))], { o = 0, ...rest } = op.d, out = eff(rest); if(o){ S.fam = clamp((S.fam ?? 70) + o, 0, 100); out.unshift([t_(HUI.fam), o]); }
      await say(op.who, op.r, [UI.next], chips(out), o < -1 ? "sad" : "");
    }
    closeTalk(); Hm.lookAll("me"); Hm.shot("wide", null, 1.2); await wait(1.4); fadeEl.classList.add("on"); await wait(.4); save();
    view = mainView; homeTxt = ""; root.classList.remove("hm"); renderer.toneMappingExposure = expo; busy = false; setTimeout(() => fadeEl.classList.remove("on"), 250);
  }
  async function weekEnd(){
    const avg = METERS.reduce((a, [k]) => a + S.m[k], 0) / 4, stars = avg >= 85 && Math.min(...METERS.map(([k]) => S.m[k])) >= 70 ? 3 : avg >= 62 ? 2 : 1; S.ended = true; save(); if(opts.onFinish) opts.onFinish({ score: Math.round(avg * 10), stars });
    const md = modal(`<div class="yr">${t_(UI.week).toUpperCase()}</div><h2>${"★".repeat(stars)}${"☆".repeat(3 - stars)} ${t_(UI.weekT)}</h2><table>${S.days.map(d => `<tr><td>${dayName(d.day)}</td><td class="${d.diff < 0 ? "neg" : "pos"}">${d.diff < 0 ? "−" : "+"}${Math.abs(d.diff)}</td></tr>`).join("")}${METERS.map(([k, n]) => `<tr><td><b>${t_(n)}</b></td><td>${Math.round(S.m[k])}</td></tr>`).join("")}<tr><td><b>${t_(HUI.fam)}</b></td><td>${Math.round(S.fam ?? 70)}</td></tr><tr><td>${t_(UI.helped)}</td><td>${S.days.reduce((a, d) => a + d.helped, 0)}</td></tr></table><p>${t_(UI.endText)}</p><div class="acts"><button class="mbtn pri" data-v="new">${t_(UI.fresh)}</button><button class="mbtn" data-v="exit">${t_(UI.exit)}</button></div>`, "resm");
    const v = await btnWait(md, "[data-v]"); closeModal(); if(v === "exit") return exit(); const ay = S.ayol; S = newWeek(); S.ayol = ay; save(); dayIntro();
  }
  async function bribeEnd(){
    running = false; closeTalk(); S.ended = true; save(); if(opts.onFinish) opts.onFinish({ score: 0, stars: 0 });
    const md = modal(`<div class="yr">${dayName(S.day).toUpperCase()}</div><h2>${t_(UI.endBribe)}</h2><p>${t_(UI.endBribeT)}</p><div class="acts"><button class="mbtn pri" data-v="new">${t_(UI.fresh)}</button><button class="mbtn" data-v="exit">${t_(UI.exit)}</button></div>`, "resm");
    const v = await btnWait(md, "[data-v]"); closeModal(); if(v === "exit") return exit(); const ay = S.ayol; S = newWeek(); S.ayol = ay; save(); dayIntro();
  }

  // small pictures of the inspector for the top bar and the choice at the start
  function portrait(type){ const w = 256, y = 420, p = new P(type, { x: car.x, y, z: car.z, h: .28, far: true, clip: "tur", t: .3, sh: false }), c = new THREE.PerspectiveCamera(18.5, 1, .1, 900), a = cam.aspect; p.pose = t => { t.aim("neck", 0, 1, .16, 1); t.aim("Head", 0, 1, type === "ypxf" ? .05 : .10, 1); }; const hy = p.joint("Head").y; W.setTime(11); c.position.set(car.x + .30, hy + .04, car.z + 1.24); c.lookAt(car.x + .012, hy + .10, car.z); c.updateMatrixWorld(); W.S.env.follow(c); people.update(0, c); W.S.light(car.x, car.z); const s = renderer.getSize(new THREE.Vector2()), r = renderer.getPixelRatio(), au = renderer.shadowMap.autoUpdate; renderer.shadowMap.autoUpdate = false; renderer.setPixelRatio(1); renderer.setSize(w, w, false); renderer.render(scene, c); const u = cv.toDataURL("image/jpeg", .85); p.remove(); renderer.shadowMap.autoUpdate = au; renderer.setPixelRatio(r); renderer.setSize(s.x, s.y, false); lightH = -1; void a; return u; }
  async function setup(){
    W.setTime(11); await warm(renderer, scene, cam, { all: true }); prog(.98); const pm = portrait("ypx"), pf = portrait("ypxf"); newDay(); running = true; busy = true; D.gap = 1e9; W.pose(.01, 0); { const a = side(4.6, 1.5, 5.2); setShot(a, side(0, .9, 0), 44); cut = true; } W.draw(cam, .016, 0, 0); rehearse(renderer, scene, cam); pat.ready(renderer, scene); radio(UI.wait, UI.patrol); prog(1);
    if(opts.test) window.YPG = { wx: k => W.wx.set(k), get wxKind(){ return W.wx.kind; }, tash, blink, aids, get bigMap(){ return bigMap; }, get radar(){ return radar; }, sim(sec, inp = {}, fps = 30){ Object.assign(keys, inp); for(let k = 0; k < Math.round(sec * fps); k++){ step(1 / fps, simT + 1 / fps); if(people && k % 3 === 0) people.update(3 / fps, cam); } for(const k of Object.keys(inp)) keys[k] = false; if(D && running) navigate(sec); },
      shotNow(all = true){ W.pose(.016, simT); for(let k = 0; k < 90; k++) updateCam(.05); if(D){ drawHud(); navT = 0; navigate(.01); map.draw(car, { all: true }); drawMap(); } if(all) W.S.fill(cam.position.x, cam.position.z); pat.gauges({ rpm: car.rpm, kmh: Math.abs(car.u) * 3.6, gear: car.gear, tl: car.tl, tlOn: car.tlOn, limit: D.limit, siren, t: simT }); gT = -1; updateCam(.01); W.pose(.016, simT); drawWorld(.016, simT); drawWorld(.016, simT); return renderer.info.render; },
      jump(d, k){ S.day = d; newDay(); D.k = k - 1; D.gap = 0; S.body = true; busy = false; shot = null; offFoot(); running = true; }, get S(){ return S; }, get F(){ return F; }, finish: done, get D(){ return D; }, get mark(){ return mark; }, get busy(){ return busy; }, get me(){ return me; }, get shot(){ return shot; }, get siren(){ return siren; }, DATA: { CASES, FATHER, HOME, CRASH, UI }, get running(){ return running; }, homeEvening, setCam: v => { camMode = v; }, get goal(){ return goal; }, get route(){ return route; }, car, W, M, nav, net, traffic, people, keys, act, action, setSiren, setBody, nextCall, scene, cam, look, renderer, POST, get SCHOOL(){ return SCHOOL; }, CROSS, crossEye, postsNear, clearView, WARDS, chase, step, updateCam, drawWorld, setRun: v => { running = v; }, get simT(){ return simT; } };
    // the pause: P or the top-bar button; keys held at that moment are let go, the frame loop does nothing while paused
    pz = createPause({ tr: t_, touch, onChange: p => { if(p) for(const k in keys) keys[k] = false; } });
    bigMap = createBigMap({ root, M, map, small: mapCv, names, place: metroName, tr: t_, touch, signal: off_.signal, can: () => !!D && running && !dead && ov.hidden && talkEl.hidden && !["sc", "ft", "hm"].some(k => root.classList.contains(k)), hold: k => pz.hold(k), back: () => cv.focus(), view: mapView }); view = mainView; frame();
    if(start0.st.gone) return exit(); labels(); drawTop(); drawBar(); const v = await start0.go([pm, pf], () => { S.ayol = start0.st.ayol; $(".hk-me img").src = S.ayol ? pf : pm; });
    closeModal(); if(v === "exit") return exit(); const ay = S.ayol; S = v === "cont" && can ? Object.assign(fresh(), saved) : newWeek(); S.ayol = ay; shot = null; save(); dayIntro(); setTimeout(() => { if(!dead) (big && !q.tex ? bigLater(BASE, ["shahar-rasm-k1", "shahar-rasm-k2"]) : Promise.resolve()).then(() => file("uy")).catch(() => {}); }, 9000);
  }
  function exit(){ dead = true; running = false; tash.dispose(); if(pz) pz.stop(); snd.stop(); off_.abort(); ro.disconnect(); try { renderer.dispose(); renderer.forceContextLoss(); } catch(e){} letGo(lampKept()); root.remove(); if(opts.onExit) opts.onExit(); }
  await setup();
  return { exit };
}
if(typeof window !== "undefined") window.YpxGame = { start };
