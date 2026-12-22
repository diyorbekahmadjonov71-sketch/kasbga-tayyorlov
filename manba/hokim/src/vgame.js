// Vazir: 5 yil — the Minister of Economy and Finance. Runs the ink story over the ministry floor, the cabinet and the home.
import { Story } from "inkjs";
import STORY from "../build/vstory.json";
import CSS from "./style.css";
import { createStage } from "./vstage.js";
import { createOffice, DOC_KIND } from "./office.js";
import { createMinistry, ROOMS } from "./ministry.js";
import { createHome } from "./home.js";
import { createTrip, REGIONS } from "./trip.js";
import CAST0 from "../build/vcast.json";
const CAST = typeof CAST0 === "string" ? JSON.parse(CAST0) : CAST0;
import { GROUPS, CHARS, CARDS, KIND, STAGE, STAJ, STAFF, RETINUE, monthPlan, DEPT, DEPT_FIX, ROOM_OF, ENDINGS, TOUR, FAMILY } from "./vdata.js";
import { OY, Y0, freshFisc, fiscMonth, fiscYear, RATING, yieldUSD, yieldUZS, debtGdp, defGdp, yearDefProj, limitY, freshLifeV, lifeMonthV, fillLife, SALARY_V, clamp, BASE } from "./vsim.js";

const KEY = "kasb-vazir-v1";
const MN = { prezident: "Rahbariyat ishonchi", halol: "Halollik", bosim: "Bosim" };
const f1 = n => (Math.round(n * 10) / 10).toLocaleString("ru-RU");
const f2 = n => (Math.round(n * 100) / 100).toLocaleString("ru-RU");
const fmt = n => Math.round(n).toLocaleString("ru-RU").replace(/,/g, " ");
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const sgn = v => (v > 0 ? "+" : "−") + f1(Math.abs(v));
const SEASON = mo => mo <= 1 || mo === 11 ? "winter" : mo <= 4 ? "spring" : mo <= 7 ? "summer" : "autumn";
const CYCLE_TXT = ["Yangi budjet kuchga kirdi. Yil boshida tushum kam.", "«Tashabbusli budjet»: loyihalar qabul qilinmoqda.", "«Tashabbusli budjet»: ovoz berish.", "Xalqaro bozorda qarz olish oynasi.", "Xalqaro hamkorlar mavsumi.", "Kelasi uch yillik fiskal strategiya.", "Vazirliklardan budjet so'rovlari keldi.", "Rahbariyat bilan budjet parametrlari.", "Vazirliklar bilan muzokaralar. Kechki ish mavsumi.", "15-oktyabr: budjet loyihasi Oliy Majlisga.", "Budjet parlamentda. Hisob palatasi xulosasi.", "Yil oxiri: hamma birdan to'lov so'raydi."];

function fresh(){
  return {
    v: 1, m: 0, step: "start", ayol: false, meters: { prezident: 60, halol: 70, bosim: 20 },
    groups: { aholi: 55, budjetchi: 55, biznes: 55, hudud: 55, xalqaro: 55 },
    fisc: freshFisc(), life: freshLifeV(), ijro: 0, cards: [], log: [], flags: {}, sched: [], deptI: {}, done: {},
    overwork: 0, kechRecent: [], lateStreak: 0, ended: null, ink: null, pora: 0, maxBosim: 20, lastRating: "BB", kassaM: -9
  };
}
const trust = S => GROUPS.reduce((a, g) => a + S.groups[g.k] * g.w, 0) / GROUPS.reduce((a, g) => a + g.w, 0);

