// Uch tilli o'yin interfeysida tarjimasi yo'q so'z qolmaganini tekshiradi: node build.mjs dan keyin `node test/til.mjs`.
import fs from "fs";
const src = f => fs.readFileSync("build/src/" + f + ".js", "utf8"), words = (await import("../build/src/vtil.js")).default;
const keys = new Set(words.split("\n").map(l => l.split("|")).filter(a => a.length === 3).map(a => a[0].trim())), need = new Map(), add = (k, where) => { if(k && !need.has(k)) need.set(k, where); };
const V = await import("../build/src/vdata.js"), S = await import("../build/src/vsim.js");
S.OY.forEach(x => add(x, "oy")); V.GROUPS.forEach(g => { add(g.n, "guruh"); add(g.d, "guruh"); }); V.STAJ.forEach(x => add(x, "staj"));
Object.values(V.CHARS).forEach(c => { add(c.n, "odam"); add(c.r, "odam"); }); Object.values(V.CARDS).forEach(c => { add(c.t, "karta"); add(c.x, "karta"); add(c.src[0], "manba"); });
Object.values(V.KIND).forEach(x => add(x, "tur")); Object.values(V.ENDINGS).forEach(e => { add(e.t, "yakun"); add(e.d, "yakun"); });
for(const f of ["vgame", "ministry", "office", "trip"]){
  const s = src(f);
  for(const m of s.matchAll(/\bT\("((?:[^"\\]|\\.)*)"[,)]/g)) add(m[1], f);
  for(const m of s.matchAll(/\bT\([^"`]*? \? "((?:[^"\\]|\\.)*)" : "((?:[^"\\]|\\.)*)"/g)){ add(m[1], f); add(m[2], f); }
}
const g = src("vgame"); for(const m of g.matchAll(/chips\.push\(\["([^"]+)"/g)) add(m[1], "vgame"); for(const m of g.matchAll(/label: [^"}]*"([^"]+)"(?: : "([^"]+)")?/g)){ add(m[1], "vgame"); add(m[2], "vgame"); }
for(const n of ["const MN =", "const CYCLE_TXT =", "const FEAT =", "const meterDefs ="]){ const i = g.indexOf(n); for(const m of g.slice(i, g.indexOf("\n", i)).matchAll(/"([^"]+)"/g)) if(!/^[a-z]+$/.test(m[1])) add(m[1], n); }
for(const m of src("ministry").matchAll(/^  \w+: \{ n: "([^"]+)"(?:, short: "([^"]+)")?/gm)) add(m[2] || m[1], "xona");
for(const m of src("trip").matchAll(/\{ n: "([^"]+)", city: "([^"]+)"/g)){ add(m[1], "viloyat"); add(m[2], "shahar"); }
{ const s = src("ministry"); for(const n of ["const PAY =", "const reg =", "const PT =", "const rows =", "const bars =", "[\"Vazirliklar so"]){ const i = s.indexOf(n); if(i < 0) continue; const line = s.slice(i, s.indexOf("\n", i)); for(const m of line.matchAll(/(?:^|\[|, )"([A-Z][^"#]{2,})"/g)) add(m[1], "ekran"); } }
const ink = fs.readFileSync("build/vstory.ink", "utf8"); for(const m of ink.matchAll(/(?:xarajat|daromad|bir|tushum|qarz)\("([^"]*)"/g)) add(m[1], "hikoya");
const miss = [...need].filter(([k]) => !keys.has(k)), extra = [...keys].filter(k => !need.has(k));
console.log(need.size, "so'z kerak,", keys.size, "ta bor"); if(miss.length) console.log("TARJIMASI YO'Q:\n  " + miss.map(([k, w]) => w + ": " + k).join("\n  ")); if(extra.length) console.log("ishlatilmaydigan bo'lishi mumkin:\n  " + extra.join("\n  "));
process.exit(miss.length ? 1 : 0);
