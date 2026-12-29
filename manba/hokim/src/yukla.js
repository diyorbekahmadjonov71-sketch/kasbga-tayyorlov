// O'yin fayllarini yuklash (hamma 3D o'yinlar va menyu uchun umumiy): har bir fayl sahifada bir marta yuklanadi, keraklilari birdaniga so'raladi,
// uzilib qolsa yana urinib ko'riladi, foizi esa fayllar hajmiga qarab chiqadi. Tayyor fayllar window.ShFayl da, kutilayotganlari window.ShYuk da turadi.
const READY = () => window.ShFayl || (window.ShFayl = {}), WAIT = () => window.ShYuk || (window.ShYuk = {});
/** what the files weigh on the way, KB (approximate, only for the loading bar) */
const KB = { "shahar-odam": 960, "shahar-uy": 930, "shahar-patrul": 890, "shahar-rasm-k1": 870, "shahar-xarita": 800, "shahar-mashina": 640, "shahar-mashina2": 570, "shahar-rasm-k2": 520, "shahar-rasm-s": 460, "shahar-rasm": 460, "shahar-obida": 60, "oqituvchi-odam": 880, "shifokor-odam": 790, "talim-xona": 700, "kafe-xona": 550, "kafe-odam": 540, "sud-xona": 520, "kiyim-odam": 520, "soliq-xona": 460, "savdo-odam": 450, "bank-xona": 440, "oqituvchi-xona": 440, "sud-odam": 420, "shifokor-mahalla": 410, "dokon-xona": 400, "shifokor-xona": 370, "oqituvchi-hovli": 350, "idora-odam": 320, "talim-bogcha": 190, "kasb-odam": 150, "talim-odam": 140, "sex-xona": 110 };
const nap = (ms) => new Promise((r) => setTimeout(r, ms)), now = () => performance.now();

const once = (url) => new Promise((res, rej) => { const s = document.createElement("script"); s.src = url; s.onload = res; s.onerror = () => { s.remove(); rej(new Error(url.split("/").pop())); }; document.head.appendChild(s); });
/** one file by its name without ".js"; whoever asks again gets the same promise */
export function fayl(base, name) {
  const w = WAIT(); if (READY()[name]) return Promise.resolve(); if (w[name]) return w[name];
  const go = async () => { for (let k = 0; ; k++) { try { await once(base + name + ".js"); break; } catch (e) { if (k > 1) throw e; await nap(900 + k * 2600); } } READY()[name] = 1; };
  return (w[name] = go().catch((e) => { delete w[name]; throw e; }));
}
/** several files at once. on(0…1): how much of them is here; between two files the bar goes on at the speed seen so far */
export async function fayllar(base, names, on = () => {}) {
  const l = [...new Set(names)].filter((n) => !READY()[n]), kb = (n) => KB[n] || 400, all = l.reduce((s, n) => s + kb(n), 0); if (!all) return on(1);
  const c = navigator.connection, t0 = now(); let got = 0, at = t0, v = c && c.downlink ? Math.min(2500, c.downlink * 110) : 500, shown = 0;
  const show = () => { const left = all - got, u = (got + left * .9 * (1 - Math.exp(-v * (now() - at) / 1000 / left))) / all; if (left > 0 && u > shown) on(shown = u); }, iv = setInterval(show, 120);
  try { await Promise.all(l.map((n) => fayl(base, n).then(() => { got += kb(n); at = now(); v = Math.max(20, got / Math.max(.2, (at - t0) / 1000)); if (got / all > shown) on(shown = got / all); }))); } finally { clearInterval(iv); } on(1);
}
/** is the line slow (under about 400 KB a second)? The speed at which the game's own file has just come says it best, otherwise the browser's estimate */
export function slowLine(main) {
  try { const e = performance.getEntriesByType("resource").filter((r) => r.name.split("?")[0].endsWith("/" + main)).pop(); if (e && e.transferSize > 60000 && e.duration > 0) return e.transferSize / e.duration < 400; } catch (e) {}
  const c = navigator.connection; return !!c && (c.saveData || /2g|3g/.test(c.effectiveType || ""));
}
const HD = "mnj-hd"; // set once the big pictures have been fetched: from then on they lie in the browser's cache
/** the big pictures of the facades (1,4 MB): at once on a quick line; on a slow one the first game starts with the small ones and fetches the big ones for the next time while it is played */
export const bigNow = (main) => { let had = false; try { had = localStorage.getItem(HD) === "1"; } catch (e) {} return had || !slowLine(main); };
export const bigLater = (base, names) => Promise.all(names.map((n) => fayl(base, n))).then(() => { try { localStorage.setItem(HD, "1"); } catch (e) {} }).catch(() => {});
