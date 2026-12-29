{
const P = window.PROFS || [];
const BY = {}; P.forEach(p => { BY[p.id] = p; const h = HOME[p.id] || ["office","desk"]; p.home = h[0]; p.desk = h[1]; });
const spec = ti => ((SC[S.pid] || [])[ti]) || {};
/* ---------- til: Bilga, shu sahifa va hamma o'yinlar uchun bitta tanlov (localStorage dagi bilga-lang) ---------- */
const LANGS = [["uz","O'zbekcha"],["ru","Русский"],["en","English"]], LKEY = "bilga-lang", LASK = "mnj-til";
let LI = 0; try { LI = Math.max(0, LANGS.findIndex(l => l[0] === localStorage.getItem(LKEY))); } catch(e){}
const L = (uz, ru, en) => [uz, ru, en][LI];
/** kasbning matni tanlangan tilda (til.js): n — nomi, job, salT, lad, learn, what */
const TL = (p, k) => { const t = LI ? (window.TIL || {})[p.id] : null; return t && t[k] ? t[k][LI - 1] : k === "learn" ? ((window.MNJ || {})[p.id] || {}).learn : p[k]; };
const TRS = {diq:["Diqqat","Внимание","Attention"], his:["Hisob","Расчёт","Numbers"], mul:["Muloqot","Общение","Communication"], hal:["Halollik","Честность","Integrity"], str:["Strategiya","Стратегия","Strategy"], bil:["Bilim","Знания","Knowledge"]};
const TK = Object.keys(TRS), TR = new Proxy(TRS, {get:(o, k) => o[k] && o[k][LI]});
const KEY = "kasb-sinovi-v1";
const N = 5;
const KIND = {doc:"Hujjat tekshirish", ch:"Qaror qabul qilish", al:"Mablag' taqsimlash", ca:"Hisob-kitob", rk:"Ustuvorlikni belgilash"};
const VERD = {g:"To'g'ri qaror", m:"Qisman to'g'ri", b:"Xato qaror"};
const PAL = ["#0d6b74","#e0483e","#f0b429","#5e548e","#2a9d8f","#9a5b2e"];
const PERM = [2,4,0,3,1];
const app = document.getElementById("app");
const ov = document.getElementById("ov");

const IC = {
 coin:"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .8-3 2s1.2 1.6 3 2 3 .9 3 2.1-1.3 1.9-3 1.9c-1.4 0-2.6-.6-3.1-1.6M12 6.5V8M12 16v1.5\"/>",
 people:"<circle cx=\"9\" cy=\"8\" r=\"3.2\"/><path d=\"M3 19c.6-3.4 3-5.3 6-5.3s5.4 1.9 6 5.3\"/><circle cx=\"17\" cy=\"9\" r=\"2.6\"/><path d=\"M16.5 13.7c2.4.2 4 1.8 4.5 4.6\"/>",
 scale:"<path d=\"M12 4v16M7 20h10M5 7h14\"/><path d=\"M5 7l-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z\"/>",
 brief:"<rect x=\"3\" y=\"7\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18\"/>",
 chart:"<path d=\"M4 20V4M4 20h16\"/><path d=\"M7 15l4-4 3 3 5-6\"/>",
 tag:"<path d=\"M3 12V4h8l9 9-8 8z\"/><circle cx=\"7.5\" cy=\"8.5\" r=\"1.3\"/>",
 heart:"<path d=\"M12 20s-7-4.4-9-9.2C1.7 7.4 3.8 4 7.2 4c2 0 3.4 1.1 4.8 2.8C13.4 5.1 14.8 4 16.8 4c3.4 0 5.5 3.4 4.2 6.8C19 15.6 12 20 12 20z\"/>",
 shield:"<path d=\"M12 3l8 3v6c0 4.8-3.4 8-8 9-4.6-1-8-4.2-8-9V6z\"/><path d=\"M8.5 12l2.5 2.5 4.5-5\"/>",
 book:"<path d=\"M3 5.5C5.5 4.5 8.5 4.5 12 6.5c3.5-2 6.5-2 9-1V19c-2.5-1-5.5-1-9 1-3.5-2-6.5-2-9-1z\"/><path d=\"M12 6.5V20\"/>",
 star:"<path d=\"M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z\"/>",
 bolt:"<path d=\"M13 2L4 14h7l-1 8 9-12h-7z\"/>",
 code:"<path d=\"M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14\"/>",
 flow:"<path d=\"M3 8h13M13 4l4 4-4 4M21 16H8M11 12l-4 4 4 4\"/>",
 home:"<path d=\"M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z\"/>",
 clock:"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>",
 phone:"<path d=\"M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z\"/>",
 news:"<rect x=\"3\" y=\"5\" width=\"14\" height=\"15\" rx=\"1\"/><path d=\"M17 9h3v9a2 2 0 0 1-4 0M6 9h8M6 13h8M6 16h5\"/>",
 up:"<path d=\"M6 15l6-6 6 6\"/>",
 down:"<path d=\"M6 9l6 6 6-6\"/>",
 award:"<circle cx=\"12\" cy=\"9\" r=\"6\"/><path d=\"M8.5 14l-1.5 7 5-3 5 3-1.5-7\"/><path d=\"M10 9l1.5 1.5L14.5 7.5\"/>"
};
const icon = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k] || ""}</svg>`;
const STAR = on => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z" fill="${on ? "#f0b429" : "none"}" stroke="${on ? "#f0b429" : "currentColor"}" stroke-width="1.6" stroke-linejoin="round" opacity="${on ? 1 : .35}"/></svg>`;
const stars = (n, cls) => `<span class="stars ${cls || ""}" role="img" aria-label="${L(`${n} yulduz`, `звёзд: ${n}`, `stars: ${n}`)}">${[0,1,2].map(i => STAR(i < n)).join("")}</span>`;
const fmt = n => Math.round(n).toLocaleString("ru-RU");
const num = v => (Math.round(v * 100) / 100).toLocaleString("ru-RU");
const sgn = x => (x > 0 ? "+" : "") + x;
const clamp = v => Math.max(0, Math.min(100, v));
const top = () => window.scrollTo({top:0, behavior:"auto"});