export async function start(host, opts = {}){
  if(!document.getElementById("hk-css")){ const st = document.createElement("style"); st.id = "hk-css"; st.textContent = CSS; document.head.appendChild(st); }
  const root = document.createElement("div"); root.className = "hk vz"; root.setAttribute("role", "application"); root.setAttribute("aria-label", "Vazir: 5 yil");
  root.innerHTML = `
  <canvas class="hk-cv" tabindex="0" aria-label="Iqtisodiyot va moliya vazirligi binosining 3D ko'rinishi"></canvas>
  <header class="hk-top">
    <div class="hk-me"><img alt=""><div><b>Iqtisodiyot va moliya vaziri</b><span class="hk-date">Yuklanmoqda…</span></div></div>
    <div class="hk-ms"></div>
    <div class="hk-btns"><button class="hk-b" data-a="data" aria-pressed="false">Iqtisodiyot</button><button class="hk-b" data-a="notes">Daftar</button><button class="hk-b" data-a="exit">Chiqish</button></div>
  </header>
  <aside class="hk-side" aria-label="Iqtisodiyot ko'rsatkichlari"></aside>
  <div class="hk-case" hidden><span class="chip"></span><div class="ct"><b></b><small></small></div><button class="hk-b2" data-a="hist">Tarix</button></div>
  <div class="hk-walk" hidden></div>
  <div class="hk-fxs" aria-live="polite"></div>
  <div class="hk-cards"></div>
  <div class="vz-tags"></div>
  <div class="hk-bub" hidden aria-live="polite"><div class="nm"><b></b><span></span></div><div class="tx"></div><i class="tl"></i></div>
  <div class="hk-bot"><div class="hk-cap" hidden aria-live="polite"><p></p></div><div class="hk-ch" hidden></div></div>
  <button class="hk-next" hidden>Davom etish</button>
  <div class="hk-fade"></div>
  <div class="hk-ov" hidden></div>`;
  host.appendChild(root);
  const extra = document.createElement("style"); extra.textContent = `.vz-tags{position:absolute;inset:0;pointer-events:none;z-index:2}.vz-tags span{position:absolute;transform:translate(-50%,-100%);background:rgba(16,36,42,.86);color:#fff;font:700 12px Inter,sans-serif;padding:3px 8px;border-radius:8px;white-space:nowrap}.vz-tags span.on{background:#e0952a}.vz-tags span.on.tour{background:#2f7fc1}.vz .kp b.neg{color:#c0392b}.vz .bars2{display:flex;gap:4px;align-items:flex-end;height:90px;margin:6px 0}.vz .bars2 div{flex:1;display:flex;gap:1px;align-items:flex-end;height:100%}.vz .bars2 i{flex:1;display:block;border-radius:2px 2px 0 0}.vz .lg{font-size:11.5px;color:#56707a}`;
  root.appendChild(extra);
  const $ = s => root.querySelector(s);
  const cv = $(".hk-cv"), side = $(".hk-side"), ov = $(".hk-ov"), bub = $(".hk-bub"), bubTx = $(".hk-bub .tx"), tailEl = $(".hk-bub .tl"), cap = $(".hk-cap"), capP = $(".hk-cap p"), chEl = $(".hk-ch"), bot = $(".hk-bot"), nextBtn = $(".hk-next"), fadeEl = $(".hk-fade"), caseEl = $(".hk-case"), fxs = $(".hk-fxs"), cardsEl = $(".hk-cards"), topEl = $(".hk-top"), walkEl = $(".hk-walk"), tagsEl = $(".vz-tags");
  ov.hidden = false; ov.innerHTML = `<div class="md"><h2>Vazirlik yuklanmoqda…</h2><p class="sub">3D bino va besh yillik budjet tayyorlanmoqda.</p></div>`;
  try { await document.fonts.load("800 40px Rubik"); } catch(e){}
  const setTopH = () => root.style.setProperty("--topH", topEl.offsetHeight + "px");
  new ResizeObserver(setTopH).observe(topEl); setTopH();
  const lowPower = window.innerWidth < 760;
  const W = createStage(cv, { lowPower, keep: !!opts.keep });
  const rnd = () => Math.random();
  let S = fresh(); let dead = false;
  const tvPaint = (x, w, h, loc) => {
    const E = S.fisc; const H = E.hist.slice(-12);
    x.fillStyle = "#0e1622"; x.fillRect(0, 0, w, h); x.fillStyle = "#e6eef6"; x.font = "800 40px Rubik, sans-serif"; x.textBaseline = "middle"; x.fillText("G'AZNA QOLDIG'I, TRLN SO'M".replace(/'/g, "ʻ"), 40, 54);
    const mx = Math.max(25, ...H.map(p => p.cash));
    H.forEach((p, i) => { const bh = Math.max(4, p.cash / mx * 360); x.fillStyle = p.cash < 5 ? "#e74c3c" : "#2f9ad0"; x.fillRect(60 + i * 78, 500 - bh, 56, bh); x.fillStyle = "#9fb3c8"; x.font = "600 22px Inter, sans-serif"; x.fillText(OY[p.m % 12].slice(0, 3), 62 + i * 78, 530); });
    x.fillStyle = "#f1c40f"; x.font = "800 34px Rubik, sans-serif"; x.textAlign = "right"; x.fillText(`Qarz/YaIM ${f1(debtGdp(E))}% · ${RATING(E.rating)}`, w - 40, 54); x.textAlign = "left";
    return "Iqtisodiyot va moliya: g'azna";
  };
  const O = createOffice(W, { lowPower, plate: "VAZIR", channel: "O'ZBEKISTON 24", aide: "dilfuza", city: true, tvPaint });
  const Mn = createMinistry(W, { lowPower });
  const Hm = createHome(W, { lowPower });
  let Tr = null; const T = () => Tr || (Tr = createTrip(W, { lowPower }));
  if(opts.keep) window.VZ = { W, O, Mn, Hm, get S(){ return S; } };

  // ---------- state ----------
  let saved = null; try { saved = JSON.parse(localStorage.getItem(KEY) || "null"); } catch(e){}
  const story = new Story(STORY);
  let pending = [];
  ["m", "g", "xarajat", "daromad", "bir", "tushum", "qarz", "xususiy", "limit", "reyt", "infl", "osish", "tejash", "qqs", "tarif", "islohot", "tayyor", "keyin", "karta", "sahna", "ochish", "ijro", "baxt", "hamyon", "sogliq", "pora", "shok", "kelasi", "oila"].forEach(n => story.BindExternalFunction(n, (...a) => { pending.push([n, a]); return 0; }, false));
  const V = k => story.variablesState[k];
  const save = () => { try { S.ink = story.state.toJson(); localStorage.setItem(KEY, JSON.stringify(S)); } catch(e){} };
  const meSpec = () => S.ayol ? { seed: 7, female: true, age: "adult", skin: "#efc9a8", suit: true, tie: "#1d3a6b", hair: "#3b2414", scarf: null, eye: "#4a2c17" } : { seed: 8, female: false, age: "adult", skin: "#e0ac83", suit: true, tie: "#1d3a6b", hair: "#2b211b", hat: "none", moustache: false, beard: false, eye: "#4a2c17" };

  // ---------- top bar ----------
  const meterDefs = [["prezident", "Rahbariyat ishonchi", "Rahbar."], ["trust", "Aholi ishonchi", "Aholi"], ["halol", "Halollik", "Halol"], ["bosim", "Bosim", "Bosim"], ["gazna", "G'azna", "G'azna"]];
  $(".hk-ms").innerHTML = meterDefs.map(([k, n, sh]) => `<div class="hk-m" data-m="${k}" title="${n}"><small><span class="lg">${n}</span><span class="sh">${sh}</span><b></b></small><i><u></u></i></div>`).join("");
  const last = {};
  function drawTop(anim = true){
    const E = S.fisc;
    const vals = { prezident: S.meters.prezident, trust: trust(S), halol: S.meters.halol, bosim: S.meters.bosim, gazna: E.cash };
    for(const [k] of meterDefs){
      const el = root.querySelector(`[data-m="${k}"]`); const v = vals[k];
      el.querySelector("b").textContent = k === "gazna" ? f1(v) + (window.innerWidth < 760 ? "" : " trln") : Math.round(v);
      el.querySelector("u").style.width = (k === "gazna" ? clamp(v / 30 * 100) : clamp(v)) + "%";
      const bad = k === "bosim" ? v >= 70 : k === "gazna" ? v < 6 : v < 35;
      el.classList.toggle("bad", bad); el.classList.toggle("ok", !bad && (k === "bosim" ? v < 35 : k === "gazna" ? v >= 15 : v >= 65));
      if(anim && last[k] !== undefined && Math.abs(last[k] - v) >= .5){
        el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash");
        const em = document.createElement("em"); const d = v - last[k];
        em.className = (k === "bosim" ? d < 0 : d > 0) ? "up" : "dn"; em.textContent = (d > 0 ? "+" : "−") + (k === "gazna" ? f1(Math.abs(d)) : Math.round(Math.abs(d)));
        el.appendChild(em); setTimeout(() => em.remove(), 1700);
      }
      last[k] = v;
    }
    $(".hk-date").textContent = `${OY[S.m % 12]}, ${Y0 + Math.floor(S.m / 12)} · ${Math.floor(S.m / 12) + 1}-yil · Taqchillik ${f1(yearDefProj(E))}% · ${RATING(E.rating)}`;
    $(".hk-me img").src = W.portrait(meSpec(), "calm");
  }

  // ---------- economy panel ----------
  function drawSide(){
    const E = S.fisc, H = E.hist.slice(-12), mx = Math.max(1, ...H.map(p => Math.max(p.rev, p.exp)));
    const lim = limitY(E), used = E.ytd.borrow;
    side.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h3>Iqtisodiyot</h3><button class="mbtn" data-a="data" style="min-height:40px;padding:6px 12px">Yopish</button></div>
      <div class="kp">
        <div><small>G'azna qoldig'i</small><b class="${E.cash < 6 ? "neg" : ""}">${f1(E.cash)} trln</b></div>
        <div><small>Taqchillik, yil prognozi</small><b class="${yearDefProj(E) > 3 ? "neg" : ""}">${f1(yearDefProj(E))}% YaIM</b></div>
        <div><small>Davlat qarzi</small><b class="${debtGdp(E) > 35 ? "neg" : ""}">${f1(debtGdp(E))}% YaIM</b></div>
        <div><small>Qarz, jami</small><b>${fmt(E.debt)} trln</b></div>
        <div><small>Reyting</small><b>${RATING(E.rating)}</b></div>
        <div><small>Inflyatsiya</small><b>${f1(E.pi)}%</b></div>
        <div><small>Iqtisodiy o'sish</small><b>${f1(E.g)}%</b></div>
        <div><small>USD / UZS</small><b>${fmt(E.usd)}</b></div>
      </div>
      <h4>Qarz limiti, ${Y0 + E.y}</h4>
      <div class="row"><span>Ishlatildi / limit</span><b>${f1(used)} / ${f1(lim)} trln</b></div>
      <div class="meter"><i style="width:${clamp(used / lim * 100)}%;background:${used / lim > .85 ? "#c9372f" : "#0d6b74"}"></i></div>
      <h4>Oylik tushum va xarajat, trln</h4>
      <div class="bars2">${H.map(p => `<div><i style="height:${(p.rev / mx * 100).toFixed(0)}%;background:#2f9ad0" title="Tushum ${f1(p.rev)}"></i><i style="height:${(p.exp / mx * 100).toFixed(0)}%;background:#e0952a" title="Xarajat ${f1(p.exp)}"></i></div>`).join("")}</div>
      <p class="lg">Ko'k — tushum, sariq — xarajat (foizlar bilan). Dekabrda xarajat sakraydi.</p>
      <h4>Yil boshidan</h4>
      <div class="row"><span>Daromad: reja / amalda</span><b>${f1(E.ytd.revPlan)} / ${f1(E.ytd.rev)}</b></div>
      <div class="row"><span>Xarajat (foizsiz): reja / amalda</span><b>${f1(E.ytd.expPlan)} / ${f1(E.ytd.exp)}</b></div>
      <div class="row"><span>Qarz foizlari</span><b>${f1(E.ytd.int)}</b></div>
      <div class="row"><span>Yangi qarz</span><b>${f1(E.ytd.borrow)}</b></div>
      ${E.rexp.length || E.rrev.length ? `<h4>Doimiy majburiyatlar (oyiga)</h4>${[...E.rexp.map(x => [x.t, -x.v]), ...E.rrev.map(x => [x.t, x.v])].slice(-8).map(([t, v]) => `<div class="row"><span>${esc(t)}</span><b style="color:${v < 0 ? "#c0392b" : "#1b8a4c"}">${v < 0 ? "−" : "+"}${f2(Math.abs(v))}</b></div>`).join("")}` : ""}
      <h4>Guruhlar ishonchi</h4>
      <div class="grp">${GROUPS.map(g => `<div><span>${g.n}</span><div class="meter"><i style="width:${clamp(S.groups[g.k])}%;background:${g.c}"></i></div><b>${Math.round(S.groups[g.k])}</b><small>${g.d}</small></div>`).join("")}</div>
      <h4>2027-yil budjeti (rasmiy loyiha)</h4>
      <div class="kp"><div><small>Daromad</small><b>416 trln</b></div><div><small>Xarajat</small><b>464,7 trln</b></div><div><small>YaIM</small><b>2 802 trln</b></div><div><small>Qarz limiti</small><b>85 trln</b></div></div>
      <p class="note">Boshlang'ich raqamlar Iqtisodiyot va moliya vazirligining 2027-yil budjeti loyihasi va budjetnomasiga tayanadi. Keyingi oylar o'yindagi qarorlarga qarab hisoblanadi.</p>`;
  }
  function toggleSide(on){ const v = on ?? !side.classList.contains("on"); side.classList.toggle("on", v); $('[data-a="data"]').setAttribute("aria-pressed", v); if(v) drawSide(); }

  // ---------- effects ----------
  function applyEvents(events, fxBox){
    const chips = [], E = S.fisc;
    const rec = (arr, t, v, n) => arr.push({ t, v, n: n <= 0 ? -1 : n });
    for(const [n, a] of events){
      switch(n){
        case "m": { const k = a[0], v = a[1]; S.meters[k] = clamp(S.meters[k] + v); S.maxBosim = Math.max(S.maxBosim, S.meters.bosim); chips.push([MN[k], k === "bosim" ? -v : v, sgn(v)]); break; }
        case "g": { const g = GROUPS.find(x => x.k === a[0]); if(g){ S.groups[g.k] = clamp(S.groups[g.k] + a[1]); chips.push([g.n, a[1], sgn(a[1])]); } break; }
        case "xarajat": rec(E.rexp, a[0], a[1], a[2]); chips.push([a[0], -a[1], (a[1] > 0 ? "+" : "−") + f2(Math.abs(a[1])) + " trln/oy"]); break;
        case "daromad": rec(E.rrev, a[0], a[1], a[2]); chips.push([a[0], a[1], (a[1] > 0 ? "+" : "−") + f2(Math.abs(a[1])) + " trln/oy"]); break;
        case "bir": E.rexp.push({ t: a[0], v: a[1], n: 1 }); chips.push([a[0], -1, "−" + f1(a[1]) + " trln"]); break;
        case "tushum": E.rrev.push({ t: a[0], v: a[1], n: 1 }); chips.push([a[0], 1, "+" + f1(a[1]) + " trln"]); break;
        case "qarz": { const room = Math.max(0, limitY(E) - E.ytd.borrow); const v = a[1]; if(v > room){ E.limitAdd = (E.limitAdd || 0) + (v - room); S.meters.prezident = clamp(S.meters.prezident - 3); } E.cash += v; E.debt += v; E.ytd.borrow += v; chips.push([a[0], 0, "+" + f1(v) + " trln qarz"]); break; }
        case "xususiy": E.cash += a[0]; E.ytd.priv += a[0]; chips.push(["Xususiylashtirish", 1, "+" + f1(a[0]) + " trln"]); break;
        case "limit": E.limitAdd = (E.limitAdd || 0) + a[0]; chips.push(["Qarz limiti", a[0] > 0 ? -1 : 1, sgn(a[0]) + " trln"]); break;
        case "reyt": E.rating = clamp(E.rating + a[0]); chips.push(["Reyting bahosi", a[0], sgn(a[0])]); break;
        case "infl": E.pi += a[0]; chips.push(["Inflyatsiya", -a[0], sgn(a[0]) + " pp"]); break;
        case "osish": E.g += a[0]; chips.push(["O'sish", a[0], sgn(a[0]) + " pp"]); break;
        case "tejash": E.tejash = Math.max(E.tejash, a[0]); chips.push(["Tejash rejimi", 0, a[0] + " oy"]); break;
        case "qqs": E.qqs = a[0]; break;
        case "tarif": E.tariff += a[0]; E.pi += a[0] * .4; chips.push(["Tarif", -1, "inflyatsiya +" + f1(a[0] * .4) + " pp"]); break;
        case "islohot": if(!E.reforms[a[0]]){ E.reforms[a[0]] = true; chips.push(["Islohot", 1, "joriy etildi"]); } break;
        case "tayyor": E.tayyor = Math.min(100, E.tayyor + a[0]); chips.push(["Budjet loyihasi", 1, Math.round(E.tayyor) + "%"]); break;
        case "keyin": S.sched.push({ knot: a[0], at: S.m + Math.max(1, Math.round(a[1])) }); break;
        case "karta": showCard(a[0]); break;
        case "sahna": cue(a[0]); break;
        case "ochish": S.flags[a[0]] = true; if(a[0] === "vada") S.flags.vadaM = S.m; break;
        case "ijro": S.ijro = Math.max(-.2, Math.min(.3, S.ijro + a[0])); chips.push(["Ijro intizomi", a[0], sgn(a[0] * 100) + "%"]); break;
        case "baxt": S.life.happy = clamp(S.life.happy + a[0]); chips.push(["Oila", a[0], sgn(a[0])]); break;
        case "hamyon": S.life.cash += a[0]; chips.push(["Hamyon", a[0], sgn(a[0]) + " mln"]); break;
        case "sogliq": S.life.health = clamp(S.life.health + a[0]); chips.push(["Sog'liq", a[0], sgn(a[0])]); break;
        case "pora": S.pora += a[0]; S.life.cash += a[0]; break;
        case "oila": { const L = fillLife(S.life), k = a[0], v = a[1], usd = E.usd / 1e6;
          if(k === "usa"){ L.usa = !!v; if(!v) chips.push(["Bekzod", 1, "uyga qaytdi"]); }
          else if(k === "tuition"){ chips.push(["Semestr to'lovi", L.tuitionUSD - v, fmt(Math.round(v * usd)) + " mln"]); L.tuitionUSD = v; }
          else if(k === "live"){ L.liveUSD = Math.max(0, L.liveUSD + v); chips.push(["Bekzodga oylik", -v, sgn(Math.round(v * usd)) + " mln/oy"]); }
          else if(k === "usa2"){ L.usa2 = v > 0; L.tuition2USD = v; L.live2USD = v > 0 ? 1600 : 0; chips.push(["Sevara chet elda", v > 0 ? -1 : 1, v > 0 ? fmt(Math.round(v * usd)) + " mln/semestr" : "yo'q"]); }
          else if(k === "sevara" || k === "jasur" || k === "mohinur"){ const d = v - L.school[k]; L.school[k] = v; chips.push([CHARS[k].n + " maktabi", -d, sgn(Math.round(d * 10) / 10) + " mln/oy"]); }
          else if(k === "rent"){ L.rent += v; chips.push(["Ijara daromadi", v, sgn(v) + " mln/oy"]); }
          else if(k === "upkeep"){ L.upkeep = Math.max(8, L.upkeep + v); chips.push(["Uy xarajati", -v, sgn(v) + " mln/oy"]); }
          else if(k === "kredit"){ L.cash += v; L.loan += v; L.loanPay = L.loan / 36; chips.push(["Bank krediti", -1, "+" + fmt(v) + " mln, 3 yil"]); }
          break; }
        case "shok": E.shocks.push({ k: a[0], v: a[1], n: a[2] }); break;
        case "kelasi": E.nextAdd[a[0]] = (E.nextAdd[a[0]] || 0) + a[1]; chips.push(["Kelasi yil budjeti", a[0] === "exp" ? -a[1] : a[1], (a[0] === "exp" ? "xarajat " : "daromad ") + sgn(a[1] * 100) + "%"]); break;
      }
    }
    if(chips.length){ const row = document.createElement("div"); row.className = "fxr"; row.innerHTML = chips.map(([n, good, t]) => `<span class="${good >= 0 ? "up" : "dn"}">${esc(n)} <b>${esc(t)}</b></span>`).join(""); if(fxBox) fxBox.innerHTML = row.innerHTML; else { fxs.appendChild(row); setTimeout(() => row.remove(), 4200); while(fxs.children.length > 3) fxs.firstChild.remove(); } }
    drawTop(); if(side.classList.contains("on")) drawSide(); pushScreens();
  }
  function cue(c){
    const p = String(c).split(":");
    if(p[0] === "board") Mn.fillBoard(+p[1] || 12);
    if(p[0] === "tod"){ Mn.setTOD(p[1]); O.setTOD(p[1]); if(p[1] !== "day") Mn.setOccupancy(S.flags.xodim_erkin ? .25 : .6); }
    if(p[0] === "late"){ S.lateWork = Math.max(S.lateWork || 0, +p[1] || 1); }
  }
  function showCard(id){
    const c = CARDS[id]; if(!c) return;
    if(!S.cards.includes(id)) S.cards.push(id);
    const el = document.createElement("div"); el.className = "card";
    el.innerHTML = `<button class="x" aria-label="Yopish">×</button><b>${esc(c.t)}</b><div class="cx">${esc(c.x)}${c.src ? `<br><a href="${esc(c.src[1])}" target="_blank" rel="noopener">Manba: ${esc(c.src[0])}</a>` : ""}</div>`;
    el.querySelector(".x").onclick = e => { e.stopPropagation(); el.remove(); };
    el.querySelector("b").onclick = () => el.classList.toggle("open");
    cardsEl.appendChild(el); while(cardsEl.children.length > 2) cardsEl.firstChild.remove();
  }
  const clearCards = () => { cardsEl.innerHTML = ""; };
  function parseTags(tags){ const o = {}; (tags || []).forEach(t => { const i = t.indexOf(":"); const k = (i < 0 ? t : t.slice(0, i)).trim(); o[k] = i < 0 ? true : t.slice(i + 1).trim(); }); return o; }
  function pushScreens(){
    const E = S.fisc;
    Mn.setData({ yil: Y0 + E.y, oy: OY[S.m % 12], gazna: E.cash, qarzYaim: debtGdp(E), usd: E.usd, yUSD: yieldUSD(E), yUZS: yieldUZS(E), rey: RATING(E.rating) + " / " + RATING(E.rating), tayyor: E.tayyor, ovoz: .4 + (S.m % 12 === 2 || S.m % 12 === 7 ? .5 : 0), daromad: [E.ytd.revPlan, E.ytd.rev], xarajat: [E.ytd.expPlan, E.ytd.exp] });
  }

  // ---------- stage ----------
  let mode = "none", kindNow = "kabinet", caseTitle = "", hist = [], caller = null;
  async function fade(fn){ fadeEl.classList.add("on"); await sleep(opts.fast ? 0 : 240); fn(); await sleep(opts.fast ? 0 : 60); fadeEl.classList.remove("on"); }
  async function setMode(m){
    if(m === mode) return;
    await fade(() => { W.setView(m === "office" ? O : m === "home" ? Hm : m === "trip" ? T() : Mn); mode = m; root.dataset.mode = m; });
  }
  const room = () => mode === "home" ? Hm : mode === "office" ? O : mode === "trip" ? T() : Mn;
  const resolveWho = w => w === "turmush" ? (S.ayol ? "rustam" : "feruza") : w;
  function setupOffice(){ O.setActor("hokim", meSpec(), "hokim"); O.setActor("dilfuza", CHARS.dilfuza.spec, "nodira"); }
  function famSeat(id){ const yr = Math.floor(S.m / 12); return { bekzod: ["s1", 1], sevara: ["s2", Math.min(1, .9 + yr * .03)], jasur: ["s3", Math.min(.95, .74 + yr * .05)], mohinur: ["s4", Math.min(.85, .6 + yr * .05)], ona: ["ona", 1] }[id] || null; }
  function setupHome(){
    Hm.clear(); Hm.setStyle("villa"); Hm.setTablet(false); Hm.setActor("hokim", meSpec(), "hokim");
    const sp = S.ayol ? "rustam" : "feruza";
    if(S.lateNow){ Hm.setStanding(sp, CHARS[sp].spec, 2.3, 1.35, -1.6, .15); return; }
    Hm.setActor(sp, CHARS[sp].spec, "turmush");
    for(const id of ["bekzod", "sevara", "jasur", "mohinur", "ona"]){ if(id === "bekzod" && fillLife(S.life).usa) continue; if(id === "sevara" && S.life.usa2) continue; const f = famSeat(id); Hm.setActor(id, CHARS[id].spec, f[0], f[1]); }
  }
  function setCase(kind, title){
    caseTitle = title || caseTitle; caseEl.hidden = false; caseEl.className = "hk-case k-" + (kind === "inqiroz" ? "inqiroz" : kind === "bolim" ? "masala" : kind === "kollegiya" || kind === "parlament" ? "kengash" : kind === "uy" ? "oila" : "qabul");
    $(".hk-case .chip").textContent = KIND[kind] || "Masala"; $(".hk-case b").textContent = caseTitle;
    $(".hk-case small").textContent = `${OY[S.m % 12]}, ${Y0 + Math.floor(S.m / 12)}`;
  }
  // ---------- speech bubble ----------
  const bubV = new W.THREE.Vector3(); let bubWho = null, bubPos = null;
  function showBubble(anchorId, name, role, cls){ bubWho = anchorId; bubPos = null; bub.className = "hk-bub " + (cls || ""); bub.hidden = false; bub.querySelector(".nm b").textContent = name; bub.querySelector(".nm span").textContent = role || ""; bubTx.textContent = ""; placeBubble(true); }
  function hideBubble(){ bub.hidden = true; bubWho = null; }
  function placeBubble(snap){
    if(bub.hidden || !bubWho) return;
    const RM = room(); const p = RM && RM.anchor ? RM.anchor(bubWho, bubV) : null, cam = RM ? RM.camera : null;
    const w = root.clientWidth, h = root.clientHeight, bw = bub.offsetWidth, bh = bub.offsetHeight;
    let x = w / 2, y = h * .32, tail = false;
    if(p && cam){ p.project(cam); if(p.z < 1 && Math.abs(p.x) < 1.25 && Math.abs(p.y) < 1.25){ x = (p.x * .5 + .5) * w; y = (-p.y * .5 + .5) * h; tail = true; } }
    const topMin = topEl.offsetHeight + (caseEl.hidden ? 8 : caseEl.offsetHeight + 16), botMax = h - bot.offsetHeight - 10;
    let left = Math.max(8, Math.min(w - bw - 8, x - bw / 2)), top = y - bh - 18; if(top < topMin) top = topMin; if(top + bh > botMax) top = Math.max(topMin, botMax - bh);
    if(bubPos && !snap){ left = bubPos[0] + (left - bubPos[0]) * .25; top = bubPos[1] + (top - bubPos[1]) * .25; }
    bubPos = [left, top]; bub.style.transform = `translate(${left.toFixed(1)}px, ${top.toFixed(1)}px)`;
    tailEl.hidden = !tail || top + bh > y - 4 || y - (top + bh) > 260; tailEl.style.left = Math.max(14, Math.min(bw - 30, x - left - 8)) + "px";
  }
  // room labels on the floor plan
  const tagV = new W.THREE.Vector3(); let tagsOn = false, tagMarks = new Set();
  function drawTags(){
    if(!tagsOn || mode !== "bino"){ if(tagsEl.childElementCount) tagsEl.innerHTML = ""; return; }
    if(!tagsEl.childElementCount) tagsEl.innerHTML = Object.keys(ROOMS).map(k => `<span data-r="${k}">${esc(ROOMS[k].short)}</span>`).join("");
    const w = root.clientWidth, h = root.clientHeight;
    tagsEl.querySelectorAll("span").forEach(s => { const k = s.dataset.r; Mn.labelPos(k, tagV).project(Mn.camera); const vis = tagV.z < 1; s.style.display = vis ? "" : "none"; s.style.left = ((tagV.x * .5 + .5) * w) + "px"; s.style.top = ((-tagV.y * .5 + .5) * h) + "px"; s.classList.toggle("on", tagMarks.has(k)); s.classList.toggle("tour", S.m === 0); });
  }
  W.onFrame(() => { placeBubble(false); drawTags(); });
  function setTalk(id, on){ if(id) room().talk(id, on); }
  function updateInset(){ const h = bot.offsetHeight; room().setBottomInset(h * .9); }
  // ---------- typing + waiting ----------
  async function typeInto(el, text){
    const reduce = opts.fast || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if(reduce){ el.textContent = text; return; }
    el.classList.add("typing"); let i = 0, skip = false;
    const kd = e => { if((e.key === "Enter" || e.key === " ") && ov.hidden){ e.preventDefault(); skip = true; } };
    document.addEventListener("keydown", kd);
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
      cv.addEventListener("pointerdown", down); cv.addEventListener("pointerup", up); document.addEventListener("keydown", kd);
      if(!opts.fast) setTimeout(() => { if(!done) nextBtn.focus({ preventScroll: true }); }, 30);
      function cleanup(){ nextBtn.hidden = true; nextBtn.onclick = null; bub.onclick = null; cap.onclick = null; cv.removeEventListener("pointerdown", down); cv.removeEventListener("pointerup", up); document.removeEventListener("keydown", kd); }
    });
  }
  function waitChoice(choices, timer){
    return new Promise(res => {
      let tId = null, done = false; const t = timer ? Math.round(timer * (S.meters.bosim >= 70 ? .8 : 1)) : 0;
      chEl.hidden = false;
      chEl.innerHTML = (t ? `<div class="tml"><span>Vaqt cheklangan</span><span class="tsec">${t} s</span></div><div class="tm"><i></i></div>` : `<div class="chh">Qaroringiz?</div>`) + `<div class="ops n${choices.length}">${choices.map((c, i) => `<button class="op" data-i="${i}"><i>${String.fromCharCode(65 + i)}</i><span>${esc(c.text)}</span></button>`).join("")}</div>`;
      updateInset();
      const fin = (i, timeout) => { done = true; clearInterval(tId); document.removeEventListener("keydown", kd); chEl.hidden = true; chEl.innerHTML = ""; updateInset(); res({ i, timeout }); };
      const pick = i => { if(done || dead) return; fin(i, false); };
      chEl.querySelectorAll(".op").forEach(b => b.onclick = () => pick(+b.dataset.i));
      const kd = e => { const n = parseInt(e.key, 10); if(ov.hidden && n >= 1 && n <= choices.length) pick(n - 1); };
      document.addEventListener("keydown", kd);
      if(!opts.fast) chEl.querySelector(".op").focus({ preventScroll: true });
      if(t){ const t0 = performance.now(), bar = chEl.querySelector(".tm i"), sec = chEl.querySelector(".tsec"); tId = setInterval(() => { const k = (performance.now() - t0) / 1000 / t; bar.style.transform = `scaleX(${Math.max(0, 1 - k)})`; sec.textContent = Math.max(0, Math.ceil(t * (1 - k))) + " s"; if(k >= 1 && !done) fin(choices.length - 1, true); }, 100); }
    });
  }
  function syncVars(){
    const vs = story.variablesState, E = S.fisc;
    vs["yil"] = Math.floor(S.m / 12) + 1; vs["oy"] = S.m % 12; vs["ayol"] = !!S.ayol;
    vs["prezident"] = Math.round(S.meters.prezident); vs["halollik"] = Math.round(S.meters.halol);
    vs["gazna"] = Math.round(E.cash * 10) / 10; vs["gazna_t"] = f1(E.cash);
    const dp = yearDefProj(E); vs["taqchil"] = Math.round(dp * 100) / 100; vs["taqchil_t"] = f1(dp);
    vs["qarz_yaim"] = Math.round(debtGdp(E)); vs["qarz_t"] = f1(debtGdp(E)); vs["reyting"] = RATING(E.rating);
    vs["usd_t"] = fmt(E.usd); vs["infl_t"] = f1(E.pi); vs["yusd_t"] = f1(yieldUSD(E)); vs["yuzs_t"] = f1(yieldUZS(E));
    vs["tayyor_p"] = Math.round(E.tayyor); vs["limit_qoldi"] = Math.max(0, Math.round(limitY(E) - E.ytd.borrow));
    vs["ish_ogir"] = Math.round(S.overwork || 0); vs["kech_soni"] = S.lateStreak || 0;
    { const L = fillLife(S.life); vs["hamyon_t"] = fmt(Math.round(L.cash)); vs["semestr_t"] = fmt(Math.round(L.tuitionUSD * E.usd / 1e6)); vs["oylik_t"] = String(SALARY_V); vs["aqsh"] = !!L.usa; }
    const ar = S.arrive || 1110; vs["kech_vaqt"] = `${Math.floor(ar / 60)}:${String(Math.floor(ar % 60)).padStart(2, "0")}`;
    vs["ochiqlik_bor"] = !!E.reforms.ochiqlik;
    if(E.lastYear){ vs["otgan_t"] = f1(E.lastYear.def); vs["otgan_qarz"] = f1(E.lastYear.debt); }
  }
  async function sayLine(L){
    const T = L.tags; const w0 = resolveWho(T.who); const who = w0 && CHARS[w0] ? w0 : null;
    if(!who){
      hideBubble(); cap.hidden = false; capP.textContent = ""; updateInset();
      if(room().shotKey() === "who") room().shot(mode === "bino" ? "wide" : "wide", null, 1.2);
      hist.push({ n: "", t: L.text }); await typeInto(capP, L.text); return;
    }
    cap.hidden = true; updateInset();
    const c = CHARS[who]; const mood = T.mood === "sad" ? "worried" : (T.mood || "calm");
    let id = who, cls = "m-" + mood, role = c.r;
    const RM = room();
    const phone = (kindNow === "qongiroq" || kindNow === "hukumat") && mode === "office" && !STAFF.has(who);
    const L0 = S.life || {}, abroad = mode === "home" && ((who === "bekzod" && L0.usa !== false) || (who === "sevara" && L0.usa2));
    if(abroad){
      Hm.setTablet(true); Hm.tvCall(W.portrait(c.spec, mood), c.n, who === "bekzod" ? "Boston, AQSh" : "London");
      id = "tab"; cls += " call"; role = "Video qo'ng'iroq · " + (who === "bekzod" ? "AQSh, talaba" : "London, talaba"); Hm.lookAll("tab"); Hm.shot("tab", null, 1.0);
    } else if(phone){
      if(caller !== who){ caller = who; O.ring(false); O.phonePose(true); O.tvCall(W.portrait(c.spec, mood), c.n, c.r); }
      id = "tv"; cls += " call"; role = (kindNow === "hukumat" ? "Videoselektor · " : "Video qo'ng'iroq · ") + c.r; O.lookAll("tv"); O.shot("tv", null, 1.0);
    } else {
      if(!RM.has(who)){ const fam = mode === "home" ? famSeat(who) : null; const pr = mode === "home" ? RM.enter(who, c.spec, fam ? fam[0] : null, fam ? fam[1] : 1) : mode === "trip" ? RM.enter(who, c.spec, STAFF.has(who)) : RM.enter(who, c.spec); RM.shot("wide", null, 1.0); await Promise.race([pr, sleep(opts.fast ? 0 : 3200)]); }
      RM.mood(who, mood); RM.lookAll(who); RM.shot("who", who, 1.0);
    }
    hist.push({ n: c.n, t: L.text });
    showBubble(id, c.n, role, cls); setTalk(id === "tv" || id === "tab" ? null : id, true);
    await typeInto(bubTx, L.text);
    setTimeout(() => setTalk(id === "tv" || id === "tab" ? null : id, false), opts.fast ? 0 : Math.min(3500, L.text.length * 30));
  }
  async function meSays(text, timeout){
    cap.hidden = true; updateInset();
    const RM = room(); if(RM.has("hokim")){ RM.lookAll("hokim"); RM.shot("who", "hokim", .9); }
    hist.push({ n: "Siz", t: text }); showBubble("hokim", "Siz", "Iqtisodiyot va moliya vaziri", "me");
    if(timeout) bub.querySelector(".nm span").textContent = "Vaqt tugadi · qaror sizsiz qabul qilindi";
    setTalk("hokim", true); await typeInto(bubTx, text); await waitNext(); setTalk("hokim", false);
  }
  // the people who speak in this matter walk in together, a step apart, before anyone talks
  async function gatherCast(lines, kind, knot){
    if(mode === "home") return;
    const RM = room(), phoneKind = (kind === "qongiroq" || kind === "hukumat") && mode === "office";
    const ids = [...new Set([...lines.map(l => l.tags.who), ...(CAST[knot] || [])].map(resolveWho).filter(w => w && CHARS[w] && w !== "hokim" && !(mode === "office" && w === "dilfuza") && !(phoneKind && !STAFF.has(w)) && !RM.has(w)))].slice(0, mode === "office" ? 5 : 4);
    if(!ids.length) return;
    RM.shot("wide", mode === "bino" ? Mn.cur() : null, .9);
    if(mode === "trip"){ cap.hidden = false; capP.textContent = ids.length > 1 ? "Mahalliy rahbarlar va aholi vakillari vazirni kutib oldi." : "Vazirni kutib olishdi."; updateInset(); }
    const all = [];
    for(let i = 0; i < ids.length; i++){ all.push(mode === "trip" ? RM.enter(ids[i], CHARS[ids[i]].spec, STAFF.has(ids[i])) : RM.enter(ids[i], CHARS[ids[i]].spec)); if(!opts.fast) await sleep(380); }
    await Promise.race([Promise.all(all), sleep(opts.fast ? 0 : 4200)]);
    if(mode === "trip"){ cap.hidden = true; updateInset(); }
  }
  // ---------- trips to the regions ----------
  // a long animation the player can skip with the same button that moves the dialogue on
  async function skippable(pr, label = "O'tkazib yuborish"){
    if(opts.fast){ T().skip(); return pr; }
    let done = false; pr.then(() => { done = true; nextBtn.hidden = true; nextBtn.onclick = null; });
    nextBtn.hidden = false; nextBtn.textContent = label; nextBtn.onclick = () => { T().skip(); };
    await pr; nextBtn.hidden = true; nextBtn.onclick = null;
  }
  function tripCap(t){ cap.hidden = false; capP.textContent = t; hideBubble(); updateInset(); }
  async function tripGo(rk, joy){
    const R = REGIONS[rk] || REGIONS.samarqand, t = T();
    await setMode("trip"); t.setMe(meSpec()); t.setRetinue(RETINUE.map((id, i) => ({ id, spec: CHARS[id].spec, folder: i > 0 })));
    tripCap(`Toshkent — ${R.city}. Vazir yordamchilari bilan samolyotda: ${R.n}ga ish safari.`);
    await skippable(t.fly("toshkent", rk));
    tripCap(`${R.city} aeroporti. Samolyot qo'nmoqda.`);
    await skippable(t.landAt(rk, ph => {
      if(ph === "park") tripCap(`${R.city} xalqaro aeroporti. Samolyot perronga keldi, trap eshikka yaqinlashmoqda.`);
      if(ph === "down") tripCap(`Vazir yordamchilari bilan trapdan tushmoqda. Pastda kortej kutib turibdi.`);
    }));
    tripCap(`${R.n}. Vazir yordamchilari bilan muammo joyiga keldi.`);
    await skippable(t.arrive(rk, joy));
    t.shot("wide", null, 1.0); cap.hidden = true; updateInset();
  }
  async function tripBack(rk){
    const R = REGIONS[rk] || REGIONS.samarqand, t = T();
    await Promise.race([t.leaveGuests(), sleep(opts.fast ? 50 : 2200)]);
    tripCap(`Ish tugadi. Vazir ${R.city}dan Toshkentga qaytmoqda.`);
    await skippable(t.takeoff());
    await skippable(t.fly(rk, "toshkent"));
    cap.hidden = true; updateInset(); S.tripDay = S.m;
  }
  const batchLines = () => { const out = []; while(story.canContinue){ pending = []; const text = story.Continue().trim(); out.push({ text, tags: parseTags(story.currentTags), ev: pending }); } return out; };
  async function runKnot(knot){
    if(dead) throw new Error("closed");
    syncVars();
    try { story.ChoosePathString(knot); } catch(e){ console.warn("no knot", knot); return; }
    let lines = batchLines();
    const head = lines.find(l => l.tags.kind) || { tags: {} };
    const kind = head.tags.kind || "kabinet"; kindNow = kind; caseTitle = head.tags.title || ""; caller = null; hist = []; clearCards();
    if(kind === "yangilik"){ caseEl.hidden = true; return newsModal(lines); }
    const st = STAGE[kind] || "o";
    tagsOn = false;
    // walk to a room on the floor first (e.g. from the lift hall to the reception, then into the cabinet)
    if(head.tags.yurish && ROOMS[head.tags.yurish]){
      await setMode("bino"); if(Mn.cur() !== head.tags.yurish){ cap.hidden = false; capP.textContent = "Yordamchingiz yo'lak bo'ylab vazir kabinetiga boshlab bormoqda."; updateInset(); Mn.shot("follow", null, .8); await Promise.race([Mn.goTo(head.tags.yurish), sleep(opts.fast ? 0 : 9000)]); Mn.skipWalk(); cap.hidden = true; updateInset(); }
    }
    if(st === "t"){ setCase(kind, head.tags.title); await tripGo(head.tags.viloyat, head.tags.joy); }
    else if(st === "h"){ await setMode("home"); setupHome(); Hm.shot("wide", null, .01); }
    else if(st === "b"){
      await setMode("bino"); const rm = head.tags.xona || ROOM_OF(knot) || "kollegiya";
      if(Mn.cur() !== rm){ Mn.shot("follow", null, .8); await Promise.race([Mn.goTo(rm), sleep(opts.fast ? 0 : 9000)]); Mn.skipWalk(); }
      Mn.shot("wide", rm, 1.0);
    } else { await setMode("office"); O.leaveGuests(); O.phonePose(false); O.tvLive("gazna"); O.shot("wide", null, 1.2); }
    setCase(kind, head.tags.title);
    await gatherCast(lines, kind, knot);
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
        if(timeout){ S.meters.bosim = clamp(S.meters.bosim + 5); drawTop(); }
        S.log.push({ m: S.m, k: knot, t: ch[i].text, title: caseTitle });
        story.ChooseChoiceIndex(i); await meSays(ch[i].text, timeout);
        lines = batchLines();
      }
    } finally {
      hideBubble(); cap.hidden = true; chEl.hidden = true; updateInset(); caseEl.hidden = true; clearCards();
      O.ring(false); O.phonePose(false); ["hokim", "dilfuza", caller].forEach(id => id && setTalk(id, false));
      if(mode === "office"){ O.tvLive("gazna"); await Promise.race([O.leaveGuests(), sleep(opts.fast ? 50 : 2400)]); }
      if(mode === "bino"){ Mn.clearBoard(); await Promise.race([Mn.leaveGuests(), sleep(opts.fast ? 50 : 1800)]); Mn.shot("follow", null, .8); }
      if(mode === "home") Hm.leaveGuests && Hm.leaveGuests();
      if(mode === "trip" && st === "t" && !dead) await tripBack(head.tags.viloyat);
      const y = V("yakun"); if(y && !S.ended) S.ended = y;
    }
  }
  function flash(msg){ const d = document.createElement("div"); d.className = "flashmsg"; d.textContent = msg; root.appendChild(d); setTimeout(() => d.remove(), 2600); }
  // ---------- modals ----------
  function modal(html, cls = ""){ ov.hidden = false; ov.innerHTML = `<div class="md ${cls}">${html}</div>`; return ov.firstElementChild; }
  function closeModal(){ ov.hidden = true; ov.innerHTML = ""; }
  function btnWait(el, sel){ return new Promise(res => { el.querySelectorAll(sel).forEach(b => b.onclick = () => res(b.dataset.v)); const f = el.querySelector(sel); if(f) f.focus(); }); }
  async function newsModal(lines){
    const head = lines[0]; const body = (head.tags.title ? lines : lines.slice(1)).filter(l => l.text); const all = lines.flatMap(l => l.ev);
    const md = modal(`<div class="mast"><span>«Iqtisodiy sharh»</span><span>${OY[S.m % 12]}, ${Y0 + Math.floor(S.m / 12)}</span></div><h2>${esc(head.tags.title || head.text)}</h2>${body.map(l => `<p>${esc(l.text)}</p>`).join("")}<div class="fx" style="margin-left:0"></div><div class="acts"><button class="mbtn pri" data-v="1">Davom etish</button></div>`, "news");
    await sleep(400); applyEvents(all, md.querySelector(".fx")); await btnWait(md, "[data-v]"); closeModal();
  }
  async function histModal(){ const md = modal(`<h2>Suhbat tarixi</h2><p class="sub">${esc(caseTitle || "Joriy masala")}</p><div class="hist">${hist.length ? hist.map(h => `<p>${h.n ? `<b>${esc(h.n)}:</b> ` : ""}${esc(h.t)}</p>`).join("") : "<p>Hozircha bo'sh.</p>"}</div><div class="acts"><button class="mbtn pri" data-v="1">Yopish</button></div>`); await btnWait(md, "[data-v]"); closeModal(); }
  async function notesModal(){
    const md = modal(`<h2>Vazir daftari</h2><h4>Bilasizmi?</h4>${S.cards.length ? S.cards.map(id => CARDS[id]).filter(Boolean).map(c => `<p><b>${esc(c.t)}.</b> ${esc(c.x)} <a href="${esc(c.src[1])}" target="_blank" rel="noopener">${esc(c.src[0])}</a></p>`).join("") : "<p>Hali kartalar yo'q.</p>"}<h4>Qarorlar</h4><div class="hist">${S.log.slice(-30).reverse().map(l => `<p><b>${OY[l.m % 12]} ${Y0 + Math.floor(l.m / 12)}, ${esc(l.title || "")}:</b> ${esc(l.t)}</p>`).join("") || "<p>Hali qaror yo'q.</p>"}</div><div class="acts"><button class="mbtn pri" data-v="1">Yopish</button></div>`);
    await btnWait(md, "[data-v]"); closeModal();
  }
  // ---------- one month ----------
  async function monthIntro(){
    const yr = Math.floor(S.m / 12), mo = S.m % 12, E = S.fisc;
    if(S.m === 0){
      const md0 = modal(`<div class="yr">1-YIL · ${STAJ[0].toUpperCase()}</div><h2>${OY[0]}, ${Y0}</h2><p class="sub">Birinchi ish kuni. Bugun hech qanday muammo yo'q: vazirlikka kelasiz, kabinetingizga joylashasiz, jamoa va departamentlar bilan tanishasiz. Raqamlar va birinchi ish brifingi — fevral boshida.</p>
        <div class="acts"><button class="mbtn pri" data-v="1">Birinchi kunni boshlash</button></div>`, "rep");
      await btnWait(md0, "[data-v]"); closeModal(); return;
    }
    const md = modal(`${mo === 0 ? `<div class="yr">${yr + 1}-YIL · ${STAJ[yr].toUpperCase()}</div>` : ""}<h2>${OY[mo]}, ${Y0 + yr}</h2><p class="sub">${CYCLE_TXT[mo]}${mo === 0 ? ` Yangi yil budjeti: daromad ${fmt(E.plan.rev)} trln, xarajat ${fmt(E.plan.exp + E.debt * E.rate)} trln. Yangi qarz limiti ${fmt(limitY(E))} trln.` : ""}</p>
      <div class="kp"><div><small>G'azna qoldig'i</small><b class="${E.cash < 6 ? "neg" : ""}">${f1(E.cash)} trln</b></div><div><small>Taqchillik prognozi</small><b class="${yearDefProj(E) > 3 ? "neg" : ""}">${f1(yearDefProj(E))}%</b></div><div><small>Qarz / YaIM</small><b>${f1(debtGdp(E))}%</b></div><div><small>Reyting</small><b>${RATING(E.rating)}</b></div>${mo >= 6 && mo <= 9 ? `<div><small>Kelasi yil budjeti</small><b>${Math.round(E.tayyor)}% tayyor</b></div>` : ""}</div>
      <div class="acts"><button class="mbtn pri" data-v="1">Oyni boshlash</button></div>`, "rep");
    await btnWait(md, "[data-v]"); closeModal();
  }
  // the day on the floor: marked departments, two visits
  function deptMatters(){
    const mo = S.m % 12, out = [];
    const fx = DEPT_FIX[mo]; if(fx && !S.done[fx[1] + Math.floor(S.m / 12)]) out.push({ room: fx[0], knot: fx[1], must: true });
    const rooms = Object.keys(DEPT).filter(r => r !== "kollegiya" && r !== "ochiq" && !out.some(o => o.room === r));
    const pool = []; for(const r of rooms){ const i = S.deptI[r] || 0; if(i < DEPT[r].length) pool.push({ room: r, knot: DEPT[r][i] }); }
    for(let k = pool.length - 1; k > 0; k--){ const j = Math.floor(rnd() * (k + 1)); [pool[k], pool[j]] = [pool[j], pool[k]]; }
    while(out.length < 3 && pool.length) out.push(pool.shift());
    if(S.m % 6 === 4 && (S.deptI.kollegiya || 0) < 1) out.push({ room: "kollegiya", knot: "t_kol_intizom" });
    return out;
  }
  async function dayWalk(){
    const tour = S.m === 0;
    const matters = tour ? TOUR.map(([room, knot]) => ({ room, knot, tour: true })) : deptMatters(); if(!matters.length) return;
    await setMode("bino"); Mn.setTOD("day"); Mn.setOccupancy(1); Mn.clearMarks(); pushScreens();
    if(Mn.cur() !== "qabulxona") Mn.placeMe("qabulxona");
    matters.forEach(x => Mn.mark(x.room, true, x.tour)); tagMarks = new Set(matters.map(x => x.room)); tagsOn = true;
    Mn.shot("floor", null, 1.2);
    let visits = tour ? 3 : 2; const left = new Set(matters.map(x => x.knot));
    while(visits > 0 && left.size && !dead){
      const pickP = new Promise(res => {
        walkEl.hidden = false;
        walkEl.innerHTML = `<div class="wk-h"><b>${tour ? "Departamentlar bilan tanishuv" : "Vazirlik bo'ylab"}</b><span class="wk-c">${visits} ta tashrif</span><small>${tour ? "Birinchi kun: muammo yo'q, faqat tanishuv. Uchta departamentga kirib, ish qanday yurishini ko'ring. Qolganlari bilan keyin tanishasiz." : "Sariq «!» belgili departamentlarda hal qilinmagan masala bor. Bugun ikkitasiga ulgurasiz: qolgani keyingi oyga qoladi."}</small></div>
          <div class="wk-l">${matters.map(x => `<button data-w="${x.knot}" ${left.has(x.knot) ? "" : "disabled"} class="${x.must ? "must" : ""}"><i style="background:${x.tour ? "#2f7fc1" : x.must ? "#c0392b" : "#e0952a"}">${x.tour ? "i" : "!"}</i><span>${esc(ROOMS[x.room].short)}${x.must ? " <em>muhim</em>" : ""}<small>${esc(titleOf(x.knot))}</small></span></button>`).join("")}</div>
          <div class="wk-a one"><button data-w="end">Kabinetga qaytish</button></div>`;
        walkEl.querySelectorAll("[data-w]").forEach(b => b.onclick = () => res(b.dataset.w));
      });
      const w = await pickP; walkEl.hidden = true;
      if(w === "end") break;
      const x = matters.find(q => q.knot === w); left.delete(w); visits--;
      Mn.mark(x.room, false); tagMarks.delete(x.room);
      if(!x.tour){ S.deptI[x.room] = (S.deptI[x.room] || 0) + (x.must ? 0 : 1); if(x.must) S.done[x.knot + Math.floor(S.m / 12)] = true; }
      await runKnot(x.knot); save();
      Mn.shot("floor", null, 1.0); tagsOn = true;
    }
    // unattended matters weaken discipline a little
    for(const k of left){ const x = matters.find(q => q.knot === k); if(x.must){ S.ijro = Math.max(-.2, S.ijro - .02); S.groups.aholi = clamp(S.groups.aholi - 1); } }
    walkEl.hidden = true; Mn.clearMarks(); tagsOn = false; tagMarks.clear();
  }
  const titleCache = {};
  function titleOf(knot){
    if(titleCache[knot]) return titleCache[knot];
    try { const st = story.state.toJson(); story.ChoosePathString(knot); let t = ""; while(story.canContinue){ story.Continue(); const tg = parseTags(story.currentTags); if(tg.title){ t = tg.title; break; } } story.state.LoadJson(st); return (titleCache[knot] = t || "Masala"); } catch(e){ return "Masala"; }
  }
  // evening: stay at work or go home
  async function evening(){
    const mo = S.m % 12, E = S.fisc; const season = mo >= 6 && mo <= 9;
    const md = modal(`<h2>Soat 18:30</h2><p class="sub">${season ? `Budjet mavsumi. Kelasi yil loyihasi ${Math.round(E.tayyor)}% tayyor, muddat — 15-oktyabr.` : "Ish kuni tugadi. Stolda hali hujjatlar bor."} ${S.flags.xodim_erkin ? "Xodimlar 18:30 da ketishi mumkin." : "Siz ketmaguningizcha xodimlar ham ketmaydi."}</p>
      <div class="acts"><button class="mbtn pri" data-v="home">Uyga ketaman</button><button class="mbtn" data-v="21">Soat 21 gacha ishlayman</button><button class="mbtn" data-v="23">Tun yarmigacha</button></div>`, "rep");
    const v = await btnWait(md, "[data-v]"); closeModal();
    if(v === "home"){ S.arrive = 18 * 60 + 55; if(S.lateWork){ S.arrive = 20 * 60 + 40; } }
    else {
      const late = v === "21" ? 21 * 60 + 25 : 23 * 60 + 40; S.arrive = late;
      E.tayyor = Math.min(100, E.tayyor + (season ? (v === "21" ? 12 : 22) : 0)); S.ijro = Math.min(.3, S.ijro + (v === "21" ? .01 : .015)); S.meters.bosim = clamp(S.meters.bosim + (v === "21" ? 2 : 5));
      await setMode("bino"); Mn.setTOD(v === "21" ? "eve" : "night"); Mn.setOccupancy(S.flags.xodim_erkin ? .15 : .7); Mn.placeMe("qabulxona"); Mn.shot("floor", null, 1.2);
      flash(S.flags.xodim_erkin ? "Ko'pchilik xodim uyga ketdi, navbatchilar qoldi" : "Xodimlar ham siz bilan qoldi");
      await sleep(opts.fast ? 0 : 1600);
      const ow = S.overwork || 0;
      if(ow >= 1.5 && rnd() < (S.flags.xodim_erkin ? .2 : .55)){ const k = pickLate(["vs_dilfuza", "vs_rashid", "vs_jasurbek"]); if(k) await runKnot(k); }
    }
    S.lateWork = 0; Mn.setTOD("day"); Mn.setOccupancy(1);
    await homeEvening();
  }
  function pickLate(list){ const rec = S.kechRecent || (S.kechRecent = []); const ok = list.filter(k => !rec.includes(k)); const pool = ok.length ? ok : list; const k = pool[Math.floor(rnd() * pool.length)]; rec.push(k); if(rec.length > 5) rec.shift(); return k; }
  async function tripHome(){
    await setMode("home"); setupHome(); Hm.shot("wide", null, .01); cap.hidden = false;
    capP.textContent = "Safardan kech qaytdingiz. Oila kutib o'tirgan ekan: bolalar samolyot haqida so'radi."; updateInset();
    S.overwork = Math.min(12, (S.overwork || 0) + .5); S.life.happy = clamp(S.life.happy - 1);
    await waitNext({ label: famDue() ? "Davom etish" : "Oy yakuni" }); cap.hidden = true; updateInset();
    await famEvening();
  }
  // a family matter waiting for this month (it is not lost when the minister is away or late)
  function famDue(){
    for(const [m, k] of Object.entries(FAMILY)) if(+m <= S.m && !S.done["f_" + k]) return k;
    const L = fillLife(S.life); if(L.cash < 150 && S.m - (S.flags.tanqisM ?? -99) >= 6) return "vh_pul_tanqis";
    return null;
  }
  async function famEvening(){
    const k = famDue(); if(!k) return false;
    if(k === "vh_pul_tanqis") S.flags.tanqisM = S.m; else S.done["f_" + k] = true;
    syncVars(); await runKnot(k); return true;
  }
  async function homeEvening(){
    const arrive = S.arrive || 1135;
    // the first day: however late, the family waits at the table to hear how it went
    if(S.m === 0 && !S.flags.firstHome){ S.flags.firstHome = true; S.lateNow = false; syncVars(); story.variablesState["kech_qoldi"] = arrive > 20 * 60; await runKnot("vh_birinchi_kech"); return; }
    S.lateNow = arrive > 20 * 60;
    if(famDue()){
      // a family matter does not wait: even after a late day it is discussed tonight
      if(S.lateNow){ S.lateStreak = (S.lateStreak || 0) + 1; S.overwork = Math.min(12, (S.overwork || 0) + 1); S.life.happy = clamp(S.life.happy - 3); }
      else { S.lateStreak = 0; S.overwork = Math.max(0, (S.overwork || 0) - .8); }
      S.lateNow = false; await famEvening(); return;
    }
    if(S.lateNow){
      S.lateStreak = (S.lateStreak || 0) + 1;
      S.overwork = Math.min(12, (S.overwork || 0) + (arrive > 21 * 60 ? 1.5 : 1));
      S.life.happy = clamp(S.life.happy - (4 + S.overwork * 1.4) - (arrive > 22 * 60 ? 4 : 0));
      if(S.flags.vada && S.m - (S.flags.vadaM || 0) <= 2){ S.flags.vada = false; S.life.happy = clamp(S.life.happy - 8); flash("Va'da buzildi"); }
      const ow = S.overwork; const list = ow >= 7 ? ["vh_ultimatum", "vh_janjal", "vh_tugilgan"] : ow >= 3.5 ? ["vh_janjal", "vh_tugilgan", "vh_telefon"] : ["vh_kech", "vh_telefon"];
      await runKnot(pickLate(list));
      S.lateNow = false; return;
    }
    S.lateStreak = 0; const ow0 = S.overwork || 0; S.overwork = Math.max(0, ow0 - .8);
    if(ow0 >= 4 && rnd() < .45){ await runKnot("vh_sovuq"); return; }
    if(rnd() < .3 && !S.flags.kechki_k){ S.flags.kechki_k = true; await runKnot("vh_kechki"); return; }
    await setMode("home"); setupHome(); Hm.shot("wide", null, .01); cap.hidden = false; capP.textContent = "Tinch kechki ovqat. Bolalar kun haqida gapirib berdi."; updateInset();
    S.life.happy = clamp(S.life.happy + 1); await waitNext({ label: "Oy yakuni" }); cap.hidden = true; updateInset();
  }
  async function monthEnd(){
    const E = S.fisc, r0 = RATING(E.rating);
    // execution discipline: part of every recurring saving is lost when orders are not carried out
    const out = fiscMonth(S, rnd); const lm = lifeMonthV(S, rnd);
    S.meters.bosim = clamp(S.meters.bosim - 2 + (out.flags.includes("kassa") ? 6 : 0) + (S.m % 12 >= 8 && S.m % 12 <= 10 ? 3 : 0) + (out.flags.includes("kassa_xavf") ? 2 : 0));
    drawTop(); pushScreens();
    const H = E.hist.slice(-6), mx = Math.max(1, ...H.map(p => Math.max(p.rev, p.exp)));
    const md = modal(`<h2>${OY[S.m % 12]} yakuni</h2><p class="sub">Oy davomida g'aznadan o'tgan pul, trillion so'm.</p>
      <table class="tb"><tr><td>Tushum</td><td>+${f1(out.rev)}</td></tr><tr><td>Xarajatlar</td><td class="neg">−${f1(out.exp)}</td></tr><tr><td>Qarz foizlari</td><td class="neg">−${f1(out.int)}</td></tr><tr><td>Qarzning o'zini qaytarish</td><td class="neg">−${f1(out.principal)}</td></tr><tr><td>Yangi qarz (auksion)</td><td>+${f1(out.borrow)}</td></tr>
      ${out.extra.slice(0, 6).map(([t, v]) => `<tr><td><small>shundan: ${esc(t)}</small></td><td class="${v > 0 ? "neg" : ""}"><small>${v > 0 ? "−" : "+"}${f2(Math.abs(v))}</small></td></tr>`).join("")}
      <tr><td><b>G'azna qoldig'i</b></td><td class="${E.cash < 6 ? "neg" : "pos"}"><b>${f1(E.cash)}</b></td></tr></table>
      <div class="kp"><div><small>Taqchillik, yil prognozi</small><b class="${yearDefProj(E) > 3 ? "neg" : ""}">${f1(yearDefProj(E))}% YaIM</b></div><div><small>Qarz / YaIM</small><b>${f1(debtGdp(E))}%</b></div><div><small>Inflyatsiya</small><b>${f1(E.pi)}%</b></div><div><small>Reyting</small><b>${RATING(E.rating)}</b></div></div>
      <div class="bars2">${H.map(p => `<div><i style="height:${(p.rev / mx * 100).toFixed(0)}%;background:#2f9ad0"></i><i style="height:${(p.exp / mx * 100).toFixed(0)}%;background:#e0952a"></i></div>`).join("")}</div><p class="lg">Oxirgi oylar: ko'k — tushum, sariq — xarajat.</p>
      ${out.flags.includes("kassa_xavf") ? `<p class="note" style="color:#b37609">G'azna qoldig'i xavfli chiziqqa yaqin. Keyingi oy to'lovlar uchun pul yetmasligi mumkin.</p>` : ""}
      <h4 style="margin:14px 0 4px">Oila hamyoni, mln so'm</h4>
      <table class="tb"><tr><td>Maosh${lm.salary > SALARY_V ? " va yillik mukofot" : ""}${lm.rent ? ", ijara" : ""}</td><td>+${fmt(Math.round(lm.salary + lm.rent))}</td></tr><tr><td>Uy (hovli, xizmat, kommunal)</td><td class="neg">−${fmt(Math.round(lm.home))}</td></tr><tr><td>Maktablar</td><td class="neg">−${fmt(Math.round(lm.school))}</td></tr>${lm.usa ? `<tr><td>Chet eldagi farzand: yashash</td><td class="neg">−${fmt(Math.round(lm.usa))}</td></tr>` : ""}${lm.tuition ? `<tr><td>Universitet, semestr to'lovi</td><td class="neg">−${fmt(Math.round(lm.tuition))}</td></tr>` : ""}${lm.loan ? `<tr><td>Bank krediti</td><td class="neg">−${fmt(Math.round(lm.loan))}</td></tr>` : ""}
      <tr><td><b>Hisobda qoldi</b></td><td class="${lm.cash < 150 ? "neg" : "pos"}"><b>${lm.cash < 0 ? "−" : ""}${fmt(Math.abs(Math.round(lm.cash)))}</b></td></tr></table>
      <div class="acts"><button class="mbtn pri" data-v="1">Davom etish</button></div>`, "rep");
    await btnWait(md, "[data-v]"); closeModal();
    if(out.flags.includes("kassa") && S.m - S.kassaM >= 2){ S.kassaM = S.m; await runKnot("b_kassa"); }
    const r1 = RATING(E.rating); if(r1 !== r0){ syncVars(); await runKnot(rank(r1) < rank(r0) ? "n_reyting_tush" : "n_reyting_kot"); }
    if(S.m % 12 === 11){
      const res = fiscYear(S); syncVars(); story.variablesState["otgan_t"] = f1(res.def); story.variablesState["otgan_qarz"] = f1(res.debt);
      await yearModal(res);
      await runKnot(res.def > 3.05 ? "n_taqchil" : "n_yaxshi_yil");
    }
    if(S.pora > 0 && !S.ended && rnd() < S.pora / 40000 * (S.fisc.reforms.ochiqlik ? 2 : 1)) await runKnot("m_pora_fosh");
  }
  const rank = r => ["B+", "BB-", "BB", "BB+", "BBB-"].indexOf(r);
  async function yearModal(res){
    const md = modal(`<div class="yr">${res.y}-YIL YAKUNI</div><h2>Budjet ijrosi</h2>
      <div class="kp"><div><small>Fiskal taqchillik</small><b class="${res.def > 3.05 ? "neg" : ""}">${f1(res.def)}% YaIM</b></div><div><small>Davlat qarzi</small><b>${f1(res.debt)}% YaIM</b></div><div><small>Daromad: reja / amalda</small><b>${fmt(res.revPlan)} / ${fmt(res.rev)}</b></div><div><small>Reyting</small><b>${res.rating}</b></div><div><small>O'sish / inflyatsiya</small><b>${f1(res.g)}% / ${f1(res.pi)}%</b></div><div><small>Kassa uzilishlari</small><b class="${res.arrears ? "neg" : ""}">${res.arrears}</b></div></div>
      <p class="note">${res.def > 3.05 ? "Taqchillik qonundagi 3 foizlik chegaradan oshdi: Hisob palatasi va parlament buni so'raydi." : "Taqchillik chegarada qoldi."} Yangi yil budjeti siz kuzda tayyorlagan loyiha va qabul qilgan majburiyatlar asosida.</p>
      <div class="acts"><button class="mbtn pri" data-v="1">Yangi yil</button></div>`, "rep");
    await btnWait(md, "[data-v]"); closeModal();
  }
  function checkEnd(){
    if(S.ended) return S.ended;
    if(S.meters.prezident < 12) return "istefo";
    if((V("kassa_soni") || 0) >= 7 || (rank(RATING(S.fisc.rating)) === 0 && debtGdp(S.fisc) > 40)) return "inqiroz";
    if(S.m >= 60){
      const E = S.fisc;
      if(S.meters.prezident >= 62 && S.meters.halol >= 55 && rank(RATING(E.rating)) >= 2 && (V("kassa_soni") || 0) <= 3) return "orinbosar";
      if(trust(S) >= 64 && (E.lastYear && E.lastYear.def > 3.2)) return "xalq";
      return "barqaror";
    }
    return null;
  }
  async function endScreen(key){
    const E0 = ENDINGS[key] || ENDINGS.barqaror; const E = S.fisc;
    const score = Math.round(S.meters.prezident * .3 + trust(S) * .3 + S.meters.halol * .2 + E.rating * .2); const stars = score >= 70 ? 3 : score >= 55 ? 2 : 1;
    const md = modal(`<div class="yr" style="color:${E0.c}">YAKUN</div><h2>${esc(E0.t)}</h2><p class="sub">${esc(E0.d)}</p>
      <div class="kp"><div><small>Qarz / YaIM</small><b>${f1(debtGdp(E))}%</b></div><div><small>Reyting</small><b>${RATING(E.rating)}</b></div><div><small>Rahbariyat ishonchi</small><b>${Math.round(S.meters.prezident)}</b></div><div><small>Aholi ishonchi</small><b>${Math.round(trust(S))}</b></div><div><small>Halollik</small><b>${Math.round(S.meters.halol)}</b></div><div><small>Oila</small><b>${Math.round(S.life.happy)}</b></div></div>
      <p class="note">Ball: ${score} · ${"★".repeat(stars)}${"☆".repeat(3 - stars)}</p>
      <div class="acts"><button class="mbtn pri" data-v="again">Qaytadan</button><button class="mbtn" data-v="exit">Chiqish</button></div>`, "rep");
    try { localStorage.removeItem(KEY); } catch(e){}
    if(opts.onFinish) opts.onFinish({ stars, score, ending: key });
    const v = await btnWait(md, "[data-v]");
    if(v === "again"){ closeModal(); S = fresh(); story.ResetState(); await setup(); } else exit();
  }
  // ---------- main loop ----------
  async function loop(){
    while(!dead){
      const e = checkEnd(); if(e){ await endScreen(e); return; }
      const mo = S.m % 12;
      Mn.setSeason(SEASON(mo)); O.setSeason(SEASON(mo)); Mn.setTOD("day"); O.setTOD("day"); pushScreens();
      if(S.step === "start"){ await monthIntro(); S.step = "cab"; save(); }
      if(S.step === "cab"){
        const due = S.sched.filter(x => x.at <= S.m); S.sched = S.sched.filter(x => x.at > S.m);
        const list = [...due.map(x => x.knot), ...monthPlan(S.m)];
        if(S.m === 59) list.push("v_yakun");
        for(const k of list){ if(dead) return; await runKnot(k); save(); if(S.ended) break; }
        S.step = "day"; save();
      }
      if(S.ended){ continue; }
      if(S.step === "day"){ if(S.tripDay !== S.m) await dayWalk(); S.step = "eve"; save(); }
      if(S.step === "eve"){ if(S.tripDay === S.m) await tripHome(); else await evening(); S.step = "end"; save(); }
      if(S.step === "end"){ await monthEnd(); S.m++; S.step = "start"; save(); }
    }
  }
  async function setup(){
    drawTop(false);
    if(opts.scene){ // test harness: #scene=knot1,knot2
      S = fresh(); S.ayol = !!opts.ayol; S.m = opts.m || 0; Mn.setMe(meSpec()); Mn.setRetinue(RETINUE.map((id, i) => ({ id, spec: CHARS[id].spec, folder: i > 0 }))); setupOffice(); drawTop(false); pushScreens(); closeModal();
      window.VZH = { runKnot, get S(){ return S; } };
      (async () => { try { for(const k of String(opts.scene).split(",")){ if(k === "@day") await dayWalk(); else if(k === "@eve") await evening(); else if(k === "@end") await monthEnd(); else if(k === "@intro") await monthIntro(); else await runKnot(k); } } catch(e){ if(!dead) console.error(e); } window.SCENE_DONE = 1; })();
      return;
    }
    const can = saved && saved.v === 1 && !saved.ended && saved.ink;
    const pm = W.portrait({ seed: 8, female: false, age: "adult", skin: "#e0ac83", suit: true, tie: "#1d3a6b", hair: "#2b211b", hat: "none" }, "happy");
    const pf = W.portrait({ seed: 7, female: true, age: "adult", skin: "#efc9a8", suit: true, tie: "#1d3a6b", hair: "#3b2414", scarf: null }, "happy");
    await setMode("bino"); Mn.shot("floor", null, .01);
    const md = modal(`<div class="yr">KARYERA REJIMI · 5 YIL · 60 OY</div><h2>Vazir: 5 yil</h2>
      <p class="lead">Siz O'zbekistonning Iqtisodiyot va moliya vazirisiz. Ish joyingiz — vazirlik binosi: departamentlar, g'aznachilik, kollegiya zali. Har oy budjet tushadi va chiqadi: maosh, pensiya, dori, qarz foizi. Eng katta muammo — budjetni yil oxirigacha yetkazish.</p>
      <div class="feat"><div><b>Real raqamlar</b>2027-yil budjeti loyihasi: daromad 416, xarajat 464,7 trln so'm, qarz limiti 85 trln</div><div><b>Budjet tsikli</b>Fiskal strategiya, vazirliklar so'rovlari, 15-oktyabr, Oliy Majlis, yil oxiri ko'chkisi</div><div><b>Qarz va bozor</b>Evrobond, ichki auksion, reyting agentligi, XVF</div><div><b>Vijdon sinovi</b>Pudratchining konverti, xususiylashtirishdagi «minnatdorchilik»</div><div><b>G'azna</b>Pul tugasa — kassa uzilishi, maosh kechikadi</div><div><b>Oila</b>Siz ketmaguningizcha xodimlar ham ketmaydi; uyda esa kutishadi</div></div>
      <p class="sub">Vazirni tanlang:</p>
      <div class="gsel"><button data-g="m" aria-pressed="${!S.ayol}"><img alt="" src="${pm}">Erkak</button><button data-g="f" aria-pressed="${!!S.ayol}"><img alt="" src="${pf}">Ayol</button></div>
      <div class="acts">${can ? `<button class="mbtn" data-v="cont">Davom ettirish (${OY[saved.m % 12]} ${Y0 + Math.floor(saved.m / 12)})</button>` : ""}<button class="mbtn pri" data-v="new">Yangi o'yin</button><button class="mbtn" data-v="exit">Chiqish</button></div>`, "start");
    md.querySelectorAll("[data-g]").forEach(b => b.onclick = () => { S.ayol = b.dataset.g === "f"; md.querySelectorAll("[data-g]").forEach(x => x.setAttribute("aria-pressed", x === b)); });
    const v = await btnWait(md, "[data-v]"); closeModal();
    if(v === "exit") return exit();
    if(v === "cont" && can){ S = Object.assign(fresh(), saved); try { story.state.LoadJson(S.ink); } catch(e){} }
    else { const ay = S.ayol; S = fresh(); S.ayol = ay; story.ResetState(); }
    Mn.setMe(meSpec()); Mn.setRetinue(RETINUE.map((id, i) => ({ id, spec: CHARS[id].spec, folder: i > 0 }))); setupOffice(); Mn.placeMe(S.m === 0 && S.step === "start" ? "lift" : "qabulxona"); drawTop(false); pushScreens();
    loop().catch(e => { if(!dead) console.error(e); });
  }
  function exit(){ dead = true; save(); W.dispose(); root.remove(); if(opts.onExit) opts.onExit(); }
  root.addEventListener("click", e => {
    const a = e.target.closest("[data-a]"); if(!a) return;
    if(a.dataset.a === "data") toggleSide();
    if(a.dataset.a === "notes" && ov.hidden) notesModal();
    if(a.dataset.a === "hist" && ov.hidden) histModal();
    if(a.dataset.a === "exit"){ if(confirmExit()) exit(); }
  });
  function confirmExit(){ return true; }
  await setup();
  return { exit };
}
if(typeof window !== "undefined") window.VazirGame = { start };
