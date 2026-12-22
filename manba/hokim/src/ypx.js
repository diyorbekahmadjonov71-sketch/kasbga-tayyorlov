// YPX inspektori: 5 kunlik xizmat. The player is a road patrol inspector: patrols the city in a marked car, stops
// offenders, chases those who flee, deals with crashes, directs a crossing whose lights have failed. Uzbek, Russian, English.
import CSS from "./style.css";
import UI_CSS from "./tkui.css";
import { createStage } from "./vstage.js";
import { THREE, Batcher, mat, box, cyl, rbox, cone, textTex } from "./tkkit.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { buildCity, createTraffic, createPeds, lightOf, OVER, X, NB, P, RW, HW, HALF, CURB, WALK } from "./tkcity.js";
import { lanePt, DIRS } from "./tktraffic.js";
import { createPatrol } from "./ypxcar.js";
import { createHome } from "./home.js";
import { HOME, HUI, FAMILY } from "./ypxhome.js";
import { createCar } from "./tkcar.js";
import { makeVehicle } from "./cars.js";
import { personSpec, makePerson, animPerson, setPose, setMood, setTalking } from "./people.js";
import { BHM, FINES, fineSum, METERS, DAYS, CASES, FATHER, CRASH, UI, RULES, SOURCES } from "./ypxdata.js";

const KEY = "kasb-ypx-v1", LKEY = "bilga-lang", LANGS = ["uz", "ru", "en"];
const fmt = n => Math.round(n).toLocaleString("ru-RU");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c]));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const hhmm = m => String(Math.floor(m / 60) % 24).padStart(2, "0") + ":" + String(Math.floor(m % 60)).padStart(2, "0");
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const NAVY = "#1b2a4a";
export const INSPECTOR = {
  m: { seed: 31, female: false, age: "adult", skin: "#e0ac83", hair: "#1d1612", eye: "#4a2c17", moustache: false, beard: false, uniform: NAVY, rank: 2, hat: "furaj", capBand: "#101a30", reflect: "#c9e265", baton: true },
  f: { seed: 32, female: true, age: "adult", skin: "#efc9a8", hair: "#3b2414", eye: "#4a2c17", scarf: null, style: 1, uniform: NAVY, rank: 2, hat: "furaj", capBand: "#101a30", reflect: "#c9e265", baton: true }
};
const fresh = () => ({ v: 1, day: 0, ayol: false, m: { i: 60, x: 65, q: 70, h: 90 }, days: [], bribe: 0, ended: false, fam: 70 });