/* ---------- avatars ---------- */
let AVN = 0;
function ava(o){
 const id = "av" + (AVN++);
 const sk = o.sk || "#d9a77c", hc = o.hc || "#2a211d", out = o.out || "#34495e", ac = o.ac || "#c33";
 const acc = (o.acc || "").split("+");
 let back = "", front = "", extra = "";
 const fringe = `<path d="M39 48c0-14 9-22 21-22s21 8 21 22c-5-7-12-10-21-10s-16 3-21 10z" fill="${hc}"/>`;
 switch(o.hair){
  case "long": back = `<path d="M35 52c-3-21 9-31 25-31s28 10 25 31c1 13 4 24 9 34-11 4-19 2-23-4H49c-4 6-12 8-23 4 5-10 8-21 9-34z" fill="${hc}"/>`; front = fringe; break;
  case "bun": front = fringe + `<circle cx="60" cy="25" r="9" fill="${hc}"/>`; break;
  case "scarf": back = `<path d="M33 58c0-24 12-37 27-37s27 13 27 37c0 12-2 22-6 30H39c-4-8-6-18-6-30z" fill="${hc}"/><path d="M60 21c15 0 27 13 27 37 0 12-2 22-6 30H60z" fill="#000" opacity=".08"/>`; front = `<path d="M38 50c1-16 10-25 22-25s21 9 22 25c-6-8-13-11-22-11s-16 3-22 11z" fill="${hc}"/>`; break;
  case "grey": front = `<path d="M38 54c-2-9 0-16 5-20 1 7 1 13 0 20zM82 54c2-9 0-16-5-20-1 7-1 13 0 20z" fill="${hc}"/><path d="M45 31c5-4 10-5 15-5s10 1 15 5" stroke="${hc}" stroke-width="3" fill="none" stroke-linecap="round"/>`; break;
  case "curly": front = [[42,40],[48,32],[56,28],[64,28],[72,32],[78,40],[40,48],[80,48]].map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="7.5" fill="${hc}"/>`).join(""); break;
  case "cap": front = `<path d="M39 52c0-5 1-9 3-12h36c2 3 3 7 3 12-3-4-6-6-9-6H48c-3 0-6 2-9 6z" fill="${hc}"/><path d="M37 42c0-13 10-21 23-21s23 8 23 21z" fill="${out}"/><path d="M37 42c0-13 10-21 23-21v21z" fill="#fff" opacity=".08"/><path d="M33 41h54l-5 7H38z" fill="#1c2414"/><circle cx="60" cy="32" r="4.5" fill="${ac}"/>`; break;
  default: front = `<path d="M38 50c-2-16 8-26 22-26s25 9 22 26c-2-7-6-12-10-13-6 4-18 5-28 1-3 3-5 7-6 12z" fill="${hc}"/>`;
 }
 if(acc.includes("tie")) extra += `<path d="M47 87l13 13 13-13-5-3-8 8-8-8z" fill="#fff"/><path d="M57 92h6l2.5 19-5.5 7-5.5-7z" fill="${ac}"/>`;
 if(acc.includes("brooch")) extra += `<path d="M45 88l15 22 15-22-6-3-9 14-9-14z" fill="#fff" opacity=".92"/><circle cx="76" cy="101" r="4" fill="${ac}"/>`;
 if(acc.includes("steth")) extra += `<path d="M47 87l13 17 13-17" stroke="#cfd8dc" stroke-width="2.5" fill="none"/><path d="M46 90c0 17 6 23 14 23M74 90c0 17-6 23-14 23" stroke="${ac}" stroke-width="3" fill="none"/><circle cx="60" cy="113" r="4.5" fill="${ac}"/>`;
 if(acc.includes("badge")) extra += `<path d="M48 87l12 9 12-9" stroke="#2c3a1c" stroke-width="3" fill="none"/><rect x="70" y="99" width="12" height="7" rx="1.5" fill="${ac}"/><rect x="38" y="99" width="12" height="3" rx="1" fill="${ac}"/>`;
 if(acc.includes("folder")) extra += `<rect x="18" y="98" width="30" height="22" rx="2" fill="${ac}" transform="rotate(-8 33 109)"/><rect x="20" y="96" width="12" height="5" rx="1.5" fill="${ac}" transform="rotate(-8 33 109)"/>`;
 if(acc.includes("scarf")) extra += `<path d="M48 85q12 9 24 0l-2 11q-10 6-20 0z" fill="${ac}"/><path d="M66 93l6 16-6 2-3-15z" fill="${ac}"/>`;
 if(acc.includes("apron")) extra += `<path d="M44 97h32v30H44z" fill="${ac}"/><path d="M44 97l-6-9M76 97l6-9" stroke="${ac}" stroke-width="3"/><rect x="53" y="106" width="14" height="8" rx="2" fill="#000" opacity=".12"/>`;
 if(acc.includes("headset")) extra += `<path d="M37 53a23 26 0 0 1 46 0" stroke="#222" stroke-width="4" fill="none"/><rect x="32" y="48" width="9" height="15" rx="4" fill="#222"/><rect x="79" y="48" width="9" height="15" rx="4" fill="#222"/><path d="M84 62q0 11-13 13" stroke="#222" stroke-width="2.2" fill="none"/><circle cx="70" cy="75" r="2.6" fill="${ac}"/><path d="M53 88v12M67 88v12" stroke="${ac}" stroke-width="2.4"/>`;
 const glasses = acc.includes("glasses") ? `<g fill="none" stroke="#1f1f1f" stroke-width="2"><circle cx="52" cy="54" r="6.5"/><circle cx="68" cy="54" r="6.5"/><path d="M58.5 54h3M45.5 53l-5-2M74.5 53l5-2"/></g>` : "";
 const brow = o.hair === "grey" ? "#8a8f94" : (o.hair === "scarf" ? "#3a2a20" : hc);
 const worry = o.mo === "worry";
 const mouth = worry ? `<path d="M54 67q6-4 12 0" stroke="#7a3b2e" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M82 36q5 8 0 11q-5-3 0-11z" fill="#7cc7f0" class="sweat"/>` : `<path d="M54 64.5q6 5 12 0" stroke="#7a3b2e" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
 const brows = worry ? `<path d="M47.5 46l9 3M72.5 46l-9 3" stroke="${brow}" stroke-width="2.2" fill="none" stroke-linecap="round"/>` : `<path d="M47.5 47.5q4.5-3 9 0M63.5 47.5q4.5-3 9 0" stroke="${brow}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
 return `<svg class="ava" ${o.pos || ""} viewBox="0 0 120 120" aria-hidden="true"><defs><clipPath id="${id}"><rect width="120" height="120" rx="0"/></clipPath></defs><g clip-path="url(#${id})"><rect width="120" height="120" fill="${o.bg || "transparent"}"/>${back}<path d="M14 126c2-25 20-40 46-40s44 15 46 40z" fill="${out}"/><path d="M60 86c26 0 44 15 46 40H60z" fill="#000" opacity=".12"/><rect x="52" y="66" width="16" height="22" rx="6" fill="${sk}"/><rect x="52" y="66" width="16" height="10" fill="#000" opacity=".13"/>${extra}<ellipse cx="60" cy="52" rx="21" ry="24" fill="${sk}"/><path d="M60 28a21 24 0 0 1 0 48z" fill="#000" opacity=".07"/><ellipse cx="38.5" cy="55" rx="3" ry="5" fill="${sk}"/><ellipse cx="81.5" cy="55" rx="3" ry="5" fill="${sk}"/>${front}<g class="eyes" style="animation-delay:-${(AVN * 1.7 % 5).toFixed(1)}s"><circle cx="52" cy="54.5" r="2.4" fill="#1d1b1a"/><circle cx="68" cy="54.5" r="2.4" fill="#1d1b1a"/></g>${brows}${mouth}<circle cx="46" cy="61" r="3.6" fill="#e77" opacity=".22"/><circle cx="74" cy="61" r="3.6" fill="#e77" opacity=".22"/>${glasses}</g></svg>`;
}
const SK = ["#f0c8a4","#e0b08a","#cf9a72","#b97f58","#9c6644"];
const HC = ["#1d1714","#3a2a20","#5b3b26","#8a8f94","#24201e"];
const OUT = ["#3d5a80","#7d4e57","#2a6f4e","#5e548e","#8a5a2b","#34495e","#9c4f3c"];
function hash(s){ let h = 7; for(const ch of s) h = (h * 31 + ch.codePointAt(0)) % 2147483647; return h; }
function folk(fr){
 if(fr.ic) return `<span class="ica">${icon(fr.ic)}</span>`;
 const h = hash(fr.n), f = !!fr.f;
 const hair = f ? ["long","scarf","bun"][(h >> 4) % 3] : ["short","curly","grey"][(h >> 4) % 3];
 return ava({sk:SK[h % 5], hc: hair === "scarf" ? OUT[(h >> 2) % 7] : (hair === "grey" ? "#9aa0a6" : HC[(h >> 3) % 3]), out:OUT[(h >> 6) % 7], hair, bg:"var(--card)"});
}

/* ---------- state ---------- */
function freshG(){ const z = {}; TK.forEach(k => { z[k] = 0; }); return {tr:{...z}, pos:{...z}, best:{}, cert:{}, hints:{}, runs:0, b1000:0}; }
function loadG(){ try { const g = JSON.parse(localStorage.getItem(KEY)); if(g && g.tr) return Object.assign(freshG(), g); } catch(e){} return freshG(); }
function saveG(){ try { localStorage.setItem(KEY, JSON.stringify(G)); } catch(e){} }
let G = loadG();
// 3D o'yinlar natijasi hamma kasbda 0–1000 ball. Avval hokim va chegarachi 0–100, taksi taxminan 0–3000 berardi: eski natijalar bir marta o'tkaziladi
if(!G.b1000){ [["hokim", 10], ["chegarachi", 10], ["taksi", 1 / 3]].forEach(([id, k]) => { const b = G.best[id]; if(b) b.sc = Math.min(1000, Math.round(b.sc * k)); }); G.b1000 = 1; saveG(); }
let S = {scr:"home"};
let TIMER = null;
const cur = () => BY[S.pid].tasks[S.ti];
const dead = () => { const p = BY[S.pid]; return p.ms.some(m => S.m[m.k] <= 0); };

/* ---------- views ---------- */
/* ---------- home: MyNextJob, the professions on a ring ---------- */
let RI = 0; try { RI = Math.max(0, Math.min(P.length - 1, +sessionStorage.getItem("mnj-ring") || 0)); } catch(e){}
const MJ = id => (window.MNJ || {})[id];
const look = (p, cls) => MJ(p.id) ? `<img class="${cls || ""}" src="kasb/${p.id}.webp" alt="" draggable="false" decoding="async">` : ava({...p.av});
function vHome(){
 const ms = matches();
 return `<section class="mnj" id="mnj" style="--c:${P[RI].c}"><div class="wrap mnj-in">
 <div class="mnj-l"><h1 class="mnj-h">${L("Keyingi kasbingiz qaysi?", "Ваша следующая профессия?", "What’s your next job?")}</h1>
 <div class="mnj-top"><p>${L("Kasb egalarini chapga yoki o'ngga suring, oldinga chiqqanini o'ynab ko'ring.", "Листайте влево и вправо и попробуйте профессию того, кто впереди.", "Swipe left or right and try the job of whoever steps forward.")}</p>${ms.length ? `<button class="tbtn" data-a="ring" data-v="${P.indexOf(ms[0].p)}">${L("Sizga eng mos", "Вам подходит", "Your best match")}: ${TL(ms[0].p, "n")} · ${ms[0].v}%</button>` : ""}</div>
 <div class="mnj-sw"><div class="mnj-stage" id="ring" tabindex="0" role="listbox" aria-label="${L("Kasblar aylanasi: chap va o'ng strelka bilan tanlang", "Круг профессий: выбирайте стрелками влево и вправо", "Ring of professions: choose with the left and right arrow keys")}">
  <div class="mnj-big" id="ringBig" aria-hidden="true" style="--n:${TL(P[RI], "n").length}">${TL(P[RI], "n")}</div><div class="mnj-floor"></div><div class="mnj-glow"></div>
  ${P.map((p, i) => `<button class="mnj-p" data-i="${i}" role="option" aria-label="${TL(p, "n")}" tabindex="-1" style="--c:${p.c}">${look(p)}<span class="mnj-nm">${TL(p, "n")}</span></button>`).join("")}
 </div><button class="mnj-ar l" data-a="ring" data-v="-1" aria-label="${L("Oldingi kasb", "Предыдущая профессия", "Previous profession")}">‹</button><button class="mnj-ar r" data-a="ring" data-v="+1" aria-label="${L("Keyingi kasb", "Следующая профессия", "Next profession")}">›</button></div>
 <div class="mnj-ros" id="ringRos">${P.map((p, i) => `<button class="mnj-t${i === RI ? " on" : ""}" data-a="ring" data-v="${i}" aria-label="${TL(p, "n")}"${i === RI ? ` aria-current="true"` : ""} style="--c:${p.c};--fy:${(MJ(p.id) || {}).fy || .2}">${look(p)}</button>`).join("")}</div></div>
 <article class="mnj-info" id="ringInfo" style="--c:${P[RI].c}">${ringInfo(P[RI])}</article>
 </div>
 <p class="wrap mnj-note">${L("Demo versiya. Barcha holatlar, ismlar, raqamlar va maoshlar shartli; qonun-qoidalar o'yin uchun soddalashtirilgan.", "Демоверсия. Все ситуации, имена, цифры и зарплаты условные; законы и правила упрощены для игры.", "Demo version. All situations, names, figures and salaries are made up; laws and rules are simplified for the game.")}</p></section>`;
}
function ringInfo(p){
 const m = MJ(p.id) || {}, b = G.best[p.id];
 const f = m.fmt && !/^3D/.test(m.fmt) && typeof UCH3D !== "undefined" && UCH3D[p.id] ? "3D o'yin · 5 kunlik ish haftasi" : m.fmt;
 const ft = LI && f && (window.TILFMT || {})[f] ? window.TILFMT[f][LI - 1] : f, only = LI && ((window.TIL || {})[p.id] || {}).uz;
 const pay = p.salT ? TL(p, "salT") : `${LI ? L("", "Зарплата в месяц", "Monthly salary") : p.salL || "Oylik maosh"}: ${fmt(p.sal)} ${L("so'm", "сумов", "so'm")}`;
 return `${f || b || G.cert[p.id] ? `<div class="mnj-hd">${ft ? `<p class="mnj-fmt">${ft}</p>` : ""}${b ? stars(b.st) : ""}${G.cert[p.id] ? `<span class="cbadge" style="position:static">${L("Sertifikat", "Сертификат", "Certificate")}</span>` : ""}</div>` : ""}<h2>${TL(p, "n")}</h2>
 <div class="mnj-act"><button class="mnj-go" data-a="pick" data-v="${p.id}"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M4 2.6v12.8L15 9z" fill="currentColor"/></svg>${L("O'ynash", "Играть", "Play")}</button></div>
 ${only ? `<p class="mnj-only">${L("", "Эта игра пока только на узбекском языке.", "This game is in Uzbek only for now.")}</p>` : ""}<p class="mnj-job">${TL(p, "job")}</p>
 ${m.learn ? `<h3>${L("O'yinda nimalarni o'rganasiz", "Чему вы научитесь в игре", "What you learn in the game")}</h3><ul class="mnj-learn">${TL(p, "learn").map(l => `<li>${l}</li>`).join("")}</ul>` : ""}
 <h3>${L("Rivojlanadigan ko'nikmalar", "Какие навыки развиваете", "Skills you build")}</h3><div class="mnj-sk">${TK.map(k => `<span>${TR[k]}<i aria-label="${p.w[k]} / 3">${[1, 2, 3].map(n => `<u class="${n <= p.w[k] ? "on" : ""}"></u>`).join("")}</i></span>`).join("")}</div>
 <p class="mnj-meta"><span><b>${pay}</b></span><span>${L("Lavozim", "Карьера", "Career")}: ${TL(p, "lad").join(" → ")}</span></p>`;
}
/** the ring: drag or swipe sideways, the arrows, the arrow keys, a click on a person; the nearest one comes to the front */
let RING = null;
function ringInit(){
 const st = document.getElementById("ring"); if(!st){ RING = null; return; }
 const items = [...st.querySelectorAll(".mnj-p")], N = items.length, info = document.getElementById("ringInfo"), sec = document.getElementById("mnj"), big = document.getElementById("ringBig"), ros = document.getElementById("ringRos"), tiles = ros ? [...ros.children] : [];
 const red = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
 let pos = RI, target = RI, raf = 0, drag = null, shown = RI;
 const near = d => d - N * Math.round(d / N);
 function lay(){
  // a ring seen in perspective from 1.65 radii away: the one in front at full size, the others smaller, further up and paler the further round they stand
  const W = st.clientWidth, H = st.clientHeight, rx = Math.min(W * (W < 600 ? .86 : .98), H * 1.25), D = 1.65;
  items.forEach((el, i) => {
   const d = near(i - pos), a = d * 2 * Math.PI / N, k = (D - 1) / (D - Math.cos(a));
   el.style.transform = `translate3d(${(Math.sin(a) * k * rx).toFixed(1)}px,${(-(1 - k) * H * .34).toFixed(1)}px,0) scale(${k.toFixed(3)})`;
   el.style.opacity = (.18 + .82 * Math.pow(k, 1.5)).toFixed(3); el.style.zIndex = String(Math.round(k * 100)); el.style.setProperty("--f", k.toFixed(3));
   const on = Math.abs(d) < .5; el.classList.toggle("on", on); el.setAttribute("aria-selected", String(on));
  });
  const k = ((Math.round(pos) % N) + N) % N;
  if(k !== shown){ shown = k; RI = k; try { sessionStorage.setItem("mnj-ring", String(k)); } catch(e){} const p = P[k]; sec.style.setProperty("--c", p.c); info.style.setProperty("--c", p.c); info.innerHTML = ringInfo(p); big.textContent = TL(p, "n"); big.style.setProperty("--n", TL(p, "n").length); [info, big].forEach(e => { e.classList.remove("sw"); void e.offsetWidth; e.classList.add("sw"); });
   tiles.forEach((t, i) => { t.classList.toggle("on", i === k); if(i === k) t.setAttribute("aria-current", "true"); else t.removeAttribute("aria-current"); });
   const t = tiles[k]; if(t && ros.scrollWidth > ros.clientWidth + 2) ros.scrollTo({ left: t.offsetLeft - (ros.clientWidth - t.offsetWidth) / 2, behavior: red ? "auto" : "smooth" });
   oldindan(p.id); }
 }
 function tick(){
  raf = 0; if(drag) return lay();
  const dx = target - pos; pos = red || Math.abs(dx) < .002 ? target : pos + dx * .16; lay();
  if(pos !== target) raf = requestAnimationFrame(tick);
 }
 const kick = () => { if(!raf) raf = requestAnimationFrame(tick); };
 const go = to => { target = to; kick(); };
 RING = { step: n => go(Math.round(target) + n), to: i => go(Math.round(target) + near(i - Math.round(target))) };
 st.addEventListener("pointerdown", e => {
  if(e.button > 0) return;
  drag = { x: e.clientX, p: pos, t: performance.now(), v: 0, lx: e.clientX, lt: performance.now(), moved: false, it: e.target.closest(".mnj-p") };
  try { st.setPointerCapture(e.pointerId); } catch(q){}
 });
 st.addEventListener("pointermove", e => {
  if(!drag) return; const dx = e.clientX - drag.x, now = performance.now(); if(Math.abs(dx) > 6){ drag.moved = true; st.classList.add("drag"); }
  if(!drag.moved) return;
  const unit = Math.max(110, st.clientWidth * .36); pos = drag.p - dx / unit; target = pos;
  const dt = Math.max(1, now - drag.lt); drag.v = drag.v * .6 + (-(e.clientX - drag.lx) / unit / dt) * .4; drag.lx = e.clientX; drag.lt = now; kick();
 });
 const up = e => {
  if(!drag) return; const d = drag; drag = null; st.classList.remove("drag");
  if(!d.moved){ if(d.it){ const i = +d.it.dataset.i; if(i === ((Math.round(pos) % N) + N) % N) A.pick(P[i].id); else RING.to(i); } return; }
  go(Math.round(pos + Math.max(-2, Math.min(2, d.v * 140))));
 };
 st.addEventListener("pointerup", up); st.addEventListener("pointercancel", up);
 st.addEventListener("keydown", e => {
  if(e.key === "ArrowLeft"){ e.preventDefault(); RING.step(-1); } else if(e.key === "ArrowRight"){ e.preventDefault(); RING.step(1); }
  else if(e.key === "Enter" || e.key === " "){ e.preventDefault(); A.pick(P[RI].id); }
 });
 let wt = 0; st.addEventListener("wheel", e => { if(Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); pos += e.deltaX / 260; target = pos; kick(); clearTimeout(wt); wt = setTimeout(() => go(Math.round(pos)), 140); }, { passive: false });
 lay(); oldindan(P[RI].id);
 const t0 = tiles[RI]; if(t0 && ros.scrollWidth > ros.clientWidth + 2) ros.scrollLeft = t0.offsetLeft - (ros.clientWidth - t0.offsetWidth) / 2;
}
window.addEventListener("resize", () => { if(RING && S.scr === "home") RING.step(0); });
function card(p){
 const b = G.best[p.id];
 return `<button class="pc" style="--c:${p.c}" data-a="pick" data-v="${p.id}"><span class="pv">${ava({...p.av})}</span><span class="pn">${p.n}</span><span class="pd">${p.d}</span><span class="pm"><b>${p.salT || fmt(p.sal) + " so'm"}</b>${b ? stars(b.st) : ""}</span>${G.cert[p.id] ? `<span class="cbadge">Sertifikat</span>` : ""}</button>`;
}
function vBrief(){
 const p = BY[S.pid], c = G.cert[p.id], b = G.best[p.id];
 return `<div class="wrap brief" style="--c:${p.c}"><div class="portrait${MJ(p.id) ? " real" : ""}">${look(p)}</div><div class="bi"><div><button class="back" data-a="home">← Barcha kasblar</button><h1>${p.n}</h1><p class="lead">${p.job}</p></div>
 <div class="kpis"><div class="kpi"><span>Boshlang'ich ${(p.salL || "oylik maosh").toLowerCase()}</span><b>${fmt(p.sal * (c ? 1.15 : 1))} so'm</b></div><div class="kpi"><span>Ish muddati</span><b>5 oy, 5 topshiriq</b></div><div class="kpi"><span>${b ? "Eng yaxshi natija" : "Malaka"}</span><b>${b ? stars(b.st) + " " + b.sc + " ball" : (c ? "Sertifikat bor" : "Sertifikat yo'q")}</b></div></div>
 <h3>Sizni nima baholaydi</h3><div class="mlist">${p.ms.map(m => `<span>${icon(m.i)}${m.l}</span>`).join("")}</div>
 <p class="small">Har bir ko'rsatkich 60 dan boshlanadi. Biror ko'rsatkich nolga tushsa, lavozimdan ozod etilasiz.</p>
 <h3>Lavozim zinapoyasi</h3><div class="ladder">${p.lad.map((l, i) => `<span class="${i === 0 ? "cur" : ""}">${l}</span>`).join("<i>→</i>")}</div>
 <div class="acts"><button class="btn pri" data-a="start">Ishni boshlash</button><button class="btn" data-a="course">${c ? "Malaka kursini ko'rish" : "Avval malaka oshirish: +15% maosh"}</button></div>${p.note ? `<p class="small">${p.note}</p>` : ""}</div></div>`;
}
function meters(p){
 const dm = S.scr === "res" && S.res ? S.res.dm : {};
 return `<div class="meters">${p.ms.map(m => { const v = Math.round(S.m[m.k]), d = dm[m.k] || 0; return `<div class="mt ${v <= 25 ? "low" : ""} ${d ? (d > 0 ? "gup" : "gdn") : ""}"><div class="mh">${icon(m.i)}<span class="ml">${m.l}</span>${d ? `<em class="${d > 0 ? "up" : "dn"}">${sgn(d)}</em>` : ""}<b>${v}</b></div><div class="bar"><i style="width:${clamp(v - d)}%" data-w="${v}"></i></div></div>`; }).join("")}</div>`;
}
function vGame(inner){
 const p = BY[S.pid];
 const done = i => i < S.ti || (i === S.ti && S.scr === "res");
 return `<section class="band ghead" style="background:${p.c};--c:${p.c}"><svg class="pat" aria-hidden="true"><rect width="100%" height="100%" fill="url(#girih)"/></svg><div class="wrap"><div class="gh">${ava({...p.av, bg:"rgba(255,255,255,.2)"})}<div class="who"><b>${p.n}</b><span>${S.ti + 1}-oy · ${S.scr === "res" ? "natija" : KIND[cur().ty]}</span></div><div class="months" role="img" aria-label="${S.ti + 1}-oy, jami 5 oy">${[0,1,2,3,4].map(i => `<i class="${done(i) ? "d" : (i === S.ti ? "c" : "")}"></i>`).join("")}</div><div class="pay"><small>${p.salL || "Oylik maosh"}</small><b>${S.scr === "res" && S.res ? `<span class="cnt" data-from="${Math.round(S.res.sal0)}" data-to="${Math.round(S.sal)}">${fmt(S.sal)}</span>` : fmt(S.sal)} so'm</b></div><button class="tbtn" data-a="quit">Chiqish</button></div>${meters(p)}</div></section><div class="wrap" style="--c:${p.c}">${inner}</div>`;
}
function req(t){ const fr = t.fr; return `<div class="req">${folk(fr)}<div class="bub"><b>${fr.n}</b><small>${fr.r}</small><p>${t.msg}</p></div></div>`; }
function vTask(){
 const p = BY[S.pid], t = cur();
 const body = t.ty === "doc" ? vDoc(t) : t.ty === "ch" ? vCh(t) : t.ty === "al" ? vAl(t) : t.ty === "ca" ? vCa(t) : vRk(t);
 return `<div class="desk"><div class="task"><span class="kind">${KIND[t.ty]}</span><h2>${t.tt}</h2>${scene(spec(S.ti).i, p, "", S.ti + 1)}${req(t)}${S.hint ? `<div class="hintb"><b>Maslahat:</b> ${t.hint}</div>` : ""}${body}</div><aside class="side">${side(p, t)}</aside></div>`;
}
function side(p, t){
 let s = "";
 if(S.scr === "task" && t.tm) s += `<div class="box"><div class="timer" id="tmr">${ring(S.tl, t.tm)}<span><b id="tml">${S.tl}</b> soniya qoldi</span></div><p class="small" style="margin:8px 0 0">Navbat kutmoqda. Vaqt tugasa, qaror qabul qilinmagan hisoblanadi.</p></div>`;
 if(p.rules) s += `<div class="box"><h3>Kun qoidalari</h3><ol>${p.rules.map(r => `<li>${r}</li>`).join("")}</ol></div>`;
 if(S.scr === "task"){
  const h = G.hints[p.id] || 0;
  s += `<div class="box"><h3>Maslahat</h3>${G.cert[p.id] ? `<button class="btn" data-a="hint" ${h < 1 || S.hint ? "disabled" : ""}>Maslahatni ochish (${h} ta qoldi)</button>` : `<p class="small" style="margin:0">Maslahatlar malaka oshirish kursini tamomlaganingizdan keyin ochiladi.</p>`}</div>`;
 }
 s += `<div class="box"><h3>Ish tarixi</h3>${S.log.length ? `<ul class="hist">${S.log.map(l => `<li><span class="chip ${l.t}">${l.ti + 1}-oy</span><span>${l.tt}</span></li>`).join("")}</ul>` : `<p class="small" style="margin:0">Hali qaror qabul qilinmagan.</p>`}${S.seen.length ? `<h3 style="margin-top:14px">Yangiliklar</h3><ul class="hist">${S.seen.map(n => `<li>${icon("news")}<span>${n}</span></li>`).join("")}</ul>` : ""}</div>`;
 return s;
}
function paper(t, d, di, rev){
 return `<article class="paper ${t.code ? "code" : ""}"><header><b>${d.t}</b><span>${d.no || ""}</span></header>${d.f.map((f, fi) => {
  const k = di + "." + fi, on = !!S.fl[k];
  let cls = "fld" + (on ? " on" : "");
  if(rev){ cls = "fld" + (f[2] ? " bad" : (on ? " okfl" : "")); }
  const btn = `<button class="${cls}" ${rev ? "disabled" : `data-a="flag" data-v="${k}" aria-pressed="${on}"`}><span>${f[0]}</span><b>${f[1]}</b></button>`;
  const why = rev && f[2] ? `<div class="why"><b>${on ? "Siz buni topdingiz." : "Siz buni o'tkazib yubordingiz."}</b> ${f[3]}</div>` : (rev && on ? `<div class="why" style="background:var(--card)">Bu qator to'g'ri edi.</div>` : "");
  return btn + why; }).join("")}</article>`;
}
function vDoc(t){ return `<p class="tip">Shubhali qatorlarni bosib belgilang, keyin qaror qabul qiling. Belgilash qarorga ta'sir qilmaydi, lekin diqqatingiz baholanadi.</p><div class="docs">${t.docs.map((d, di) => paper(t, d, di, false)).join("")}</div><div class="acts">${t.acts.map(a => `<button class="btn" data-a="decide" data-v="${a[0]}">${a[1]}</button>`).join("")}</div>`; }
function vCh(t){ const pc = spec(S.ti).pic || [], c = BY[S.pid].c; return `${t.ctx ? `<div class="ctx">${t.ctx.map(x => `<div><span>${x[0]}</span><b>${x[1]}</b></div>`).join("")}</div>` : ""}<div class="ops">${t.ops.map((o, i) => `<button class="op ${pc[i] ? "hp" : ""}" data-a="decide" data-v="${i}">${pc[i] ? `<span class="opp">${pic(pc[i], c)}<i>${"ABCD"[i]}</i></span>` : `<i>${"ABCD"[i]}</i>`}<span>${o.l}</span></button>`).join("")}</div>`; }
function sbar(t){ return t.it.map((it, i) => `<i style="width:${S.al[i]}%;background:${PAL[i % 6]}" title="${it[0]}"></i>`).join(""); }
function amt(t, p){ return `${num(t.tot * p / 100)} ${t.u}`; }
function asum(t){
 const s = S.al.reduce((a, b) => a + b, 0), left = 100 - s;
 return `<span>Taqsimlandi: <b class="${left === 0 ? "ok" : (left < 0 ? "over" : "")}">${num(t.tot * s / 100)} / ${num(t.tot)} ${t.u}</b>${left !== 0 ? ` · ${left > 0 ? "qoldiq" : "ortiqcha"}: ${num(Math.abs(t.tot * left / 100))} ${t.u}` : ""}</span><button class="btn pri" data-a="decide" data-v="al" ${left !== 0 ? "disabled" : ""}>Taqsimotni tasdiqlash</button>`;
}
function vAl(t){ return `<p class="tip">Slayderlarni suring: jami mablag' to'liq taqsimlanganda tasdiqlash tugmasi ochiladi.</p><div class="sbar" id="sbar">${sbar(t)}</div><div>${t.it.map((it, i) => `<div class="ai"><div class="al"><b><i style="background:${PAL[i % 6]}"></i>${it[0]}</b><small>${it[1]}</small></div><input type="range" id="al${i}" min="0" max="100" step="5" value="${S.al[i]}" data-in="al" data-v="${i}" aria-label="${it[0]}"><output id="ao${i}" for="al${i}">${amt(t, S.al[i])}</output></div>`).join("")}</div><div class="asum" id="asum">${asum(t)}</div>`; }
function vCa(t){ return `<table class="facts"><tbody>${t.data.map(d => `<tr><td>${d[0]}</td><td>${d[1]}</td></tr>`).join("")}</tbody></table><div class="cin"><label for="cin">${t.q}</label><input id="cin" inputmode="decimal" autocomplete="off" value="${S.ci}" data-in="ci" placeholder="Javob"><span class="u">${t.u}</span><button class="btn pri" id="cbtn" data-a="decide" data-v="ca" ${S.ci.trim() ? "" : "disabled"}>Javob berish</button></div><p class="small">Kasr sonni vergul yoki nuqta bilan yozish mumkin.</p>`; }
function vRk(t){ return `<p class="tip">Strelkalar bilan tartibni o'zgartiring: eng muhimi eng tepada bo'lsin.</p><ol class="rk">${S.rk.map((ix, pos) => { const it = t.its[ix]; return `<li><span class="n">${pos + 1}</span><span class="tx"><b>${it[0]}</b><small>${it[1]}</small></span><span class="mv"><button data-a="up" data-v="${pos}" id="up${pos}" ${pos === 0 ? "disabled" : ""} aria-label="${it[0]}: yuqoriga">${icon("up")}</button><button data-a="dn" data-v="${pos}" id="dn${pos}" ${pos === S.rk.length - 1 ? "disabled" : ""} aria-label="${it[0]}: pastga">${icon("down")}</button></span></li>`; }).join("")}</ol><div class="acts"><button class="btn pri" data-a="decide" data-v="rk">Tartibni tasdiqlash</button></div>`; }
function ring(v, max){ const c = 2 * Math.PI * 19, f = Math.max(0, v) / max; return `<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="19" fill="none" stroke="var(--line)" stroke-width="5"/><circle cx="24" cy="24" r="19" fill="none" stroke="${v <= 15 ? "var(--b)" : "var(--c)"}" stroke-width="5" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${(c * (1 - f)).toFixed(1)}" transform="rotate(-90 24 24)" stroke-linecap="round"/></svg>`; }

function vRes(){
 const p = BY[S.pid], t = cur(), r = S.res, o = r.o, ex = r.ex;
 let rev = "";
 if(t.ty === "doc"){
  const nb = ex.bad.length;
  rev = `<h3>Hujjatlar tahlili</h3><p class="small">${ex.timeout ? "Vaqt tugadi. " : ""}Hujjatlarda ${nb} ta muammoli qator bor edi${nb ? `, siz ulardan ${ex.hit} tasini belgiladingiz` : ""}${ex.miss ? `. ${ex.miss} ta to'g'ri qatorni ortiqcha belgiladingiz` : ""}.</p><div class="docs">${t.docs.map((d, di) => paper(t, d, di, true)).join("")}</div><h3>Boshqa qarorlar natijasi</h3><div class="ops">${t.acts.map(a => `<div class="op ${a[0] === ex.choice ? "me" : ""}"><span>${a[1]}<small><span class="chip ${t.out[a[0]].t}">${VERD[t.out[a[0]].t]}</span>${a[0] === ex.choice ? " · sizning tanlovingiz" : ""}</small></span></div>`).join("")}</div>`;
 } else if(t.ty === "ch"){
  rev = `<h3>Barcha variantlar</h3><div class="ops">${t.ops.map((op, i) => `<div class="op ${i === ex.choice ? "me" : ""}"><i>${"ABCD"[i]}</i><span>${op.l}<small><span class="chip ${op.o.t}">${VERD[op.o.t]}</span>${i === ex.choice ? " · sizning tanlovingiz" : ""}</small></span></div>`).join("")}</div>`;
 } else if(t.ty === "al"){
  rev = `<h3>Sizning taqsimotingiz va tavsiya</h3><div class="scroll"><table class="facts"><thead><tr><th>Yo'nalish</th><th>Siz</th><th>Tavsiya</th></tr></thead><tbody>${t.it.map((it, i) => `<tr><td>${it[0]}</td><td>${num(t.tot * ex.al[i] / 100)}</td><td>${num(t.tot * it[2] / 100)}</td></tr>`).join("")}</tbody></table></div><p class="small">Taqsimot bahosi: ${ex.score} / 100. Raqamlar: ${t.u}.</p>`;
 } else if(t.ty === "ca"){
  rev = `<h3>Yechim</h3><div class="kpis" style="margin-bottom:10px"><div class="kpi"><span>Sizning javobingiz</span><b>${String(ex.val).replace(".", ",")} ${t.u}</b></div><div class="kpi"><span>To'g'ri javob</span><b>${num(t.ans)} ${t.u}</b></div></div><p style="margin:0">${t.sol}</p>`;
 } else {
  rev = `<h3>To'g'ri tartib va sababi</h3><ol class="rk">${t.its.map((it, i) => { const mp = ex.order.indexOf(i); return `<li><span class="n">${i + 1}</span><span class="tx"><b>${it[0]}</b><small>${it[2]}</small></span><span class="chip ${mp === i ? "g" : (Math.abs(mp - i) === 1 ? "m" : "b")}">Sizda: ${mp + 1}</span></li>`; }).join("")}</ol>`;
 }
 const dls = p.ms.filter(m => r.dm[m.k]).map(m => `<span class="dl">${icon(m.i)}${m.l} <b class="${r.dm[m.k] > 0 ? "up" : "dn"}">${sgn(r.dm[m.k])}</b></span>`).join("");
 const ds = Math.round((r.sal1 / r.sal0 - 1) * 100);
 const last = S.ti >= N - 1 || dead();
 return `<div class="res"><div class="verdict ${o.t}"><div class="scw">${scene(r.sc, p, o.t, S.ti + 3)}<span class="stamp">${VERD[o.t]}</span></div><p>${o.txt}</p><div class="deltas">${dls}<span class="dl">${icon("coin")}${p.salL || "Oylik"}: <b class="${ds > 0 ? "up" : (ds < 0 ? "dn" : "")}"><span class="cnt" data-from="${Math.round(r.sal0)}" data-to="${Math.round(r.sal1)}">${fmt(r.sal1)}</span> so'm${ds ? ` (${sgn(ds)}%)` : ""}</b></span></div>${o.later ? `<p class="small">Bu qarorning oqibatlari hali oldinda bo'lishi mumkin.</p>` : ""}</div><div class="lesson">${icon("book")}<div><b>Saboq</b>${t.les}</div></div><div class="acts"><button class="btn pri" data-a="next">${last ? "Yakuniy hisobot" : `${S.ti + 2}-oyga o'tish →`}</button></div><div class="rev">${rev}</div></div>`;
}

function vFin(){
 const p = BY[S.pid], f = S.fin;
 const good = S.log.filter(l => l.t === "g").length;
 const verdict = f.fired ? `Lavozimdan ozod etildingiz: «${f.fired}» ko'rsatkichi nolga tushdi.` : f.st === 3 ? `Tabriklaymiz! Lavozimingiz ko'tarildi: endi siz ${p.lad[1].toLowerCase()}siz.` : f.st === 2 ? "Yaxshi natija: lavozimingizda qoldingiz va mukofot oldingiz." : f.st === 1 ? "Hayfsan oldingiz: qarorlaringiz sifatini oshirish kerak." : "Natija past: rahbariyat sizni boshqa lavozimga o'tkazishga qaror qildi.";
 const fsc = f.fired || f.st === 0 ? {me:"worry", pr:"box", fx:"rain", say:[["Ish yakunlandi...","m"]]} : (f.st === 1 ? {me:"worry", fx:"cross", say:[["Hayfsan","x"]]} : {me:"tribune", cr:"h6", fx:"confetti,hearts" + (f.st === 3 ? ",fireworks" : ""), say:[[f.st === 3 ? "Lavozim ko'tarildi!" : "Mukofot!","x"],["Barakalla!","r"]]});
 return `<div class="wrap fin" style="--c:${p.c}">${scene(fsc, p, f.st >= 2 ? "g" : "b", 99)}<div class="cert"><div class="portrait">${ava({...p.av})}</div><div><span class="kind">Yakuniy hisobot · ${p.n}</span><h1>${f.fired ? "Ish muddatidan oldin yakunlandi" : (f.st >= 2 ? "Besh oy muvaffaqiyatli yakunlandi" : "Besh oy yakunlandi")}</h1>${stars(f.st, "big-stars")}<p class="lead" style="margin:10px 0 0">${verdict}</p></div></div>
 <div class="kpis"><div class="kpi"><span>Umumiy ball</span><b>${f.sc} / 100</b></div><div class="kpi"><span>To'g'ri qarorlar</span><b>${good} / ${N}</b></div><div class="kpi"><span>Oxirgi ${(p.salL || "oylik").toLowerCase()}</span><b>${fmt(S.sal)} so'm</b></div><div class="kpi"><span>Jami ishlab topildi</span><b>${fmt(S.earned)} so'm</b></div></div>
 <div class="two"><div><h2>Ko'rsatkichlar</h2>${p.ms.map(m => `<div class="mrow2"><span>${icon(m.i)}${m.l}</span><div class="bar"><i style="width:${S.m[m.k]}%"></i></div><b>${Math.round(S.m[m.k])}</b></div>`).join("")}${S.late.length ? `<h3 style="margin-top:16px">Keyinroq ma'lum bo'ldi</h3>${S.late.map(n => `<div class="lnews"><b>${n.h}</b><p>${n.txt}</p></div>`).join("")}` : ""}</div>
 <div><h2>Qarorlar va saboqlar</h2><ul class="log">${S.log.map(l => `<li><span class="chip ${l.t}">${l.ti + 1}-oy</span><b>${l.tt}</b><small>${l.les}</small></li>`).join("")}</ul></div></div>
 <div class="acts">${G.cert[p.id] ? "" : `<button class="btn pri" data-a="course">Malaka oshirish: +15% maosh</button>`}<button class="btn ${G.cert[p.id] ? "pri" : ""}" data-a="start">Qayta o'ynash</button><button class="btn" data-a="home">Boshqa kasbni tanlash</button><button class="btn" data-a="prof">Kasbiy profilim</button></div></div>`;
}

function vCourse(){
 const p = BY[S.pid], c = p.course, done = S.cdone;
 const right = c.q.filter((q, i) => S.cq[i] === q[2]).length;
 const res = !done ? `<div class="acts"><button class="btn pri" data-a="check" ${S.cq.includes(-1) ? "disabled" : ""}>Javoblarni tekshirish</button></div>` : (right >= 2 ? `<div class="certc">${icon("award")}<div><b>Sertifikat berildi: ${right} / 3</b><p>«${c.t}» kursi muvaffaqiyatli yakunlandi. Endi bu kasbda maoshingiz 15% yuqori va o'yin davomida maslahatlardan foydalana olasiz.</p></div></div><div class="acts"><button class="btn pri" data-a="start">Ishni boshlash</button><button class="btn" data-a="home">Barcha kasblar</button></div>` : `<div class="certc fail">${icon("book")}<div><b>${right} / 3: sertifikat uchun yetarli emas</b><p>Darslarni qayta o'qib, testni yana topshiring. Kamida 2 ta to'g'ri javob kerak.</p></div></div><div class="acts"><button class="btn pri" data-a="retry">Qayta topshirish</button><button class="btn" data-a="brief">Orqaga</button></div>`);
 return `<div class="wrap course" style="--c:${p.c}"><div><button class="back" data-a="brief">← ${p.n}</button><span class="kind" style="display:table">Malaka oshirish markazi</span><h1>${c.t}</h1></div><p class="lead" style="margin:0">Uchta qisqa darsni o'qing va testdan o'ting. 3 ta savoldan kamida 2 tasiga to'g'ri javob bersangiz, sertifikat olasiz: maosh 15% oshadi va 2 ta maslahat ochiladi.</p>
 <div class="lessons">${c.les.map((l, i) => `<div class="les">${icon(["book","scale","shield"][i])}<h3>${l[0]}</h3><p>${l[1]}</p></div>`).join("")}</div>
 <h2>Test</h2><div class="qz">${c.q.map((q, qi) => `<div class="qq"><p>${qi + 1}. ${q[0]}</p><div class="qo">${q[1].map((o, oi) => { let cl = S.cq[qi] === oi ? "sel" : ""; if(done){ if(oi === q[2]) cl = "right"; else if(S.cq[qi] === oi) cl = "wrong"; } return `<button class="${cl}" data-a="ans" data-v="${qi}.${oi}" ${done ? "disabled" : ""} aria-pressed="${S.cq[qi] === oi}">${o}</button>`; }).join("")}</div></div>`).join("")}</div>${res}</div>`;
}

/** Ko'nikmalar 3D o'yinlar natijasidan yig'iladi: har kasb natijasi (0–1000 ball) o'sha kasbda ko'nikma qanchalik kerakligiga (p.w, 1–3) qarab qo'shiladi.
    Kam o'ynalganda ko'nikma 50% ga yaqinroq turadi: bitta o'yin hali ko'p narsani aytmaydi. O'ynalmagan bo'lsa null. */
function skills(){
 const a = {}, b = {}; let n = 0; TK.forEach(k => { a[k] = .5; b[k] = 1; });
 P.forEach(p => { const q = G.best[p.id]; if(!q) return; n++; const s = Math.max(0, Math.min(1, q.sc / 1000)); TK.forEach(k => { a[k] += p.w[k] * s; b[k] += p.w[k]; }); });
 return n ? Object.fromEntries(TK.map(k => [k, a[k] / b[k]])) : null;
}
/** kasblar mosligi: ko'nikmalar kasb talabiga solishtiriladi; o'ynalgan kasbda o'zining natijasi ham yarmini hal qiladi */
function matches(){
 const r = skills(); if(!r) return [];
 return P.map(p => { let a = 0, w = 0; TK.forEach(k => { a += p.w[k] * r[k]; w += p.w[k]; }); const q = G.best[p.id]; a /= w; if(q) a = (a + Math.min(1, q.sc / 1000)) / 2; return {p, v:Math.round(a * 100)}; }).sort((a, b) => b.v - a.v);
}
function radar(r){
 const W = 500, H = 330, cx = 250, cy = 165, R = 112;
 const pt = (i, s) => { const a = -Math.PI / 2 + i * Math.PI / 3; return [cx + Math.cos(a) * R * s, cy + Math.sin(a) * R * s]; };
 const poly = s => TK.map((k, i) => pt(i, typeof s === "function" ? s(i) : s).map(v => v.toFixed(1)).join(",")).join(" ");
 const grid = [.25, .5, .75, 1].map(s => `<polygon points="${poly(s)}" fill="none" stroke="var(--line)"/>`).join("");
 const axes = TK.map((k, i) => { const e = pt(i, 1); return `<line x1="${cx}" y1="${cy}" x2="${e[0].toFixed(1)}" y2="${e[1].toFixed(1)}" stroke="var(--line)"/>`; }).join("");
 const lab = TK.map((k, i) => { const e = pt(i, 1.14); const anc = Math.abs(e[0] - cx) < 4 ? "middle" : (e[0] > cx ? "start" : "end"); return `<text x="${e[0].toFixed(1)}" y="${(e[1] + (i === 0 ? -4 : (i === 3 ? 6 : 0))).toFixed(1)}" text-anchor="${anc}" dominant-baseline="middle">${TR[k]} ${Math.round(r[i] * 100)}%</text>`; }).join("");
 const dots = TK.map((k, i) => { const e = pt(i, Math.max(.04, r[i])); return `<circle cx="${e[0].toFixed(1)}" cy="${e[1].toFixed(1)}" r="4.5" fill="#0d6b74"/>`; }).join("");
 return `<svg class="radar" viewBox="0 0 ${W} ${H}" role="img" aria-label="${L("Ko'nikmalar diagrammasi", "Диаграмма навыков", "Skills chart")}">${grid}${axes}<polygon points="${poly(i => Math.max(.04, r[i]))}" fill="#14a3ad" fill-opacity=".28" stroke="#0d6b74" stroke-width="2.5" stroke-linejoin="round"/>${dots}${lab}</svg>`;
}
function vProf(){
 const ms = matches();
 const sk = skills() || {}, r = TK.map(k => sk[k] || 0);
 const rows = P.filter(p => G.best[p.id] || G.cert[p.id]), certs = rows.some(p => G.cert[p.id]);
 const strong = TK.map((k, i) => [k, r[i]]).filter(x => x[1] >= .6).sort((a, b) => b[1] - a[1]).slice(0, 2).map(x => TR[x[0]].toLowerCase());
 return `<div class="wrap" style="padding-top:20px"><button class="back" data-a="home">← ${L("Barcha kasblar", "Все профессии", "All professions")}</button><h1 class="ph">${L("Kasbiy profilim", "Мой профиль", "My profile")}</h1><p class="lead" style="margin:0">${L("Profil har bir o'yindagi qarorlaringizdan yig'iladi: qaysi ko'nikmalarda kuchli ekaningiz va qaysi kasblar sizga mos kelishi. Qancha ko'p kasb o'ynasangiz, natija shuncha aniq bo'ladi.", "Профиль складывается из ваших решений в играх: какие навыки у вас сильные и какие профессии вам подходят. Чем больше профессий вы попробуете, тем точнее результат.", "Your profile grows out of your decisions in the games: which skills are your strong ones and which professions suit you. The more professions you try, the more exact it gets.")}</p>
 ${ms.length ? `<div class="prof"><div class="box">${radar(r)}<p class="small" style="margin:6px 0 0">${L("Har bir o'q bitta ko'nikma: shu ko'nikma kerak bo'lgan kasblardagi natijalaringizdan yig'iladi.", "Каждая ось показывает один навык: он считается по результатам в профессиях, где этот навык нужен.", "Each axis is one skill: it is worked out from your results in the professions that need it.")}${strong.length ? ` ${L("Eng kuchli tomonlaringiz", "Ваши сильные стороны", "Your strongest sides")}: ${strong.join(L(" va ", " и ", " and "))}.` : ""}</p></div><div><h2>${L("Sizga mos kasblar", "Подходящие вам профессии", "Professions that suit you")}</h2><div class="match">${ms.slice(0, 5).map(m => `<button class="mrow" style="--c:${m.p.c}" data-a="pick" data-v="${m.p.id}">${MJ(m.p.id) ? `<span class="ava face" style="--fy:${MJ(m.p.id).fy || .2}">${look(m.p)}</span>` : ava({...m.p.av})}<span><b>${TL(m.p, "n")}</b><span class="bar"><i style="width:${m.v}%"></i></span></span><b>${m.v}%</b></button>`).join("")}</div><h2 style="margin-top:24px">${L("Natijalarim", "Мои результаты", "My results")}</h2><div class="scroll"><table class="facts"><thead><tr><th>${L("Kasb", "Профессия", "Profession")}</th><th>${L("Baho", "Оценка", "Rating")}</th><th>${L("Ball", "Баллы", "Points")}</th>${certs ? `<th>${L("Sertifikat", "Сертификат", "Certificate")}</th>` : ""}</tr></thead><tbody>${rows.map(p => { const b = G.best[p.id]; return `<tr><td>${TL(p, "n")}</td><td>${b ? stars(b.st) : "—"}</td><td>${b ? b.sc : "—"}</td>${certs ? `<td>${G.cert[p.id] ? L("bor", "есть", "yes") : "—"}</td>` : ""}</tr>`; }).join("")}</tbody></table></div><div class="acts"><button class="btn" data-a="reset">${L("Natijalarni o'chirish", "Удалить результаты", "Delete my results")}</button></div></div></div>` : `<div class="empty box"><p>${L("Hali birorta kasb oxirigacha o'ynalmagan. Bitta kasbni oxirigacha o'ynang, profilingiz shu yerda paydo bo'ladi.", "Вы ещё не прошли ни одной профессии до конца. Пройдите хотя бы одну, и здесь появится ваш профиль.", "You haven’t finished any profession yet. Finish one, and your profile will appear here.")}</p><button class="btn pri" data-a="home">${L("Kasb tanlash", "Выбрать профессию", "Choose a profession")}</button></div>`}</div>`;
}

/* ---------- modal ---------- */
function modal(){
 const m = S.modal;
 if(!m){ ov.hidden = true; ov.innerHTML = ""; return; }
 const p = S.pid ? BY[S.pid] : null, c = p ? p.c : "#0d6b74";
 if(m.k === "news"){
  const n = m.n;
  const dls = p.ms.filter(x => n.dm[x.k]).map(x => `<span class="dl">${icon(x.i)}${x.l} <b class="${n.dm[x.k] > 0 ? "up" : "dn"}">${sgn(n.dm[x.k])}</b></span>`).join("");
  ov.innerHTML = `<div class="news" role="dialog" aria-modal="true" aria-labelledby="nh" style="--c:${c}"><div class="mast"><span>${p.news}</span><span>${n.mo}-oy</span></div><div class="photo">${scene(n.sc, p, "b", n.at + 11)}</div><h3 id="nh">${n.h}</h3><p>${n.txt}</p><p class="small">Bu ${n.from}-oydagi qaroringizning oqibati.</p><div class="deltas">${dls}${n.pay ? `<span class="dl">${icon("coin")}${p.salL || "Oylik"} <b class="dn">${n.pay}%</b></span>` : ""}</div><div class="acts"><button class="btn pri" data-a="closeNews">Davom etish</button></div></div>`;
 } else if(m.k === "quit"){
  ov.innerHTML = `<div class="news" role="dialog" aria-modal="true" aria-labelledby="qh" style="--c:${c}"><h3 id="qh">O'yindan chiqasizmi?</h3><p>Joriy o'yindagi natijalar saqlanmaydi.</p><div class="acts"><button class="btn pri" data-a="quitYes">Ha, chiqish</button><button class="btn" data-a="close">Davom etish</button></div></div>`;
 } else if(m.k === "reset"){
  ov.innerHTML = `<div class="news" role="dialog" aria-modal="true" aria-labelledby="rh" style="--c:${c}"><h3 id="rh">${L("Barcha natijalarni o'chirasizmi?", "Удалить все результаты?", "Delete all results?")}</h3><p>${L("Profil, eng yaxshi natijalar va sertifikatlar shu brauzerdan o'chiriladi.", "Профиль, лучшие результаты и сертификаты будут удалены из этого браузера.", "Your profile, best results and certificates will be deleted from this browser.")}</p><div class="acts"><button class="btn pri" data-a="resetYes">${L("Ha, o'chirish", "Да, удалить", "Yes, delete")}</button><button class="btn" data-a="close">${L("Bekor qilish", "Отмена", "Cancel")}</button></div></div>`;
 }
 ov.hidden = false;
 const b = ov.querySelector(".btn.pri"); if(b) b.focus();
}

/* ---------- game logic ---------- */
function prep(){
 const t = cur();
 S.fl = {}; S.hint = false; S.ci = ""; S.tl = t.tm || null; S.res = null;
 if(t.ty === "al"){ const e = Math.floor(100 / t.it.length / 5) * 5; S.al = t.it.map(() => e); }
 if(t.ty === "rk") S.rk = PERM.slice(0, t.its.length);
}
function startRun(){
 const p = BY[S.pid], c = G.cert[p.id] ? 1.15 : 1;
 const m = {}; p.ms.forEach(x => { m[x.k] = 60; });
 S = {scr:"task", pid:p.id, ti:0, m, sal:p.sal * c, earned:0, log:[], q:[], seen:[], late:[], fl:{}, al:[], rk:[], ci:"", tl:null, hint:false, modal:null, res:null};
 prep(); render(); top();
}
function applyM(o){ const dm = {}; for(const k in (o.m || {})){ if(!(k in S.m)) continue; const b = S.m[k]; S.m[k] = clamp(b + o.m[k]); dm[k] = Math.round(S.m[k] - b); } return dm; }
function decide(v){
 const p = BY[S.pid], t = cur();
 stopTimer();
 let o, ex = {};
 if(t.ty === "doc"){
  const to = v === "__timeout";
  o = to ? t.timeout : t.out[v];
  const bad = [];
  t.docs.forEach((d, di) => d.f.forEach((f, fi) => { if(f[2]) bad.push(di + "." + fi); }));
  const fl = Object.keys(S.fl).filter(k => S.fl[k]);
  const hit = fl.filter(k => bad.includes(k)).length;
  ex = {bad, hit, miss:fl.length - hit, choice:to ? null : v, timeout:to};
 } else if(t.ty === "ch"){
  o = t.ops[+v].o; ex = {choice:+v};
 } else if(t.ty === "al"){
  const d = t.it.reduce((a, it, i) => a + Math.abs(S.al[i] - it[2]), 0);
  const score = Math.max(0, 100 - d);
  const k = score >= 70 ? "g" : (score >= 45 ? "m" : "b");
  o = {t:k, ...t.tiers[k]}; ex = {score, al:S.al.slice()};
 } else if(t.ty === "ca"){
  const val = parseFloat(S.ci.replace(/\s/g, "").replace(",", "."));
  if(isNaN(val)) return;
  const ok = Math.abs(val - t.ans) <= t.tol + 1e-9;
  o = ok ? {t:"g", ...t.g} : {t:"b", ...t.b}; ex = {val, ok};
 } else {
  const d = S.rk.reduce((a, ix, pos) => a + Math.abs(ix - pos), 0);
  const sc = 1 - d / 12;
  const k = sc >= .8 ? "g" : (sc >= .5 ? "m" : "b");
  o = {t:k, ...t.tiers[k]}; ex = {order:S.rk.slice(), score:Math.round(sc * 100)};
 }
 const key = t.ty === "doc" ? v : (t.ty === "ch" ? String(+v) : (t.ty === "ca" ? (ex.ok ? "g" : "b") : o.t));
 const so = (spec(S.ti).o || {})[key];
 const sc = so || (v === "__timeout" ? {cr:"a4", fx:"clock", say:[["Navbat cho'zilib ketdi!","l"]]} : {cr:o.t === "g" ? "h4" : (o.t === "b" ? "s3" : "c3"), fx:o.t === "g" ? "check,confetti" : (o.t === "b" ? "cross,rain" : "")});
 const dm = applyM(o);
 const sal0 = S.sal;
 S.sal = Math.max(p.sal * .3, S.sal * (1 + (o.pay || 0) / 100));
 S.earned += S.sal;
 const gain = o.t === "g" ? 2 : (o.t === "m" ? 1 : 0);
 (t.tg || []).forEach(k => { G.pos[k] += 2; G.tr[k] += gain; });
 if(ex.bad && ex.bad.length){ G.pos.diq += ex.bad.length; G.tr.diq += Math.max(0, ex.hit - ex.miss * .5); }
 if(t.eth && o.t === "b") G.tr.hal = Math.max(0, G.tr.hal - 1);
 if(o.later) S.q.push({...o.later, at:S.ti + o.later.n, from:S.ti + 1, sc:so && so.L ? so.L : {cr:"a4", fx:"cross"}});
 S.log.push({ti:S.ti, t:o.t, tt:t.tt, les:t.les});
 S.res = {o, ex, dm, sal0, sal1:S.sal, sc};
 S.scr = "res"; saveG(); render();
 const d = document.querySelector(".ghead"); if(d) window.scrollTo({top:0});
}
function showNews(n){
 const p = BY[S.pid];
 n.dm = applyM(n);
 if(n.pay) S.sal = Math.max(p.sal * .3, S.sal * (1 + n.pay / 100));
 n.done = 1; n.mo = S.ti + 1;
 S.seen.push(n.h);
 S.modal = {k:"news", n};
}
function next(){
 if(dead()) return finish();
 S.ti++;
 if(S.ti >= N) return finish();
 prep(); S.scr = "task";
 const due = S.q.find(n => !n.done && n.at <= S.ti);
 if(due) showNews(due);
 render(); top();
}
function closeNews(){
 S.modal = null;
 if(dead()) return finish();
 const due = S.q.find(n => !n.done && n.at <= S.ti);
 if(due) showNews(due);
 render();
}
function finish(){
 const p = BY[S.pid];
 const late = S.q.filter(n => !n.done);
 late.forEach(n => { applyM(n); if(n.pay) S.sal = Math.max(p.sal * .3, S.sal * (1 + n.pay / 100)); n.done = 1; });
 S.late = late.map(n => ({h:n.h, txt:n.txt}));
 const fired = p.ms.find(m => S.m[m.k] <= 0);
 const acc = S.log.reduce((a, l) => a + (l.t === "g" ? 1 : (l.t === "m" ? .5 : 0)), 0) / N * 100;
 const avg = p.ms.reduce((a, m) => a + S.m[m.k], 0) / p.ms.length;
 const sc = Math.round(acc * .55 + avg * .45);
 let st = sc >= 80 ? 3 : (sc >= 62 ? 2 : (sc >= 45 ? 1 : 0));
 if(fired) st = 0;
 S.fin = {sc, st, fired:fired ? fired.l : null};
 const b = G.best[p.id];
 if(!b || sc > b.sc) G.best[p.id] = {sc, st};
 G.runs = (G.runs || 0) + 1; saveG();
 S.scr = "fin"; S.modal = null; render(); top();
}

/* ---------- timer ---------- */
function startTimer(){
 if(TIMER) return;
 TIMER = setInterval(() => {
  if(S.scr !== "task"){ stopTimer(); return; }
  if(S.modal) return;
  S.tl--;
  const el = document.getElementById("tmr");
  if(el) el.innerHTML = `${ring(S.tl, cur().tm)}<span><b id="tml">${Math.max(0, S.tl)}</b> soniya qoldi</span>`;
  if(S.tl <= 0){ stopTimer(); decide("__timeout"); }
 }, 1000);
}
function stopTimer(){ if(TIMER){ clearInterval(TIMER); TIMER = null; } }

/* ---------- render ---------- */
function render(){
 stopTimer();
 const s = S.scr;
 if(s === "home") app.innerHTML = vHome();
 else if(s === "brief") app.innerHTML = vBrief();
 else if(s === "task") app.innerHTML = vGame(vTask());
 else if(s === "res") app.innerHTML = vGame(vRes());
 else if(s === "fin") app.innerHTML = vFin();
 else if(s === "course") app.innerHTML = vCourse();
 else if(s === "prof") app.innerHTML = vProf();
 document.title = S.pid && s !== "home" && s !== "prof" ? `${BY[S.pid].n} · MyNextJob` : "MyNextJob";
 ringInit();
 if(s === "task" && cur().tm && S.tl > 0) startTimer();
 modal();
 motion();
}

function motion(){
 const red = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
 requestAnimationFrame(() => requestAnimationFrame(() => { document.querySelectorAll(".bar i[data-w]").forEach(b => { b.style.width = b.dataset.w + "%"; }); }));
 document.querySelectorAll(".cnt").forEach(el => {
  const a = +el.dataset.from, b = +el.dataset.to;
  if(red || a === b){ el.textContent = fmt(b); return; }
  const t0 = performance.now(), dur = 1100;
  const step = now => { const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(a + (b - a) * e); if(k < 1) requestAnimationFrame(step); };
  el.textContent = fmt(a); requestAnimationFrame(step);
 });
}

/* ---------- actions ---------- */
/** 3D kasb o'yinlari: id: [fayl, global nom, kasb nomi, nima yuklanmoqda, fon rangi]. Fayl kasb oldinga chiqib turganda oldindan, bo'lmasa «O'ynash» bosilganda yuklanadi */
const UCH3D = {
 hokim:["hokim.js", "HokimGame", "Hokim", "3D tuman va 5 yillik voqealar", "10,82,89"],
 sudya:["sudya.js", "SudyaGame", "Sudya", "3D sud binosi va 5 kunlik ish haftasi", "74,34,34"],
 talim:["talim.js", "TalimGame", "Ta'lim vaziri", "3D vazirlik, maktab va bog'cha", "18,74,82"],
 oqituvchi:["oqituvchi.js", "OqituvchiGame", "O'qituvchi", "3D maktab va 5 kunlik ish haftasi", "18,74,82"],
 shifokor:["shifokor.js", "ShifokorGame", "Shifokor", "3D poliklinika va 5 kunlik ish haftasi", "18,74,82"],
 chegarachi:["chegara.js", "ChegaraGame", "Chegarachi", "3D chegara posti va 5 yillik xizmat", "48,70,30"],
 soliq:["soliq.js", "SoliqGame", "Soliq inspektori", "3D inspeksiya, do'kon va mebel sexi", "18,74,82"],
 bank:["bank.js", "BankGame", "Bank kredit mutaxassisi", "3D bank filiali, do'kon va mebel sexi", "18,74,82"],
 tadbirkor:["tadbirkor.js", "TadbirkorGame", "Tadbirkor", "3D kafe: bo'sh xonadan to'la zalgacha", "18,74,82"],
 taksi:["taksi.js", "TaksiGame", "Taksi", "Toshkent shahri va 5 kunlik ish haftasi", "24,56,98"],
 ypx:["ypx.js", "YpxGame", "YPX", "3D shahar va 5 kunlik smena", "24,56,98"],
};
/** har bir fayl sahifada bir marta yuklanadi; uzilib qolsa yana ikki marta urinib ko'riladi */
const FAYL = {}, yukla = f => FAYL[f] || (FAYL[f] = (async () => { for(let k = 0; ; k++) try { return await new Promise((ok, no) => { const s = document.createElement("script"); s.src = f; delete window.__THREE__; /* har o'yinda o'z three.js nusxasi bor: konsolda bejiz ogohlantirmasin */ s.onload = ok; s.onerror = () => { s.remove(); no(new Error(f)); }; document.head.appendChild(s); }); } catch(e){ if(k > 1) throw e; await new Promise(r => setTimeout(r, 900 + k * 2600)); } })().catch(e => { delete FAYL[f]; throw e; }));
/** kasb ikki soniya oldinda tursa, uning o'yini va hamma o'yinlarga kerak odamlar fayli oldindan yuklanadi (trafik tejalayotgan bo'lsa, yo'q) */
let ODD = 0, OLDIN = null;
function oldindan(id){
 clearTimeout(ODD); const c = navigator.connection; if(!UCH3D[id] || (c && (c.saveData || /2g/.test(c.effectiveType || "")))) return;
 ODD = setTimeout(() => { if(OLDIN || S.scr !== "home" || document.hidden) return; OLDIN = yukla(UCH3D[id][0]).then(() => {
  const Y = window.ShYuk || (window.ShYuk = {}), F = window.ShFayl || (window.ShFayl = {}), n = "shahar-odam"; if(F[n] || Y[n]) return Y[n];
  return (Y[n] = yukla(n + ".js").then(() => { F[n] = 1; }, e => { delete Y[n]; throw e; })); }).catch(() => {}).finally(() => { OLDIN = null; }); }, 2000);
}
// counted at mynextjob.goatcounter.com as events (only the game's name, nothing about the player); without the counter nothing happens
const gc = (path, title) => { try { const g = window.goatcounter; if(g && g.count) g.count({ path, title, event: true }); } catch(e){} };
/** brauzer 3D chiza oladimi (WebGL 2)? Bo'lmasa o'yin yuklanish oynasida qotib qolardi */
let CHIZ = null; const chizadi = () => { if(CHIZ === null) try { const g = document.createElement("canvas").getContext("webgl2"), x = g && g.getExtension("WEBGL_lose_context"); CHIZ = !!g; if(x) x.loseContext(); } catch(e){ CHIZ = false; } return CHIZ; };
function launch3D(id){
 const [file, name, title, what, bg] = UCH3D[id], html = document.documentElement; clearTimeout(ODD); const nm = LI ? TL(BY[id], "n") : title;
 const xabar = t => { const o = app.querySelector(".box.o3d"); if(o) o.remove(); const m = document.createElement("p"); m.className = "box o3d"; m.setAttribute("role", "alert"); m.textContent = t; app.prepend(m); top(); };
 if(!chizadi()) return xabar(L("Bu brauzer 3D grafikani ko'rsata olmayapti, shuning uchun o'yin ochilmaydi. Sahifani Chrome, Safari yoki Edge'ning yangi versiyasida oching. Kompyuterda brauzer sozlamalaridagi «apparat tezlashtirish» yoqilganini tekshiring.", "Этот браузер не может показать 3D-графику, поэтому игра не откроется. Откройте страницу в новой версии Chrome, Safari или Edge. На компьютере проверьте, включено ли в настройках браузера «аппаратное ускорение».", "This browser can't show 3D graphics, so the game won't open. Use a recent version of Chrome, Safari or Edge. On a computer, check that hardware acceleration is turned on in the browser settings."));
 const go = () => { gc("oyin-ochildi/" + id, title + ": o'yin ochildi"); html.style.overflow = "hidden"; window[name].start(document.body, { onExit: () => { html.style.overflow = ""; try { LI = Math.max(0, LANGS.findIndex(l => l[0] === localStorage.getItem(LKEY))); } catch(e){} /* til o'yin ichida almashgan bo'lishi mumkin */ S = {scr:"home"}; head(); render(); top(); }, onFinish: r => { gc("oyin-tugadi/" + id, title + ": oxirigacha o'ynaldi"); const b = G.best[id]; if(!b || r.score > b.sc){ G.best[id] = {sc: r.score, st: r.stars}; saveG(); } } }); };
 if(window[name]) return go(); if(document.querySelector(".mnj-yuk")) return;
 const ld = document.createElement("div"); ld.className = "mnj-yuk"; ld.setAttribute("role", "status"); ld.style.background = `rgba(${bg},.94)`;
 ld.innerHTML = `<div><b>${L(title + " rejimi yuklanmoqda", "Загружается: " + nm, "Loading: " + nm)}</b><span>${LI ? TL(BY[id], "what") : what}</span><i><u></u></i></div>`; document.body.appendChild(ld);
 yukla(file).then(() => { ld.remove(); go(); }, () => { ld.remove(); xabar(L(title + " rejimini yuklab bo'lmadi. Internetni tekshirib, yana bosing.", "Не удалось загрузить: " + nm + ". Проверьте интернет и нажмите ещё раз.", "Could not load: " + nm + ". Check your internet connection and press again.")); });
}
/** sarlavha tanlangan tilda va til tugmalari */
function head(){
 const nav = document.querySelector(".tnav"), set = (q, t) => { const b = nav && nav.querySelector(q); if(b) b.textContent = t; }; document.documentElement.lang = LANGS[LI][0];
 set("[data-a=home]", L("Kasblar", "Профессии", "Professions")); set("[data-a=prof]", L("Kasbiy profilim", "Мой профиль", "My profile")); set("#toPlat", L("Platformaga qaytish", "На платформу", "Back to the platform"));
 const lo = document.querySelector(".logo"), lg = document.getElementById("lgs"); if(lo) lo.setAttribute("aria-label", "MyNextJob: " + L("bosh sahifa", "главная страница", "home page"));
 if(lg) lg.innerHTML = LANGS.map((l, i) => `<button data-a="lang" data-v="${i}" lang="${l[0]}" aria-pressed="${i === LI}" aria-label="${l[1]}">${l[0].toUpperCase()}</button>`).join("");
}
function setLang(i){ LI = i; try { localStorage.setItem(LKEY, LANGS[i][0]); localStorage.setItem(LASK, "1"); } catch(e){} head(); render(); }
/** sayt birinchi marta ochilganda til so'raladi (bir marta, har bir qurilmada); keyin tanlangan ish davom etadi. Bilga'dan til tanlab kelgan odamdan so'ralmaydi */
function askLang(then){
 let asked = false; try { asked = !!localStorage.getItem(LASK) || (/(^#|&)p(&|$)/.test(location.hash) && !!localStorage.getItem(LKEY)); } catch(e){}
 if(asked) return then();
 const el = document.createElement("div"), html = document.documentElement, mine = (navigator.languages || [navigator.language || ""]).map(x => LANGS.findIndex(l => l[0] === String(x).slice(0, 2))).find(i => i >= 0);
 el.className = "lgq"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", "Tilni tanlang. Выберите язык. Choose your language."); el.setAttribute("translate", "no");
 const lo = document.querySelector(".logo svg");
 el.innerHTML = `<div class="lgq-in">${lo ? lo.outerHTML : ""}<h2>MyNextJob</h2><p><span lang="uz">Tilni tanlang</span><br><span lang="ru">Выберите язык</span><br><span lang="en">Choose your language</span></p><div class="lgq-b">${LANGS.map((l, i) => `<button data-i="${i}" lang="${l[0]}"><b>${l[1]}</b><small>${["O'zbek tilida o'ynash", "Играть на русском", "Play in English"][i]}</small></button>`).join("")}</div></div>`;
 document.body.appendChild(el); html.style.overflow = "hidden"; const bs = [...el.querySelectorAll("button")]; bs[mine ?? LI].focus({preventScroll:true});
 el.addEventListener("keydown", e => { const k = bs.indexOf(document.activeElement), d = {ArrowRight:1, ArrowDown:1, ArrowLeft:-1, ArrowUp:-1, Tab:e.shiftKey ? -1 : 1}[e.key]; if(d){ e.preventDefault(); bs[(k + d + 3) % 3].focus(); } e.stopPropagation(); });
 el.addEventListener("click", e => { const b = e.target.closest("[data-i]"); if(!b) return; el.remove(); html.style.overflow = ""; setLang(+b.dataset.i); then(); });
}
const A = {
 lang:v => setLang(+v),
 home:() => { S = {scr:"home"}; render(); top(); },
 ring:v => { if(!RING) return; if(v === "-1" || v === "+1") RING.step(+v); else RING.to(+v); },
 pick:v => { if(UCH3D[v]) return launch3D(v); S = {scr:"brief", pid:v}; render(); top(); },
 brief:() => { S = {scr:"brief", pid:S.pid}; render(); top(); },
 start:() => startRun(),
 course:() => { S = {scr:"course", pid:S.pid, cq:[-1,-1,-1], cdone:false}; render(); top(); },
 prof:() => { S = {scr:"prof", pid:S.pid}; render(); top(); },
 flag:(v, b) => { S.fl[v] = !S.fl[v]; b.classList.toggle("on", !!S.fl[v]); b.setAttribute("aria-pressed", String(!!S.fl[v])); },
 decide:v => decide(v),
 next:() => next(),
 hint:() => { const id = S.pid; if((G.hints[id] || 0) > 0 && !S.hint){ G.hints[id]--; S.hint = true; saveG(); render(); } },
 up:v => { const i = +v; [S.rk[i - 1], S.rk[i]] = [S.rk[i], S.rk[i - 1]]; render(); const f = document.getElementById(i - 1 > 0 ? "up" + (i - 1) : "dn0"); if(f) f.focus(); },
 dn:v => { const i = +v; [S.rk[i + 1], S.rk[i]] = [S.rk[i], S.rk[i + 1]]; render(); const f = document.getElementById(i + 1 < S.rk.length - 1 ? "dn" + (i + 1) : "up" + (i + 1)); if(f) f.focus(); },
 closeNews:() => closeNews(),
 quit:() => { S.modal = {k:"quit"}; modal(); },
 quitYes:() => { const pid = S.pid; S = {scr:"brief", pid}; render(); top(); },
 close:() => { S.modal = null; modal(); },
 ans:v => { const [q, o] = v.split(".").map(Number); S.cq[q] = o; render(); const f = document.querySelector(`[data-v="${q}.${o}"]`); if(f) f.focus(); },
 check:() => {
  const p = BY[S.pid], c = p.course;
  S.cdone = true;
  const right = c.q.filter((q, i) => S.cq[i] === q[2]).length;
  if(right >= 2 && !G.cert[p.id]){ G.cert[p.id] = 1; G.hints[p.id] = (G.hints[p.id] || 0) + 2; G.pos.bil += 2; G.tr.bil += 2; }
  saveG(); render();
 },
 retry:() => { S.cq = [-1,-1,-1]; S.cdone = false; render(); top(); },
 reset:() => { S.modal = {k:"reset"}; modal(); },
 resetYes:() => { G = freshG(); G.b1000 = 1; saveG(); S = {scr:"home"}; render(); top(); }
};
document.addEventListener("click", e => {
 const b = e.target.closest("[data-a]");
 if(!b || b.disabled) return;
 const f = A[b.dataset.a];
 if(f) f(b.dataset.v, b);
});
document.addEventListener("input", e => {
 const el = e.target;
 if(el.dataset.in === "al"){
  const t = cur(), i = +el.dataset.v;
  S.al[i] = +el.value;
  document.getElementById("ao" + i).textContent = amt(t, S.al[i]);
  document.getElementById("sbar").innerHTML = sbar(t);
  document.getElementById("asum").innerHTML = asum(t);
 } else if(el.dataset.in === "ci"){
  S.ci = el.value;
  const b = document.getElementById("cbtn"); if(b) b.disabled = !el.value.trim();
 }
});
document.addEventListener("keydown", e => {
 if(e.key === "Enter" && e.target.id === "cin" && S.ci.trim()){ e.preventDefault(); decide("ca"); }
 else if(e.key === "Escape" && S.modal && S.modal.k !== "news"){ S.modal = null; modal(); }
});

window.claude?.hot?.snapshot?.(() => ({S, G}));
// opened from the Bilga platform: a link back to it, and straight into one profession (#p&kasb=id)
const deepLink = () => { const hp = new URLSearchParams(location.hash.slice(1)); if(hp.has("p") && !document.getElementById("toPlat")){ const nav = document.querySelector(".tnav"); if(nav){ const a = document.createElement("a"); a.id = "toPlat"; a.className = "tbtn"; a.href = "../index.html#/oyinlar"; nav.prepend(a); head(); } } const k = hp.get("kasb"); if(k && window.PROFS.some(p => p.id === k)){ history.replaceState(null, "", location.pathname + location.search + "#p"); A.pick(k); } };
const boot = d => { if(d && d.S && d.S.scr){ S = d.S; if(d.G) G = d.G; } head(); render(); askLang(deepLink); };
if(window.claude?.hot?.ready) window.claude.hot.ready(boot); else boot(window.claude?.hot?.data ?? {});
}
