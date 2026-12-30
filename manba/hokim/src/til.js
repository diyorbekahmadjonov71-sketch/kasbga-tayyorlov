// Uch til (o'zbekcha, ruscha, inglizcha) hikoyali o'yinlar uchun: chegarachi va hokim. Ikki manba bor:
// 1) hikoya matnlari: ink ichida §kalit¦o'zgaruvchi=qiymat belgisi turadi (til.cjs qo'yadi), matnning o'zi build/*til.json da; tx(belgi) tanlangan tildagi matnni beradi;
// 2) interfeys so'zlari: «o'zbekcha|ruscha|inglizcha» qatorlari (ctil.js, htil.js). T("o'zbekcha", qiymat...) tanlangan tildagisini beradi.
// Til Bilga va boshqa o'yinlar bilan bitta kalitda turadi: localStorage "bilga-lang".
export const LANGS = ["uz", "ru", "en"], LKEY = "bilga-lang";
const PL = { // which form goes with a number
  1: n => { const a = Math.abs(n) % 100, b = a % 10; return n % 1 ? 1 : a > 10 && a < 20 ? 2 : b === 1 ? 0 : b > 1 && b < 5 ? 1 : 2; },
  2: n => Math.abs(n) === 1 ? 0 : 1
};
const key = s => s.replace(/[ʻʼ‘’`]/g, "'"); // the build turns ' into ʻ and ʼ: the words are found with either
export function createTil({ texts = {}, words = "", lang } = {}){
  let li = 0; try { li = Math.max(0, LANGS.indexOf(localStorage.getItem(LKEY))); } catch(e){}
  if(lang) li = Math.max(0, LANGS.indexOf(lang));
  const map = new Map(), miss = new Set(); let back = null;
  for(const ln of words.split("\n")){ if(ln.startsWith("//")) continue; const a = ln.split("|"); if(a.length === 3) map.set(key(a[0].trim()), [a[0].trim(), a[1].trim(), a[2].trim().replace(/[ʻʼ']/g, "’")]); }
  /** a word or sentence of the interface; {0} is a value, {0#книга;книги;книг} the form for the number, {f#сдала;сдал} the form for a woman or a man (the last argument { f: true } is a woman) */
  function T(uz, ...v){
    const o = v.length && v[v.length - 1] && typeof v[v.length - 1] === "object" ? v.pop() : null;
    let s = uz; if(li && uz){ const r = map.get(key(uz)); if(r) s = r[li]; else miss.add(uz); }
    if(li && s.includes("{f#")) s = s.replace(/\{f#([^{};]*);([^{}]*)\}/g, (m, a, b) => o && o.f ? a : b);
    return v.length ? s.replace(/\{(\d)(?:#([^{}]*))?\}/g, (m, i, f) => f ? (li ? f.split(";")[PL[li](+v[i])] : f.split(";")[0]) : v[i]) : s;
  }
  // ---------- texts of the story ----------
  function cond(c, v){
    c = c.trim(); let m;
    if((m = /^not\s+(.+)$/.exec(c))) return !cond(m[1], v);
    if((m = /^(\w+)\s*(==|!=|>=|<=|>|<)\s*(.+)$/.exec(c))){
      const a = v[m[1]], q = m[3].trim(), b = q[0] === "\"" ? q.slice(1, -1) : q in v ? v[q] : q, x = parseFloat(a), y = parseFloat(b);
      return m[2] === "==" ? String(a) === String(b) : m[2] === "!=" ? String(a) !== String(b) : m[2] === ">=" ? x >= y : m[2] === "<=" ? x <= y : m[2] === ">" ? x > y : x < y;
    }
    const a = v[c]; return !(a === undefined || a === "" || a === "false" || a === "0");
  }
  function fill(s, v){
    let out = "";
    for(let i = 0; i < s.length; i++){
      if(s[i] !== "{"){ out += s[i]; continue; }
      let d = 1, j = i + 1, colon = -1; const bars = [];
      for(; j < s.length && d; j++){ const c = s[j]; if(c === "{") d++; else if(c === "}") d--; else if(d === 1 && c === ":" && colon < 0) colon = j; else if(d === 1 && c === "|") bars.push(j); }
      const end = j - 1;
      if(colon < 0) out += v[s.slice(i + 1, end).trim()] ?? "";
      else if(cond(s.slice(i + 1, colon), v)) out += fill(s.slice(colon + 1, bars[0] ?? end), v);
      else if(bars.length) out += fill(s.slice(bars[0] + 1, end), v);
      i = end;
    }
    return out;
  }
  /** §key¦name=value -> the text in the chosen language; other text stays as it is */
  function tx(raw){
    const s = String(raw ?? "").trim();
    if(s[0] !== "§"){ // a saved game from before the languages keeps the Uzbek sentence itself
      if(!li || !s) return s; back = back || new Map(Object.values(texts).map(r => [r[0], r])); const r = back.get(s); return r && !r[li].includes("{") ? r[li] : s;
    }
    const [id, ...p] = s.slice(1).split("¦"), r = texts[id]; if(!r) return "";
    const v = {}; for(const q of p){ const i = q.indexOf("="); v[q.slice(0, i)] = q.slice(i + 1).trim(); }
    return fill(r[li], v).replace(/ {2,}/g, " ").trim();
  }
  const loc = () => li === 2 ? "en-US" : "ru-RU";
  return {
    T, tx, miss, map, /** is this one of the words of the list? */ has: s => map.has(key(s)), get li(){ return li; }, get lang(){ return LANGS[li]; },
    set li(n){ li = n; try { localStorage.setItem(LKEY, LANGS[n]); } catch(e){} },
    /** numbers: 1 234,5 in Uzbek and Russian, 1,234.5 in English */
    f1: n => (Math.round(n * 10) / 10).toLocaleString(loc()), fmt: n => Math.round(n).toLocaleString(loc())
  };
}