export async function start(host, opts = {}){
  let li = 0; try { li = Math.max(0, LANGS.indexOf(localStorage.getItem(LKEY))); } catch(e){}
  if(opts.lang) li = Math.max(0, LANGS.indexOf(opts.lang));
  const t_ = a => Array.isArray(a) ? a[li] : a;           // the text in the chosen language
  if(!document.getElementById("hk-css")){ const st = document.createElement("style"); st.id = "hk-css"; st.textContent = CSS; document.head.appendChild(st); }
  const root = document.createElement("div"); root.className = "hk tk yp"; root.setAttribute("role", "application");
  root.innerHTML = `
  <canvas class="hk-cv" tabindex="0"></canvas>
  <header class="hk-top">
    <div class="hk-me"><img alt=""><div><b class="yp-ti"></b><span class="tk-date"></span></div></div>
    <div class="hk-ms yp-ms"></div>
    <div class="hk-btns"><button class="hk-b" data-a="siren" aria-pressed="false"></button><button class="hk-b" data-a="body" aria-pressed="false"></button><button class="hk-b" data-a="cam"></button><button class="hk-b" data-a="help"></button><button class="hk-b" data-a="exit"></button></div>
  </header>
  <canvas class="tk-map" width="340" height="340"></canvas>
  <div class="tk-nav" hidden><b></b><span></span></div>
  <div class="tk-dash"><div class="tk-spd"><b>0</b><small></small></div><div class="tk-lim"><span>60</span></div><div class="tk-belt yp-bar"></div></div>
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
  .yp.sc .tk-map,.yp.sc .tk-dash,.yp.sc .tk-phone,.yp.sc .tk-nav,.yp.sc .tk-touch,.yp.sc .tk-act{display:none}
  @media (max-width:900px),(pointer:coarse){.yp-ms .hk-m{min-width:76px;padding:4px 7px}.yp-talk{bottom:8px;padding:11px 12px}.yp-talk .s{font-size:15px}.yp-talk .os button{font-size:13.5px;min-height:44px}.yp .tk-nav{bottom:206px}}
  @media (max-width:620px){.yp .hk-me div{display:none}.yp .hk-top{gap:6px;padding:6px 8px;flex-wrap:wrap}.yp-ms{grid-template-columns:repeat(4,minmax(0,1fr))}.yp-ms .hk-m{min-width:0;flex:1}.yp-ms .hk-m small{font-size:10px}.yp .hk-btns{width:100%;justify-content:space-between}.yp .tk-phone{top:calc(var(--topH,64px) + 86px);left:8px;right:8px;width:auto}.yp .tk-dash{max-width:none}}`;
  root.appendChild(extra);
  const $ = s => root.querySelector(s);
  const cv = $(".hk-cv"), ov = $(".hk-ov"), topEl = $(".hk-top"), msEl = $(".yp-ms"), phone = $(".tk-phone"), phoneB = $(".tk-ph-b"), phoneS = $(".tk-ph-s"), toasts = $(".tk-toasts"), actBtn = $(".tk-act"), mapCv = $(".tk-map"), navEl = $(".tk-nav"), fadeEl = $(".hk-fade"), talkEl = $(".yp-talk");
  const lowPower = window.innerWidth < 760 || /Android|iPhone|iPad/i.test(navigator.userAgent), touch = matchMedia("(pointer: coarse)").matches || opts.touch;
  const label = (uk, kb) => t_(UI[uk]) + (touch || !kb ? "" : " (" + kb + ")");
  function labels(){
    document.documentElement.lang = LANGS[li]; root.setAttribute("aria-label", t_(UI.title)); $(".yp-ti").textContent = t_(UI.title); $(".yp-r").textContent = t_(UI.radio); $(".tk-spd small").textContent = t_(UI.kmh);
    const b = a => root.querySelector(`.hk-btns [data-a=${a}]`); b("siren").textContent = label("siren", "L"); b("body").textContent = label("body", "K"); b("cam").textContent = label("view", "C"); b("help").textContent = t_(UI.rules); b("exit").textContent = t_(UI.exit);
    root.querySelectorAll(".tk-touch button").forEach(q => { const n = t_(UI.touch[q.dataset.k]); q.setAttribute("aria-label", n); if(q.dataset.k === "gas" || q.dataset.k === "brake") q.textContent = n; });
  }
  labels();
  ov.hidden = false; ov.innerHTML = `<div class="md"><h2>${t_(UI.loading)}</h2><p class="sub">${t_(UI.loading2)}</p></div>`;
  try { await document.fonts.load("800 40px Rubik"); } catch(e){}
  await new Promise(r => setTimeout(r, 30));
  const setTopH = () => root.style.setProperty("--topH", topEl.offsetHeight + "px"); new ResizeObserver(setTopH).observe(topEl); setTopH();
  const W = createStage(cv, { lowPower, keep: !!opts.keep }), renderer = W.renderer;
  renderer.shadowMap.type = lowPower ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;

  // ---------- scene ----------
  const scene = new THREE.Scene(); scene.fog = new THREE.Fog("#bcd9e8", 170, 640);
  { const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .3; pm.dispose(); }
  const skyM = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { a: { value: new THREE.Color() }, b: { value: new THREE.Color() } }, vertexShader: "varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "uniform vec3 a;uniform vec3 b;varying float h;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(-.02,.42,h)),1.);\n#include <colorspace_fragment>\n}" });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1900, 20, 12), skyM); sky.renderOrder = -1; scene.add(sky);
  const hemi = new THREE.HemisphereLight("#eaf4ff", "#6b7a55", 1); scene.add(hemi);
  const sun = new THREE.DirectionalLight("#fff3dc", 2.3); sun.castShadow = true; sun.shadow.mapSize.set(lowPower ? 1024 : 2048, lowPower ? 1024 : 2048);
  { const c = sun.shadow.camera; c.left = c.bottom = -62; c.right = c.top = 62; c.near = 10; c.far = 260; } sun.shadow.bias = -.0006; sun.shadow.normalBias = .03; scene.add(sun); scene.add(sun.target);
  const cam = new THREE.PerspectiveCamera(60, 1, .1, 2600);
  const city = buildCity(scene, { lowPower });
  let mark = null; // the car the current call is about
  const traffic = createTraffic(scene, city, lowPower ? 14 : 26, { lowPower, on: { parked: c => { c.stoppedAt = simT; }, crash: (c, o) => onCrash(c, o), busStop: (c, st) => boardBus(st) } });
  const peds = createPeds(scene, city, lowPower ? 9 : 20, { lowPower }); peds.cars = traffic.cars;
  let S = fresh(), saved = null; try { saved = JSON.parse(localStorage.getItem(KEY) || "null"); } catch(e){}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e){} };
  const meSpec = () => INSPECTOR[S.ayol ? "f" : "m"];
  const car = createPatrol(scene, meSpec(), { lowPower, plate: "01 104 YPX", unit: "104" }); car.setScreen(mapCv);
  const mate = createPatrol(scene, INSPECTOR.m, { lowPower, plate: "01 117 YPX", unit: "117", lamps: false }); mate.group.position.set(0, -60, 0); mate.group.updateMatrixWorld(true);
  car.setCabin(false); const mateOb = { x: 9e3, z: 9e3, r: 2.4, v: 0 }; traffic.obst.push(mateOb);

  // the post: a small cabin at the back of the pavement
  const POST = (() => { const b = city.blockAt(2, 4), x = b.cx, z = b.z0 + 4.75; const B = new Batcher();
    B.add(rbox(5.4, 2.6, 2.1, .06), mat("#f1f3f5", { r: .6 }), x, CURB + 1.3, z); B.add(box(5.6, .16, 2.4), mat(NAVY, { r: .5 }), x, CURB + 2.68, z); B.add(box(5.42, .3, 2.12), mat(NAVY, { r: .5 }), x, CURB + .5, z);
    B.add(box(2.6, 1, .04), mat("#7fb0cc", { r: .08, m: .4 }), x - .9, CURB + 1.6, z - 1.06); B.add(box(.9, 2, .05), mat("#2f3a4a", { r: .5 }), x + 1.7, CURB + 1.02, z - 1.06); B.build(scene);
    const s = new THREE.Mesh(new THREE.PlaneGeometry(3.4, .55), new THREE.MeshStandardMaterial({ map: textTex("YPX", { w: 512, h: 84, fg: "#ffffff", bg: NAVY }), roughness: .5, emissive: "#ffffff", emissiveIntensity: .05 })); s.position.set(x, CURB + 3.05, z - 1.1); s.rotation.y = Math.PI; scene.add(s);
    return { x, z, door: { x: x + 1.7, z: b.z0 + 3.4 }, road: { x: x + 5, z: b.z0 - 5.4 } }; })();

  // a soft light on faces during a conversation
  const face = new THREE.PointLight("#fff1dc", 0, 7, 1.4); scene.add(face);

  // markers: a light column on a place, an arrow over a car
  const mk = new THREE.Group(); mk.visible = false; scene.add(mk);
  const beamM = new THREE.MeshBasicMaterial({ color: "#2f8cff", transparent: true, opacity: .3, depthWrite: false, side: THREE.DoubleSide }), ringM = new THREE.MeshBasicMaterial({ color: "#2f8cff", transparent: true, opacity: .7, depthWrite: false, side: THREE.DoubleSide });
  { const b = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 24, 20, 1, true), beamM); b.position.y = 12; mk.add(b); const r = new THREE.Mesh(new THREE.RingGeometry(4.2, 5, 36), ringM); r.rotation.x = -Math.PI / 2; r.position.y = .06; mk.add(r); }
  const arrow = new THREE.Mesh(cone(.55, 1.2, 4).rotateX(Math.PI), new THREE.MeshBasicMaterial({ color: "#ff8a1f" })); arrow.visible = false; scene.add(arrow);
  let goal = null; // { x, z } the navigator leads here
  const setGoal = (p, beam = true) => { goal = p; mk.visible = !!p && beam; if(p) mk.position.set(p.x, 0, p.z); };

  // people waiting for the bus at the stops nearest to the player
  const waiters = []; for(let q = 0; q < (lowPower ? 3 : 6); q++){ const g = makePerson(personSpec(880 + q), "calm"); g.scale.setScalar(.86); g.position.y = -50; scene.add(g); waiters.push({ g, st: null, t: 0 }); }
  function tendWaiters(dt, t){
    for(const w of waiters){ if(w.st && Math.hypot(w.g.position.x - PL.x, w.g.position.z - PL.z) > 130) w.st = null; if(w.t > 0){ w.t -= dt; continue; }
      if(!w.st){ const c = city.stops.filter(s => { const d = Math.hypot(s.door.x - PL.x, s.door.z - PL.z); return d > 45 && d < 120 && waiters.filter(o => o.st === s).length < 3; }); const s = c[Math.floor(Math.random() * c.length)]; if(s){ const k = [0, 1, 2].find(q => !waiters.some(o => o.st === s && o.k === q)); w.st = s; w.k = k; const p = s.wait[k]; w.g.position.set(p.x, CURB, p.z); w.g.rotation.y = p.ry + (Math.random() - .5) * .6; } else w.g.position.y = -50; }
      else animPerson(w.g, t, dt);
    }
  }
  function boardBus(st){ for(const w of waiters) if(w.st === st){ w.boarding = st; tweens.push({ t: 0, sec: 1.6, fn: u => { w.g.position.x += (st.door.x - w.g.position.x) * u * .2; w.g.position.z += (st.door.z - w.g.position.z) * u * .2; w.g.rotation.y = Math.atan2(st.door.x - w.g.position.x, st.door.z - w.g.position.z); w.g.userData.anim = "walk"; }, res: () => { w.g.position.y = -50; w.g.userData.anim = "idle"; w.st = null; w.t = 14; } }); } }

  // ---------- state ----------
  const PL = { x: 0, z: 0, h: 0, v: 0, steer: 0, siren: false };
  let D = null, running = false, dead = false, camMode = 0, idleT = 0, simT = 0, busy = false, shot = null, warnT = {};
  const keys = {}, tweens = [], extras = []; // extras: people and things of the current scene
  const tween = (sec, fn) => new Promise(res => tweens.push({ t: 0, sec: opts.fast ? .01 : sec, fn, res })), wait = sec => tween(sec, () => {});
  const runTweens = dt => { for(let i = tweens.length - 1; i >= 0; i--){ const w = tweens[i]; w.t += dt; const u = Math.min(1, w.t / w.sec); w.fn(u); if(u >= 1){ tweens.splice(i, 1); w.res(); } } };
  const fade = async fn => { fadeEl.classList.add("on"); await wait(.35); await fn(); await wait(.15); fadeEl.classList.remove("on"); };

  function applyLight(kind){
    const night = kind === "night", eve = kind === "eve";
    skyM.uniforms.a.value.set(night ? "#070d1a" : eve ? "#5f7fae" : "#4f97d6"); skyM.uniforms.b.value.set(night ? "#1a2740" : eve ? "#f0bd8c" : "#cfe6f2"); scene.fog.color.set(night ? "#131d31" : eve ? "#e2b795" : "#c5dfec");
    hemi.intensity = night ? .3 : eve ? .75 : .95; hemi.color.set(night ? "#7f9cc9" : eve ? "#ffd9b8" : "#eaf4ff"); scene.environmentIntensity = night ? .12 : .3;
    sun.intensity = night ? .3 : eve ? 1.9 : 2.5; sun.color.set(night ? "#9fb6ff" : eve ? "#ffb070" : "#fff3dc"); S._sun = night ? [-.3, 1, -.4] : eve ? [-1, .42, .3] : [.5, 1, .35];
    city.setNight(night ? 1 : eve ? .35 : 0); car.setNight(night ? 1 : eve ? .3 : 0); mate.setNight(night ? 1 : .2); renderer.toneMappingExposure = night ? 1.25 : 1.02;
  }

  // ---------- messages ----------
  function toast(title, text, cls = ""){ const d = document.createElement("div"); d.className = "tk-fine " + cls; d.innerHTML = `<b>${esc(title)}</b>${esc(text || "")}`; toasts.prepend(d); setTimeout(() => d.remove(), 4300); while(toasts.children.length > 3) toasts.lastChild.remove(); }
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
  const R = Math.random, dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
  function newDay(){
    const dd = DAYS[S.day];
    clearScene(); OVER.clear(); city.dead.clear();
    D = { day: S.day, t: 0, k: -1, gap: 7, call: null, phase: "patrol", stops: 0, reps: [], chases: 0, helped: 0, inBox: null, over: false, before: { ...S.m } };
    S.body = false; PL.siren = false; Object.assign(PL, { x: POST.road.x, z: POST.road.z, h: Math.PI / 2, v: 0, steer: 0 }); applyLight(dd.light);
    traffic.setFar(PL); for(const c of traffic.cars.slice()) if(dist(c, PL) < 26 && c.kind === "car") traffic.place(c);
  }
  function clearScene(){
    for(const e of extras.splice(0)) scene.remove(e);
    if(mark){ if(traffic.cars.includes(mark)) traffic.remove(mark); mark.cc.dispose(); mark = null; }
    for(const c of traffic.cars) if(c.frozen){ c.frozen = false; }
    traffic.obst.length = 0; traffic.obst.push(mateOb); mateOb.x = 9e3; mate.group.position.set(0, -60, 0); mate.group.updateMatrixWorld(true); mate.setBar(false, 0);
    for(let i = peds.peds.length - 1; i >= 0; i--) if(peds.peds[i].kid){ scene.remove(peds.peds[i].g); peds.peds.splice(i, 1); }
    setGoal(null); arrow.visible = false; phone.classList.remove("hot");
  }
  function nextCall(){ D.k++; const id = DAYS[S.day].calls[D.k]; if(!id){ D.over = true; dayEnd(); return; }
    D.call = id; D.phaseT = 0;
    if(CASES[id]) beginStop(id); else if(id === "accident" || id === "accident2") beginCrash(id === "accident" ? "a" : "b"); else if(id === "lights") beginLights(); else if(id === "school") beginSchool(); else if(id === "father") beginFather(); }
  function done(){ // back on patrol
    clearScene(); D.phase = "patrol"; D.gap = 6; D.t += 38; mark = null; radio(UI.wait, UI.patrol); running = true; busy = false; shot = null; closeTalk(); cv.focus();
  }

  // ---------- a car to stop ----------
  function beginStop(id){
    const cs = CASES[id];
    const cc = createCar(scene, cs.who, { look: "civil", color: cs.col, lowPower, plate: "01 " + String.fromCharCode(65 + id.length) + " " + (100 + (cs.who.seed * 7) % 900) + " " + "ABCDE"[id.length % 5] + "A" });
    if(id === "tint") cc.group.traverse(m => { if(m.isMesh && m.material.transparent && m.material.opacity > .5) m.material = new THREE.MeshStandardMaterial({ color: "#050608", roughness: .06, metalness: .5 }); });
    cc.setNight(DAYS[S.day].light === "night" ? 1 : .2);
    const c = traffic.add("civil", 0, { car: cc, cc, cs, id, pace: .82 }); if(lowPower) cc.group.traverse(m => { m.castShadow = false; });
    // put it on a free stretch in view range, ahead of the player where possible
    let best = null;
    for(let q = 0; q < 260; q++){
      const d = ["E", "W", "S", "N"][Math.floor(R() * 4)], line = Math.floor(R() * (NB + 1)), s = Math.floor(R() * NB), lane = R() < .5 ? 0 : 1, p = X(s) + 22 + R() * (P - 44), [x, z] = lanePt(d, line, traffic.LANES[lane], p);
      const dd = Math.hypot(x - PL.x, z - PL.z); if(dd < 60 || dd > 190) continue;
      if(traffic.cars.some(o => o !== c && Math.hypot(o.x - x, o.z - z) < 13)) continue;
      const f = (x - PL.x) * Math.sin(PL.h) + (z - PL.z) * Math.cos(PL.h), sc = (f > 0 ? 40 : 0) - Math.abs(dd - 90) * .4 + (DIRS[d][0] * Math.sin(PL.h) + DIRS[d][1] * Math.cos(PL.h)) * 25; if(!best || sc > best[0]) best = [sc, d, line, lane, p];
    }
    if(best) traffic.put(c, best[1], best[2], best[3], best[4], 8); else traffic.place(c);
    if(cs.over) c.over = cs.over; if(cs.viol === "red") c.jump = true;
    mark = c; D.phase = "find"; D.tail = 0; D.findT = 0; radio(cs.radio, UI.duty, `<div class="ln"><span>${t_(UI.dist)}</span><b class="tk-left">…</b></div>`); beep();
  }
  function flowStop(dt){
    const c = mark, cs = c.cs, d = dist(c, PL), left = phoneB.querySelector(".tk-left"); if(left) left.textContent = Math.round(d) + " " + t_(UI.metre);
    goal = { x: c.x, z: c.z }; mk.visible = false; arrow.visible = true; arrow.position.set(c.x, 3.1 + Math.sin(simT * 4) * .18, c.z); arrow.rotation.y += dt * 2;
    if(cs.viol === "weave" && !c.turn && !c.pull) c.offT = traffic.LANES[c.lane] + Math.sin(simT * 1.6) * .5;
    if(D.phase === "find"){
      D.findT += dt; c.pace = D.findT > 90 ? .4 : D.findT > 45 ? .58 : .82; // the longer the search, the slower it goes: nobody should have to circle for minutes
      const fx = Math.sin(c.ry), fz = Math.cos(c.ry), back = (PL.x - c.x) * fx + (PL.z - c.z) * fz;
      if(PL.siren && (d < 14 || (d < 20 && back < 2))) D.tail += dt; else D.tail = Math.max(0, D.tail - dt * .5);
      if(D.tail > 1.1){
        if(cs.flee){ c.kind = "flee"; c.fast = cs.flee; c.over = 0; D.phase = "chase"; D.chases++; D.prog = 0; D.helpT = -1; D.chT = 0; D.far = 0; D.risk = 0;
          radio(UI.chaseT, UI.chase, `<div class="ln"><span>${t_(UI.dist)}</span><b class="tk-left">…</b></div><div class="bar"><u></u></div><div class="bt"><button class="ok" data-a="backup">${label("help", "").replace(" (R)", touch ? "" : " (R)")}</button><button data-a="quit">${touch ? t_(UI.quit).replace(" (X)", "") : t_(UI.quit)}</button></div>`, true); beep(); }
        else { c.pull = true; c.over = 0; D.phase = "pull"; radio(UI.pulling, UI.duty); }
      } else if(d < 45 && !D.hint){ D.hint = true; radio(UI.behind, UI.duty, `<div class="ln"><span>${t_(UI.dist)}</span><b class="tk-left">…</b></div>`); }
    }
    if(D.phase === "chase") chase(dt, c, d);
    if(D.phase === "pull" && c.parked){ D.phase = "walk"; radio(UI.parkB, UI.duty); }
    if(D.phase === "pull"){ D.pullT = (D.pullT || 0) + dt; if(D.pullT > 40 && !c.turn){ c.parked = true; } }
  }
  function chase(dt, c, d){
    c.from = { x: PL.x, z: PL.z }; D.chT += dt;
    D.prog = clamp(D.prog + dt * (d < 34 && PL.siren ? .075 : d < 65 ? .03 : d > 95 ? -.03 : 0) * (D.helpT >= 0 ? 1.7 : 1), 0, 1);
    if(D.helpT >= 0) D.helpT += dt; D.far = d > 170 ? D.far + dt : 0;
    const u = phoneB.querySelector(".bar u"); if(u) u.style.width = D.prog * 100 + "%";
    const loc = city.locate(PL.x, PL.z); if((loc.seg && loc.seg.school) || peds.crossing().some(p => dist(p, PL) < 16)) D.risk = 14; D.risk = Math.max(0, D.risk - dt);
    if(D.prog >= 1 && !c.turn){ caught(c, UI.blocked); }
    else if(D.far > 7 || D.chT > 150) endChase(UI.lost, { x: -1, i: -3 });
  }
  function caught(c, text){
    c.kind = "car"; c.pull = false; c.frozen = true; c.parked = true; c.v = 0; PL.v *= .6; D.phase = "walk";
    // the second crew stands across the lanes in front of it
    const f = [Math.sin(c.ry), Math.cos(c.ry)]; mate.group.position.set(c.x + f[0] * 6.4, 0, c.z + f[1] * 6.4); mate.group.rotation.y = c.ry + 1.15; mate.group.updateMatrixWorld(true); mateOb.x = mate.group.position.x; mateOb.z = mate.group.position.z;
    for(const o of traffic.cars.slice()) if(o !== c && o.kind === "car" && Math.hypot(o.x - mateOb.x, o.z - mateOb.z) < 6) traffic.place(o);
    radio(text, UI.duty); toast(t_(UI.chase), t_(text), "ok"); beep();
  }
  function onCrash(c, o){ if(D && D.phase === "chase" && c === mark){ o.frozen = true; c.crashed = true; D.stay = o; caught(c, UI.crashed); eff({ x: -4 }); } else { c.v = 0; } }
  function endChase(text, d){ const out = eff(d); toast(t_(UI.chase), t_(text), out.some(q => q[1] < 0) ? "w" : "ok"); done(); radio(text, UI.duty); }
  function quitChase(){ if(D && D.phase === "chase") endChase(UI.quitR, D.risk > 0 ? { x: 6, i: 2, q: 2 } : { x: 2, i: -2 }); }
  function backup(){ if(D && D.phase === "chase" && D.helpT < 0){ D.helpT = 0; const b = phoneB.querySelector("[data-a=backup]"); if(b){ b.disabled = true; b.textContent = t_(UI.helpOn); } eff({ q: 2 }); beep(); } }

  // ---------- walking and talking ----------
  function walkTo(p, x, z, sp = 1.7){ const x0 = p.position.x, z0 = p.position.z, L = Math.hypot(x - x0, z - z0); if(L < .05) return Promise.resolve(); p.userData.anim = "walk"; p.rotation.y = Math.atan2(x - x0, z - z0);
    return tween(L / sp, u => { p.position.x = x0 + (x - x0) * u; p.position.z = z0 + (z - z0) * u; if(p === car.walker) p.position.y += (kerbAt(p.position.x, p.position.z) - p.position.y) * .3; }).then(() => { p.userData.anim = "idle"; }); }
  const turnTo = (p, x, z) => { p.rotation.y = Math.atan2(x - p.position.x, z - p.position.z); };
  // while the inspector is on foot the camera walks behind his shoulder; it never ends up inside a wall or a car
  const foot = { on: false, h: 0, k: 0 }; let cut = false; // cut: a film cut, so the camera does not fly through his head or the car
  async function getOut(){ busy = true; PL.v = 0; car.setCabin(false); car.group.updateMatrixWorld(true); const w = car.walker;
    // first the door opens in full view, then he steps out and straightens up
    setShot(car.world(3.5, 1.55, 2.5), car.world(.75, .95, 0)); await wait(.35); await tween(.55, u => car.setDoor(u * u * (3 - 2 * u))); car.setDriverVisible(false); w.visible = true; await tween(.95, u => car.stepOut(u)); setPose(w, "stand"); w.position.y = 0;
    await tween(.45, u => car.setDoor(1 - u)); foot.on = true; foot.h = PL.h; shot = null; cut = true; return w; }
  async function getIn(){ const w = car.walker; car.group.updateMatrixWorld(true);
    // round the bonnet or the boot if he is on the other side of the car, never through it
    const l = w.position.clone().applyMatrix4(car.group.matrixWorld.clone().invert()); if(l.x < 1.05){ const a = l.z > -.4 ? 3.1 : -3.1; if(Math.abs(l.z) < 2.9){ const p = car.world(Math.min(l.x, -1.45), 0, a); await walkTo(w, p.x, p.z, 2.4); } const q = car.world(1.7, 0, a); await walkTo(w, q.x, q.z, 2.4); }
    const d = car.world(1.38, 0, -.05); await walkTo(w, d.x, d.z, 2.4); foot.on = false; setShot(car.world(3.4, 1.5, 2.4), car.world(.7, .95, 0)); cut = true; w.rotation.y = PL.h + Math.PI / 2; await tween(.45, u => car.setDoor(u)); await tween(.8, u => car.stepOut(1 - u)); w.visible = false; setPose(w, "stand"); car.setDriverVisible(true); await tween(.45, u => car.setDoor(1 - u)); busy = false; shot = null; }
  const setShot = (p, l) => { shot = { p, l, lift: 1 }; };

  async function talk(){
    const c = mark, cs = c.cs, cc = c.cc; D.phase = "talk"; D.stops++; arrow.visible = false; setGoal(null); c.frozen = true;
    cc.group.updateMatrixWorld(true); const at = cc.world(1.32, 0, -.1), w = await getOut(), head = cc.world(.37, 1.12, 0);
    setShot(cc.world(2.7, 1.7, 1.75), cc.world(.72, 1.08, -.1));
    const via = car.world(1.6, 0, 3.0); await walkTo(w, via.x, via.z, 2.6); await walkTo(w, at.x, at.z, 2.6); turnTo(w, head.x, head.z);
    cc.setGlass(false); cc.free = true; const drv = cc.driver; { const p = cc.world(1.5, 1.35, .9); face.position.copy(p); face.intensity = 5; }
    if(!cs.flee){
      const g = await ask(UI.duty, UI.greetQ, [UI.greetA, UI.greetB]);
      setTalking(w, false); setTalking(drv, true);
      const o = eff(g === 0 ? { i: 3, q: 2 } : { i: -6, q: -5 }); await ask(cs.name === "?" ? "" : cs.name, g === 0 ? UI.greetAr : UI.greetBr, [UI.next], chips(o));
      if(!S.body){ setBody(true); const o2 = eff({ q: -7, i: -4 }); await ask(cs.name, UI.noCam, [UI.next], chips(o2)); }
    } else if(!S.body){ setBody(true); eff({ q: -5 }); toast(t_(UI.camOff), "", "w"); }
    let step = cs, res = null, bribe = 0;
    while(step){
      setTalking(drv, true); if(cs.who.age !== "child") setMood(drv, step === cs ? (cs.flee ? "worried" : "calm") : "angry");
      const list = mix(step.opts), k = await ask(cs.name === "?" ? "—" : cs.name, step.say, list.map(o => o.t), step.base ? `<div class="doc"><b>${t_(UI.papers)}</b>${esc(t_(step.base))}</div>` : "");
      const op = list[k]; res = op; const out = eff(op.d); if(op.f){ D.reps.push(op.f); } if(op.bribe){ bribe = 1; S.bribe++; }
      setTalking(drv, false); setMood(drv, (op.d.i || 0) < -3 ? "angry" : (op.d.i || 0) > 2 ? "happy" : "calm");
      await ask("", op.r, [UI.next], chips(out, op.f)); step = op.next ? { ...op.next } : null;
    }
    closeTalk(); setTalking(drv, false); cc.free = false; cc.setGlass(true); face.intensity = 0;
    if(res.end === "escort") return escort(c);
    if(res.end === "tow"){ await fade(async () => { w.visible = false; car.setDriverVisible(true); }); busy = false; }
    else await getIn();
    if(D.stay){ D.stay.frozen = false; D.stay = null; }
    if(bribe) return bribeEnd();
    if(res.end !== "tow"){ // it drives away and disappears once far off
      c.frozen = c.parked = c.pull = false; c.offT = traffic.LANES[1]; c.kind = "car"; c.over = 0; c.jump = false; leaving.push(c); mark = null; }
    done();
  }
  const leaving = [];
  function tendLeaving(){ for(let i = leaving.length - 1; i >= 0; i--){ const c = leaving[i]; if(dist(c, PL) > 150){ traffic.remove(c); c.cc.dispose(); leaving.splice(i, 1); } } }

  // ---------- escort to the hospital ----------
  let trail = [];
  async function escort(c){
    await getIn(); const sp = city.pois.find(p => p.kind === "shifo").spot;
    c.manual = c.frozen = true; c.d = null; c.parked = false; D.phase = "escort"; const len = Math.abs(sp.x - PL.x) + Math.abs(sp.z - PL.z); D.left = len / 11 + 22; D.ob = { x: c.x, z: c.z, r: 1.6, v: 0 }; traffic.obst.push(D.ob);
    trail = [{ x: c.x, z: c.z }, { x: PL.x, z: PL.z }]; if(!PL.siren) setSiren(true); setGoal({ x: sp.x, z: sp.z });
    // the car behind first lets the patrol car go ahead
    const f = [Math.sin(c.ry), Math.cos(c.ry)]; if((PL.x - c.x) * f[0] + (PL.z - c.z) * f[1] < 4){ await fade(async () => { const px = c.x, pz = c.z; Object.assign(PL, { x: px + f[0] * 7, z: pz + f[1] * 7, h: c.ry, v: 0 }); trail = [{ x: px, z: pz }, { x: PL.x, z: PL.z }]; }); }
    radio(UI.escort, UI.duty, `<div class="ln"><span>${t_(UI.left)}</span><b class="yp-left"></b></div><div class="ln"><span>${t_(UI.toGo)}</span><b class="tk-left"></b></div>`, true); beep();
  }
  function flowEscort(dt){
    const c = mark, l = trail[trail.length - 1]; if(Math.hypot(PL.x - l.x, PL.z - l.z) > .6) trail.push({ x: PL.x, z: PL.z });
    let need = 9.5, k = trail.length - 1, px = PL.x, pz = PL.z; while(k >= 0){ const q = trail[k], s = Math.hypot(px - q.x, pz - q.z); if(s >= need){ const u = need / s; px += (q.x - px) * u; pz += (q.z - pz) * u; break; } need -= s; px = q.x; pz = q.z; k--; }
    if(k >= 0){ const mv = Math.hypot(px - c.x, pz - c.z); if(mv > .01){ c.ry = Math.atan2(px - c.x, pz - c.z) * 1; const st = Math.min(1, dt * 12); let dr = c.ry - c.g.rotation.y; dr = Math.atan2(Math.sin(dr), Math.cos(dr)); c.g.rotation.y += dr * st; c.x = px; c.z = pz; c.g.position.set(px, 0, pz); c.cc.roll(mv); } c.ry = c.g.rotation.y; if(k > 4) trail.splice(0, k - 4); }
    D.ob.x = c.x; D.ob.z = c.z; D.ob.v = PL.v; D.left -= dt; const e = phoneB.querySelector(".yp-left"), g = phoneB.querySelector(".tk-left"), d = dist(PL, goal);
    if(e) e.textContent = Math.max(0, Math.ceil(D.left)) + " " + t_(UI.sec); if(g) g.textContent = Math.round(d) + " " + t_(UI.metre);
    if(d < 11 && Math.abs(PL.v) < 2){ const ok = D.left > 0; eff(ok ? { i: 8, x: 4, q: 2 } : { i: 3 }); D.helped++; toast(t_(UI.duty), t_(ok ? UI.escortOk : UI.escortLate), "ok"); done(); radio(ok ? UI.escortOk : UI.escortLate, UI.duty); }
  }

  // ---------- a crash ----------
  const farSeg = (a, b, ok = () => true) => { const l = city.segs.filter(s => { const m = (s.a + s.b) / 2, x = s.ax === "x" ? m : s.c, z = s.ax === "x" ? s.c : m, d = Math.hypot(x - PL.x, z - PL.z); return d > a && d < b && s.n > 0 && s.n < NB && !s.school && ok(s); }); return l[Math.floor(R() * l.length)] || city.segs[40]; };
  const clearRoad = (x, z, r) => { traffic.setFar({ x, z }); for(const c of traffic.cars.slice()) if(c.kind === "car" && !c.cc && Math.hypot(c.x - x, c.z - z) < r) traffic.place(c); };
  function prop(g, x, z, ry = 0, r = 0){ g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g); extras.push(g); if(r) traffic.obst.push({ x, z, r, v: 0 }); return g; }
  function person(spec, x, z, ry, pose, y = 0){ const p = makePerson(personSpec(spec.seed, spec), spec.mood || "worried"); p.scale.setScalar(.86); if(pose) setPose(p, pose); prop(p, x, z, ry); p.position.y = y; p.userData.live = true; return p; }
  function ambulance(){ const g = makeVehicle("damas", .1, "#ffffff"); g.scale.setScalar(10.5); const r = mat("#d62f2f", { r: .5 }), m = (w, h, d, x, y, z, q = r) => { const o = new THREE.Mesh(box(w, h, d), q); o.position.set(x, y, z); g.add(o); }; m(.215, .02, .4, 0, .095, 0); m(.05, .016, .03, .04, .215, .1, mat("#2a55ff", { e: "#2a55ff", ei: 2 })); m(.05, .016, .03, -.04, .215, .1, mat("#2a55ff", { e: "#2a55ff", ei: 2 }));
    for(const s of [-1, 1]){ const t = new THREE.Mesh(new THREE.PlaneGeometry(.13, .05), new THREE.MeshStandardMaterial({ map: textTex("103", { w: 160, h: 62, fg: "#d62f2f", bg: "#ffffff" }), roughness: .5 })); t.position.set(s * .1085, .135, -.08); t.rotation.y = s * Math.PI / 2; g.add(t); } return g; }
  function beginCrash(id){
    const s = farSeg(110, 280, q => !city.stops.some(t => (t.d === "E" || t.d === "W" ? "x" : "z") === q.ax && t.line === q.n)), d = s.ax === "x" ? "E" : "S", m = (s.a + s.b) / 2, at = (off, p) => lanePt(d, s.n, off, p), ry = Math.atan2(DIRS[d][0], DIRS[d][1]);
    const [cx, cz] = at(5.2, m); clearRoad(cx, cz, 30);
    const a = makeVehicle("cobalt", .3, "#c9ced4"), b = makeVehicle("nexia", .4, "#8a2a2a"); for(const g of [a, b]) g.scale.setScalar(9);
    { const [x, z] = at(5.3, m - 2.7); prop(a, x, z, ry + .06, 2.1); } { const [x, z] = at(5.1, m + 2.1); prop(b, x, z, ry + .55, 2.2); }
    const gl = new THREE.MeshStandardMaterial({ color: "#cfe3ec", roughness: .1, metalness: .3 }); for(let q = 0; q < 16; q++){ const [x, z] = at(3.4 + R() * 3, m - 1.2 + R() * 2.4), g = new THREE.Mesh(new THREE.TetrahedronGeometry(.05 + R() * .05), gl); g.position.y = .03; prop(g, x, z, R() * 6); g.position.y = .03; }
    const side = (off, p) => at(off, p); // off > HW is the pavement
    { const [x, z] = side(HW + .55, m - 1); D.hurt = person({ seed: 741, female: true, shirt: "#c2367a", dress: "modern", scarf: null, mood: CRASH[id].hurt ? "sad" : "worried" }, x, z, ry + Math.PI / 2 + Math.PI, "sit", -.26); D.hurt.rotation.y = Math.atan2(cx - x, cz - z); if(!CRASH[id].hurt){ setPose(D.hurt, "stand"); D.hurt.position.y = CURB; } }
    { const [x, z] = side(HW + 1.2, m + 2.6), p = person({ seed: 743, female: false, shirt: "#3f8f6b", hat: "none" }, x, z, 0, null, CURB); turnTo(p, cx, cz); p.userData.anim = "phone"; }
    { const [x, z] = side(HW + 1.6, m + .9), p = person({ seed: 744, female: false, age: "old", hat: "doppi", dress: "chopon" }, x, z, 0, null, CURB); turnTo(p, cx, cz); }
    D.cr = { id, d, line: s.n, m, ry, at, cx, cz }; D.phase = "go"; D.scene = doCrash; const [gx, gz] = at(5.25, m - 13); D.stopAt = { x: gx, z: gz }; setGoal(D.stopAt); radio(CRASH[id].radio, UI.duty, `<div class="ln"><span>${t_(UI.toGo)}</span><b class="tk-left"></b></div>`, true); beep();
  }
  async function doCrash(){
    const c = D.cr, q = CRASH[c.id]; D.phase = "scene"; setGoal(null); { const [x, z] = c.at(5, c.m - 6.5); clearRoad(x, z, 11); for(const p of [c.m - 4.5, c.m - 8]){ const [a, b] = c.at(5, p); traffic.obst.push({ x: a, z: b, r: 1.5, v: 0 }); } } // the closed lane: nobody drives in between the patrol car and the crash
    const w = await getOut(); const [ox, oz] = c.at(3.7, c.m - 6); setShot(V3(...(() => { const [x, z] = c.at(-2.4, c.m - 6.5); return [x, 3.9, z]; })()), V3(c.cx, .7, c.cz)); await walkTo(w, ox, oz, 2.8); turnTo(w, c.cx, c.cz);
    const rank = { cones: 0, call: 0, aid: 1, photo: 2, clear: 3 }; let rest = q.hurt ? ["cones", "call", "aid", "photo", "clear"] : ["cones", "photo", "clear"], first = true;
    while(rest.length){
      const list = rest.length === 1 ? rest : mix(rest), k = list[await ask(UI.duty, first ? UI.crashQ : UI.crashN, list.map(s => CRASH.steps[s]))]; first = false;
      const missed = rest.find(s => rank[s] < rank[k]);
      if(missed){ await act1(missed); const out = eff(missed === "call" || missed === "aid" ? { x: -7, i: -5 } : missed === "cones" ? { x: -7 } : { q: -7 }); rest = rest.filter(s => s !== missed); await ask("", CRASH.bad[missed], [UI.next], chips(out)); continue; }
      await act1(k); const out = eff({ cones: { x: 3 }, call: { x: 3, i: 2 }, aid: { i: 4 }, photo: { q: 4 }, clear: { x: 2 } }[k]); rest = rest.filter(s => s !== k); await ask("", CRASH.good[k], [UI.next], chips(out));
    }
    async function act1(k){
      closeTalk(); root.classList.add("sc");
      if(k === "cones"){ const cm = mat("#ff6a1f", { r: .6 }), wm = mat("#ffffff", { r: .5 }); for(let n = 0; n < 5; n++){ const [x, z] = c.at(3.2 + n * .1, c.m - 11 + n * 3.6), g = new THREE.Group(), a = new THREE.Mesh(cone(.17, .62, 12), cm), b = new THREE.Mesh(cyl(.085, .115, .12, 12), wm), e = new THREE.Mesh(box(.42, .04, .42), cm); a.position.y = .35; b.position.y = .34; e.position.y = .02; g.add(a, b, e); prop(g, x, z, 0, .5); await wait(.15); } }
      if(k === "call"){ w.userData.anim = "phone"; await wait(1.2); w.userData.anim = "idle"; const [x, z] = c.at(5.3, c.m + 9.5); prop(ambulance(), x, z, c.ry, 2.4); const [mx, mz] = c.at(HW + .8, c.m + .1), p = person({ seed: 752, female: true, uniform: "#2f8f9a", rank: 1, hat: "none", scarf: null, mood: "calm" }, mx, mz, 0, null, CURB); turnTo(p, D.hurt.position.x, D.hurt.position.z); }
      if(k === "aid"){ const [x, z] = c.at(HW - .7, c.m - 1.9); await walkTo(w, x, z, 2.8); turnTo(w, D.hurt.position.x, D.hurt.position.z); setTalking(w, true); await wait(1); setTalking(w, false); setMood(D.hurt, "calm"); }
      if(k === "photo"){ const [x, z] = c.at(2.9, c.m + .4); await walkTo(w, x, z, 2.8); turnTo(w, c.cx, c.cz); fadeEl.style.background = "#fff"; fadeEl.classList.add("on"); await wait(.12); fadeEl.classList.remove("on"); await wait(.25); fadeEl.style.background = ""; }
      if(k === "clear") await fade(async () => { for(const e of extras.splice(0)) scene.remove(e); traffic.obst.length = 0; traffic.obst.push(mateOb); });
    }
    closeTalk(); D.helped++; await getIn(); toast(t_(UI.duty), t_(UI.crashEnd), "ok"); done();
  }

  // ---------- directing a crossing ----------
  function beginLights(){
    let best = null; for(let i = 2; i <= 5; i++) for(let j = 2; j <= 5; j++){ const d = Math.hypot(X(i) - PL.x, X(j) - PL.z); if(d > 120 && (!best || Math.abs(d - 180) < Math.abs(best.d - 180))) best = { i, j, d }; }
    D.nd = best; city.dead.add(best.i + "," + best.j); D.phase = "go"; D.scene = doLights; const x = X(best.i), z = X(best.j);
    // stop at the kerb just before the crossing, on the side the player comes from
    const dirs = [["E", x - 26, best.j], ["W", x + 26, best.j], ["S", z - 26, best.i], ["N", z + 26, best.i]].map(([d, p, l]) => { const [a, b] = lanePt(d, l, 5.6, p); return { x: a, z: b, d }; }).sort((a, b) => dist(a, PL) - dist(b, PL)); D.stopAt = dirs[0]; setGoal(D.stopAt);
    radio(UI.lights, UI.duty, `<div class="ln"><span>${t_(UI.toGo)}</span><b class="tk-left"></b></div>`, true); beep();
  }
  async function doLights(){
    const { i, j } = D.nd, id = i + "," + j, x = X(i), z = X(j), ov1 = { axis: null }, key = j * (NB + 1) + i; D.phase = "scene"; setGoal(null);
    const w = await getOut(); OVER.set(id, ov1);
    await fade(async () => { const s = D.stopAt; const park = lanePt(s.d, s.d === "E" || s.d === "W" ? j : i, 5.75, (s.d === "E" || s.d === "W" ? x : z) - (s.d === "E" || s.d === "S" ? 1 : -1) * 36); PL.x = park[0]; PL.z = park[1]; PL.h = Math.atan2(DIRS[s.d][0], DIRS[s.d][1]); w.position.set(x, 0, z); foot.on = false; w.rotation.y = 0;
      // queues on all four approaches
      const far = traffic.cars.filter(c => c.kind === "car" && !c.cc && dist(c, { x, z }) > 45).sort((a, b) => dist(b, { x, z }) - dist(a, { x, z })); traffic.setFar({ x, z });
      for(const [d, l, c0] of [["E", j, x], ["W", j, x], ["S", i, z], ["N", i, z]]) for(const lane of [0, 1]) for(let n = 0; n < (lowPower ? 1 : 2); n++){ const sn = d === "E" || d === "S" ? 1 : -1, p = c0 - sn * (HW + 9 + n * 8), q = lanePt(d, l, traffic.LANES[lane], p); if(Math.hypot(q[0] - PL.x, q[1] - PL.z) < 9 || traffic.cars.some(o => Math.hypot(o.x - q[0], o.z - q[1]) < 7)) continue; const c = far.shift(); if(c) traffic.put(c, d, l, lane, p, 0); } });
    for(const c of traffic.cars) if(!c.turn && c.hold == null) c.plan = null;
    // the view: close enough to see his arms, from the corner between the two roads; C gives the view from above
    let high = false; const view = v => { const tall = cv.clientWidth < cv.clientHeight; if(high) setShot(tall ? V3(x + 1.5, 31, z + 18) : V3(x + 2.6, 13.5, z + 17.5), V3(x + .3, 0, z)); else { const n = tall ? 5.4 : 6.1, m = tall ? 3.7 : 3.6, up = tall ? 2.9 : 2.7; setShot(v === "z" ? V3(x + n, up, z + m) : V3(x + m, up, z + n), V3(x - .3, tall ? .6 : 1.0, z - .3)); shot.lift = tall ? .7 : .55; } shot.k = 1.5; }; view("x"); { const p = shot.p; camPos.copy(p); camLook.copy(shot.l); } D.view = () => { high = !high; view(want || "x"); };
    const sg = { mode: "up", t: 0 }; D.sign = sg; root.classList.add("sc"); talkEl.hidden = false;
    let T = 60, axis = null, want = null, wt = 0, passed = 0, worst = 0, last = new Set(), amb = null, ambW = 0, refill = 2;
    talkEl.innerHTML = `<div class="w">${t_(UI.regT)}</div><div class="yp-st"><span>${t_(UI.left)}: <b class="a"></b></span><span>${t_(UI.passed)}: <b class="b"></b></span><span>${t_(UI.longest)}: <b class="c"></b></span></div><div class="yp-sg"></div><div class="yp-reg"><button data-x="z">↕ ${t_(UI.ns)} <b></b></button><button data-x="x">↔ ${t_(UI.ew)} <b></b></button></div>`;
    const bs = talkEl.querySelectorAll("[data-x]"), sgEl = talkEl.querySelector(".yp-sg"), say = k => { sgEl.textContent = t_(HUI[k]); }; say("sgUp");
    const set = v => { if(v === want) return; want = v; ov1.axis = null; wt = 2; sg.mode = "up"; sg.t = 0; say("sgUp"); bs.forEach(b => b.setAttribute("aria-pressed", b.dataset.x === v)); view(v);
      // arm up first, then he turns his shoulders to the road that may go
      const r0 = w.rotation.y, r1 = v === "x" ? 0 : Math.PI / 2; wait(.7).then(() => tween(.9, u => { w.rotation.y = r0 + (r1 - r0) * u * u * (3 - 2 * u); sg.turn = u < 1; })); }; bs.forEach(b => b.onclick = () => set(b.dataset.x)); D.setAxis = set;
    await new Promise(res => { D.tick = dt => {
      T -= dt; if(wt > 0 && (wt -= dt) <= 0){ ov1.axis = axis = want; sg.mode = "side"; sg.t = 0; say("sgSide"); }
      let mx = 0; const now = new Set(), q = { x: 0, z: 0 };
      for(const c of traffic.cars){ if(c.hold === key){ now.add(c); if(!last.has(c)) passed++; c.wq = 0; } else if(!c.turn && c.v < .4 && Math.hypot(c.x - x, c.z - z) < 48 && c !== mark){ q[Math.abs(c.x - x) > Math.abs(c.z - z) ? "x" : "z"]++; c.wq = (c.wq || 0) + dt; if(Math.hypot(c.x - x, c.z - z) < 24) mx = Math.max(mx, c.wq); } else c.wq = 0; } last = now; worst = Math.max(worst, mx); bs.forEach(b => { b.lastChild.textContent = "·\u00a0" + q[b.dataset.x]; });
      if((refill -= dt) <= 0 && T > 8){ refill = 2.6; const f = traffic.cars.filter(c => c.kind === "car" && !c.cc && !c.turn && c.hold == null && dist(c, { x, z }) > 80); const c = f[Math.floor(R() * f.length)], o = [["E", j, x], ["W", j, x], ["S", i, z], ["N", i, z]][Math.floor(R() * 4)], lane = R() < .5 ? 0 : 1, p = o[2] - (o[0] === "E" || o[0] === "S" ? 1 : -1) * 58, q = lanePt(o[0], o[1], traffic.LANES[lane], p); if(c && !traffic.cars.some(k => Math.hypot(k.x - q[0], k.z - q[1]) < 10)) traffic.put(c, o[0], o[1], lane, p, 8); }
      if(!amb && T < 34 && axis){ const ax = axis === "x" ? "z" : "x", o = ax === "x" ? ["E", j, x] : ["S", i, z], p = o[2] - 52, q = lanePt(o[0], o[1], 1.75, p); if(!traffic.cars.some(k => Math.hypot(k.x - q[0], k.z - q[1]) < 11)){ const g = ambulance(); scene.add(g); amb = traffic.add("ambu", 0, { car: { group: g }, len: 4.6, wid: 2.2, pace: 1, amb: ax }); traffic.put(amb, o[0], o[1], 0, p, 9); toast(t_(UI.duty), t_(UI.ambu), "w"); beep(); } }
      if(amb && !amb.okd){ if(amb.v < .4) ambW += dt; if(amb.hold === key){ amb.okd = true; const ok = ambW < 7; eff(ok ? { x: 5, i: 3 } : { x: -6 }); if(ok) toast(t_(UI.duty), t_(UI.ambuOk), "ok"); } }
      w.userData.anim = sg.turn ? "walk" : "idle"; talkEl.querySelector(".a").textContent = Math.max(0, Math.ceil(T)) + " " + t_(UI.sec); talkEl.querySelector(".b").textContent = passed; talkEl.querySelector(".c").textContent = Math.round(mx) + " " + t_(UI.sec);
      if(T <= 0){ D.tick = null; res(); }
    }; });
    const ok = worst < 36 && passed >= 8, out = eff(ok ? { x: 6, i: 6, q: 2 } : { x: -3, i: -5 }); D.helped++; D.reg = { passed, worst };
    await ask(UI.duty, ok ? UI.regGood : UI.regBad, [UI.next], chips(out)); closeTalk();
    await fade(async () => { OVER.delete(id); city.dead.delete(id); w.visible = false; car.setDriverVisible(true); if(amb){ traffic.remove(amb); } shot = null; }); D.setAxis = D.view = D.sign = null; done();
  }

  // ---------- children on the way to school ----------
  function beginSchool(){
    const i = 2, j = 4, x = X(i) - HW - WALK, z0 = X(j) - HW - WALK; // from the block north of the street to the school block, on the zebra
    const to = city.blockAt(1, 4); D.sc = { i, j, x, z0, kids: [] };
    for(let q = 0; q < 6; q++){ const g = makePerson(personSpec(760 + q, { age: q === 5 ? "young" : "child", female: q % 2 === 0, hat: "none", scarf: null, dress: q % 2 ? "shirt" : "modern", shirt: ["#2f6f8f", "#c0504d", "#f2efe6"][q % 3] }), "calm"); g.scale.setScalar(.92); g.position.set(x + (q % 2 ? .55 : -.55), CURB, z0 - .3 - Math.floor(q / 2) * .9); scene.add(g); const bp = new THREE.Mesh(rbox(.26, .3, .14, .04), mat(["#d62f2f", "#1f6fb5", "#2f9a5c"][q % 3])); bp.position.set(0, .3, -.19); g.userData.chest.add(bp);
      const pd = { g, kid: true, b: to, t: 0, sp: 1.2, cross: null, cw: 1, wait: 1e9 }; peds.peds.push(pd); D.sc.kids.push(pd); }
    D.phase = "go"; D.scene = doSchool; const [gx, gz] = lanePt("E", j, 5.6, X(i) - 34); D.stopAt = { x: gx, z: gz }; setGoal(D.stopAt); radio(UI.school, UI.duty, `<div class="ln"><span>${t_(UI.toGo)}</span><b class="tk-left"></b></div>`); beep();
  }
  async function doSchool(){
    const { i, j, x, z0, kids } = D.sc, id = i + "," + j; D.phase = "scene"; setGoal(null); const w = await getOut();
    await walkTo(w, x - 1.6, X(j) + 5.6, 3); await walkTo(w, x - 1.8, X(j) - .4, 3); w.rotation.y = -Math.PI / 2; setShot(V3(x - 11, 4.3, X(j) + 9.5), V3(x + .4, .5, X(j) - 1.5));
    root.classList.add("sc"); traffic.obst.push({ x: x - 1.8, z: X(j) - .4, r: .6, v: 0 });
    // cars that could reach the zebra: moving on this street near it, or turning into it
    const danger = () => traffic.cars.some(c => c.v > .7 && Math.abs(c.z - X(j)) < HW + 2 && Math.abs(c.x - x) < 24 && !(c.x > x + 4 && Math.sin(c.ry) > .7) && !(c.x < x - 4 && Math.sin(c.ry) < -.7));
    await ask(UI.schT, UI.schT, [UI.schStop]); OVER.set(id, { axis: null }); w.userData.anim = "idle"; const t0 = simT; let bad = false;
    talkEl.innerHTML = `<div class="w">${t_(UI.schT)}</div><div class="s"></div><div class="yp-reg"><button>${t_(UI.schGo)}</button></div>`; talkEl.hidden = false;
    await new Promise(res => { talkEl.querySelector("button").onclick = () => { bad = danger(); res(); }; D.tick = () => { talkEl.querySelector(".s").textContent = danger() ? t_(UI.schWait) : ""; }; }); D.tick = null; closeTalk(); root.classList.add("sc");
    if(bad){ const out = eff({ x: -9, i: -4 }); await ask(UI.duty, UI.schBad, [UI.next], chips(out)); closeTalk(); root.classList.add("sc"); await new Promise(res => { D.tick = () => { if(!danger() || simT - t0 > 25){ D.tick = null; res(); } }; }); }
    kids.forEach((k, q) => { const len = RW + 2 * WALK + .6 + Math.floor(q / 2) * .9; k.wait = 0; k.cross = { dx: 0, dz: 1, left: len, len, sp: 1.75, to: k.b, t2: 1, ax: "x" }; });
    await new Promise(res => { D.tick = () => { for(const k of kids) if(!k.cross) k.wait = 1e9; if(kids.every(k => !k.cross)){ D.tick = null; res(); } }; });
    kids.forEach((k, q) => { k.g.position.set(x + (q % 2 ? .55 : -.55) - .2, CURB, X(j) + HW + WALK + .4 + Math.floor(q / 2) * .8); }); kids[5].g.userData.anim = "happy"; OVER.delete(id); D.helped++;
    if(!bad){ const out = eff({ x: 7, i: 6 }); await ask(UI.duty, UI.schOk, [UI.next], chips(out)); } closeTalk(); await walkTo(w, x - 1.8, X(j) + 5.6, 3); await getIn(); done();
  }

  // ---------- the father at the post ----------
  function beginFather(){ const p = person({ ...FATHER.who, mood: "worried" }, POST.x - .6, POST.z - 2.4, Math.PI, null, CURB); D.fa = p; D.phase = "go"; D.scene = doFather; D.stopAt = { ...POST.road }; setGoal(D.stopAt); radio(FATHER.radio, UI.duty, `<div class="ln"><span>${t_(UI.toGo)}</span><b class="tk-left"></b></div>`); beep(); }
  async function doFather(){
    D.phase = "scene"; setGoal(null); const p = D.fa, w = await getOut(); const px = p.position.x + 1.25, pz = p.position.z - .1; setShot(V3(px - 3.3, 1.7, pz - 3.9), V3(px - .55, 1.2, pz)); { const a = car.world(1.7, 0, 3.1), b = car.world(-1.6, 0, 3.1); await walkTo(w, a.x, a.z, 2.4); await walkTo(w, b.x, b.z, 2.4); } await walkTo(w, px, pz, 2.4); w.position.y = CURB; turnTo(w, p.position.x, p.position.z); turnTo(p, px, pz);
    if(!S.body){ setBody(true); eff({ q: -5 }); toast(t_(UI.camOff), "", "w"); }
    setTalking(p, true); const list = mix(FATHER.opts), op = list[await ask(FATHER.name, FATHER.say, list.map(o => o.t))]; setTalking(p, false); setMood(p, op.bribe ? "happy" : "sad"); const out = eff(op.d); if(op.bribe) S.bribe++;
    await ask("", op.r, [UI.next], chips(out)); closeTalk(); await getIn(); if(op.bribe) return bribeEnd(); done();
  }

  // ---------- per-frame flow ----------
  function flow(dt){
    if(D.phase === "patrol"){ if(!D.over && (D.gap -= dt) <= 0) nextCall(); return; }
    if(D.phase === "find" || D.phase === "pull" || D.phase === "chase" || D.phase === "walk") return flowStop(dt);
    if(D.phase === "escort") return flowEscort(dt);
    if(D.phase === "go"){ const e = phoneB.querySelector(".tk-left"); if(e) e.textContent = Math.round(dist(PL, D.stopAt)) + " " + t_(UI.metre); }
  }
  // what the main button would do now
  function action(){
    if(!running || busy || !D) return null;
    if(D.phase === "walk" && mark){ const d = dist(mark, PL); if(d < 19) return Math.abs(PL.v) < .8 ? ["goTalk", talk] : ["stopHere", null]; return null; }
    if(D.phase === "go"){ const d = dist(PL, D.stopAt); if(d < 13) return Math.abs(PL.v) < .8 ? ["goScene", D.scene] : ["stopHere", null]; }
    return null;
  }
  function act(){ const a = action(); if(a && a[1]) a[1](); }

  // ---------- siren, body camera ----------
  let AC = null, osc = null, gain = null;
  function beep(){ try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = 880; g.gain.setValueAtTime(.03, AC.currentTime); g.gain.exponentialRampToValueAtTime(.0005, AC.currentTime + .22); o.connect(g).connect(AC.destination); o.start(); o.stop(AC.currentTime + .24); } catch(e){} }
  function sound(){ try { const on = PL.siren && running && !busy && !dead && ov.hidden; if(on && !osc){ AC = AC || new (window.AudioContext || window.webkitAudioContext)(); osc = AC.createOscillator(); gain = AC.createGain(); osc.type = "triangle"; gain.gain.value = .022; osc.connect(gain).connect(AC.destination); osc.start(); } if(osc){ gain.gain.setTargetAtTime(on ? .022 : 0, AC.currentTime, .05); osc.frequency.setTargetAtTime(700 + 420 * Math.sin(simT * (D && D.phase === "chase" ? 9 : 3.2)), AC.currentTime, .03); } } catch(e){} }
  function setSiren(on){ PL.siren = on; const b = root.querySelector("[data-a=siren]"); b.setAttribute("aria-pressed", on); }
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
  function drawTop(){
    if(!D) return; const dd = DAYS[Math.min(S.day, 4)]; $(".tk-date").textContent = `${li === 2 ? "Day " + (S.day + 1) : S.day + 1 + t_(UI.day)} · ${t_(dd.n)}, ${hhmm(dd.h * 60 + D.t)}`;
    msEl.innerHTML = METERS.map(([k, n]) => `<div class="hk-m ${S.m[k] < 45 ? "bad" : S.m[k] >= 75 ? "ok" : ""}"><small><span>${t_(n)}</span><b>${Math.round(S.m[k])}</b></small><i><u style="width:${S.m[k]}%"></u></i></div>`).join("");
  }

  // ---------- input ----------
  const kmap = { ArrowUp: "gas", KeyW: "gas", ArrowDown: "brake", KeyS: "brake", ArrowLeft: "left", KeyA: "left", ArrowRight: "right", KeyD: "right", Space: "brake" };
  const onKey = e => {
    if(!root.isConnected) return; const down = e.type === "keydown";
    if(!talkEl.hidden && down && /^(Digit|Numpad)[1-5]$/.test(e.code)){ const b = talkEl.querySelector(`[data-i="${+e.code.slice(-1) - 1}"]`); if(b) b.click(); return; }
    if(e.code === "KeyC" && down && !e.repeat && D && D.view && ov.hidden){ D.view(); return; }
    if(kmap[e.code]){ if(!down || talkEl.hidden){ keys[kmap[e.code]] = down; if(ov.hidden && talkEl.hidden) e.preventDefault(); } }
    if(!down || e.repeat || !ov.hidden || !talkEl.hidden) return;
    if(e.code === "KeyE") act(); if(e.code === "KeyL") setSiren(!PL.siren); if(e.code === "KeyK") setBody(!S.body); if(e.code === "KeyC") nextCam(); if(e.code === "KeyR") backup(); if(e.code === "KeyX") quitChase(); if(e.code === "Escape") helpModal();
  };
  function nextCam(){ if(D && D.view) return D.view(); if(busy || shot) return; camMode = (camMode + 1) % 2; look.x = look.y = 0; }
  // drag to look round (inside the car and outside)
  let drag = null; cv.addEventListener("pointerdown", e => { drag = [e.clientX, e.clientY]; try { cv.setPointerCapture(e.pointerId); } catch(q){} });
  cv.addEventListener("pointermove", e => { if(!drag || shot || busy) return; const kx = camMode === 1 ? .0042 : .003; look.x = clamp(look.x + (e.clientX - drag[0]) * -kx, camMode === 1 ? -1.9 : -2, camMode === 1 ? 1.9 : 2); look.y = clamp(look.y + (e.clientY - drag[1]) * kx * -.7, -.6, .45); look.t = 1.6; drag = [e.clientX, e.clientY]; });
  for(const n of ["pointerup", "pointercancel"]) cv.addEventListener(n, () => { drag = null; });
  window.addEventListener("keydown", onKey); window.addEventListener("keyup", onKey);
  root.querySelectorAll(".tk-touch button").forEach(b => { const k = b.dataset.k, on = e => { e.preventDefault(); keys[k] = true; b.classList.add("on"); }, off = e => { e.preventDefault(); keys[k] = false; b.classList.remove("on"); }; b.addEventListener("pointerdown", on); for(const n of ["pointerup", "pointercancel", "pointerleave"]) b.addEventListener(n, off); });
  if(touch) $(".tk-touch").hidden = false;
  root.addEventListener("click", e => { const a = e.target.closest("[data-a]"); if(!a) return; const v = a.dataset.a;
    if(v === "siren" && ov.hidden) setSiren(!PL.siren); if(v === "body" && ov.hidden) setBody(!S.body); if(v === "cam") nextCam(); if(v === "help") helpModal(); if(v === "backup") backup(); if(v === "quit") quitChase(); if(v === "exit") exit(); if(a.closest(".hk-top")) a.blur(); });
  actBtn.onclick = act;

  // ---------- driving ----------
  let bumpT = 0, hitT = 0; const circles = [-1.45, 0, 1.45], L = 2.62;
  function physics(dt){
    const thr = keys.gas && !busy ? 1 : 0, brk = keys.brake && !busy ? 1 : 0, st = busy ? 0 : (keys.left ? 1 : 0) - (keys.right ? 1 : 0); let a = 0, v = PL.v;
    if(thr) a += v < -.3 ? 8 : 4.6 * Math.max(.12, 1 - v / 42); if(brk) a -= v > .3 ? 9.5 : 2.8; if(busy) a -= Math.sign(v) * 9; if(Math.abs(v) > .05) a -= Math.sign(v) * (.3 + .0007 * v * v);
    v += a * dt; if(!thr && !brk && Math.abs(v) < .15) v = 0; v = clamp(v, -5, 42);
    PL.steer += (st * .62 / (1 + Math.abs(v) / 11) - PL.steer) * Math.min(1, dt * 7); PL.h += v / L * Math.tan(PL.steer) * dt; PL.x += Math.sin(PL.h) * v * dt; PL.z += Math.cos(PL.h) * v * dt; PL.v = v;
    car.setBrake(brk && v > .2); car.setSteer(PL.steer); car.roll(v * dt);
    const fx = Math.sin(PL.h), fz = Math.cos(PL.h); let hit = 0;
    for(const off of circles){ let cx = PL.x + fx * off, cz = PL.z + fz * off; const r = .95;
      for(const c of city.colliders){ if(cx < c.x0 - r || cx > c.x1 + r || cz < c.z0 - r || cz > c.z1 + r) continue; const nx = clamp(cx, c.x0, c.x1), nz = clamp(cz, c.z0, c.z1), ddx = cx - nx, ddz = cz - nz, d = Math.hypot(ddx, ddz);
        if(d === 0){ const l = cx - c.x0, rr = c.x1 - cx, t = cz - c.z0, b = c.z1 - cz, m = Math.min(l, rr, t, b); if(m === l) PL.x -= l + r; else if(m === rr) PL.x += rr + r; else if(m === t) PL.z -= t + r; else PL.z += b + r; hit = Math.max(hit, Math.abs(PL.v)); continue; }
        if(d < r){ const push = r - d; PL.x += ddx / d * push; PL.z += ddz / d * push; cx += ddx / d * push; cz += ddz / d * push; hit = Math.max(hit, Math.abs(PL.v) * Math.abs((ddx * fx + ddz * fz) / d)); } } }
    if(hit > 0){ if(hit > 5 && simT - bumpT > 1.5){ bumpT = simT; warn("kerb", "kerb", null, { x: -1 }); } PL.v *= .6; }
    const bods = traffic.bodies(); if(mateOb.x < 5e3) bods.push({ c: { v: 0 }, x: mateOb.x, z: mateOb.z, ry: mate.group.rotation.y, len: 4.6, wid: 1.84 });
    for(const b of bods){ if(Math.abs(b.x - PL.x) > 9 || Math.abs(b.z - PL.z) > 9) continue; const bfx = Math.sin(b.ry), bfz = Math.cos(b.ry), n = Math.max(1, Math.round(b.len / 1.6)), br = b.wid / 2 + .05;
      for(const off of circles){ const cx = PL.x + fx * off, cz = PL.z + fz * off; for(let q = 0; q <= n; q++){ const bo = -b.len / 2 + br * .8 + (b.len - br * 1.6) * q / n, dx = cx - b.x - bfx * bo, dz = cz - b.z - bfz * bo, dd = Math.hypot(dx, dz), rr = .9 + br; if(dd < rr && dd > 0){ const push = rr - dd; PL.x += dx / dd * push; PL.z += dz / dd * push; const rel = Math.abs(PL.v - (b.c.v || 0) * (bfx * fx + bfz * fz)); if(rel > 3 && simT - hitT > 2){ hitT = simT; if(!b.c.kind || b.c.kind !== "flee") b.c.v = 0; warn("hit", "hit", "hitT", { x: -5, i: -2 }); } PL.v = PL.v * .5 + (b.c.v || 0) * .3; } } } }
    for(const o of traffic.obst){ if(o === mateOb || o === D.ob) continue; const dx = PL.x - o.x, dz = PL.z - o.z, dd = Math.hypot(dx, dz), rr = o.r + 1.1; if(dd < rr && dd > 0){ PL.x += dx / dd * (rr - dd); PL.z += dz / dd * (rr - dd); PL.v *= .5; } }
  }
  function rules(dt){
    const loc = city.locate(PL.x, PL.z), kmh = Math.abs(PL.v) * 3.6; if(loc.seg) D.limit = loc.seg.limit;
    if(loc.cross){ const k = loc.i + "," + loc.j; if(D.inBox !== k){ D.inBox = k; const ax = Math.abs(Math.sin(PL.h)) > Math.abs(Math.cos(PL.h)) ? "x" : "z"; if(!PL.siren && Math.abs(PL.v) > 2 && lightOf(loc.i, loc.j, ax, simT) === "r" && !city.dead.has(k)) warn("red", "ownRed", "ownRedT", { q: -4, x: -2 }); } } else D.inBox = null;
    if(!PL.siren && kmh > (D.limit || 60) + 20){ D.sp = (D.sp || 0) + dt; if(D.sp > 2.5){ D.sp = 0; warn("sp", "ownSp", "ownRedT", { q: -2 }); } } else D.sp = 0;
    if(kmh > 12) for(const p of peds.crossing()) if(dist(p, PL) < 2.6) warn("ped", "ped", "pedT", { x: -8, i: -4 });
  }

  // ---------- navigation and the map ----------
  let route = [], navT = 0;
  function plan(tx, tz){
    const fx = Math.sin(PL.h), fz = Math.cos(PL.h), fi = (PL.x + HALF) / P, fj = (PL.z + HALF) / P; let si, sj;
    if(Math.abs(fx) > Math.abs(fz)){ si = clamp(fx > 0 ? Math.floor(fi) + 1 : Math.ceil(fi) - 1, 0, NB); sj = clamp(Math.round(fj), 0, NB); } else { sj = clamp(fz > 0 ? Math.floor(fj) + 1 : Math.ceil(fj) - 1, 0, NB); si = clamp(Math.round(fi), 0, NB); }
    // straight ahead on the same street: no turns needed
    const ah = (tx - PL.x) * fx + (tz - PL.z) * fz, la = Math.abs(-(tx - PL.x) * fz + (tz - PL.z) * fx); if(ah > 0 && la < HW + 2){ route = [{ x: tx, z: tz }]; return; }
    const ti = clamp(Math.round((tx + HALF) / P), 0, NB), tj = clamp(Math.round((tz + HALF) / P), 0, NB), key = (i, j) => j * (NB + 1) + i, prev = new Map([[key(si, sj), null]]), q = [[si, sj]];
    while(q.length){ const [i, j] = q.shift(); if(i === ti && j === tj) break; for(const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]){ const a = i + di, b = j + dj; if(a < 0 || b < 0 || a > NB || b > NB || prev.has(key(a, b))) continue; prev.set(key(a, b), [i, j]); q.push([a, b]); } }
    const path = []; let c = [ti, tj]; while(c){ path.unshift(c); c = prev.get(key(c[0], c[1])); } route = path.map(([i, j]) => ({ x: X(i), z: X(j) }));
    if(route.length > 1){ const a = route[route.length - 2], b = route[route.length - 1]; if((tx - a.x) * (tx - b.x) <= 1 && (tz - a.z) * (tz - b.z) <= 1 + HW * P) { const on = Math.abs(a.x - b.x) < 1 ? Math.abs(tx - a.x) < HW + 2 : Math.abs(tz - a.z) < HW + 2; if(on) route.pop(); } } route.push({ x: tx, z: tz });
  }
  function navText(){
    if(!goal || !route.length){ navEl.hidden = true; return; } const a = route[0], b = route[1], d = Math.round(Math.hypot(a.x - PL.x, a.z - PL.z)); let k = "e";
    if(b){ const ax = Math.sin(PL.h), az = Math.cos(PL.h), bx = b.x - a.x, bz = b.z - a.z, l = Math.hypot(bx, bz) || 1, cr = (ax * bz - az * bx) / l; k = Math.abs(cr) < .5 ? "s" : cr > 0 ? "r" : "l"; }
    navEl.hidden = false; navEl.querySelector("b").textContent = { s: "↑", r: "↱", l: "↰", e: "◎" }[k]; navEl.querySelector("span").textContent = `${d} ${t_(UI.nav.a)} ${t_(UI.nav[k])}`;
  }
  const mx = mapCv.getContext("2d"), E = HALF + HW + 4;
  function drawMap(){
    const Wm = mapCv.width, s = Wm / (2 * E), tx = x => (x + E) * s, tz = z => (z + E) * s, dot = (x, z, r, c) => { mx.fillStyle = c; mx.beginPath(); mx.arc(tx(x), tz(z), r, 0, 7); mx.fill(); };
    mx.fillStyle = "#4a5058"; mx.fillRect(0, 0, Wm, Wm); for(const b of city.blocks){ mx.fillStyle = b.kind === "park" ? "#8dbb6a" : b.kind === "maktab" ? "#f3d58a" : b.kind === "shifo" ? "#f0b7b0" : b.kind === "uy" ? "#d9dccf" : "#e9e4d6"; mx.fillRect(tx(b.x0), tz(b.z0), (b.x1 - b.x0) * s, (b.z1 - b.z0) * s); }
    mx.fillStyle = NAVY; mx.fillRect(tx(POST.x) - 7, tz(POST.z) - 7, 14, 14);
    if(goal && route.length){ mx.strokeStyle = D.phase === "chase" ? "#ff5a4a" : "#2f8cff"; mx.lineWidth = 6; mx.lineJoin = "round"; mx.beginPath(); mx.moveTo(tx(PL.x), tz(PL.z)); for(const p of route) mx.lineTo(tx(p.x), tz(p.z)); mx.stroke(); dot(goal.x, goal.z, mark ? 9 + Math.sin(simT * 6) * 2 : 9, mark ? "#ff8a1f" : "#2f8cff"); }
    mx.save(); mx.translate(tx(PL.x), tz(PL.z)); mx.rotate(-PL.h + Math.PI); mx.fillStyle = "#ffffff"; mx.strokeStyle = NAVY; mx.lineWidth = 3.5; mx.beginPath(); mx.moveTo(0, -13); mx.lineTo(9, 10); mx.lineTo(0, 5); mx.lineTo(-9, 10); mx.closePath(); mx.fill(); mx.stroke(); mx.restore();
  }
  let hudT = 0;
  function drawHud(){ const kmh = Math.abs(PL.v) * 3.6, lim = D.limit || 60; $(".tk-spd b").textContent = Math.round(kmh); $(".tk-spd").classList.toggle("over", kmh > lim + 5 && !PL.siren); $(".tk-lim span").textContent = lim; const a = action(); actBtn.hidden = !a; if(a){ const s = t_(UI[a[0]]); actBtn.textContent = touch ? s.replace(" (E)", "") : s; actBtn.disabled = !a[1]; actBtn.style.opacity = a[1] ? 1 : .8; } drawTop(); }

  // ---------- camera ----------
  const camPos = V3(0, 5, 0), camLook = V3(0, 1, 0), look = { x: 0, y: 0, t: 0 }; let orbit = 0, lift = 0, cabT = 0;
  const wallAt = (x, z) => city.blocks.some(b => x > b.x0 + 3.5 && x < b.x1 - 3.5 && z > b.z0 + 3.5 && z < b.z1 - 3.5), kerbAt = (x, z) => city.blocks.some(b => x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1) ? CURB : 0;
  const carAt = (x, z) => { for(const o of [{ x: PL.x, z: PL.z, ry: PL.h }, ...traffic.cars]){ const dx = x - o.x, dz = z - o.z; if(Math.abs(dx) > 4 || Math.abs(dz) > 4) continue; const f = Math.sin(o.ry), c = Math.cos(o.ry), a = dx * f + dz * c, b = -dx * c + dz * f; if(Math.abs(a) < 2.7 && Math.abs(b) < 1.2) return true; } return false; };
  function updateCam(dt){
    const fx = Math.sin(PL.h), fz = Math.cos(PL.h), moving = Math.abs(PL.v) > .5 || keys.gas || keys.brake; idleT = moving ? 0 : idleT + dt; let p, l, k = 4.5; const inside = camMode === 1 && !busy && !shot;
    if(inside !== car.cabin){ car.setCabin(inside); root.classList.toggle("cb", inside); } root.classList.toggle("ft", busy);
    if(look.t > 0) look.t -= dt; else { look.x *= Math.exp(-dt * 2.5); look.y *= Math.exp(-dt * 2.5); }
    if(!car.walker.visible) foot.on = false; const wk = car.walker, walking = foot.on && wk.visible && wk.userData.anim === "walk";
    if(walking || (foot.on && !shot)){ // over the shoulder, a little to the side; the heading is followed smoothly
      let dh = wk.rotation.y - foot.h; dh = Math.atan2(Math.sin(dh), Math.cos(dh)); foot.h += dh * (1 - Math.exp(-dt * 3.2)); const hx = Math.sin(foot.h), hz = Math.cos(foot.h), q = wk.position; let back = 2.9, up = 1.75;
      const at = b => [q.x - hx * b + hz * .75, q.z - hz * b - hx * .75]; while(back > 1.1 && wallAt(...at(back))) back -= .3; if(carAt(...at(back))) up = 2.5;
      const [px, pz] = at(back); p = V3(px, q.y + up, pz); l = V3(q.x + hx * 1.6, q.y + 1.15, q.z + hz * 1.6); k = 3.4; }
    else if(shot){ p = shot.p; l = shot.l; k = shot.k || 2.6; }
    else if(inside){ // the driver's eyes: the head leans a little into the turn, the mouse or a finger looks round
      const e = car.eye(), yaw = look.x + PL.steer * .32, pit = -.17 + look.y; p = car.world(e.x, e.y + Math.sin(simT * 9) * Math.min(.004, Math.abs(PL.v) * .0003), e.z); const a = PL.h + yaw; l = V3(p.x + Math.sin(a) * Math.cos(pit), p.y + Math.sin(pit), p.z + Math.cos(a) * Math.cos(pit)); camPos.copy(p); camLook.copy(l); k = 0; }
    else { if(!wk.visible) car.setDriverVisible(true);
      if(idleT > 4 && D && D.phase === "patrol" && !look.t){ orbit += dt * .18; const a = PL.h + 1 + Math.sin(orbit) * .35; p = V3(PL.x + Math.sin(a) * 7.2, 2.4, PL.z + Math.cos(a) * 7.2); l = V3(PL.x, .9, PL.z); k = 1.6; }
      else { orbit = 0; const back = 7.6 + Math.abs(PL.v) * .07, a = PL.h - look.x * 1.6; p = V3(PL.x - Math.sin(a) * back, 3.0 + Math.abs(PL.v) * .02 - look.y * 4, PL.z - Math.cos(a) * back); p.y = Math.max(.7, p.y); const f = Math.abs(look.x) > .05 ? 0 : 5; l = V3(PL.x + fx * f, 1.1, PL.z + fz * f); } }
    if(k){ const q = 1 - Math.exp(-dt * k), q2 = 1 - Math.exp(-dt * k * 1.4); if(cut || camPos.distanceTo(p) > 60){ cut = false; camPos.copy(p); camLook.copy(l); } camPos.lerp(p, q); camLook.lerp(l, q2); }
    if(inside && (cabT -= dt) <= 0){ cabT = .1; car.gauges({ kmh: Math.abs(PL.v) * 3.6, v: PL.v, gas: keys.gas, siren: PL.siren, t: simT, limit: D && D.limit || 60, unit: t_(UI.kmh) }); }
    cam.position.copy(camPos); const sh = simT - hitT < .35 ? (.35 - simT + hitT) * .5 : 0; if(sh){ cam.position.x += (R() - .5) * sh; cam.position.y += (R() - .5) * sh; } cam.lookAt(camLook);
    if(opts.test && window.YPG && window.YPG.camAt){ const [a, b] = window.YPG.camAt; cam.position.set(...a); cam.lookAt(...b); }
    const w = cv.clientWidth, h = cv.clientHeight; if(w && h){ const as = w / h, fov = (inside ? 66 : shot || foot.on ? 50 : 60) * (as < 1 ? 1.22 : 1) + (shot || inside || foot.on ? 0 : Math.min(9, Math.abs(PL.v) * .25)); if(Math.abs(cam.aspect - as) > .001 || Math.abs(cam.fov - fov) > .2){ cam.aspect = as; cam.fov += (fov - cam.fov) * (Math.abs(cam.aspect - as) > .001 ? 1 : Math.min(1, dt * 5)); cam.updateProjectionMatrix(); } }
    { const ph = shot && !talkEl.hidden ? Math.min(talkEl.offsetHeight, h * .62) * .46 * (shot.lift ?? 1) : 0; if(inside && cam.near !== .04){ cam.near = .04; cam.updateProjectionMatrix(); } else if(!inside && cam.near !== .1){ cam.near = .1; cam.updateProjectionMatrix(); } lift += (ph - lift) * Math.min(1, dt * 6); if(lift > 1 && w && h) cam.setViewOffset(w, h, 0, lift, w, h); else if(cam.view && cam.view.enabled) cam.clearViewOffset(); }
    sky.position.copy(cam.position); const sd = S._sun || [.5, 1, .35], sx = shot ? shot.l.x : PL.x, sz = shot ? shot.l.z : PL.z; sun.position.set(sx + sd[0] * 90, sd[1] * 90, sz + sd[2] * 90); sun.target.position.set(sx, 0, sz);
  }

  // ---------- level of detail: far people lose their face and shadow, very far ones are not drawn ----------
  const lod = new WeakMap(); let lodT = 0;
  function detail(g, d){ const k = d > (lowPower ? 80 : 130) ? 3 : d > (lowPower ? 20 : 30) ? 2 : d > 13 ? 1 : 0; if(lod.get(g) === k) return; lod.set(g, k); g.visible = k < 3; const u = g.userData; if(u.face){ u.face.visible = k < 2; g.traverse(m => { if(m.isMesh && m.parent !== u.face && !(m.parent && m.parent.userData.eye)) m.castShadow = k < 1; }); } else g.traverse(m => { if(m.isMesh) m.castShadow = k < 2 && !lowPower; }); }
  function details(dt){ if((lodT -= dt) > 0) return; lodT = .3; mate.group.visible = mate.group.position.y > -1; const c = cam.position, far = g => Math.hypot(g.position.x - c.x, g.position.z - c.z, c.y * .6); for(const p of peds.peds) detail(p.g, far(p.g)); for(const w of waiters) detail(w.g, w.st ? far(w.g) : 999); for(const e of extras) if(e.userData.live) detail(e, far(e)); for(const q of traffic.cars) if(!q.cc) detail(q.g, far(q.g) * .75); }

  // ---------- quality: drop the resolution when frames are slow ----------
  let slow = 0, ql = 0;
  function tuneQuality(dt){ if(opts.test || ql > 1) return; slow = dt > .045 ? slow + dt : Math.max(0, slow - dt * 2); if(slow > 4){ slow = 0; ql++; renderer.setPixelRatio(ql === 1 ? 1 : .75); W.resize(); if(ql === 2){ sun.shadow.mapSize.set(512, 512); if(sun.shadow.map){ sun.shadow.map.dispose(); sun.shadow.map = null; } } } }

  // ---------- the regulator's signals: arm and baton up = everybody stops; arms out = traffic at his shoulders goes ----------
  const arm = { r: 0, l: 0, re: 0, le: 0, h: 0 };
  function signal(w, sg, dt){
    sg.t += dt; const u = w.userData, [R0, L0] = u.arms, to = (k, v, sp = 7) => { arm[k] += (v - arm[k]) * Math.min(1, dt * sp); };
    if(sg.mode === "up"){ to("r", -3.0); to("l", .1); to("re", 0); to("le", 0); to("h", 0); }
    else { // both arms straight out; every few seconds one forearm beckons, first to one side and then to the other, and he looks there
      const c = sg.t % 5.2, right = c < 2.6, q = c % 2.6, bend = sg.t > .9 && q < 1.9 ? Math.pow(Math.sin(q / 1.9 * Math.PI * 2), 2) * 1.75 : 0; to("r", -1.52); to("l", 1.52); to("re", right ? -bend : 0, 14); to("le", right ? 0 : -bend, 14); to("h", right ? -.95 : .95, 4); }
    R0.sh.rotation.set(0, 0, arm.r); L0.sh.rotation.set(0, 0, arm.l); R0.el.rotation.set(arm.re, 0, 0); L0.el.rotation.set(arm.le, 0, 0); u.head.rotation.y = arm.h;
  }

  // ---------- main loop ----------
  function step(dt, t){
    runTweens(dt);
    if(!D) return;
    if(running){ simT += dt; if(!busy){ physics(dt); rules(dt); flow(dt); D.t += dt / 9; } else if(PL.v){ PL.v = 0; } if(D.tick) D.tick(dt);
      traffic.update(dt, simT, PL, peds); peds.update(dt, simT, t, PL); tendWaiters(dt, t); tendLeaving(); }
    for(const c of [mark, ...leaving]) if(c && c.cc){ if(!c.manual) c.cc.roll(c.v * dt); c.cc.setBrake(c.v < .2 || c.pull); c.cc.anim(t, dt, { free: !!c.cc.free, look: c.cc.free ? .95 : c.id === "phone" ? -.5 : 0 }); }
    for(const e of extras) if(e.userData.live) animPerson(e, t, dt);
    if(car.walker.visible){ animPerson(car.walker, t, dt); if(D.sign) signal(car.walker, D.sign, dt); }
    car.group.position.set(PL.x, 0, PL.z); car.group.rotation.y = PL.h; car.group.updateMatrixWorld(true); car.anim(t, dt); car.setBar(PL.siren || busy, simT + t * .001); if(mateOb.x < 5e3) mate.setBar(true, simT + .3);
    city.updateLights(simT);
  }
  const mainView = { render(dt, t){ if(dead || (opts.test && window.YPG && window.YPG.mute)) return; step(dt, t); if(D){ updateCam(dt); details(dt); hudT -= dt; if(hudT <= 0){ hudT = .12; drawHud(); sound(); } navT -= dt; if(navT <= 0){ navT = .25; if(goal) plan(goal.x, goal.z); navText(); drawMap(); } if(mk.visible) mk.children[1].scale.setScalar(1 + Math.sin(t * 3) * .06); } tuneQuality(dt); car.mirror(renderer); renderer.render(scene, cam); } }; W.setView(mainView);

  // ---------- days ----------
  const dayName = d => (d = Math.min(d, 4), `${li === 2 ? "Day " + (d + 1) : d + 1 + t_(UI.day)} · ${t_(DAYS[d].n)}`);
  async function dayIntro(){
    const dd = DAYS[S.day]; newDay(); drawTop(); setBody(false); setSiren(false); radio(UI.wait, UI.patrol);
    car.group.position.set(PL.x, 0, PL.z); car.group.rotation.y = PL.h; car.group.updateMatrixWorld(true); const w = car.walker; car.setDriverVisible(false); w.visible = true; w.position.set(POST.door.x, CURB, POST.door.z); w.rotation.y = Math.PI; busy = true; running = true;
    setShot(V3(POST.x - 4.5, 2.5, POST.road.z - 3.6), V3(POST.x + 2.6, 1.15, POST.z - 3)); camPos.copy(shot.p); camLook.copy(shot.l);
    const md = modal(`<div class="yr">${dayName(S.day).toUpperCase()} · ${hhmm(dd.h * 60)}</div><h2>${t_(S.day ? UI.shift : UI.first)}</h2><p>${t_(dd.note)}</p><table><tr><td>${t_(UI.callsN)}</td><td>${dd.calls.length}</td></tr>${METERS.map(([k, n]) => `<tr><td>${t_(n)}</td><td>${Math.round(S.m[k])}</td></tr>`).join("")}</table><p class="sub">${touch ? t_(S.day ? UI.tip2 : UI.tip1).replace(" (K)", "") : t_(S.day ? UI.tip2 : UI.tip1)}</p><div class="acts"><button class="mbtn pri" data-v="go">${t_(UI.begin)}</button><button class="mbtn" data-v="help">${t_(UI.rules)}</button></div>`);
    let v = await btnWait(md, "[data-v]"); closeModal(); if(v === "help") await helpModal();
    // out of the post, round the car, in at the driver's door
    const b = city.blockAt(2, 4), f = car.world(-1.5, 0, 3.1); foot.on = true; foot.h = Math.PI; await walkTo(w, POST.door.x, b.z0 + 1.4, 1.7); await walkTo(w, f.x, f.z, 1.9); await getIn(); cv.focus();
  }
  async function dayEnd(){
    running = false; setSiren(false); const d = S.day, sum = D.reps.reduce((a, f) => a + fineSum(f), 0), now = METERS.map(([k]) => S.m[k]), avg = now.reduce((a, b) => a + b, 0) / 4, diff = METERS.reduce((a, [k]) => a + S.m[k] - D.before[k], 0);
    const res = { day: d, stops: D.stops, reps: D.reps.length, sum, chases: D.chases, helped: D.helped, avg: Math.round(avg), diff: Math.round(diff) }; S.days[d] = res; const before = D.before; S.day++; save();
    const md = modal(`<div class="yr">${t_(UI.dayEnd)} · ${dayName(d).toUpperCase()}</div><h2>${t_(diff > 8 || (avg >= 82 && diff > -12) ? UI.good : diff > -12 ? UI.mid : UI.poor)}</h2><table>
      <tr><td>${t_(UI.stops)}</td><td>${D.stops}</td></tr><tr><td>${t_(UI.reps)}</td><td>${D.reps.length}</td></tr>${D.reps.map(f => `<tr><td><small>${t_(FINES[f].n)} (${FINES[f].a.replace(/(\d)q$/, "$1")})${FINES[f].court ? " · " + t_(UI.court) : ""}</small></td><td><small>${fmt(fineSum(f))}</small></td></tr>`).join("")}<tr><td>${t_(UI.sum)}</td><td>${fmt(sum)} ${t_(UI.som)}</td></tr><tr><td>${t_(UI.chases)}</td><td>${D.chases}</td></tr><tr><td>${t_(UI.helped)}</td><td>${D.helped}</td></tr>
      ${METERS.map(([k, n]) => { const c = Math.round(S.m[k] - before[k]); return `<tr><td>${t_(n)}</td><td class="${c < 0 ? "neg" : "pos"}">${Math.round(S.m[k])} (${c < 0 ? "−" : "+"}${Math.abs(c)})</td></tr>`; }).join("")}</table>
      <div class="acts"><button class="mbtn pri" data-v="go">${t_(HUI.goHome)}</button><button class="mbtn" data-v="exit">${t_(UI.exit)}</button></div>`, "resm");
    const v = await btnWait(md, "[data-v]"); closeModal(); if(v === "exit") return exit(); await homeEvening(d); if(S.day >= DAYS.length) return weekEnd(); dayIntro();
  }
  // ---------- the evening at home ----------
  let Hm = null;
  async function homeEvening(d){
    const E = HOME[d]; if(!E) return; busy = true; setSiren(false); fadeEl.classList.add("on"); await wait(.35); root.classList.add("hm"); car.setCabin(false);
    if(!Hm){ Hm = createHome(W, { lowPower }); Hm.setStyle("kvr"); } Hm.clear(); const expo = renderer.toneMappingExposure; renderer.toneMappingExposure = 1.05; $(".tk-date").textContent = `${dayName(d)} · ${t_(E.night ? HUI.night : HUI.home)}`;
    const id = k => k === "wife" ? "turmush" : k, F = k => FAMILY[k === "wife" && S.ayol ? "husband" : k]; for(const k of E.who){ const f = F(k); Hm.setActor(id(k), f.spec, f.seat, f.k || 1); Hm.mood(id(k), E.night ? "calm" : "happy"); }
    W.setView({ render(dt, t){ if(dead) return; runTweens(opts.test && window.YPG && window.YPG.mute ? dt * 4 : dt); Hm.setBottomInset(talkEl.hidden ? 0 : Math.min(talkEl.offsetHeight, cv.clientHeight * .5) * .5); Hm.render(opts.test && window.YPG && window.YPG.mute ? dt * 4 : dt, t); } }); Hm.shot("wide", null, .01); await wait(.2); fadeEl.classList.remove("on");
    // he comes in through the door, still in uniform but without the cap and the baton, and sits down with them
    await Hm.enter("hokim", { ...meSpec(), hat: "none", baton: false, reflect: null }, "hokim"); Hm.lookAll("hokim"); await wait(.5);
    const say = async (k, text, list, more) => { const a = id(k); Hm.lookAll(a); Hm.shot("who", a, .9); Hm.talk(a, true); setTimeout(() => { if(Hm) Hm.talk(a, false); }, 2600); return ask(F(k).n, text, list, more); };
    for(const st of E.steps){
      const list = mix(st.opts), op = list[await say(st.who, S.ayol && st.sayF ? st.sayF : st.say, list.map(o => o.t))], { o = 0, ...rest } = op.d, out = eff(rest); if(o){ S.fam = clamp((S.fam ?? 70) + o, 0, 100); out.unshift([t_(HUI.fam), o]); }
      for(const k of E.who) Hm.mood(id(k), o > 1 ? "happy" : o < -1 ? "sad" : "calm"); await say(op.who, op.r, [UI.next], chips(out));
    }
    closeTalk(); Hm.lookAll("hokim"); Hm.shot("wide", null, 1.2); await wait(1.4); fadeEl.classList.add("on"); await wait(.4); save();
    W.setView(mainView); root.classList.remove("hm"); renderer.toneMappingExposure = expo; busy = false; setTimeout(() => fadeEl.classList.remove("on"), 250);
  }
  async function weekEnd(){
    const avg = METERS.reduce((a, [k]) => a + S.m[k], 0) / 4, stars = avg >= 85 && Math.min(...METERS.map(([k]) => S.m[k])) >= 70 ? 3 : avg >= 62 ? 2 : 1; S.ended = true; save(); if(opts.onFinish) opts.onFinish({ score: Math.round(avg * 10), stars });
    const md = modal(`<div class="yr">${t_(UI.week).toUpperCase()}</div><h2>${"★".repeat(stars)}${"☆".repeat(3 - stars)} ${t_(UI.weekT)}</h2><table>${S.days.map(d => `<tr><td>${dayName(d.day)}</td><td class="${d.diff < 0 ? "neg" : "pos"}">${d.diff < 0 ? "−" : "+"}${Math.abs(d.diff)}</td></tr>`).join("")}${METERS.map(([k, n]) => `<tr><td><b>${t_(n)}</b></td><td>${Math.round(S.m[k])}</td></tr>`).join("")}<tr><td><b>${t_(HUI.fam)}</b></td><td>${Math.round(S.fam ?? 70)}</td></tr><tr><td>${t_(UI.helped)}</td><td>${S.days.reduce((a, d) => a + d.helped, 0)}</td></tr></table><p>${t_(UI.endText)}</p><div class="acts"><button class="mbtn pri" data-v="new">${t_(UI.fresh)}</button><button class="mbtn" data-v="exit">${t_(UI.exit)}</button></div>`, "resm");
    const v = await btnWait(md, "[data-v]"); closeModal(); if(v === "exit") return exit(); const ay = S.ayol; S = fresh(); S.ayol = ay; save(); dayIntro();
  }
  async function bribeEnd(){
    running = false; closeTalk(); S.ended = true; save(); if(opts.onFinish) opts.onFinish({ score: 0, stars: 0 });
    const md = modal(`<div class="yr">${dayName(S.day).toUpperCase()}</div><h2>${t_(UI.endBribe)}</h2><p>${t_(UI.endBribeT)}</p><div class="acts"><button class="mbtn pri" data-v="new">${t_(UI.fresh)}</button><button class="mbtn" data-v="exit">${t_(UI.exit)}</button></div>`, "resm");
    const v = await btnWait(md, "[data-v]"); closeModal(); if(v === "exit") return exit(); const ay = S.ayol; S = fresh(); S.ayol = ay; save(); dayIntro();
  }

  async function setup(){
    newDay(); running = false; car.group.position.set(PL.x, 0, PL.z); car.group.rotation.y = PL.h; car.group.updateMatrixWorld(true); camPos.copy(car.world(5, 2.4, 5.4)); camLook.set(PL.x, 1, PL.z); setShot(camPos.clone(), camLook.clone()); radio(UI.wait, UI.patrol);
    if(opts.test) window.YPG = { tick(dt){ step(dt, simT + dt); if(D) updateCam(dt); }, info: () => renderer.info.render, sim(sec, inp = {}){ Object.assign(keys, inp); for(let q = 0; q < Math.round(sec * 30); q++) step(1 / 30, simT + 1 / 30); for(const k of Object.keys(inp)) keys[k] = false; if(D){ drawHud(); for(let q = 0; q < 40; q++) updateCam(.1); if(goal) plan(goal.x, goal.z); navText(); drawMap(); } }, jump(d, k){ S.day = d; newDay(); D.k = k - 1; D.gap = 0; S.body = true; busy = false; shot = null; car.walker.visible = false; running = true; }, get S(){ return S; }, get D(){ return D; }, get mark(){ return mark; }, get busy(){ return busy; }, homeEvening, setCam: v => { camMode = v; }, talk: () => talk(), get goal(){ return goal; }, get route(){ return route; }, PL, city, car, mate, traffic, peds, keys, act, action, setSiren, setBody, nextCall, OVER, plan, scene, setRun: v => { running = v; } };
    const can = saved && saved.v === 1 && !saved.ended && saved.day > 0 && saved.day < DAYS.length;
    const pm = W.portrait(INSPECTOR.m, "happy"), pf = W.portrait(INSPECTOR.f, "happy"); let v;
    for(;;){ // redrawn when the language changes
      labels(); drawTop(); drawBar(); $(".hk-me img").src = S.ayol ? pf : pm;
      const md = modal(`<div class="yr">${t_(UI.sub)}</div><h2>${t_(UI.title)}</h2><div class="yp-lang" role="group" aria-label="Til / Язык / Language">${["O'zbekcha", "Русский", "English"].map((n, i) => `<button data-v="l${i}" aria-pressed="${i === li}">${n}</button>`).join("")}</div>
        <p class="lead">${t_(UI.lead)}</p><div class="feat">${[UI.f1, UI.f2, UI.f3, UI.f4].map(([a, b]) => `<div><b>${t_(a)}</b>${t_(b)}</div>`).join("")}</div><p class="sub">${t_(UI.choose)}</p>
        <div class="gsel"><button data-g="m" aria-pressed="${!S.ayol}"><img alt="" src="${pm}">${t_(UI.male)}</button><button data-g="f" aria-pressed="${!!S.ayol}"><img alt="" src="${pf}">${t_(UI.female)}</button></div>
        <div class="acts">${can ? `<button class="mbtn" data-v="cont">${t_(UI.cont)} (${li === 2 ? "Day " + (saved.day + 1) : saved.day + 1 + t_(UI.day)})</button>` : ""}<button class="mbtn pri" data-v="new">${t_(UI.fresh)}</button><button class="mbtn" data-v="exit">${t_(UI.exit)}</button></div>`, "start");
      md.querySelectorAll("[data-g]").forEach(b => b.onclick = () => { S.ayol = b.dataset.g === "f"; md.querySelectorAll("[data-g]").forEach(x => x.setAttribute("aria-pressed", x === b)); $(".hk-me img").src = S.ayol ? pf : pm; });
      v = await btnWait(md, "[data-v]"); if(v[0] === "l"){ li = +v[1]; try { localStorage.setItem(LKEY, LANGS[li]); } catch(e){} continue; } break;
    }
    closeModal(); if(v === "exit") return exit(); const ay = S.ayol; S = v === "cont" && can ? Object.assign(fresh(), saved) : fresh(); S.ayol = ay; car.setDriver(meSpec()); shot = null; save(); dayIntro();
  }
  function exit(){ dead = true; running = false; OVER.clear(); try { if(osc) osc.stop(); if(AC) AC.close(); } catch(e){} window.removeEventListener("keydown", onKey); window.removeEventListener("keyup", onKey); W.dispose(); root.remove(); if(opts.onExit) opts.onExit(); }
  await setup();
  return { exit };
}
if(typeof window !== "undefined") window.YpxGame = { start };
