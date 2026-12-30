// Ink hikoyalarining uch tili. Hikoya o'zbekcha yoziladi (cstory/*.ink, story/*.ink), ruscha va inglizchasi shu papkadagi til/*.txt da:
// har bir matn uch qator (o'zbekcha, ruscha, inglizcha), orasida bo'sh qator. O'zbekcha qator ink'dagi matn bilan aynan bir xil bo'ladi.
// Yig'ishda ink ichidagi matn o'rniga belgi (§kalit¦o'zgaruvchi=qiymat) qo'yiladi, matnlarning o'zi build/<nom>til.json ga tushadi: o'yin tilni ochilganda tanlaydi (src/til.js).
const fs = require("fs"), path = require("path");
const hash = (s) => { let h = 0x811c9dc5, g = 0x1b873593; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); h = Math.imul(h ^ c, 0x01000193) >>> 0; g = Math.imul(g ^ c, 0x85ebca6b) >>> 0; } return h.toString(36) + (g % 1296).toString(36); };

/** one line of ink -> its texts: [{ kind, text, from, to }] (places in the line) */
function texts(line) {
  const out = [], s = line, t = s.trim();
  if (!t || /^(\/\/|EXTERNAL|VAR|CONST|INCLUDE|==|=\s|~|->|\}|(?:- *)+(?:->|~))/.test(t)) return out;
  let i = s.length - s.trimStart().length, end = s.length;
  const tag = s.search(/\s#\w/); const body = tag < 0 ? end : tag;
  // tags: only the title is shown to the player
  if (tag >= 0) { const m = /#title:([^#]*)/.exec(s); if (m && m[1].trim()) { const a = m.index + 7; out.push({ kind: "title", text: m[1].trim(), from: a, to: a + m[1].trimEnd().length }); } }
  const ch = /^\s*[+*]+\s*(?:\([\w]+\)\s*)?(?:\{[^{}]*\}\s*)*\[/.exec(s);
  if (ch) { const a = ch[0].length, b = s.indexOf("]", a); out.push({ kind: "choice", text: s.slice(a, b).trim(), from: a, to: b }); return out; }
  if (/^\s*[+*]/.test(s)) throw new Error("tanlov [ ] ichida yozilsin: " + t);
  let m = /^\s*-\s*(?:else|[^«"A-ZА-Я{][^:"]*?|\w+ *(?:==|>|<|>=|<=)[^:]*):\s*/.exec(s); // branch of a block
  if (m && !/^\s*-\s*[A-ZА-Я«{]/.test(s)) i = m[0].length; else { m = /^\s*(?:-\s*)+(?:\(\w+\)\s*)?/.exec(s); if (m) i = m[0].length; }
  let txt = s.slice(i, body); const dv = /\s*->\s*[\w.]+\s*$/.exec(txt); if (dv) txt = txt.slice(0, dv.index);
  if (!txt.trim()) return out;
  if (/^\{[^|}]*->/.test(txt.trim())) return out;              // { cond: -> knot }
  if (/^\{\s*[^{}|]*:?\s*$/.test(txt.trim())) return out;      // a block opens
  out.push({ kind: "text", text: txt.trim(), from: i, to: i + txt.trimEnd().length }); return out;
}
/** variables used in the conditions and places of a text */
function vars(...all) {
  const set = new Set(), walk = (s) => { for (let i = 0; i < s.length; i++) if (s[i] === "{") { let d = 1, j = i + 1; while (j < s.length && d) { if (s[j] === "{") d++; if (s[j] === "}") d--; j++; } const inner = s.slice(i + 1, j - 1); let k = 0, dd = 0; for (; k < inner.length; k++) { if (inner[k] === "{") dd++; if (inner[k] === "}") dd--; if (inner[k] === ":" && !dd) break; } const cond = inner.slice(0, k); for (const w of cond.replace(/"[^"]*"/g, "").matchAll(/[a-z_]\w*/gi)) if (!["not", "and", "or", "true", "false"].includes(w[0])) set.add(w[0]); if (k < inner.length) walk(inner.slice(k + 1)); i = j - 1; } };
  all.forEach(walk); return [...set];
}
/** til/*.txt -> Map(uzbek -> [ru, en]) */
function table(dir) {
  const map = new Map(); if (!fs.existsSync(dir)) return map;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".txt")).sort()) for (const [n, b] of fs.readFileSync(path.join(dir, f), "utf8").split(/\n\s*\n/).entries()) {
    const l = b.split("\n").map((x) => x.trim()).filter((x) => x && !x.startsWith("# ")); if (!l.length) continue;
    if (l.length !== 3) throw new Error(`${dir}/${f}, ${n + 1}-blok: uch qator bo'lishi kerak (o'zbekcha, ruscha, inglizcha), ${l.length} ta bor: ${l[0]}`); map.set(l[0], [l[1], l[2]]);
  } return map;
}
/** the source of a story with marks in the place of its texts, and the texts; fix: the apostrophes of the texts */
function marked(src, tb, fix) {
  const T = {}, miss = [], used = new Set(); let knot = "";
  const lines = src.split("\n").map((ln) => {
    const k = /^\s*===\s*(\w+)/.exec(ln); if (k) knot = k[1]; const c = ln.search(/(^|\s)\/\/(?!\/)/); if (c === 0) return ln;
    for (const p of texts(ln).sort((a, b) => b.from - a.from)) {
      const tr = tb.get(p.text); if (!tr) { miss.push(knot + ": " + p.text); continue; } used.add(p.text);
      const id = hash(p.text), v = vars(p.text, ...tr); if (T[id] && T[id][0] !== fix(p.text, 0)) throw new Error("ikki matn bitta kalitda: " + p.text); T[id] = [p.text, ...tr].map((x, i) => fix(x, i));
      if (p.kind === "title" && v.length) throw new Error("sarlavhada o'zgaruvchi bo'lmaydi: " + p.text);
      ln = ln.slice(0, p.from) + "§" + id + v.map((x) => `¦${x}={${x}}`).join("") + ln.slice(p.to);
    } return ln;
  });
  return { src: lines.join("\n"), T, miss, extra: [...tb.keys()].filter((x) => !used.has(x)) };
}
module.exports = { texts, vars, table, marked, hash };

if (require.main === module) { // node til.cjs cstory 10_termiz.ink : the texts of a file, in order; ✓ = translated
  const [, , dir, only] = process.argv, tb = table(path.join(dir, "til")); let k = "", n = 0;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".ink") && (!only || x === only)).sort()) for (const ln of fs.readFileSync(path.join(dir, f), "utf8").split("\n")) { const m = /^\s*===\s*(\w+)/.exec(ln); if (m) { k = m[1]; console.log("=== " + k); } const w = /#who:(\w+)/.exec(ln); for (const p of texts(ln)) { n++; console.log((p.kind === "title" ? "T " : p.kind === "choice" ? "+ " : w ? w[1] + ": " : "· ") + p.text + (tb.has(p.text) ? "  ✓" : "")); } }
  console.error(n + " ta matn");
}
