// Taksi haydovchisi: 5 kun. The player drives a taxi in a Tashkent-like city for a working week: passengers and food
// deliveries from an app, real tariffs, fuel prices and traffic fines, cameras at crossings, filling stations.
import CSS from "./style.css";
import { createStage } from "./vstage.js";
import { THREE, mat, cyl } from "./tkkit.js";
import { buildCity, createTraffic, createPeds, lightOf, X, NB, P, RW, HW, HALF, CURB } from "./tkcity.js";
import { createCar, DRIVERS } from "./tkcar.js";
import { personSpec, makePerson, animPerson } from "./people.js";
import { BHM, FINES, fineSum, TARIFF, COMMISSION, FUEL, K, MIN, SHIFT, DAYS, NAMES_M, NAMES_F, HELLO, RUSH, BRIBE, THANKS, UPSET, FOOD, RULES } from "./tkdata.js";

const KEY = "kasb-taksi-v1";
const fmt = n => Math.round(n).toLocaleString("ru-RU");
const km = m => (m * K / 1000).toFixed(1).replace(".", ",");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c]));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const hhmm = mins => { const h = Math.floor(mins / 60) % 24, m = Math.floor(mins % 60); return String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0"); };
const r100 = n => Math.round(n / 100) * 100;

function fresh(){ return { v: 1, day: 0, ayol: false, petrol: 5, cng: 1.5, pp: 12500, cp: 5800, rating: 4.86, rn: 30, belt: false, days: [], ended: false }; }

export async function start(host, opts = {}){
  if(!document.getElementById("hk-css")){ const st = document.createElement("style"); st.id = "hk-css"; st.textContent = CSS; document.head.appendChild(st); }
  const root = document.createElement("div"); root.className = "hk tk"; root.setAttribute("role", "application"); root.setAttribute("aria-label", "Taksi haydovchisi: 5 kun");
  root.innerHTML = `
  <canvas class="hk-cv" tabindex="0" aria-label="Shahar ko'chalari va taksi mashinasining 3D ko'rinishi"></canvas>
  <header class="hk-top">
    <div class="hk-me"><img alt=""><div><b>Taksi haydovchisi</b><span class="tk-date">Yuklanmoqda…</span></div></div>
    <div class="hk-ms tk-ms"></div>
    <div class="hk-btns"><button class="hk-b" data-a="belt" aria-pressed="false">Kamar (B)</button><button class="hk-b" data-a="cam">Kamera (C)</button><button class="hk-b" data-a="help">Qoidalar</button><button class="hk-b" data-a="exit">Chiqish</button></div>
  </header>
  <canvas class="tk-map" width="340" height="340" aria-label="Shahar xaritasi"></canvas>
  <div class="tk-nav" hidden><b></b><span></span></div>
  <div class="tk-dash">
    <div class="tk-spd"><b>0</b><small>km/soat</small></div>
    <div class="tk-lim" title="Tezlik chegarasi"><span>60</span></div>
    <div class="tk-fuel"><div><small>Benzin</small><i><u></u></i><em></em></div><div><small>Metan</small><i><u></u></i><em></em></div></div>
    <div class="tk-belt" title="Xavfsizlik kamari">Kamar</div>
  </div>
  <section class="tk-phone" aria-live="polite"><div class="tk-ph-h"><b>Buyurtmalar</b><span class="tk-ph-s">Liniyada</span></div><div class="tk-ph-b"></div></section>
  <div class="hk-fxs tk-toasts" aria-live="assertive"></div>
  <div class="tk-bub" hidden><b></b><span></span></div>
  <button class="tk-act" hidden></button>
  <div class="tk-touch" hidden><div class="l"><button data-k="left" aria-label="Chapga">◀</button><button data-k="right" aria-label="O'ngga">▶</button></div><div class="r"><button data-k="brake" aria-label="Tormoz">Tormoz</button><button data-k="gas" aria-label="Gaz">Gaz</button></div></div>
  <div class="hk-fade"></div>
  <div class="hk-ov" hidden></div>`;
  host.appendChild(root);
  const extra = document.createElement("style");
  extra.textContent = `.tk{--t:#1d4f91;--t2:#163c6e;--gold:#f2c14e;background:#a9d6ea}
  .tk .hk-top{background:linear-gradient(180deg,rgba(18,40,72,.95),rgba(24,56,98,.86))}
  .tk-ms .hk-m{min-width:96px}.tk-ms .hk-m b{font:700 15px Rubik,sans-serif}
  .tk-map{position:absolute;right:12px;top:calc(var(--topH,64px) + 10px);width:170px;height:170px;border-radius:16px;background:#dfe6ea;box-shadow:0 10px 26px -12px rgba(0,0,0,.55);z-index:2;border:3px solid rgba(255,255,255,.9)}
  .tk-nav{position:absolute;left:50%;top:calc(var(--topH,64px) + 10px);transform:translateX(-50%);z-index:3;background:#10242a;color:#fff;border-radius:14px;padding:7px 14px;display:flex;gap:10px;align-items:center;font:600 14px Inter,sans-serif;box-shadow:0 10px 24px -12px rgba(0,0,0,.6);white-space:nowrap}
  .tk-nav b{font:800 22px Rubik,sans-serif;line-height:1}.tk-nav[hidden]{display:none}
  .tk-dash{position:absolute;left:12px;bottom:12px;z-index:3;display:flex;gap:8px;align-items:flex-end;pointer-events:none}
  .tk-spd{width:92px;height:92px;border-radius:50%;background:rgba(16,24,34,.88);color:#fff;display:grid;place-items:center;align-content:center;box-shadow:0 10px 24px -10px rgba(0,0,0,.6);border:3px solid rgba(255,255,255,.25)}
  .tk-spd b{font:800 32px Rubik,sans-serif;line-height:1}.tk-spd small{font-size:11px;opacity:.8}.tk-spd.over{border-color:#ff5a4a;background:rgba(120,20,16,.9)}
  .tk-lim{width:52px;height:52px;border-radius:50%;background:#fff;border:7px solid #d62f2f;display:grid;place-items:center;font:800 19px Rubik,sans-serif;color:#111;box-shadow:0 6px 16px -8px rgba(0,0,0,.6)}
  .tk-fuel{background:rgba(255,253,246,.94);border-radius:14px;padding:7px 10px;display:grid;gap:5px;min-width:150px;box-shadow:0 10px 24px -14px rgba(0,0,0,.6)}
  .tk-fuel div{display:grid;grid-template-columns:48px 1fr auto;gap:6px;align-items:center;font-size:11.5px}.tk-fuel i{height:7px;border-radius:4px;background:#e1e6ea;overflow:hidden;display:block}.tk-fuel u{display:block;height:100%;background:#1d4f91;border-radius:4px}
  .tk-fuel div:nth-child(2) u{background:#2f9a5c}.tk-fuel em{font-style:normal;font-weight:700;font-size:11.5px}.tk-fuel .low u{background:#d62f2f}
  .tk-belt{background:#d62f2f;color:#fff;border-radius:12px;padding:8px 10px;font:700 12.5px Rubik,sans-serif}.tk-belt.on{background:#2f9a5c}
  .tk-phone{position:absolute;right:12px;top:calc(var(--topH,64px) + 192px);width:250px;z-index:3;background:#111820;color:#fff;border-radius:20px;padding:8px;box-shadow:0 14px 34px -12px rgba(0,0,0,.7);border:3px solid #2a3440}
  .tk-ph-h{display:flex;justify-content:space-between;align-items:center;padding:2px 6px 6px;font-size:12px}.tk-ph-h b{font:700 13.5px Rubik,sans-serif}.tk-ph-s{color:#8ff0b8}
  .tk-ph-b{background:#f6f8fa;color:#10242a;border-radius:14px;padding:10px;font-size:13px;min-height:70px}
  .tk-ph-b .ty{display:flex;gap:6px;align-items:center;font:800 13px Rubik,sans-serif;margin-bottom:4px}.tk-ph-b .ty i{font-style:normal;border-radius:7px;padding:1px 7px;color:#fff;background:#1d4f91;font-size:11.5px}.tk-ph-b .ty i.f{background:#c0392b}
  .tk-ph-b .pr{font:800 22px Rubik,sans-serif;margin:4px 0}.tk-ph-b .sg{background:#ffe7a3;border-radius:6px;padding:0 6px;font-size:11.5px;font-weight:700;margin-left:4px}
  .tk-ph-b .ln{display:flex;justify-content:space-between;color:#45606a;font-size:12px;margin:2px 0;gap:8px}.tk-ph-b .ln b{color:#10242a;text-align:right}
  .tk-ph-b .tm{height:5px;background:#dfe5ea;border-radius:3px;overflow:hidden;margin:6px 0}.tk-ph-b .tm u{display:block;height:100%;background:#1d4f91}
  .tk-ph-b .bt{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px}.tk-ph-b button{min-height:40px;border-radius:11px;border:2px solid #1d4f91;background:#fff;font:700 13px Rubik,sans-serif;color:#1d4f91}.tk-ph-b button.ok{background:#1d4f91;color:#fff}
  .tk-ph-b .st{font:700 14px Rubik,sans-serif}.tk-ph-b .mu{color:#56707a;font-size:12px}
  .tk-bub{position:absolute;left:50%;bottom:120px;transform:translateX(-50%);z-index:3;background:#fff;border-radius:16px;padding:9px 14px;max-width:min(520px,calc(100vw - 32px));box-shadow:0 12px 30px -14px rgba(0,0,0,.6);font-size:14px}
  .tk-bub b{display:block;font:700 12.5px Rubik,sans-serif;color:#1d4f91}.tk-bub[hidden]{display:none}
  .tk-act{position:absolute;left:50%;bottom:22px;transform:translateX(-50%);z-index:4;min-height:52px;padding:10px 22px;border-radius:16px;border:0;background:#f2c14e;color:#10242a;font:800 16px Rubik,sans-serif;box-shadow:0 10px 24px -10px rgba(0,0,0,.6)}.tk-act[hidden]{display:none}
  .tk-toasts{top:calc(var(--topH,64px) + 64px)}
  .tk-fine{background:#fff;border-left:6px solid #d62f2f;border-radius:12px;padding:8px 12px;box-shadow:0 12px 30px -14px rgba(0,0,0,.7);font-size:13.5px;animation:hkfx 4.2s forwards;max-width:520px}
  .tk-fine b{display:block;font:800 14px Rubik,sans-serif;color:#a32b22}.tk-fine.w{border-left-color:#e0952a}.tk-fine.w b{color:#9a5a00}.tk-fine.ok{border-left-color:#2f9a5c}.tk-fine.ok b{color:#1b6e3c}
  @keyframes hkfx{0%{opacity:0;transform:translateY(-6px)}8%{opacity:1;transform:none}85%{opacity:1}100%{opacity:0}}
  .tk-touch{position:absolute;left:0;right:0;bottom:0;z-index:4;display:flex;justify-content:space-between;padding:10px;pointer-events:none}.tk-touch[hidden]{display:none}
  .tk-touch .l,.tk-touch .r{display:flex;gap:10px;pointer-events:auto}.tk-touch button{width:76px;height:76px;border-radius:22px;border:2px solid rgba(255,255,255,.6);background:rgba(16,24,34,.62);color:#fff;font:800 20px Rubik,sans-serif;touch-action:none;user-select:none;-webkit-user-select:none}
  .tk-touch .r button{width:84px;font-size:14px}.tk-touch button[data-k=gas]{background:rgba(29,79,145,.8)}.tk-touch button.on{background:#f2c14e;color:#10242a}
  .tk .md table{width:100%;border-collapse:collapse;font-size:14px;margin:8px 0}.tk .md td{padding:5px 6px;border-bottom:1px solid #e3e7ea}.tk .md td:last-child{text-align:right;font-weight:700;white-space:nowrap}.tk .md tr.t td{font:800 15px Rubik,sans-serif;border-top:2px solid #10242a}.tk .md .neg{color:#a32b22}.tk .md .pos{color:#1b6e3c}
  .tk .md .src{font-size:11.5px;color:#56707a;margin-top:10px}.tk .md .opts{display:grid;gap:8px;margin:10px 0}.tk .md .opts button{min-height:48px;border-radius:13px;border:2px solid var(--line);background:#fff;font:700 14px Rubik,sans-serif;display:flex;justify-content:space-between;align-items:center;padding:8px 14px}
  .tk .md .opts button:disabled{opacity:.45}.tk .md kbd{font:700 12px ui-monospace,monospace;background:#eef2f5;border:1px solid #cfd8de;border-radius:5px;padding:1px 5px}
  .tk .md .keys{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;font-size:13.5px;margin:8px 0}
  @media (max-width:900px),(pointer:coarse){.tk-map{width:120px;height:120px;top:auto;bottom:100px;right:8px}.tk-phone{top:calc(var(--topH,64px) + 8px);right:8px;width:min(240px,calc(100vw - 16px))}.tk-dash{bottom:auto;top:calc(var(--topH,64px) + 8px);left:8px;flex-wrap:wrap;max-width:46vw}.tk-spd{width:70px;height:70px}.tk-spd b{font-size:24px}.tk-lim{width:42px;height:42px;font-size:15px;border-width:5px}.tk-fuel{min-width:0;width:150px}.tk-act{bottom:102px}.tk-bub{bottom:190px}.tk .hk-btns .hk-b{min-height:34px;padding:4px 8px;font-size:12px}.tk-nav{top:auto;bottom:196px;font-size:12.5px}}`;
  root.appendChild(extra);
  const $ = s => root.querySelector(s);
  const cv = $(".hk-cv"), ov = $(".hk-ov"), topEl = $(".hk-top"), msEl = $(".tk-ms"), phoneB = $(".tk-ph-b"), phoneS = $(".tk-ph-s"), toasts = $(".tk-toasts"), actBtn = $(".tk-act"), bub = $(".tk-bub"), mapCv = $(".tk-map"), navEl = $(".tk-nav"), fadeEl = $(".hk-fade");
  ov.hidden = false; ov.innerHTML = `<div class="md"><h2>Shahar yuklanmoqda…</h2><p class="sub">Ko'chalar, svetoforlar va taksi mashinasi tayyorlanmoqda.</p></div>`;
  try { await document.fonts.load("800 40px Rubik"); } catch(e){}
  const setTopH = () => root.style.setProperty("--topH", topEl.offsetHeight + "px");
  new ResizeObserver(setTopH).observe(topEl); setTopH();
  const lowPower = window.innerWidth < 760 || /Android|iPhone|iPad/i.test(navigator.userAgent);
  const touch = matchMedia("(pointer: coarse)").matches || opts.touch;
  const W = createStage(cv, { lowPower, keep: !!opts.keep });
  const renderer = W.renderer;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  // ---------- scene ----------
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#a9d6ea"); scene.fog = new THREE.Fog("#a9d6ea", 160, 620);
  const hemi = new THREE.HemisphereLight("#eaf4ff", "#6b7a55", 1.15); scene.add(hemi);
  const sun = new THREE.DirectionalLight("#fff3dc", 2.3); sun.castShadow = true; sun.shadow.mapSize.set(lowPower ? 1024 : 2048, lowPower ? 1024 : 2048);
  const sc = sun.shadow.camera; sc.left = -70; sc.right = 70; sc.top = 70; sc.bottom = -70; sc.near = 10; sc.far = 260; sun.shadow.bias = -.0006; scene.add(sun); scene.add(sun.target);
  const cam = new THREE.PerspectiveCamera(60, 1, .1, 2400);
  const city = buildCity(scene, { lowPower });
  const traffic = createTraffic(scene, city, lowPower ? 18 : 34, { lowPower });
  const peds = createPeds(scene, city, lowPower ? 10 : 24, { lowPower });

  let saved = null; try { saved = JSON.parse(localStorage.getItem(KEY) || "null"); } catch(e){}
  let S = fresh();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e){} };
  const meSpec = () => DRIVERS[S.ayol ? "f" : "m"];
  const car = createCar(scene, meSpec(), { lowPower });

  // markers: a light column on the target, a ring on the ground
  const mk = new THREE.Group(); scene.add(mk); mk.visible = false;
  const beamM = new THREE.MeshBasicMaterial({ color: "#30d158", transparent: true, opacity: .32, depthWrite: false });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 26, 20, 1, true), beamM); beam.position.y = 13; mk.add(beam);
  const ringM = new THREE.MeshBasicMaterial({ color: "#30d158", transparent: true, opacity: .7, depthWrite: false, side: THREE.DoubleSide });
  const ring = new THREE.Mesh(new THREE.RingGeometry(4.2, 5, 36), ringM); ring.rotation.x = -Math.PI / 2; ring.position.y = .06; mk.add(ring);
  const setMarker = (x, z, col) => { mk.visible = x != null; if(x == null) return; mk.position.set(x, 0, z); beamM.color.set(col); ringM.color.set(col); };

  // ---------- state ----------
  const PL = { x: 0, z: 0, h: 0, v: 0, steer: 0 };
  let D = null;                  // the current shift
  let running = false, dead = false, camMode = 0, idleT = 0, simT = 0;
  const keys = {};
  const tweens = [];
  const tween = (sec, fn) => new Promise(res => tweens.push({ t: 0, sec: opts.fast ? .01 : sec, fn, res }));
  const wait = sec => tween(sec, () => {});
  let busy = false;              // a scripted moment (getting out, boarding) is running

  function newDay(){
    const dd = DAYS[S.day];
    D = { day: S.day, t: 0, h0: dd.h, gross: 0, comm: 0, fuel: 0, tips: 0, fines: [], warns: {}, trips: 0, food: 0, ratings: [], order: null, offer: null, offerT: 4, lastFine: {}, wrongT: 0, inBox: null, radarIn: {}, crossHit: new Set(), refuels: 0, over: false };
    S.belt = false;
    // start at the curb next to a block of flats
    const sp = city.blockAt(2, 4).sides.find(q => q.s === "n");
    PL.x = sp.x - 14; PL.z = sp.z; PL.h = Math.PI / 2; PL.v = 0; PL.steer = 0;
    applyLight(dd.light);
  }
  function applyLight(kind){
    const night = kind === "night" ? 1 : 0, eve = kind === "eve" ? 1 : 0;
    const sky = night ? "#0d1828" : eve ? "#e9b98f" : "#a9d6ea";
    scene.background.set(sky); scene.fog.color.set(sky); root.style.background = sky;
    hemi.intensity = night ? .28 : eve ? .85 : 1.15; hemi.color.set(night ? "#7f9cc9" : eve ? "#ffd9b8" : "#eaf4ff");
    sun.intensity = night ? .25 : eve ? 1.6 : 2.3; sun.color.set(night ? "#9fb6ff" : eve ? "#ffb070" : "#fff3dc");
    S._sunDir = night ? [-.3, 1, -.4] : eve ? [-1, .38, .3] : [.5, 1, .35];
    city.setNight(night ? 1 : eve ? .35 : 0); car.setNight(night ? 1 : eve ? .3 : 0);
    renderer.toneMappingExposure = night ? 1.25 : 1.05;
  }

  // ---------- helpers: toasts, speech, phone ----------
  function toast(title, text, cls = ""){
    const d = document.createElement("div"); d.className = "tk-fine " + cls; d.innerHTML = `<b>${esc(title)}</b>${esc(text)}`;
    toasts.prepend(d); setTimeout(() => d.remove(), 4300);
    while(toasts.children.length > 3) toasts.lastChild.remove();
  }
  let bubT = 0;
  function say(who, text, sec = 4){ bub.hidden = false; bub.querySelector("b").textContent = who; bub.querySelector("span").textContent = text; bubT = sec; }
  function fine(id, why){
    const sum = fineSum(id);
    D.fines.push({ id, sum, why });
    toast("Kamera qayd etdi: " + FINES[id].n, `${fmt(sum)} so'm (${String(FINES[id].k).replace(".", ",")} BHM). ${why || ""}`);
    drawTop(true);
  }
  function warn(id, title, text){ if(D.warns[id] && simT - D.warns[id] < 12) return; D.warns[id] = simT; toast(title, text, "w"); }
  const nearCam = (x, z, r) => city.cams.some(n => Math.hypot(n.x - x, n.z - z) < r) || city.radars.some(q => Math.hypot(q.x - x, q.z - z) < r * .7);

  // ---------- orders ----------
  const R = Math.random;
  const pick = a => a[Math.floor(R() * a.length)];
  const dist2 = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.z - b.z);
  const nowH = () => (D.h0 * 60 + D.t) / 60;
  function makeOffer(){
    const food = R() < (S.day === 1 ? .45 : .3);
    const pois = city.pois;
    let from, to, dest = null, kind = "uy";
    const me = { x: PL.x, z: PL.z };
    if(food){
      const shops = pois.filter(p => p.kind === "taom" || (p.kind === "dori" && R() < .5) || p.kind === "dokon");
      const shop = pick(shops.filter(p => dist2(p.spot, me) > 60 && dist2(p.spot, me) < 420)) || pick(shops);
      from = shop.spot; dest = shop;
      const homes = city.spots.filter(s => s.block.kind === "uy" && dist2(s, from) > 170 && dist2(s, from) < 560);
      to = pick(homes);
    } else {
      const near = city.spots.filter(s => dist2(s, me) > 50 && dist2(s, me) < 300);
      from = pick(near);
      if(R() < .6){ const p = pick(pois.filter(q => dist2(q.spot, from) > 180 && dist2(q.spot, from) < 620)); if(p){ to = p.spot; dest = p; kind = p.kind; } }
      if(!to){ to = pick(city.spots.filter(s => s.block.kind === "uy" && dist2(s, from) > 180 && dist2(s, from) < 620)); kind = "uy"; }
    }
    if(!from || !to) return null;
    const d = dist2(from, to) * 1.08, kmv = d * K / 1000, mins = kmv / 21 * 60;
    const pk = nowH(), peak = DAYS[S.day].peak, surge = peak && pk >= peak[0] && pk < peak[1] ? [1.2, 1.3, 1.4][Math.floor(R() * 3)] : 1;
    const price = r100((TARIFF.min + kmv * TARIFF.km + mins * TARIFF.minute) * surge);
    const female = R() < .5;
    const who = food ? pick(FOOD) : pick(female ? NAMES_F : NAMES_M);
    return { food, from, to, dest, kind, d, mins, price, surge, cash: R() < .45, who, female, seed: 500 + Math.floor(R() * 900), t: 15, toPick: dist2(me, from) * 1.1, rush: !food && R() < .25, bribe: !food && R() < .14 };
  }
  function addrOf(spot){ const b = spot.block; const st = b.addr[spot.s]; const p = b.pois.find(q => q.spot === spot); return p ? p.n + ", " + st : st + ", " + (b.bi * 7 + b.bj + 3) + "-uy"; }
  function showOffer(){
    const o = D.offer;
    phoneB.innerHTML = `<div class="ty">${o.food ? `<i class="f">Yetkazish</i>${esc(o.who)}` : `<i>Yo'lovchi</i>${esc(o.who)}`}</div>
      <div class="pr">${fmt(o.price)} so'm${o.surge > 1 ? `<span class="sg">talab ×${String(o.surge).replace(".", ",")}</span>` : ""}</div>
      <div class="ln"><span>${o.food ? "Do'kongacha" : "Mijozgacha"}</span><b>${km(o.toPick)} km</b></div>
      <div class="ln"><span>Safar</span><b>${km(o.d)} km · ~${Math.round(o.mins)} daq</b></div>
      <div class="ln"><span>Qayerdan</span><b>${esc(addrOf(o.from))}</b></div>
      <div class="ln"><span>To'lov</span><b>${o.cash ? "Naqd" : "Karta"}</b></div>
      <div class="tm"><u style="width:${o.t / 15 * 100}%"></u></div>
      <div class="bt"><button data-a="no">Rad etish (Q)</button><button class="ok" data-a="yes">Qabul (E)</button></div>`;
    phoneS.textContent = "Yangi buyurtma";
  }
  function phoneIdle(text){ phoneB.innerHTML = `<div class="st">${text || "Buyurtma kutilmoqda…"}</div><div class="mu">Tarif «${TARIFF.name}»: ${fmt(TARIFF.min)} so'm + ${fmt(TARIFF.km)} so'm/km + ${fmt(TARIFF.minute)} so'm/daq. Komissiya taxminan ${Math.round(COMMISSION * 100)}%.</div>`; phoneS.textContent = "Liniyada"; }
  function phoneOrder(){
    const o = D.order; if(!o) return phoneIdle();
    const st = { pick: o.food ? "Do'konga boring" : "Mijozga boring", board: o.food ? "Buyurtma olinmoqda…" : "Mijoz o'tirmoqda…", drop: o.food ? "Mijozga yetkazing" : "Manzilga olib boring", out: "Yakunlanmoqda…" }[o.st];
    const tgt = o.st === "pick" || o.st === "board" ? o.from : o.to;
    phoneB.innerHTML = `<div class="ty">${o.food ? `<i class="f">Yetkazish</i>${esc(o.who)}` : `<i>Yo'lovchi</i>${esc(o.who)}`}</div><div class="st">${st}</div>
      <div class="ln"><span>Manzil</span><b>${esc(addrOf(tgt))}</b></div><div class="ln"><span>Narx</span><b>${fmt(o.price)} so'm · ${o.cash ? "naqd" : "karta"}</b></div>
      <div class="ln"><span>Qoldi</span><b class="tk-left">…</b></div>${o.st === "pick" ? `<div class="bt" style="grid-template-columns:1fr"><button data-a="cancel">Bekor qilish</button></div>` : ""}`;
    phoneS.textContent = o.st === "drop" ? "Safarda" : "Buyurtmada";
  }
  function usedPhone(){
    // touching the phone while moving: dangerous, and cameras see it
    if(Math.abs(PL.v) < 1.5) return;
    if(nearCam(PL.x, PL.z, 45) && (!D.lastFine.phone || simT - D.lastFine.phone > 60)){ D.lastFine.phone = simT; fine("phone", "Buyurtmani mashinani to'xtatib qabul qiling."); }
    else warn("phone", "Harakatda telefon: xavfli", `Kamera ko'rsa ${fmt(fineSum("phone"))} so'm jarima. Avval to'xtang.`);
  }
  function accept(){
    if(!D.offer || D.order) return; usedPhone();
    const o = D.offer; D.offer = null; o.st = "pick"; o.t0 = D.t; o.pickBy = D.t + o.toPick * K / 1000 / 20 * 60 * 2 + 12;
    o.ev = { hit: 0, red: 0, speed: 0, late: false };
    D.order = o;
    // the person (or the shop) waits on the sidewalk
    if(!o.food){ o.ped = makePerson(personSpec(o.seed, { female: o.female }), "calm"); o.ped.scale.setScalar(.86); o.ped.position.set(o.from.wx, CURB, o.from.wz); o.ped.rotation.y = Math.atan2(o.from.x - o.from.wx, o.from.z - o.from.wz); scene.add(o.ped); }
    setMarker(o.from.x, o.from.z, "#30d158"); phoneOrder();
  }
  function decline(){ if(!D.offer) return; usedPhone(); D.offer = null; D.offerT = 5 + R() * 5; phoneIdle(); }
  function cancelOrder(why){
    const o = D.order; if(!o) return;
    if(o.ped) scene.remove(o.ped);
    D.order = null; setMarker(null); D.offerT = 6; phoneIdle(why);
  }

  async function board(){
    const o = D.order; busy = true; o.st = "board"; phoneOrder();
    PL.v = 0;
    if(o.food){
      await driverWalk(new THREE.Vector3(o.from.wx, CURB, o.from.wz), 2.2, () => say(o.dest ? o.dest.n : "Do'kon", "Buyurtma tayyor, mana sumkangiz!", 2.5));
      car.bag.visible = true;
    } else {
      const p = o.ped, door = car.world(-1.25, 0, -.88);
      say(o.who, o.rush ? pick(RUSH) : pick(HELLO[o.kind] || HELLO.uy), 4);
      await walkTo(p, door.x, door.z, 1.6);
      scene.remove(p); o.ped = null; car.seatPassenger({ seed: o.seed, female: o.female });
      await wait(.4);
    }
    o.st = "drop"; o.t1 = D.t; setMarker(o.to.x, o.to.z, "#2f8cff"); phoneOrder(); busy = false;
    if(o.bribe) setTimeout(() => { if(D.order === o && o.st === "drop") askBribe(o); }, 6000);
  }
  function askBribe(o){
    say(o.who, BRIBE.q, 7);
    phoneB.insertAdjacentHTML("beforeend", `<div class="bt tk-br"><button data-a="br-no">${BRIBE.no}</button><button data-a="br-yes">${BRIBE.yes}</button></div>`);
  }
  async function dropOff(){
    const o = D.order; busy = true; o.st = "out"; phoneOrder(); PL.v = 0;
    const tripMin = D.t - o.t1, late = tripMin > o.mins * (o.food ? 1.5 : 1.8) + 6;
    let r = 5 - Math.min(2, o.ev.hit) - (o.ev.red ? 1 : 0) - (o.ev.speed > 4 ? .5 : 0) - (late ? 1 : 0) - (o.rush && tripMin > o.mins * 1.2 + 3 ? .5 : 0);
    r = clamp(Math.round(r * 2) / 2, 1, 5);
    if(o.food){
      await driverWalk(new THREE.Vector3(o.to.wx, CURB, o.to.wz), 1.4, () => say(o.who + " buyurtmachisi", r >= 4 ? "Rahmat, issiqqina ekan!" : "Biroz sovib qolibdi…", 2.5));
      car.bag.visible = false;
    } else {
      car.clearPassenger();
      const p = makePerson(personSpec(o.seed, { female: o.female }), r >= 4 ? "happy" : "calm"); p.scale.setScalar(.86);
      const dp = car.world(-1.25, 0, -.88); p.position.set(dp.x, CURB, dp.z); scene.add(p);
      say(o.who, r >= 4 ? pick(THANKS) : pick(UPSET), 3);
      const bx = o.to.wx + (o.to.s === "w" ? 6 : o.to.s === "e" ? -6 : 0), bz = o.to.wz + (o.to.s === "n" ? 6 : o.to.s === "s" ? -6 : 0);
      walkTo(p, bx, bz, 1.4).then(() => scene.remove(p));
      await wait(.8);
    }
    const tip = o.bribeOk && o.ev.red ? BRIBE.tip : 0;
    D.gross += o.price; D.comm += o.price * COMMISSION; D.tips += tip; D.trips++; if(o.food) D.food++;
    D.ratings.push(r); S.rating = (S.rating * S.rn + r) / (S.rn + 1); S.rn = Math.min(60, S.rn + 1);
    toast(`+${fmt(o.price)} so'm ${o.cash ? "naqd" : "kartaga"}`, `Komissiya ${fmt(o.price * COMMISSION)} so'm ushlandi. Baho: ${"★".repeat(Math.floor(r))}${r % 1 ? "½" : ""} (${String(r).replace(".", ",")})${tip ? `. Choychaqa: ${fmt(tip)} so'm` : ""}`, "ok");
    D.order = null; setMarker(null); D.offerT = 3 + R() * 4; phoneIdle(); drawTop(true); busy = false;
  }

  // ---------- scripted walks ----------
  function walkTo(p, x, z, speed = 1.4){
    const x0 = p.position.x, z0 = p.position.z, L = Math.hypot(x - x0, z - z0);
    p.rotation.y = Math.atan2(x - x0, z - z0); p.userData.anim = "walk";
    return tween(Math.max(.3, L / speed), u => { p.position.x = x0 + (x - x0) * u; p.position.z = z0 + (z - z0) * u; p.position.y = onWalk(p.position.x, p.position.z) ? CURB : 0; }).then(() => { p.userData.anim = "idle"; });
  }
  const onWalk = (x, z) => city.colliders.some(c => x > c.x0 && x < c.x1 && z > c.z0 && z < c.z1);
  // the driver gets out, walks somewhere, waits, comes back and gets in
  async function driverWalk(target, waitSec, onWait){
    const w = car.walker; car.group.updateMatrixWorld(true);
    await tween(.35, u => car.setDoor(u));
    const out = car.world(1.35, 0, .05);
    car.setDriverVisible(false); w.visible = true; w.position.set(out.x, 0, out.z);
    await walkTo(w, target.x, target.z, 1.8);
    if(onWait) onWait();
    await wait(waitSec);
    car.group.updateMatrixWorld(true); const back = car.world(1.35, 0, .05);
    await walkTo(w, back.x, back.z, 1.8);
    w.visible = false; car.setDriverVisible(true);
    await tween(.35, u => car.setDoor(1 - u));
  }

  // ---------- refuelling ----------
  function stationAt(){ return city.stations.find(s => PL.x > s.x0 && PL.x < s.x1 && PL.z > s.z0 - 2 && PL.z < s.z1 + 1); }
  async function refuel(st){
    if(busy || !running) return;
    running = false;
    const metan = st.kind === "metan";
    const room = metan ? FUEL.cng - S.cng : FUEL.tank - S.petrol;
    const q = metan ? 2 + Math.floor(R() * 5) : 0;
    const opt = metan ? [["full", room]] : [["10", Math.min(10, room)], ["20", Math.min(20, room)], ["full", room]];
    const md = modal(`<div class="yr">${metan ? "METAN SHOXOBCHASI" : "YOQILG'I QUYISH SHOXOBCHASI"}</div><h2>${metan ? "Metan quyish" : "Benzin AI-92"}</h2>
      <p>Narx: <b>${fmt(st.price)} so'm</b> ${metan ? "1 kub metr" : "1 litr"}. ${metan ? `Ballonda: ${S.cng.toFixed(1).replace(".", ",")} / ${FUEL.cng} m³.` : `Bakda: ${S.petrol.toFixed(1).replace(".", ",")} / ${FUEL.tank} litr.`}</p>
      ${metan ? `<p class="sub">Navbatda ${q} ta mashina turibdi: taxminan ${q * 5} daqiqa kutasiz. Bu vaqtda buyurtma olmaysiz.</p>` : `<p class="sub">Toshkentda 14-dekabr holatiga AI-92 narxi shoxobchaga qarab ${fmt(12300)} – ${fmt(14800)} so'm.</p>`}
      <div class="opts">${opt.map(([k, l]) => `<button data-v="${k}" ${l < .5 || (metan && D.order && D.order.st === "drop" && !D.order.food) ? "disabled" : ""}><span>${k === "full" ? "To'ldirish" : k + " litr"} (${l.toFixed(1).replace(".", ",")} ${metan ? "m³" : "l"})</span><b>${fmt(l * st.price)} so'm</b></button>`).join("")}</div>
      ${metan && D.order && D.order.st === "drop" && !D.order.food ? `<p class="sub">Yo'lovchi bilan metan shoxobchasida navbat kutib bo'lmaydi: avval uni manzilga yetkazing.</p>` : ""}
      <div class="acts"><button class="mbtn" data-v="x">Ortga</button></div>`);
    const v = await btnWait(md, "[data-v]"); closeModal();
    if(v === "x"){ running = true; return; }
    const l = opt.find(o2 => o2[0] === v)[1], cost = l * st.price;
    running = true; busy = true; PL.v = 0;
    const pump = st.pumps.reduce((a, b) => Math.hypot(b.x - PL.x, b.z - PL.z) < Math.hypot(a.x - PL.x, a.z - PL.z) ? b : a);
    const from = metan ? S.cng : S.petrol;
    await driverWalk(new THREE.Vector3(pump.x + (PL.x > pump.x ? 1.1 : -1.1), 0, pump.z), 2.4, () => {
      tween(2.2, u => { if(metan) S.cng = from + l * u; else S.petrol = from + l * u; });
    });
    if(metan){ S.cp = (from * S.cp + l * st.price) / (from + l); S.cng = from + l; } else { S.pp = (from * S.pp + l * st.price) / (from + l); S.petrol = from + l; }
    D.refuels++;
    D.t += (metan ? q * 5 + 6 : 5);
    toast((metan ? "Metan quyildi: " : "Benzin quyildi: ") + l.toFixed(1).replace(".", ",") + (metan ? " m³" : " litr"), `${fmt(cost)} so'm to'landi${metan ? `, navbatda ${q * 5} daqiqa ketdi` : ""}. Kunlik hisobga faqat sarflangan yoqilg'i yoziladi.`, "ok");
    busy = false; drawTop(true);
  }
  async function outOfFuel(){
    running = false;
    const st = city.stations.find(s => s.id === "b"), l = 5;
    const md = modal(`<h2>Yoqilg'i tugadi</h2><p>Mashina yo'lda to'xtab qoldi. Tanish haydovchi kanistrda 5 litr benzin olib keladi: benzin narxi ${fmt(st.price * l)} so'm, kutish taxminan 20 daqiqa.</p><div class="acts"><button class="mbtn pri" data-v="ok">Kutaman</button></div>`);
    await btnWait(md, "[data-v]"); closeModal();
    S.pp = (S.petrol * S.pp + l * st.price) / (S.petrol + l); S.petrol += l; D.t += 20; running = true; drawTop(true);
  }

  // ---------- modals ----------
  function modal(html, cls = ""){ ov.hidden = false; ov.innerHTML = `<div class="md ${cls}">${html}</div>`; return ov.firstElementChild; }
  function closeModal(){ ov.hidden = true; ov.innerHTML = ""; cv.focus(); }
  function btnWait(el, sel){ return new Promise(res => { el.querySelectorAll(sel).forEach(b => b.onclick = () => res(b.dataset.v)); const f = el.querySelector(sel + ":not([disabled])"); if(f && !opts.fast) f.focus(); }); }
  function helpModal(){
    const was = running; running = false;
    const md = modal(`<div class="yr">QOIDALAR VA RAQAMLAR</div><h2>Taksi haydovchisi</h2>
      <div class="keys"><kbd>W / ↑</kbd><span>gaz</span><kbd>S / ↓</kbd><span>tormoz, to'xtaganda orqaga</span><kbd>A D / ← →</kbd><span>rul</span><kbd>E</kbd><span>buyurtmani qabul qilish, yoqilg'i quyish</span><kbd>Q</kbd><span>buyurtmani rad etish</span><kbd>B</kbd><span>xavfsizlik kamari</span><kbd>C</kbd><span>kamera: orqadan yoki salondan</span></div>
      <table>${RULES.map(([a, b]) => `<tr><td><b>${a}</b></td><td style="text-align:left;font-weight:400;white-space:normal">${b}</td></tr>`).join("")}</table>
      <table><tr><td colspan="2"><b>Jarimalar (1 BHM = ${fmt(BHM)} so'm, 2026-yil 1-sentabrdan)</b></td></tr>${Object.keys(FINES).map(id => `<tr><td>${FINES[id].n}</td><td>${fmt(fineSum(id))} so'm</td></tr>`).join("")}</table>
      <p class="src">Manbalar: BHM (2026-yil 1-sentabrdan) va jarimalar jadvali (kursiv.media, 25.06.2026), piyodalar o'tish joyi va 15 kunlik 50% chegirma (osonprava.uz), Yandex Go «Start» tarifi Toshkentda (voyage.uz, 20.10.2026), servis komissiyasi 14,6% (spot.uz), benzin narxlari (kursiv.media, 14.12.2026), metan narxi (spot.uz, 1.06.2026). Yoqilg'i sarfi va yetkazish to'lovi o'yin uchun taxminiy. Shahar xaritasi shartli: ko'cha nomlari Toshkentdan olingan, joylashuvi o'yin uchun.</p>
      <div class="acts"><button class="mbtn pri" data-v="ok">Davom etish</button></div>`, "pn");
    btnWait(md, "[data-v]").then(() => { closeModal(); running = was; });
  }

  // ---------- top bar ----------
  let lastTop = "";
  function net(){ return D ? D.gross - D.comm - D.fuel + D.tips - D.fines.reduce((a, f) => a + f.sum / 2, 0) : 0; }
  function drawTop(force){
    if(!D) return;
    const dd = DAYS[S.day] || DAYS[4];
    $(".tk-date").textContent = `${S.day + 1}-kun · ${dd.n}, ${hhmm(D.h0 * 60 + D.t)}`;
    const key = [Math.round(net()), D.trips, S.rating.toFixed(2), D.fines.length].join();
    if(key === lastTop && !force) return; lastTop = key;
    msEl.innerHTML = [["Bugun sof", fmt(net()) + " so'm", net() >= dd.goal ? "ok" : ""], ["Reja", fmt(dd.goal), ""], ["Reyting", "★ " + S.rating.toFixed(2).replace(".", ","), S.rating < 4.6 ? "bad" : ""], ["Safarlar", D.trips, ""], ["Jarimalar", D.fines.length, D.fines.length ? "bad" : ""]]
      .map(([a, b, c]) => `<div class="hk-m ${c}"><small><span>${a}</span><b>${b}</b></small></div>`).join("");
  }

  // ---------- input ----------
  const kmap = { ArrowUp: "gas", KeyW: "gas", ArrowDown: "brake", KeyS: "brake", ArrowLeft: "left", KeyA: "left", ArrowRight: "right", KeyD: "right", Space: "brake" };
  const onKey = e => {
    if(!root.isConnected) return;
    const down = e.type === "keydown";
    if(kmap[e.code]){ keys[kmap[e.code]] = down; if(ov.hidden) e.preventDefault(); }
    if(!down || !ov.hidden) return;
    if(e.code === "KeyE") act();
    if(e.code === "KeyQ") decline();
    if(e.code === "KeyB") toggleBelt();
    if(e.code === "KeyC") camMode = (camMode + 1) % 2;
    if(e.code === "Escape") helpModal();
  };
  window.addEventListener("keydown", onKey); window.addEventListener("keyup", onKey);
  root.querySelectorAll(".tk-touch button").forEach(b => {
    const k = b.dataset.k;
    const on = e => { e.preventDefault(); keys[k] = true; b.classList.add("on"); }, off = e => { e.preventDefault(); keys[k] = false; b.classList.remove("on"); };
    b.addEventListener("pointerdown", on); b.addEventListener("pointerup", off); b.addEventListener("pointercancel", off); b.addEventListener("pointerleave", off);
  });
  if(touch) $(".tk-touch").hidden = false;
  function toggleBelt(){ S.belt = !S.belt; root.querySelector("[data-a=belt]").setAttribute("aria-pressed", S.belt); $(".tk-belt").classList.toggle("on", S.belt); $(".tk-belt").textContent = S.belt ? "Kamar taqilgan" : "Kamar!"; }
  function act(){
    if(!running || busy) return;
    const st = stationAt(); if(st && Math.abs(PL.v) < 1) return refuel(st);
    if(D.offer && !D.order) return accept();
  }
  root.addEventListener("click", e => {
    const a = e.target.closest("[data-a]"); if(!a) return;
    const v = a.dataset.a;
    if(v === "yes") accept(); if(v === "no") decline();
    if(v === "cancel") cancelOrder("Buyurtma bekor qilindi.");
    if(v === "br-yes" || v === "br-no"){ const o = D.order; if(o){ o.bribeOk = v === "br-yes"; say(o.who, v === "br-yes" ? "Rahmat, tez yuraylik!" : "Mayli, tushundim.", 2.5); } a.parentElement.remove(); usedPhone(); }
    if(v === "belt" && ov.hidden) toggleBelt();
    if(v === "cam") camMode = (camMode + 1) % 2;
    if(v === "help" && ov.hidden) helpModal();
    if(v === "exit") exit();
  });
  actBtn.onclick = () => act();

  // ---------- driving ----------
  const L = 2.62;
  const circles = [-1.45, 0, 1.45];
  let bumpT = 0, hitT = 0;
  function physics(dt){
    const out = S.petrol <= 0 && S.cng <= 0;
    const thr = keys.gas && !busy && !out ? 1 : 0, brk = keys.brake && !busy ? 1 : 0, st = (keys.left ? 1 : 0) - (keys.right ? 1 : 0);
    let a = 0, v = PL.v;
    if(thr){ a += v < -.3 ? 7 : 3.2 * Math.max(.15, 1 - v / 40); }
    if(brk){ a -= v > .3 ? 8 : 2.6; }
    if(busy) a -= Math.sign(v) * 8;
    if(Math.abs(v) > .05) a -= Math.sign(v) * (.3 + .0007 * v * v);
    v += a * dt;
    if(!thr && !brk && Math.abs(v) < .15) v = 0;
    if(brk && !thr && v < 0 && v > -.2 && a > 0) v = 0;
    v = clamp(v, -5, 40);
    const tgt = st * .62 / (1 + Math.abs(v) / 11);
    PL.steer += (tgt - PL.steer) * Math.min(1, dt * 7);
    PL.h += v / L * Math.tan(PL.steer) * dt;
    const dx = Math.sin(PL.h) * v * dt, dz = Math.cos(PL.h) * v * dt;
    PL.x += dx; PL.z += dz; PL.v = v;
    car.setBrake(brk && v > .2); car.setSteer(PL.steer); car.roll(v * dt);
    // fuel
    const kmv = Math.abs(v * dt) * K / 1000;
    // the day pays for the fuel it burns, at the price that fuel was bought for; what is left in the tank goes on to tomorrow
    if(S.cng > 0){ const u = Math.min(S.cng, kmv * FUEL.cng100 / 100); S.cng -= u; D.fuel += u * S.cp; }
    else { const u = Math.min(S.petrol, kmv * FUEL.per100 / 100); S.petrol -= u; D.fuel += u * S.pp; }
    // walls and curbs
    const fx = Math.sin(PL.h), fz = Math.cos(PL.h);
    let hit = 0;
    for(const off of circles){
      let cx = PL.x + fx * off, cz = PL.z + fz * off; const r = .95;
      for(const c of city.colliders){
        if(cx < c.x0 - r || cx > c.x1 + r || cz < c.z0 - r || cz > c.z1 + r) continue;
        const nx = clamp(cx, c.x0, c.x1), nz = clamp(cz, c.z0, c.z1); let ddx = cx - nx, ddz = cz - nz, d = Math.hypot(ddx, ddz);
        if(d === 0){ const l = cx - c.x0, rr = c.x1 - cx, t = cz - c.z0, b = c.z1 - cz, m = Math.min(l, rr, t, b); if(m === l){ ddx = -1; ddz = 0; d = 0; PL.x -= l + r; } else if(m === rr){ PL.x += rr + r; } else if(m === t){ PL.z -= t + r; } else PL.z += b + r; hit = Math.max(hit, Math.abs(PL.v)); continue; }
        if(d < r){ const push = r - d; PL.x += ddx / d * push; PL.z += ddz / d * push; cx += ddx / d * push; cz += ddz / d * push; hit = Math.max(hit, Math.abs(PL.v) * Math.abs((ddx * fx + ddz * fz) / d)); }
      }
    }
    if(hit > 0){ if(hit > 4 && simT - bumpT > 1.5){ bumpT = simT; if(D.order && D.order.st === "drop") D.order.ev.hit += .5; warn("curb", "Bordyurga urildingiz", "Ehtiyot bo'ling: yo'lovchi bahoni pasaytiradi."); } PL.v *= .55; }
    // other cars
    for(const b of traffic.bodies()){
      const bfx = Math.sin(b.ry), bfz = Math.cos(b.ry), br = b.wid / 2 + .1;
      for(const off of circles){
        const cx = PL.x + fx * off, cz = PL.z + fz * off;
        for(const bo of [-b.len / 4, b.len / 4]){
          const ox = b.x + bfx * bo, oz = b.z + bfz * bo, dd = Math.hypot(cx - ox, cz - oz), rr = .95 + br;
          if(dd < rr && dd > 0){
            const push = (rr - dd); PL.x += (cx - ox) / dd * push; PL.z += (cz - oz) / dd * push;
            if(Math.abs(PL.v) > 2.5 && simT - hitT > 2){ hitT = simT; b.c.v = 0; if(D.order && (D.order.st === "drop")) D.order.ev.hit++; S.rating = Math.max(3, S.rating - .02); warn("hit", "To'qnashuv!", "Mashinalar shikastlandi. Yo'lovchi qo'rqib ketdi."); }
            PL.v *= .3;
          }
        }
      }
    }
  }

  // ---------- rules: red lights, radars, lanes, belt, pedestrians ----------
  function rules(dt){
    const loc = city.locate(PL.x, PL.z), kmh = Math.abs(PL.v) * 3.6;
    const o = D.order, carrying = o && o.st === "drop";
    // crossing entry
    if(loc.cross){
      const key = loc.i + "," + loc.j;
      if(D.inBox !== key){
        D.inBox = key;
        const ax = Math.abs(Math.sin(PL.h)) > Math.abs(Math.cos(PL.h)) ? "x" : "z";
        const st = lightOf(loc.i, loc.j, ax, simT), node = city.nodeAt(loc.i, loc.j);
        if(st === "r" && Math.abs(PL.v) > 2){
          if(carrying){ o.ev.red++; }
          if(node.cam) fine("red", "Qizil chiroqda chorrahaga kirdingiz.");
          else warn("red", "Qizil chiroq!", "Bu chorrahada kamera yo'q edi, lekin bu juda xavfli.");
        }
        if(node.cam && !S.belt && !D.lastFine.belt){ D.lastFine.belt = simT; fine("belt", "Smena boshida kamarni taqing (B)."); }
      }
    } else D.inBox = null;
    // radars
    for(const r of city.radars){
      const d = Math.hypot(PL.x - r.x, PL.z - r.z), k = r.x + "," + r.z;
      if(d < 8 && !D.radarIn[k]){
        D.radarIn[k] = true;
        const over = kmh - r.seg.limit;
        if(over > 2){ fine(over <= 20 ? "sp1" : over <= 40 ? "sp2" : "sp3", `Radar: ${Math.round(kmh)} km/soat, chegara ${r.seg.limit}.`); }
        if(!S.belt && !D.lastFine.belt){ D.lastFine.belt = simT; fine("belt", "Smena boshida kamarni taqing (B)."); }
      } else if(d > 20) D.radarIn[k] = false;
    }
    // speed with a passenger, and the limit shown on the dash
    if(loc.seg){ D.limit = loc.seg.limit; }
    const lim = D.limit || 60;
    if(carrying && kmh > lim + 10) o.ev.speed += dt;
    // wrong side of the road on a segment
    if(loc.seg && kmh > 15){
      const sg = loc.seg, fx = Math.sin(PL.h), fz = Math.cos(PL.h);
      const along = sg.ax === "x" ? PL.x : PL.z, near = Math.min(Math.abs(along - X(Math.round((along + HALF) / P))), 99);
      let wrong = false;
      if(near > HW + 6){
        if(sg.ax === "x"){ const dz = PL.z - sg.c; wrong = (fx > .5 && dz < -.8) || (fx < -.5 && dz > .8); }
        else { const dx = PL.x - sg.c; wrong = (fz > .5 && dx > .8) || (fz < -.5 && dx < -.8); }
      }
      D.wrongT = wrong ? D.wrongT + dt : 0;
      if(D.wrongT > 1.3){
        D.wrongT = -3;
        if(nearCam(PL.x, PL.z, 70) && (!D.lastFine.lane || simT - D.lastFine.lane > 30)){ D.lastFine.lane = simT; fine("lane", "Qarama-qarshi yo'nalishda harakatlandingiz."); }
        else warn("lane", "Qarama-qarshi bo'lak!", "Kamera ko'rsa " + fmt(fineSum("lane")) + " so'm. O'ng tomondan yuring.");
        if(carrying) o.ev.hit += .5;
      }
    }
    // pedestrians on a zebra
    if(kmh > 7) for(const pd of peds.crossing()){
      const d = Math.hypot(pd.x - PL.x, pd.z - PL.z);
      if(d < 5.5){
        const k = Math.round(pd.x) + ":" + Math.round(pd.z / 20);
        if(D.crossHit.has(k)) continue; D.crossHit.add(k);
        if(nearCam(PL.x, PL.z, 40)) fine("ped", "O'tish joyida piyoda bor edi.");
        else warn("ped", "Piyodaga yo'l bering!", "O'tish joyida odam bor edi.");
        if(carrying) o.ev.red++;
      }
    }
  }

  // ---------- orders flow per frame ----------
  function orders(dt){
    const o = D.order;
    if(!o){
      if(D.offer){
        D.offer.t -= dt; const bar = phoneB.querySelector(".tm u"); if(bar) bar.style.width = (D.offer.t / 15 * 100) + "%";
        if(D.offer.t <= 0){ D.offer = null; D.offerT = 4 + R() * 4; phoneIdle("Buyurtma boshqa haydovchiga o'tdi."); }
      } else if(!D.over){
        D.offerT -= dt;
        if(D.offerT <= 0){ const of = makeOffer(); if(of){ D.offer = of; showOffer(); } else D.offerT = 2; }
      }
      return;
    }
    if(busy) return;
    const tgt = o.st === "pick" ? o.from : o.to;
    const d = Math.hypot(PL.x - tgt.x, PL.z - tgt.z);
    const left = phoneB.querySelector(".tk-left"); if(left) left.textContent = km(d) + " km";
    if(o.st === "pick" && D.t > o.pickBy){ return cancelOrder(o.food ? "Do'kon buyurtmani boshqa kuryerga berdi." : "Mijoz kutib charchadi va buyurtmani bekor qildi."); }
    if(o.ped){ o.ped.userData.anim = d < 40 ? "happy" : "idle"; animPerson(o.ped, simT, dt); }
    if(d < 9 && Math.abs(PL.v) < 1.2){ if(o.st === "pick") board(); else if(o.st === "drop") dropOff(); }
  }

  // ---------- navigation: shortest path over the street grid ----------
  let route = [], navT = 0;
  function nodeKey(i, j){ return j * (NB + 1) + i; }
  function plan(tx, tz){
    // start from the crossing in front of the car
    const fx = Math.sin(PL.h), fz = Math.cos(PL.h);
    const fi = (PL.x + HALF) / P, fj = (PL.z + HALF) / P;
    let si, sj;
    if(Math.abs(fx) > Math.abs(fz)){ si = clamp(fx > 0 ? Math.floor(fi) + 1 : Math.ceil(fi) - 1, 0, NB); sj = clamp(Math.round(fj), 0, NB); }
    else { sj = clamp(fz > 0 ? Math.floor(fj) + 1 : Math.ceil(fj) - 1, 0, NB); si = clamp(Math.round(fi), 0, NB); }
    const ti = clamp(Math.round((tx + HALF) / P), 0, NB), tj = clamp(Math.round((tz + HALF) / P), 0, NB);
    // the target sits on a segment: aim for its nearer end
    const prev = new Map(), q = [[si, sj]]; prev.set(nodeKey(si, sj), null);
    while(q.length){ const [i, j] = q.shift(); if(i === ti && j === tj) break; for(const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]){ const a = i + di, b = j + dj; if(a < 0 || b < 0 || a > NB || b > NB) continue; const k = nodeKey(a, b); if(prev.has(k)) continue; prev.set(k, [i, j]); q.push([a, b]); } }
    const path = []; let cur = [ti, tj];
    while(cur){ path.unshift(cur); cur = prev.get(nodeKey(cur[0], cur[1])); }
    route = path.map(([i, j]) => ({ x: X(i), z: X(j) }));
    // drop the last crossing if the target lies between it and the one before
    if(route.length > 1){ const a = route[route.length - 2], b = route[route.length - 1]; const between = (tx - a.x) * (tx - b.x) <= 0 && (tz - a.z) * (tz - b.z) <= 0; if(between) route.pop(); }
    route.push({ x: tx, z: tz });
  }
  function navText(){
    if(!route.length || !mk.visible){ navEl.hidden = true; return; }
    const n0 = route[0], n1 = route[1];
    const d0 = Math.hypot(n0.x - PL.x, n0.z - PL.z);
    if(!n1 || route.length === 1){ navEl.hidden = false; navEl.querySelector("b").textContent = "◎"; navEl.querySelector("span").textContent = Math.round(d0) + " m dan keyin manzil"; return; }
    const ax = n0.x - PL.x, az = n0.z - PL.z, bx = n1.x - n0.x, bz = n1.z - n0.z;
    const cr = ax * bz - az * bx, dot = ax * bx + az * bz;
    const turn = Math.abs(cr) < 1e-3 * Math.hypot(ax, az) * Math.hypot(bx, bz) + 1 && dot > 0 ? "s" : cr > 0 ? "r" : "l";
    navEl.hidden = false;
    navEl.querySelector("b").textContent = turn === "s" ? "↑" : turn === "r" ? "↱" : "↰";
    navEl.querySelector("span").textContent = Math.round(d0) + " m dan keyin " + (turn === "s" ? "to'g'riga" : turn === "r" ? "o'ngga" : "chapga");
  }

  // ---------- minimap ----------
  const mx = mapCv.getContext("2d");
  const E = HALF + HW + 4;
  function drawMap(){
    const Wm = mapCv.width, s = Wm / (2 * E), tx = x => (x + E) * s, tz = z => (z + E) * s;
    mx.fillStyle = "#4a5058"; mx.fillRect(0, 0, Wm, Wm);
    for(const b of city.blocks){ mx.fillStyle = b.kind === "park" ? "#8dbb6a" : b.kind === "uy" ? "#d9dccf" : "#e9e4d6"; mx.fillRect(tx(b.x0), tz(b.z0), (b.x1 - b.x0) * s, (b.z1 - b.z0) * s); }
    for(const st of city.stations){ mx.fillStyle = st.kind === "metan" ? "#2f9a5c" : "#d62f2f"; mx.beginPath(); mx.arc(tx(st.x), tz(st.z), 9, 0, 7); mx.fill(); mx.fillStyle = "#fff"; mx.font = "800 11px Rubik,sans-serif"; mx.textAlign = "center"; mx.textBaseline = "middle"; mx.fillText(st.kind === "metan" ? "M" : "B", tx(st.x), tz(st.z) + 1); }
    for(const n of city.cams){ mx.fillStyle = "#ffffff"; mx.fillRect(tx(n.x) - 3, tz(n.z) - 3, 6, 6); }
    for(const r of city.radars){ mx.fillStyle = "#ffd54a"; mx.fillRect(tx(r.x) - 3, tz(r.z) - 3, 6, 6); }
    if(mk.visible && route.length){
      mx.strokeStyle = D.order && D.order.st !== "pick" ? "#2f8cff" : "#30d158"; mx.lineWidth = 6; mx.lineJoin = "round"; mx.beginPath(); mx.moveTo(tx(PL.x), tz(PL.z)); for(const p of route) mx.lineTo(tx(p.x), tz(p.z)); mx.stroke();
      mx.fillStyle = mx.strokeStyle; mx.beginPath(); mx.arc(tx(mk.position.x), tz(mk.position.z), 9, 0, 7); mx.fill();
    }
    mx.save(); mx.translate(tx(PL.x), tz(PL.z)); mx.rotate(-PL.h + Math.PI);
    mx.fillStyle = "#f2c14e"; mx.strokeStyle = "#10242a"; mx.lineWidth = 2.5; mx.beginPath(); mx.moveTo(0, -12); mx.lineTo(8, 9); mx.lineTo(0, 4); mx.lineTo(-8, 9); mx.closePath(); mx.fill(); mx.stroke(); mx.restore();
  }

  // ---------- dash ----------
  let hudT = 0;
  function drawHud(){
    const kmh = Math.abs(PL.v) * 3.6, lim = D.limit || 60;
    $(".tk-spd b").textContent = Math.round(kmh); $(".tk-spd").classList.toggle("over", kmh > lim + 2);
    $(".tk-lim span").textContent = lim;
    const f = root.querySelectorAll(".tk-fuel div");
    f[0].querySelector("u").style.width = (S.petrol / FUEL.tank * 100) + "%"; f[0].querySelector("em").textContent = S.petrol.toFixed(1).replace(".", ",") + " l"; f[0].classList.toggle("low", S.petrol < 3);
    f[1].querySelector("u").style.width = (S.cng / FUEL.cng * 100) + "%"; f[1].querySelector("em").textContent = S.cng.toFixed(1).replace(".", ",") + " m³"; f[1].classList.toggle("low", S.cng < 1);
    // context button
    const st = stationAt();
    let label = "";
    if(running && !busy){
      if(st && Math.abs(PL.v) < 1) label = (st.kind === "metan" ? "Metan quyish" : "Benzin quyish") + " (E)";
      else if(st) label = "To'xtang: yoqilg'i quyish";
      else if(D.offer && !D.order) label = "Qabul qilish (E)";
    }
    actBtn.hidden = !label || (label === "Qabul qilish (E)" && !touch); actBtn.textContent = label;
    drawTop(false);
  }

  // ---------- camera ----------
  const camPos = new THREE.Vector3(), camLook = new THREE.Vector3();
  let orbit = 0;
  function updateCam(dt){
    const fx = Math.sin(PL.h), fz = Math.cos(PL.h);
    const moving = Math.abs(PL.v) > .5 || keys.gas || keys.brake;
    idleT = moving ? 0 : idleT + dt;
    let px, py, pz, lx, ly, lz;
    if(camMode === 1 && !busy){
      // from the driver's seat: the wheel and the dash in front
      const p = car.world(.37, 1.22, .05), l = car.world(.37, 1.05, 6);
      px = p.x; py = p.y; pz = p.z; lx = l.x; ly = l.y; lz = l.z;
      car.setDriverVisible(false);
      camPos.set(px, py, pz); camLook.set(lx, ly, lz);
    } else {
      if(camMode === 1) car.setDriverVisible(!car.walker.visible);
      else if(!car.walker.visible) car.setDriverVisible(true);
      if(idleT > 2.5 || busy){
        // standing still: swing round to the driver's side window
        orbit += dt * .18;
        const a = PL.h + 1.0 + Math.sin(orbit) * .35;
        px = PL.x + Math.sin(a) * 7.2; pz = PL.z + Math.cos(a) * 7.2; py = 2.6;
        lx = PL.x; ly = 1.0; lz = PL.z;
      } else {
        orbit = 0;
        const back = 7.6 + Math.abs(PL.v) * .06;
        px = PL.x - fx * back; pz = PL.z - fz * back; py = 3.4 + Math.abs(PL.v) * .02;
        lx = PL.x + fx * 4; ly = 1.2; lz = PL.z + fz * 4;
      }
      const k = Math.min(1, dt * (idleT > 2.5 ? 1.6 : 4.5));
      camPos.x += (px - camPos.x) * k; camPos.y += (py - camPos.y) * k; camPos.z += (pz - camPos.z) * k;
      camLook.x += (lx - camLook.x) * k * 1.4; camLook.y += (ly - camLook.y) * k * 1.4; camLook.z += (lz - camLook.z) * k * 1.4;
    }
    cam.position.copy(camPos); cam.lookAt(camLook);
    if(opts.test && window.TKG && window.TKG.camAt){ const [p, l] = window.TKG.camAt; cam.position.set(p[0], p[1], p[2]); cam.lookAt(l[0], l[1], l[2]); }
    const w = cv.clientWidth, h = cv.clientHeight; if(w && h && Math.abs(cam.aspect - w / h) > .001){ cam.aspect = w / h; cam.fov = w / h < 1 ? 72 : 60; cam.updateProjectionMatrix(); }
    // the sun's shadow box follows the car
    const sd = S._sunDir || [.5, 1, .35];
    sun.position.set(PL.x + sd[0] * 90, sd[1] * 90, PL.z + sd[2] * 90); sun.target.position.set(PL.x, 0, PL.z);
  }

  // ---------- main loop ----------
  W.setView({
    render(dt, t){
      if(dead) return;
      for(let i = tweens.length - 1; i >= 0; i--){ const tw = tweens[i]; tw.t += dt; const u = Math.min(1, tw.t / tw.sec); tw.fn(u); if(u >= 1){ tweens.splice(i, 1); tw.res(); } }
      if(car.walker.visible) animPerson(car.walker, t, dt);
      if(D){
        if(running){
          simT += dt;
          physics(dt); rules(dt); orders(dt);
          D.t += dt / MIN;
          if(S.petrol <= 0 && S.cng <= 0 && Math.abs(PL.v) < .3 && !busy) outOfFuel();
          if(D.t >= SHIFT && !D.over){ D.over = true; if(D.offer){ D.offer = null; phoneIdle("Smena tugadi."); } toast("Smena vaqti tugadi", D.order ? "Joriy buyurtmani yakunlang, keyin kun hisobi chiqadi." : "Kun hisobi chiqmoqda.", "w"); }
          if(D.over && !D.order && !busy && !D.ending){ D.ending = true; setTimeout(dayEnd, 900); }
        }
        traffic.update(dt, simT, PL, peds); peds.update(dt, simT, t, PL);
        city.updateLights(simT);
        car.group.position.set(PL.x, 0, PL.z); car.group.rotation.y = PL.h; car.group.updateMatrixWorld(true);
        car.anim(t, dt, { look: D.order && D.order.st === "drop" && bubT > 0 ? -.6 : 0 });
        if(mk.visible){ beam.rotation.y += dt; ring.scale.setScalar(1 + Math.sin(t * 3) * .06); }
        updateCam(dt);
        hudT -= dt; if(hudT <= 0){ hudT = .1; drawHud(); }
        navT -= dt; if(navT <= 0){ navT = .25; if(mk.visible) plan(mk.position.x, mk.position.z); navText(); drawMap(); }
        if(bubT > 0){ bubT -= dt; if(bubT <= 0) bub.hidden = true; }
      }
      renderer.render(scene, cam);
    }
  });

  // ---------- day start and end ----------
  async function dayIntro(){
    const dd = DAYS[S.day];
    newDay(); drawTop(true); phoneIdle(); setMarker(null);
    car.group.position.set(PL.x, 0, PL.z); car.group.rotation.y = PL.h; car.group.updateMatrixWorld(true);
    camPos.copy(car.world(5.5, 2.6, 4)); camLook.set(PL.x, 1, PL.z);
    const md = modal(`<div class="yr">${S.day + 1}-KUN · ${dd.n.toUpperCase()} · ${hhmm(dd.h * 60)}–${hhmm(dd.h * 60 + SHIFT)}</div><h2>${S.day === 0 ? "Birinchi smena" : "Yangi smena"}</h2>
      <p>${dd.note}</p>
      <table><tr><td>Bugungi reja (sof daromad)</td><td>${fmt(dd.goal)} so'm</td></tr><tr><td>Bakda benzin</td><td>${S.petrol.toFixed(1).replace(".", ",")} l</td></tr><tr><td>Ballonda metan</td><td>${S.cng.toFixed(1).replace(".", ",")} m³</td></tr><tr><td>Reyting</td><td>★ ${S.rating.toFixed(2).replace(".", ",")}</td></tr></table>
      <p class="sub">${S.day === 0 ? "Avval kamarni taqing (B). Buyurtmalar telefonda chiqadi: mashinani to'xtatib qabul qiling. Yoqilg'i kam: xaritadagi B (benzin) yoki M (metan) shoxobchasiga kiring." : "Kamarni unutmang (B)."}</p>
      <div class="acts"><button class="mbtn pri" data-v="go">Smenani boshlash</button><button class="mbtn" data-v="help">Qoidalar</button></div>`);
    let v = await btnWait(md, "[data-v]");
    if(v === "help"){ closeModal(); helpModal(); await new Promise(r => { const iv = setInterval(() => { if(ov.hidden){ clearInterval(iv); r(); } }, 200); }); }
    closeModal();
    // the driver walks from the house to the car and gets in
    busy = true;
    const w = car.walker; const start = car.world(-3.4, 0, -2.6); w.visible = true; car.setDriverVisible(false); w.position.set(start.x, CURB, start.z);
    for(const [a, b] of [[-.4, -3.4], [1.4, -2.2], [1.35, .05]]){ const p = car.world(a, 0, b); await walkTo(w, p.x, p.z, 1.6); }
    await tween(.35, u => car.setDoor(u));
    w.visible = false; car.setDriverVisible(true);
    await tween(.35, u => car.setDoor(1 - u));
    busy = false; running = true; D.offerT = 3;
    toggleBelt(); toggleBelt(); // shows the belt state
    say("Dispetcher", S.day === 0 ? "Xush kelibsiz! Kamarni taqing (B) va liniyaga chiqing." : "Xayrli kun! Liniyaga chiqdingiz.", 3.5);
  }
  async function dayEnd(){
    running = false; setMarker(null);
    const dd = DAYS[S.day];
    const fines = D.fines.reduce((a, f) => a + f.sum, 0), finesHalf = fines / 2;
    const n = D.gross - D.comm - D.fuel + D.tips - finesHalf;
    const ok = n >= dd.goal;
    const res = { day: S.day, gross: D.gross, comm: D.comm, fuel: D.fuel, tips: D.tips, fines, net: n, trips: D.trips, food: D.food, goal: dd.goal, ok, rating: S.rating };
    S.days[S.day] = res; S.day++;
    const last = S.day >= DAYS.length;
    save();
    const md = modal(`<div class="yr">${res.day + 1}-KUN YAKUNI · ${dd.n.toUpperCase()}</div><h2>${ok ? "Reja bajarildi" : "Reja bajarilmadi"}</h2>
      <table>
        <tr><td>Yo'l haqi (${D.trips} ta safar, shundan ${D.food} ta yetkazish)</td><td class="pos">+${fmt(D.gross)}</td></tr>
        ${D.tips ? `<tr><td>Choychaqa</td><td class="pos">+${fmt(D.tips)}</td></tr>` : ""}
        <tr><td>Agregator komissiyasi (taxminan ${Math.round(COMMISSION * 100)}%)</td><td class="neg">−${fmt(D.comm)}</td></tr>
        <tr><td>Sarflangan yoqilg'i<br><small>bakda qolgani ertangi kunga o'tadi</small></td><td class="neg">−${fmt(D.fuel)}</td></tr>
        ${D.fines.map(f => `<tr><td>Jarima: ${FINES[f.id].n}<br><small>${fmt(f.sum)} so'm, 15 kun ichida to'lansa 50% chegirma</small></td><td class="neg">−${fmt(f.sum / 2)}</td></tr>`).join("")}
        <tr class="t"><td>Sof daromad</td><td class="${n >= 0 ? "pos" : "neg"}">${n >= 0 ? "" : "−"}${fmt(Math.abs(n))} so'm</td></tr>
        <tr><td>Reja</td><td>${fmt(dd.goal)} so'm</td></tr>
        <tr><td>Reyting</td><td>★ ${S.rating.toFixed(2).replace(".", ",")}</td></tr>
      </table>
      ${fines ? `<p class="sub">Bitta jarima bir necha kunlik daromadni olib ketadi: ${fmt(fineSum("sp1"))} so'm (eng kichik tezlik jarimasi) bu taxminan ${Math.max(1, Math.round(fineSum("sp1") / Math.max(20000, D.gross / Math.max(1, D.trips))))} ta safar haqi.</p>` : `<p class="sub">Bugun birorta ham jarima yo'q: barakalla.</p>`}
      <div class="acts">${last ? `<button class="mbtn pri" data-v="week">Hafta yakuni</button>` : `<button class="mbtn pri" data-v="next">Keyingi kun</button>`}<button class="mbtn" data-v="exit">Chiqish</button></div>`, "resm");
    const v = await btnWait(md, "[data-v]"); closeModal();
    if(v === "exit") return exit();
    if(v === "week") return weekEnd();
    dayIntro();
  }
  async function weekEnd(){
    const tot = S.days.reduce((a, d) => a + d.net, 0), okN = S.days.filter(d => d.ok).length, finesN = S.days.reduce((a, d) => a + (d.fines ? 1 : 0), 0);
    const stars = okN >= 5 && S.rating >= 4.7 && !finesN ? 3 : okN >= 3 ? 2 : 1;
    S.ended = true; save();
    if(opts.onFinish) opts.onFinish({ score: Math.round(tot / 1000), stars, net: tot });
    const md = modal(`<div class="yr">HAFTA YAKUNI</div><h2>${"★".repeat(stars)}${"☆".repeat(3 - stars)} Haftalik natija</h2>
      <table>${S.days.map(d => `<tr><td>${d.day + 1}-kun, ${DAYS[d.day].n}: ${d.trips} ta safar${d.fines ? ", jarima bor" : ""}</td><td class="${d.ok ? "pos" : "neg"}">${fmt(d.net)} so'm</td></tr>`).join("")}<tr class="t"><td>Jami sof daromad</td><td>${fmt(tot)} so'm</td></tr><tr><td>Reyting</td><td>★ ${S.rating.toFixed(2).replace(".", ",")}</td></tr></table>
      <p>Taksi haydovchisi o'z vaqtini o'zi boshqaradi, lekin daromad yo'l haqi, komissiya, yoqilg'i va jarimalar orasidagi farqdan iborat. Xavfsiz va qoidaga muvofiq haydash eng foydali yo'l.</p>
      <div class="acts"><button class="mbtn pri" data-v="new">Yangi hafta</button><button class="mbtn" data-v="exit">Chiqish</button></div>`, "resm");
    const v = await btnWait(md, "[data-v]"); closeModal();
    if(v === "exit") return exit();
    const ay = S.ayol; S = fresh(); S.ayol = ay; save(); dayIntro();
  }

  async function setup(){
    newDay(); drawTop(true); phoneIdle();
    car.group.position.set(PL.x, 0, PL.z); car.group.rotation.y = PL.h; car.group.updateMatrixWorld(true);
    camPos.copy(car.world(6, 2.8, 5)); camLook.set(PL.x, 1, PL.z);
    if(opts.test){ window.TKG = { info: () => renderer.info.render, sim(sec, inp = {}){ Object.assign(keys, inp); const n = Math.round(sec * 30); for(let q = 0; q < n; q++){ const dt = 1 / 30; for(let i = tweens.length - 1; i >= 0; i--){ const tw = tweens[i]; tw.t += dt; const u = Math.min(1, tw.t / tw.sec); tw.fn(u); if(u >= 1){ tweens.splice(i, 1); tw.res(); } } if(running){ simT += dt; physics(dt); rules(dt); orders(dt); D.t += dt / MIN; } traffic.update(dt, simT, PL, peds); peds.update(dt, simT, simT, PL); } for(const k of Object.keys(inp)) keys[k] = false; }, get S(){ return S; }, get D(){ return D; }, PL, city, car, traffic, keys, accept, act, refuel, dayEnd, makeOffer, toggleBelt, setRun: v => { running = v; }, get busy(){ return busy; } }; }
    const can = saved && saved.v === 1 && !saved.ended && saved.day > 0 && saved.day < DAYS.length;
    const pm = W.portrait(DRIVERS.m, "happy"), pf = W.portrait(DRIVERS.f, "happy");
    $(".hk-me img").src = S.ayol ? pf : pm;
    const md = modal(`<div class="yr">KASB SINOVI · 5 KUNLIK ISH HAFTASI</div><h2>Taksi haydovchisi</h2>
      <p class="lead">Siz Toshkentda taksi va yetkazib berish xizmatida ishlaysiz. Telefonda buyurtmalar chiqadi: yo'lovchini olib boring yoki taomni mijozga yetkazing. Yoqilg'ini o'zingiz quyasiz, jarimalarni ham o'zingiz to'laysiz.</p>
      <div class="feat"><div><b>Haqiqiy narxlar</b>Toshkentdagi «Start» taksi tarifi, benzin va metan narxlari</div><div><b>Jarimalar</b>2026-yil BHM bo'yicha: tezlik, qizil chiroq, kamar, telefon</div><div><b>Ikki xil ish</b>Yo'lovchi tashish va taom yetkazish</div><div><b>Shahar</b>Svetoforlar, kameralar, piyodalar, tirbandlik</div></div>
      <p class="sub">Haydovchini tanlang:</p>
      <div class="gsel"><button data-g="m" aria-pressed="${!S.ayol}"><img alt="" src="${pm}">Erkak</button><button data-g="f" aria-pressed="${!!S.ayol}"><img alt="" src="${pf}">Ayol</button></div>
      <div class="acts">${can ? `<button class="mbtn" data-v="cont">Davom ettirish (${saved.day + 1}-kun)</button>` : ""}<button class="mbtn pri" data-v="new">Yangi hafta</button><button class="mbtn" data-v="exit">Chiqish</button></div>`, "start");
    md.querySelectorAll("[data-g]").forEach(b => b.onclick = () => { S.ayol = b.dataset.g === "f"; md.querySelectorAll("[data-g]").forEach(x => x.setAttribute("aria-pressed", x === b)); car.setDriver(meSpec()); $(".hk-me img").src = S.ayol ? pf : pm; });
    const v = await btnWait(md, "[data-v]"); closeModal();
    if(v === "exit") return exit();
    if(v === "cont" && can){ const ay = S.ayol; S = Object.assign(fresh(), saved); if(ay !== saved.ayol) S.ayol = ay; }
    else { const ay = S.ayol; S = fresh(); S.ayol = ay; }
    car.setDriver(meSpec()); $(".hk-me img").src = S.ayol ? pf : pm;
    save();
    dayIntro();
  }
  function exit(){
    dead = true; running = false; if(D && S.day < DAYS.length && D.t > 0) save();
    window.removeEventListener("keydown", onKey); window.removeEventListener("keyup", onKey);
    W.dispose(); root.remove(); if(opts.onExit) opts.onExit();
  }
  await setup();
  return { exit };
}
if(typeof window !== "undefined") window.TaksiGame = { start };
