// Uch tilli hikoyali o'yinlarda (chegarachi, hokim) tarjimasi yo'q so'z qolmaganini tekshiradi: `node test/til.mjs`. Koddagi T("…") va tr("…") lardan, ma'lumotlar faylidan (yo'lovchilar yasab ko'riladi) kerakli so'zlarni yig'adi.
import fs from "fs"; import os from "os"; import path from "path"; import { pathToFileURL } from "url";
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "til-")), load = async f => { const q = path.join(tmp, f.replace(/\.js$/, ".mjs")); fs.writeFileSync(q, fs.readFileSync("src/" + f, "utf8").replace(/^import .*$/gm, "")); return import(pathToFileURL(q).href); };
const key = s => s.replace(/[ʻʼ‘’`]/g, "'").trim();
/** the words given to T(…) and tr(…) in the code */
function calls(src){
  const out = []; for(const m of src.matchAll(/(?<![\w.$])(?:T|tr)\(/g)){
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
fs.rmSync(tmp, { recursive: true }); process.exit(err ? 1 : 0);
