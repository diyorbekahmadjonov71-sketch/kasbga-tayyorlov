// Uch tilli hikoyali o'yinlarda (chegarachi, hokim) tarjimasi yo'q so'z qolmaganini tekshiradi: `node test/til.mjs`. Koddagi T("…") va tr("…") lardan, ma'lumotlar faylidan (yo'lovchilar yasab ko'riladi) kerakli so'zlarni yig'adi.
import fs from "fs"; import os from "os"; import path from "path"; import { pathToFileURL } from "url";
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "til-")), load = async f => { const q = path.join(tmp, f.replace(/\.js$/, ".mjs")); fs.writeFileSync(q, fs.readFileSync("src/" + f, "utf8").replace(/^import .*$/gm, "")); return import(pathToFileURL(q).href); };
const key = s => s.replace(/[ʻʼ‘’`]/g, "'").trim();
/** the words given to T(…) and tr(…) in the code (tt, ok1, kp1, bar: the small helpers of the hokim game that call T themselves) */
function calls(src){
  const out = []; for(const m of src.matchAll(/(?<![\w.$])(?:T|tr|tt|ok1|kp1|bar)\(/g)){
    let i = m.index + m[0].length, d = 1, a = i, arg = null; // the first argument
    for(; i < src.length && d; i++){ const c = src[i]; if(c === "\"" || c === "'"){ const e = c; i++; while(src[i] !== e){ if(src[i] === "\\") i++; i++; } } else if(c === "(" || c === "[" || c === "{") d++; else if(c === ")" || c === "]" || c === "}") d--; else if(c === "," && d === 1){ arg = src.slice(a, i); break; } }
    arg = arg ?? src.slice(a, i - 1); if(/^\s*T\(/.test(arg)) continue;
    for(const q of arg.matchAll(/(===|!==|\[)?\s*"((?:[^"\\]|\\.)*)"/g)) if(!q[1] && /[A-Za-z]/.test(q[2])) out.push(q[2]);
  } return out;
}
async function check(name, { words, code, data }){
  const { default: W } = await load(words), have = new Map(), bad = []; for(const l of W.split("\n")){ if(!l.trim() || l.startsWith("//")) continue; const a = l.split("|"); if(a.length !== 3 || a.some(x => !x.trim())) bad.push(l); else if(have.has(key(a[0]))) bad.push("ikki marta: " + a[0]); else have.set(key(a[0]), a); }
  const need = new Map(), add = (s, w) => { if(s && /[A-Za-z]/.test(s) && !need.has(key(s))) need.set(key(s), w); };
  for(const f of code) for(const s of calls(fs.readFileSync("src/" + f, "utf8"))) add(s, f);
  await data(add);
  const miss = [...need].filter(([k]) => !have.has(k)), extra = [...have.keys()].filter(k => !need.has(k));
  console.log(`${name}: ${need.size} so'z kerak, ${have.size} ta bor`); if(bad.length) console.log("  QATORI XATO:\n    " + bad.join("\n    ")); if(miss.length) console.log("  TARJIMASI YO'Q:\n    " + miss.map(([k, w]) => w + ": " + k).join("\n    ")); if(extra.length) console.log("  ishlatilmaydigan bo'lishi mumkin:\n    " + extra.join("\n    "));
  return miss.length + bad.length;
}
const between = (src, a, b) => { const i = src.indexOf(a); return src.slice(i, src.indexOf(b, i)); }, strings = s => [...s.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map(m => m[1]);
let err = 0;
err += await check("Chegarachi", { words: "ctil.js", code: ["cgame.js", "chpost.js", "chuy.js"], data: async add => {
  const D = await load("cdata.js"), g = fs.readFileSync("src/cgame.js", "utf8"), p = fs.readFileSync("src/chpost.js", "utf8");
  D.OY.forEach(x => add(x, "oy")); D.RANKS.forEach(x => add(x.n, "unvon")); Object.values(D.LIVING).forEach(x => add(x.note, "uy")); Object.values(D.CHARS).forEach(c => { add(c.n, "odam"); add(c.r, "odam"); }); Object.values(D.KIND).forEach(x => add(x, "tur"));
  Object.values(D.CARDS).forEach(c => { add(c.t, "karta"); add(c.x, "karta"); add(c.src[0], "manba"); }); Object.values(D.ENDINGS).forEach(e => { add(e.t, "yakun"); add(e.d, "yakun"); }); Object.values(D.COUNTRIES).forEach(c => add(c.n, "davlat"));
  for(const l of ["kirish", "chiqish"]) D.rulesText(l).forEach(x => add(x, "qoida")); for(const x of D.REASONS){ add(x[3], "javob"); add(x[4], "javob"); add(x[5], "javob"); add(x[6].v, "viza"); } D.KID_REASONS.flat().forEach(x => add(x, "bola"));
  let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for(const site of D.POSTS) for(const lane of ["kirish", "chiqish"]) for(let i = 0; i < 4000; i++){ const t = D.makeTraveler(site, lane, new Date(2027 + i % 5, i % 12, 15), r); Object.values(t.talk).flat().forEach(x => add([].concat(x)[0], "javob")); if(t.visa){ t.visa.type.forEach(x => add(x, "viza")); add(t.visa.entries, "viza"); } add(t.why, "sabab"); if(t.db.wanted){ add(t.db.wanted.by, "baza"); add(t.db.wanted.what, "baza"); } if(t.db.mib) add(t.db.mib.what, "baza"); if(t.db.ban) add(t.db.ban.why, "baza"); if(t.minor) add(t.minor.with, "bola"); }
  for(const [a, b] of [["const MET = ", "\n"], ["const MNAME = ", "\n"], ["const DEC = ", "\n"], ["const FEAT = ", "\n"], ["const UI0 = ", "\n"], ["const HINT = ", "\n"], ["const qn = ", ";"]]) strings(between(g, a, b)).filter(x => /^[^a-z]|\s/.test(x)).forEach(x => add(x, a));
  strings(between(p, "export const SITES", "\n};")).filter(x => /[A-Z ]/.test(x)).forEach(x => add(x, "post")); for(const m of p.matchAll(/\bsign\("([^"]+)", (?:"([^"]+)"|null)/g)) add(m[2] || m[1], "yozuv"); for(const x of ["NOTHING TO DECLARE", "GOODS TO DECLARE", "Familiyasi", "Ismi", "Tug'ilgan sana", "Pasport raqami", "Bazada"]) add(x, "yozuv");
  for(const m of g.matchAll(/chips\.push\(\["([^"]+)"/g)) add(m[1], "belgi"); for(const m of g.matchAll(/label: ([^}]*)\}/g)) strings(m[1]).forEach(x => add(x, "tugma")); for(const m of g.matchAll(/\b(?:yes|no)\("([^"]+)"\)/g)) add(m[1], "hujjat"); add("Yuklanmoqda…", "boshlash");
} });
err += await check("Hokim", { words: "htil.js", code: ["game.js", "office.js", "world.js"], data: async add => {
  const D = await load("data.js"), H = await load("hot.js"), S = await load("sim.js"), rd = f => fs.readFileSync("src/" + f, "utf8"), g = rd("game.js"), sim = rd("sim.js"), each = (src, re, w) => { for(const m of src.matchAll(re)) add(m[1], w); }, first = x => Array.isArray(x) ? x[0] : x;
  D.GROUPS.forEach(x => { add(x.n, "guruh"); add(x.d, "guruh"); }); Object.values(D.CHARS).forEach(c => { add(c.n, "odam"); add(c.r, "odam"); }); Object.values(D.CARDS).forEach(c => { add(c.t, "karta"); add(c.x, "karta"); if(c.src) add(c.src[0], "manba"); if(c.q){ add(c.q.s, "savol"); c.q.o.forEach(o => add(o, "javob")); } });
  D.STAJ.forEach(x => add(x, "staj")); Object.values(D.ENDINGS).forEach(e => { add(e.t, "yakun"); add(e.d, "yakun"); });
  const hot = h => { add(first(h.t), "joy"); if(Array.isArray(h.t)) h.t.slice(1).forEach(x => typeof x === "string" && add(x, "mahalla")); if(h.who && typeof h.who === "object"){ add(h.who.n, "odam"); add(first(h.who.r), "odam"); } if(h.say) add(first(h.say), "gap"); (h.ops || []).forEach(o => { add(o[0], "qaror"); if(o[1] && o[1].jarima) add(o[1].jarima, "jarima"); }); if(h.ok) hot(h.ok); if(h.no) hot(h.no); };
  [...D.HOT, ...D.MUST, ...Object.values(D.FOLLOW), ...H.MORE, ...H.MORE_MUST, ...Object.values(H.MORE_FOLLOW), ...H.templateSpots(), ...H.mustTemplates()].forEach(hot);
  S.OY.forEach(x => add(x, "oy")); Object.values(S.ASSETS).forEach(a => { add(a.t, "jamg'arma"); add(a.d, "jamg'arma"); }); Object.values(S.GOODS).forEach(a => add(a.t, "mahsulot")); S.MAND.forEach(x => add(x[0], "xarajat")); S.AVARIYA.forEach(x => add(x, "xarajat")); S.SANCTION.forEach(x => add(x, "jazo"));
  each(sim, /msg: "([^"]+)"/g, "sim"); strings(between(sim, "export function lifeMonth", "\n}")).filter(x => /\s/.test(x) && !/^[a-z]/.test(x)).forEach(x => add(x, "oy hisobi")); each(g, /jarima: "([^"]+)"/g, "jarima");
  for(const [a, b] of [["const MET = ", "\n"], ["const FEAT = ", "\n"], ["const UI0 = ", "\n"], ["const MN = ", "\n"], ["const KIND = ", "\n"], ["const KON = ", "\n"], ["const NZ_OK = ", "\n"], ["const NZ_NO = ", "\n"], ["const VADA = ", "\n"], ["const WX_TXT = ", "\n"], ["const FAILS = ", "\n"], ["const JAMS = ", "\n  ];"], ["const tabs = ", "].map"], ['["0", "Yumshoq"', "].map"], ['["oila", "Oila bilan', "].map"], ['T(["Yan"', "]["], ['T(["Yumshoq nazorat', "]["], ["for(const [a, n] of [[\"data\"", "]])"], ["for(const [k, n] of [[\"left\"", "]])"]]) strings(between(g, a, b)).filter(x => /^[^a-z]|\s/.test(x) && !/^[a-z_]+$/.test(x)).forEach(x => add(x, a));
  strings(between(g, "const WX_TXT = ", "\n")).forEach(x => add(x, "ob-havo")); each(g, /\["([^"]*\{0\}[^"]*)"/g, "qolip"); each(g, /addFault\("([^"]+)"/g, "ayb"); each(g, /ach\.push\("([^"]+)"/g, "yutuq"); each(g, /\bt: "([^"]+)"/g, "matn"); each(g, /label: "([^"]+)"/g, "tugma"); each(g, /ops = d\.ok \? \[\["([^"]+)"/g, "nazorat"); for(const m of between(g, "const ops = d.ok", "return { id").matchAll(/\[(?:again \? )?"([^"]{12,})"(?: : "([^"]+)")?/g)){ add(m[1], "nazorat"); add(m[2], "nazorat"); } add("Yo'lda", "probka"); add("tartib buzilishi", "ayb");
  strings(between(rd("office.js"), "export const DOC_KIND", "\n};")).filter(x => /^[A-Z]/.test(x)).forEach(x => add(x, "hujjat")); add("BOG'ISTON 24", "televizor");
  each(rd("world.js"), /\bname: "([^"]+)"/g, "joy"); each(rd("map.js"), /\b(?:n|name): "([^"]+)"/g, "joy"); add("{0} mahallasi", "joy");
  for(const f of fs.readdirSync("story").filter(x => x.endsWith(".ink"))){ const s = fs.readFileSync("story/" + f, "utf8"); each(s, /~\s*(?:tolov|majburiyat)\("([^"]+)"/g, f); each(s, /crowd:\w+:\w+:\d+:([^"]+)"/g, f); }
} });
fs.rmSync(tmp, { recursive: true }); process.exit(err ? 1 : 0);
