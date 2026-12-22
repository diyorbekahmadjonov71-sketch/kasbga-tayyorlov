// The page is written in Uzbek; a watcher swaps every text, label, placeholder, toast and dialog into the chosen language.
// Exact texts come from a dictionary; texts with numbers or names inside come from patterns: {0} is text, {1#} a number,
// {1#|form|form|form} picks the plural form (Russian has three, English two).
const LANGS = [["uz", "O\u0027zbekcha", "UZ"], ["ru", "Русский", "RU"], ["en", "English", "EN"]];
let LANG = "uz"; try { const l = localStorage.getItem("bilga-lang"); if (LANGS.some(x => x[0] === l)) LANG = l; } catch (e) {}
const TRX = { ru: new Map(), en: new Map() }, TRP = [];
const rxEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
for (const [k, ru, en] of I18N_ROWS) {
 if (!/\{\d+#?\}/.test(k)) { if (ru !== "=") TRX.ru.set(k, ru); if (en !== "=") TRX.en.set(k, en); continue; }
 const labels = [], lit = k.replace(/\{\d+#?\}/g, "");
 if (/\{\d+\}/.test(k) && lit.replace(/[\s.,:;«»()%\-–—]/g, "").length < 4) continue;   // too generic to match safely
 const src = k.split(/(\{\d+#?\})/).map(p => { const m = /^\{(\d+#?)\}$/.exec(p); if (!m) return rxEsc(p); labels.push(m[1]); return m[1].endsWith("#") ? "([-−]?\\d(?:[\\d  .,:]*\\d)?)" : "(.+?)"; }).join("");
 TRP.push({ re: new RegExp("^" + src + "$"), labels, ru, en, w: lit.length });
}
TRP.sort((a, b) => b.w - a.w);
const plural = (lang, v, forms) => { const n = Number(String(v).replace(/[\s  ]/g, "").replace(",", ".").replace("−", "-"));
 if (lang === "en") return forms[Math.abs(n) === 1 ? 0 : 1] || forms[forms.length - 1];
 if (!Number.isInteger(n)) return forms[1]; const a = Math.abs(n) % 100, b = a % 10;
 return a > 10 && a < 20 ? forms[2] : b === 1 ? forms[0] : b >= 2 && b <= 4 ? forms[1] : forms[2]; };
const TCACHE = new Map();
const trText = (s, lang, depth) => {
 if (lang === "uz" || !s) return s;
 const key = lang + "\u0000" + s; if (TCACHE.has(key)) return TCACHE.get(key);
 let out = TRX[lang].get(s);
 if (out === undefined && (depth || 0) < 2 && /[A-Za-zʻʼ]/.test(s)) for (const p of TRP) {
  const m = p.re.exec(s); if (!m) continue; const val = {}; p.labels.forEach((l, i) => { val[l] = l.endsWith("#") ? m[i + 1] : trText(m[i + 1], lang, (depth || 0) + 1); });
  const tpl = p[lang]; if (tpl === "=") break;
  out = tpl.replace(/\{(\d+#?)((?:\|[^{}|]*)*)\}/g, (all, l, forms) => forms ? plural(lang, val[l], forms.slice(1).split("|")) : (val[l] ?? all)); break; }
 if (out === undefined && (depth || 0) < 1 && /(, |\. )/.test(s)) {   // lists like "Bank ishi, IT va maʼlumotlar, Toshkent shahri"
  const parts = s.split(/(, |\. )/), res = []; let changed = false;
  for (let i = 0; i < parts.length; i += 2) {   // longest run first: some names contain a comma themselves
   let done = false;
   for (let j = parts.length - 1; j >= i && !done; j -= 2) { const seg = parts.slice(i, j + 1).join(""), y = j > i ? TRX[lang].get(seg) : trText(seg, lang, 1);
    if (y !== undefined && (j === i || y !== seg)) { if (y !== seg) changed = true; res.push(y); if (j + 1 < parts.length) res.push(parts[j + 1]); i = j; done = true; } }
   if (!done) { res.push(parts[i]); if (i + 1 < parts.length) res.push(parts[i + 1]); } }
  if (changed) out = res.join(""); }
 if (out === undefined) out = s;
 if (TCACHE.size > 20000) TCACHE.clear(); TCACHE.set(key, out); return out; };
const T = s => trText(String(s ?? ""), LANG);
// ---------- applying it to the page ----------
const ORIG = new WeakMap(), ATTRS = ["placeholder", "aria-label", "title"];
const skipEl = el => !el || el.closest("script,style,textarea,[translate=no],.notr");
const trTextNode = n => { const p = n.parentElement; if (skipEl(p)) return;
 if (!ORIG.has(n) || n.nodeValue !== ORIG.get(n).out) ORIG.set(n, { src: n.nodeValue, out: null });
 const o = ORIG.get(n), raw = o.src, core = raw.replace(/\s+/g, " ").trim(); if (!core) return;
 let t = trText(core, LANG); if (t === core && p.tagName === "TITLE" && / ?: Bilga$/.test(core)) t = trText(core.replace(/: Bilga$/, ""), LANG) + ": Bilga";
 const ws = /^(\s*)[\s\S]*?(\s*)$/.exec(raw), next = t === core ? raw : ws[1] + t + ws[2];
 o.out = next; if (n.nodeValue !== next) n.nodeValue = next; };
const trAttrs = el => { if (skipEl(el)) return; for (const a of ATTRS) { if (!el.hasAttribute(a)) continue; const store = "data-o-" + a; let src = el.getAttribute(store);
 const cur = el.getAttribute(a); if (src == null || !(cur === src || LANGS.some(([l]) => trText(src.replace(/\s+/g, " ").trim(), l) === cur))) { src = cur; el.setAttribute(store, src); }
 const t = trText(src.replace(/\s+/g, " ").trim(), LANG); if (cur !== t) el.setAttribute(a, t); } };
const trTree = root => { if (!root) return; if (root.nodeType === 3) return trTextNode(root); if (root.nodeType !== 1 || skipEl(root)) return;
 trAttrs(root); root.querySelectorAll("[placeholder],[aria-label],[title]").forEach(trAttrs);
 const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) trTextNode(n); };
let trBusy = false;
const trObs = new MutationObserver(ms => { if (trBusy) return; trBusy = true;
 try { for (const m of ms) { if (m.type === "characterData") trTextNode(m.target); else if (m.type === "attributes") trAttrs(m.target); else m.addedNodes.forEach(trTree); } } finally { trBusy = false; } });
const trStart = () => { trObs.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS }); };
// dialogs come from code, not from the page
const nativeConfirm = window.confirm.bind(window); window.confirm = m => nativeConfirm(T(m));
// ---------- the switcher at the top right ----------
const langMenu = () => { const cur = LANGS.find(l => l[0] === LANG);
 return `<button class="lgb" type="button" data-lang-open aria-haspopup="true" aria-expanded="false" aria-label="Til, язык, language"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 2.6 15.4 0 18M12 3c-2.6 2.6-2.6 15.4 0 18"/></svg><span class="lgl">${cur[1]}</span><span class="lgs">${cur[2]}</span></button>
 <ul class="lgm" role="menu" hidden>${LANGS.map(([k, n]) => `<li role="none"><button type="button" role="menuitemradio" aria-checked="${k === LANG}" data-lang="${k}" lang="${k}">${n}</button></li>`).join("")}</ul>`; };
const setLang = k => { if (k === LANG) return; LANG = k; try { localStorage.setItem("bilga-lang", k); } catch (e) {}
 document.documentElement.lang = k; document.getElementById("lang").innerHTML = langMenu();
 trBusy = true; try { trTree(document.documentElement); } finally { trBusy = false; } refresh(); };
(() => { const box = document.createElement("div"); box.className = "lang"; box.id = "lang"; box.setAttribute("translate", "no"); box.innerHTML = langMenu();
 const who = document.getElementById("who"); who.parentNode.insertBefore(box, who);
 box.addEventListener("click", e => { const o = e.target.closest("[data-lang-open]"), b = e.target.closest("[data-lang]"), m = box.querySelector(".lgm");
  if (o) { const show = m.hidden; m.hidden = !show; o.setAttribute("aria-expanded", show); if (show) { const c = m.querySelector("[aria-checked=true]"); if (c) c.focus(); } return; }
  if (b) { m.hidden = true; setLang(b.dataset.lang); box.querySelector("[data-lang-open]").focus(); } });
 document.addEventListener("click", e => { if (!box.contains(e.target)) { const m = box.querySelector(".lgm"); if (m && !m.hidden) { m.hidden = true; box.querySelector("[data-lang-open]").setAttribute("aria-expanded", "false"); } } });
 box.addEventListener("keydown", e => { if (e.key === "Escape") { const m = box.querySelector(".lgm"); m.hidden = true; box.querySelector("[data-lang-open]").focus(); } });
 document.documentElement.lang = LANG; trBusy = true; try { trTree(document.documentElement); } finally { trBusy = false; } trStart(); })();
