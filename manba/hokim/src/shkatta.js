// Katta xarita (taksi va YPX). Kichik xarita, kabinadagi ekran yoki N tugmasi bosilsa ochiladi; o'yin shu paytda to'xtab turadi (pauza.js dagi hold).
// Ko'rinadi: ko'chalar va nomlari, binolar, metro, yo'nalish, manzil, kameralar, o'yin bergan belgilar (shoxobcha, post), haydovchining joyi.
// Suriladi: sichqoncha yoki barmoq bilan; kattalashadi: g'ildirak, ikki barmoq, + va − tugmalari.
// Chizish: butun shahar bitta kichik rasmda (base), yaqinroqda bo'laklar (LOD), hammasi shyol.js dagi paint bilan, har kadrda bir necha millisekunddan.
// Ma'lumot: © OpenStreetMap contributors (yozuv xaritada turadi).
import * as THREE from "three";
import { camMark, CAM_PATH as CAM } from "./shyol.js";
const hyp = Math.hypot, clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

export const KXL = {
  open: ["Xaritani kattalashtirish", "Развернуть карту", "Open the large map"], title: ["Xarita", "Карта", "Map"], close: ["Yopish", "Закрыть", "Close"],
  zin: ["Kattalashtirish", "Приблизить", "Zoom in"], zout: ["Kichraytirish", "Отдалить", "Zoom out"], me: ["Mening joyim", "Где я", "Where I am"], all: ["Butun yoʻl", "Весь маршрут", "The whole route"],
  cam: ["Kamera", "Камера", "Camera"], metro: ["Metro", "Метро", "Metro"], stop: ["Oʻyin toʻxtab turibdi", "Игра на паузе", "The game is paused"],
  hint: ["Sudrab suring, gʻildirak bilan kattalashtiring", "Двигайте мышью, масштаб колесом", "Drag to move, scroll to zoom"], hintT: ["Barmoq bilan suring, ikki barmoq bilan kattalashtiring", "Двигайте пальцем, двумя меняйте масштаб", "Drag to move, pinch to zoom"],
  km: ["km", "км", "km"], m: ["m", "м", "m"]
};
const PUMP = "M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M6.5 7h6v4h-6zM15 10h2.2a1.6 1.6 0 0 1 1.6 1.6v5.2a1.4 1.4 0 0 0 2.8 0V8.4L19 5.8";
export const MAP_BUTTON = `<button class="tk-mx" type="button"><svg class="a" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><svg class="b" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4 3.500 6.200v13.600L9 17.600l6 2.400 5.500-2.200V4.200L15 6.400zM9 4v13.600M15 6.400V20" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></button>`;

const CSS = `.tk-map{cursor:pointer}
.tk-mx{position:absolute;z-index:3;right:18px;top:calc(var(--topH,64px) + 172px);width:36px;height:36px;border-radius:50%;border:2px solid rgba(255,255,255,.9);background:#16202a;color:#fff;display:grid;place-items:center;padding:0;cursor:pointer;touch-action:manipulation;box-shadow:0 6px 16px -6px rgba(0,0,0,.8)}
.tk-mx svg{width:18px;height:18px}.tk-mx .b{display:none}.tk-mx:hover{background:#2f6fd6}.tk-mx:focus-visible,.tk-map:focus-visible,.kx button:focus-visible{outline:3px solid #ffcf1f;outline-offset:2px}
.yp.cb .tk-mx{right:12px;top:calc(var(--topH,64px) + 12px);width:46px;height:46px}.yp.cb .tk-mx .a{display:none}.yp.cb .tk-mx .b{display:block;width:24px;height:24px}
.yp.ft .tk-mx,.yp.hm .tk-mx,.yp.sc .tk-mx{display:none}
.kx{position:absolute;inset:0;z-index:7;padding:16px;background:rgba(8,14,22,.62);display:grid}.kx[hidden]{display:none}
.kx-p{position:relative;overflow:hidden;border-radius:20px;border:3px solid rgba(255,255,255,.88);background:#1c242b;box-shadow:0 24px 60px -18px rgba(0,0,0,.8);outline:none}
.kx-c{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;cursor:grab}.kx-c.g{cursor:grabbing}
.kx-t{position:absolute;left:12px;top:12px;max-width:calc(100% - 92px);background:rgba(14,21,28,.92);color:#fff;border-radius:13px;padding:8px 13px;pointer-events:none;font:500 12.5px/1.35 Inter,sans-serif}.kx-t b{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font:700 15.5px/1.25 Rubik,sans-serif}.kx-t span{color:#b9c6d2}
.kx-x,.kx-z button{border:0;background:rgba(14,21,28,.92);color:#fff;display:grid;place-items:center;padding:0;cursor:pointer;width:46px;height:46px;touch-action:manipulation}.kx-x:hover,.kx-z button:hover{background:#2f6fd6}
.kx-x{position:absolute;right:12px;top:12px;border-radius:14px}.kx-x svg,.kx-z svg{width:22px;height:22px}
.kx-z{position:absolute;right:12px;top:72px;display:grid;gap:1px;border-radius:14px;overflow:hidden;background:rgba(255,255,255,.18)}
.kx-l{position:absolute;left:12px;bottom:12px;display:flex;flex-wrap:wrap;gap:4px 14px;max-width:calc(100% - 230px);background:rgba(14,21,28,.92);color:#fff;border-radius:12px;padding:7px 12px;font:600 12.5px Inter,sans-serif;pointer-events:none}.kx-l span{display:flex;gap:6px;align-items:center;white-space:nowrap}.kx-l svg{width:17px;height:17px;flex:none}
.kx-s{position:absolute;right:12px;bottom:12px;text-align:right;color:#fff;font:600 12px Inter,sans-serif;pointer-events:none;text-shadow:0 1px 3px #000}.kx-s i{display:block;margin:2px 0 4px auto;height:7px;border:2px solid #fff;border-top:0}.kx-s small{font:500 10.5px Inter,sans-serif;color:#d6dfe6}
@media (max-width:900px),(pointer:coarse){.tk-mx{right:4px;top:auto;bottom:196px;width:38px;height:38px}.kx{padding:0}.kx-p{border:0;border-radius:0}.kx-t{left:calc(8px + env(safe-area-inset-left));top:calc(8px + env(safe-area-inset-top))}.kx-x{right:calc(8px + env(safe-area-inset-right));top:calc(8px + env(safe-area-inset-top));width:48px;height:48px}.kx-z{right:calc(8px + env(safe-area-inset-right));top:calc(66px + env(safe-area-inset-top))}.kx-z button{width:48px;height:48px}.kx-l{left:calc(8px + env(safe-area-inset-left));bottom:calc(8px + env(safe-area-inset-bottom));max-width:calc(100% - 180px)}.kx-s{right:calc(8px + env(safe-area-inset-right));bottom:calc(8px + env(safe-area-inset-bottom))}}
@media (max-height:500px) and (pointer:coarse),(max-height:500px) and (max-width:1000px){.tk-mx{bottom:auto;top:calc(var(--topH,64px) + 88px)}.kx-z{grid-auto-flow:column;top:calc(8px + env(safe-area-inset-top));right:calc(64px + env(safe-area-inset-right))}.kx-t{max-width:calc(100% - 280px)}}
@media (max-width:480px){.kx-l{max-width:calc(100% - 16px);bottom:calc(46px + env(safe-area-inset-bottom))}}`;

/** a tap (not a drag) on the car's own navigator screen, when he looks from the driver's seat: mesh() gives the screen or null */
export function tapScreen(cv, cam, mesh, fn) {
  const ray = new THREE.Raycaster(), p = new THREE.Vector2(); let at = null;
  cv.addEventListener("pointerdown", (e) => { at = e.button > 0 ? null : [e.clientX, e.clientY]; });
  cv.addEventListener("pointerup", (e) => { if (!at || hyp(e.clientX - at[0], e.clientY - at[1]) > 7) return; const m = mesh(); if (!m) return; const r = cv.getBoundingClientRect(); p.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(p, cam); if (ray.intersectObject(m, false).length) fn(); });
}

/**
 * root: the game's root element; M: the map; map: createMap's painter; small: the small map (a click on it opens the large one); names(i): street i in the player's spelling; place(q): name of a metro station;
 * tr: the game's own way to pick [uz, ru, en]; can(): may it open now; hold(keys | null): stops the game while it is open (pauza.js); back(): called after it closes;
 * view(): what the game shows — { x, z, h, title, sub, route: { p, len } | null, col, goal: { x, z, name } | null, goalCol, cams: [{ x, z }], marks: [{ x, z, c, name, icon }], legend: [{ c, icon, name }] }
 */
export function createBigMap({ root, M, map, small, names, place = (q) => q.name, tr = (a) => a[0], touch = false, signal, can = () => true, hold = () => true, back = () => {}, view }) {
  if (!document.getElementById("kx-css")) { const st = document.createElement("style"); st.id = "kx-css"; st.textContent = CSS; document.head.appendChild(st); }
  const ic = (p, w = 2.4) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const el = document.createElement("section"); el.className = "kx"; el.hidden = true; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true");
  el.innerHTML = `<div class="kx-p" tabindex="-1"><canvas class="kx-c"></canvas><div class="kx-t"><b></b><span></span></div><div class="kx-z"><button type="button" data-z="in">${ic("M12 5v14M5 12h14")}</button><button type="button" data-z="out">${ic("M5 12h14")}</button><button type="button" data-z="me">${ic("M12 3v3M12 18v3M3 12h3M18 12h3M12 7.500a4.500 4.500 0 1 0 0 9 4.500 4.500 0 0 0 0-9z", 2.1)}</button><button type="button" data-z="all">${ic("M5 19c0-6 14-6 14-13M5 19a1.800 1.800 0 1 0 .01 0M19 6a1.800 1.800 0 1 0-.01 0", 2.1)}</button></div><button type="button" class="kx-x">${ic("M6 6l12 12M18 6 6 18")}</button><div class="kx-l"></div><div class="kx-s"><b></b><i></i><small>© OpenStreetMap contributors</small></div></div>`;
  root.appendChild(el); const $ = (s) => el.querySelector(s), panel = $(".kx-p"), cv = $(".kx-c"), g = cv.getContext("2d"), btn = root.querySelector(".tk-mx");

  // ---------- pictures of the ground: the whole city on one small sheet, and tiles at three scales for a closer look ----------
  const T = M.T, K0 = touch ? .25 : .35, LOD = [.6, 1.15, 2.3], cache = LOD.map(() => new Map()), MAXPX = touch ? 7e6 : 22e6; let base = null, bg = null, todo = null, px = 0;
  const startBase = (x, z) => { base = document.createElement("canvas"); base.width = M.NX * T * K0; base.height = M.NZ * T * K0; bg = base.getContext("2d"); todo = []; for (let t = 0; t < M.NT; t++) todo.push([hyp(M.tileX(t) + T / 2 - x, M.tileZ(t) + T / 2 - z), t]); todo.sort((a, b) => b[0] - a[0]); };
  const baseTile = (t) => { bg.setTransform(K0, 0, 0, K0, t % M.NX * T * K0, Math.floor(t / M.NX) * T * K0); bg.save(); bg.beginPath(); bg.rect(0, 0, T, T); bg.clip(); map.paint(bg, t, K0); bg.restore(); };
  const lodTile = (l, t) => { const K = LOD[l], n = Math.round(T * K), c = document.createElement("canvas"); c.width = c.height = n; const q = c.getContext("2d"); q.scale(n / T, n / T); map.paint(q, t, K); cache[l].set(t, c); px += n * n; for (const m of cache) for (const [k, o] of m) { if (px < MAXPX) break; if (o === c) continue; m.delete(k); px -= o.width * o.height; } return c; };
  const clearTiles = () => { for (const m of cache) m.clear(); px = 0; };

  // ---------- street names: the pieces of a street joined into long lines, a name is written along a straight stretch ----------
  let chains = null; const metro = [];
  function build() {
    chains = []; const by = new Map(), a = {}, b = {}; for (const e of M.E) if (e.name >= 0 && !e.inner) { if (!by.has(e.name)) by.set(e.name, []); by.get(e.name).push(e); }
    for (const [name, L] of by) { const at = new Map(), used = new Set(); for (const e of L) for (const n of [e.a, e.b]) { const c = M.N[n].c, k = c >= 0 ? "c" + c : n; if (!at.has(k)) at.set(k, []); at.get(k).push(e); }
      const key = (n) => { const c = M.N[n].c; return c >= 0 ? "c" + c : n; };
      for (const e of L.slice().sort((p, q) => q.len - p.len)) { if (used.has(e)) continue; used.add(e); const run = [[e, 1]];
        for (const end of [1, -1]) { let [f, d] = end > 0 ? run[run.length - 1] : run[0]; for (let i = 0; i < 60; i++) { const n = (end > 0) === (d > 0) ? f.b : f.a; M.at(f, (end > 0) === (d > 0) ? f.len : 0, a); const ux = a.dx * d, uz = a.dz * d; let best = null, bt = .86;
          for (const h of at.get(key(n)) || []) { if (used.has(h)) continue; for (const r of [1, -1]) { const m = (end > 0) === (r > 0) ? h.a : h.b; if (key(m) !== key(n)) continue; M.at(h, (end > 0) === (r > 0) ? 0 : h.len, b); const t = (b.dx * ux + b.dz * uz) * r; if (t > bt && hyp(b.x - a.x, b.z - a.z) < 60) { bt = t; best = [h, r]; } } }
          if (!best) break; used.add(best[0]); if (end > 0) run.push(best); else run.unshift(best); [f, d] = best; } }
        const p = []; let w = 0, cls = 9; for (const [f, d] of run) { const n = f.p.length / 2; for (let i = 0; i < n; i++) { const j = (d > 0 ? i : n - 1 - i) * 2, m = p.length; if (!m || hyp(f.p[j] - p[m - 2], f.p[j + 1] - p[m - 1]) > .5) p.push(f.p[j], f.p[j + 1]); } w = Math.max(w, f.w); cls = Math.min(cls, f.cls); }
        const c = [0]; for (let i = 2; i < p.length; i += 2) c.push(c[c.length - 1] + hyp(p[i] - p[i - 2], p[i + 1] - p[i - 1])); chains.push({ name, p, c, len: c[c.length - 1], w, cls, v: (cls ? 0 : 30) + w + Math.min(12, c[c.length - 1] / 120) }); } }
    chains.sort((p, q) => q.v - p.v);
    for (const q of M.places) if (q.kind === "m" && q.name) { const n = place(q), o = metro.find((m) => m.name === n && hyp(m.x / m.n - q.x, m.z / m.n - q.z) < 420); if (o) { o.x += q.x; o.z += q.z; o.n++; } else metro.push({ name: n, x: q.x, z: q.z, n: 1 }); } for (const m of metro) { m.x /= m.n; m.z /= m.n; }
  }
  const pointAt = (c, s, o) => { let l = 1, h = c.c.length - 1; while (l < h) { const m = (l + h) >> 1; if (c.c[m] < s) l = m + 1; else h = m; } const a = c.c[l - 1], t = clamp((s - a) / (c.c[l] - a || 1), 0, 1), i = l * 2; o[0] = c.p[i - 2] + (c.p[i] - c.p[i - 2]) * t; o[1] = c.p[i - 1] + (c.p[i + 1] - c.p[i - 1]) * t; return o; };

  // ---------- the view ----------
  let on = false, v = null, W = 0, H = 0, D = 1, cx = 0, cz = 0, k = .7, kMin = .1, raf = 0, anim = null; const kMax = 2.4, tw = new Map();
  const R = M.R0, toX = (x) => (x - cx) * k + W / 2, toY = (z) => (z - cz) * k + H / 2;
  const limit = () => { k = clamp(k, kMin, kMax); const room = (a) => Math.max(0, Math.min(a * 3, a + 70 / k)), mx = room((R[2] - R[0]) / 2 - W / 2 / k), mz = room((R[3] - R[1]) / 2 - H / 2 / k), ox = (R[0] + R[2]) / 2, oz = (R[1] + R[3]) / 2; cx = clamp(cx, ox - mx, ox + mx); cz = clamp(cz, oz - mz, oz + mz); };
  const ask = () => { if (on && !raf) raf = requestAnimationFrame(tick); };
  /** zooms so that the point under (sx, sy) stays where it is */
  const zoomAt = (f, sx = W / 2, sy = H / 2) => { const x = cx + (sx - W / 2) / k, z = cz + (sy - H / 2) / k; k = clamp(k * f, kMin, kMax); cx = x - (sx - W / 2) / k; cz = z - (sy - H / 2) / k; limit(); ask(); };
  const glide = (x, z, q) => { const a = [cx, cz, k]; q = clamp(q, kMin, kMax); const t0 = performance.now(); anim = () => { const u = Math.min(1, (performance.now() - t0) / 260), e = 1 - (1 - u) ** 3; k = a[2] * (q / a[2]) ** e; cx = a[0] + (x - a[0]) * e; cz = a[1] + (z - a[1]) * e; limit(); if (u >= 1) anim = null; }; ask(); };
  /** the driver, the way and the address, all in sight */
  const fit = (go) => { let x0 = v.x, x1 = v.x, z0 = v.z, z1 = v.z; const add = (x, z) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); }; if (v.route) for (let i = 0; i < v.route.p.length; i += 2) add(v.route.p[i], v.route.p[i + 1]); if (v.goal) add(v.goal.x, v.goal.z);
    const P = panel.getBoundingClientRect(), t = $(".kx-t").getBoundingClientRect().bottom - P.top + 46, b = H - ($(".kx-l").getBoundingClientRect().top - P.top) + 34, z = $(".kx-z").getBoundingClientRect(), r = z.height > z.width ? P.right - z.left + 22 : 30, l = 30, w = Math.max(80, W - l - r), h = Math.max(80, H - t - b); // what is free between the title, the buttons and the legend
    const q = v.goal ? clamp(Math.min(w / Math.max(1, x1 - x0), h / Math.max(1, z1 - z0)), kMin, 1.1) : .75, x = v.goal ? (x0 + x1) / 2 + (r - l) / 2 / q : v.x, y = v.goal ? (z0 + z1) / 2 + (b - t) / 2 / q : v.z; if (go) glide(x, y, q); else { k = q; cx = x; cz = y; limit(); } };
  const size = () => { const r = panel.getBoundingClientRect(), w = panel.clientWidth, h = panel.clientHeight; if (!r.width || !w || !h) return; D = Math.min(window.devicePixelRatio || 1, 2); W = w; H = h; cv.width = Math.round(w * D); cv.height = Math.round(h * D); kMin = Math.min(W / (R[2] - R[0]), H / (R[3] - R[1])) * .94; limit(); };
  const ro = new ResizeObserver(() => { if (on) { size(); render(); ask(); } }); ro.observe(panel);

  // ---------- drawing ----------
  const font = (w, s) => `${w} ${s}px Inter,Arial,sans-serif`, width = (t, f) => { const q = f + t; let w = tw.get(q); if (w === undefined) { g.font = f; w = g.measureText(t).width; tw.set(q, w); } return w; };
  const halo = (t, x, y, col = "#e9eff4") => { g.lineJoin = "round"; g.lineWidth = 3.4; g.strokeStyle = "rgba(18,25,31,.94)"; g.strokeText(t, x, y); g.fillStyle = col; g.fillText(t, x, y); };
  const glyph = (x, y, r, c, p, wide = 1.9) => { g.save(); g.translate(x, y); g.beginPath(); g.arc(0, 0, r, 0, 7); g.fillStyle = c; g.fill(); g.lineWidth = 1.6; g.strokeStyle = "#0e151b"; g.stroke(); if (p) { g.scale(r / 15.5, r / 15.5); g.translate(-12, -12); g.lineWidth = wide; g.lineCap = g.lineJoin = "round"; g.strokeStyle = c === "#ffcf1f" ? "#15171c" : "#fff"; g.stroke(p); } g.restore(); };
  const pump = new Path2D(PUMP);
  /** paints what is missing for this view, ms milliseconds at most; true if something is still missing */
  function work(ms) {
    const end = performance.now() + ms, kd = k * D, l = level(kd); let miss = false;
    if (l >= 0) { const [i0, i1, j0, j1] = seen(), L = []; for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const t = M.tileAt((i + .5) * T, (j + .5) * T); if (t >= 0 && !cache[l].has(t)) L.push([hyp((i + .5) * T - cx, (j + .5) * T - cz), t]); } L.sort((a, b) => a[0] - b[0]); for (const [, t] of L) { if (performance.now() > end) { miss = true; break; } lodTile(l, t); } }
    while (todo && todo.length && performance.now() < end) baseTile(todo.pop()[1]); return miss || !!(todo && todo.length);
  }
  const level = (kd) => { if (kd <= K0 * 1.3) return -1; for (let i = 0; i < LOD.length; i++) if (kd <= LOD[i] * 1.35) return i; return LOD.length - 1; };
  const seen = () => [Math.floor((cx - W / 2 / k) / T), Math.floor((cx + W / 2 / k) / T), Math.floor((cz - H / 2 / k) / T), Math.floor((cz + H / 2 / k) / T)];
  function render() {
    if (!W || !v) return; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = "#151c22"; g.fillRect(0, 0, cv.width, cv.height); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "medium";
    const kd = k * D, X = (x) => (x - cx) * kd + cv.width / 2, Y = (z) => (z - cz) * kd + cv.height / 2;
    if (base) g.drawImage(base, X(M.tx0 * T), Y(M.tz0 * T), M.NX * T * kd, M.NZ * T * kd);
    const l = level(kd); if (l >= 0) { const [i0, i1, j0, j1] = seen(); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const t = M.tileAt((i + .5) * T, (j + .5) * T), c = t >= 0 && cache[l].get(t); if (!c) continue; const x = Math.round(X(i * T)), y = Math.round(Y(j * T)); g.drawImage(c, x, y, Math.round(X((i + 1) * T)) - x, Math.round(Y((j + 1) * T)) - y); } }
    g.setTransform(D, 0, 0, D, 0, 0); const boxes = [], free = (x, y, r) => { for (const b of boxes) if ((b[0] - x) ** 2 + (b[1] - y) ** 2 < (b[2] + r) ** 2) return false; return true; };
    // the way
    if (v.route && v.route.p.length > 3) { const q = v.route.p; g.beginPath(); for (let i = 0; i < q.length; i += 2) i ? g.lineTo(toX(q[i]), toY(q[i + 1])) : g.moveTo(toX(q[i]), toY(q[i + 1])); g.lineCap = g.lineJoin = "round"; g.strokeStyle = "#0b1f3d"; g.lineWidth = 9; g.stroke(); g.strokeStyle = v.col; g.lineWidth = 5.5; g.stroke(); }
    // cameras: the same blue plate as the sign on the road
    { const s = Math.round(clamp(5.5 + k * 24, 8, 20)); for (const q of v.cams) { const x = toX(q.x), y = toY(q.z); if (x < -s || y < -s || x > W + s || y > H + s) continue; camMark(g, x, y, s); boxes.push([x, y, s * .62]); } }
    for (const q of v.marks) { const x = toX(q.x), y = toY(q.z); if (x < -20 || y < -20 || x > W + 20 || y > H + 20) continue; const r = clamp(7 + k * 5, 8, 12); glyph(x, y, r, q.c, q.icon === "fuel" ? pump : null); boxes.push([x, y, r + 2]); }
    const me = [toX(v.x), toY(v.z)]; boxes.push([me[0], me[1], 17]); let gp = null, far = null; if (v.goal) { gp = [toX(v.goal.x), toY(v.goal.z)]; if (gp[0] < 6 || gp[1] < 30 || gp[0] > W - 6 || gp[1] > H - 2) { const x = clamp(gp[0], 30, W - 86), y = clamp(gp[1], 92, H - 66); far = [x, y, Math.atan2(gp[1] - y, gp[0] - x)]; boxes.push([x, y, 18]); gp = null; } else boxes.push([gp[0], gp[1] - 12, 18]); }
    // the address by its pin
    g.textBaseline = "middle"; let chip = null; if (gp && v.goal.name) { const f = font(700, 13), w = width(v.goal.name, f) + 20, x = clamp(gp[0] - w / 2, 8, Math.max(8, W - w - 8)), low = gp[1] + 10, y = low + 26 > H || me[1] > low - 20 && me[1] < low + 46 && me[0] > x - 20 && me[0] < x + w + 20 ? gp[1] - 64 : low; chip = [x, y, w, f]; for (let i = 8; i < w; i += 16) boxes.push([x + i, y + 13, 14]); }
    // metro stations
    g.textAlign = "center"; for (const m of metro) { const x = toX(m.x), y = toY(m.z); if (x < -40 || y < -20 || x > W + 40 || y > H + 20) continue; const r = clamp(6 + k * 4, 7, 10); if (!free(x, y, r)) continue; glyph(x, y, r, "#c22f3b"); g.font = font(800, r * 1.35); g.fillStyle = "#fff"; g.fillText("M", x, y + .5); boxes.push([x, y, r + 2]); if (k > .22) { const f = font(600, 12), w = width(m.name, f), n = Math.max(1, Math.round(w / 14)); let ok = true; for (let i = 0; i <= n && ok; i++) ok = free(x - w / 2 + w * i / n, y + r + 9, 7); if (ok) { g.font = f; halo(m.name, x, y + r + 9, "#ffb9be"); for (let i = 0; i <= n; i++) boxes.push([x - w / 2 + w * i / n, y + r + 9, 8]); } } }
    // street names, the big ones first
    const last = new Map(), A = [0, 0], B = [0, 0], C = [0, 0], mg = 30;
    for (const c of chains) {
      if (k < (c.cls ? (c.cls > 1 ? .95 : .55) : c.w >= 12 ? .1 : c.w >= 9 ? .2 : .3)) continue; const big = !c.cls && c.w >= 12, f = font(big ? 700 : 600, big ? Math.round(clamp(11.5 + k * 1.6, 12, 14) * 2) / 2 : 11.5), t = names(c.name), w = width(t, f), L = (w + 14) / k; if (c.len < L) continue; const n = Math.max(1, Math.floor(c.len * k / Math.max(440, w * 2.6)));
      for (let i = 0; i < n; i++) { let hit = false; for (const sh of [0, .22, -.22, .4, -.4]) { const s = (i + .5 + sh) * c.len / n; if (s - L / 2 < 0 || s + L / 2 > c.len) continue; pointAt(c, s, C); const x = toX(C[0]), y = toY(C[1]); if (x < mg || y < mg || x > W - mg || y > H - mg) continue;
        pointAt(c, s - L / 2, A); pointAt(c, s + L / 2, B); const dx = B[0] - A[0], dz = B[1] - A[1], d = hyp(dx, dz); if (d < L * .985) continue; const px = (A[0] + B[0]) / 2, pz = (A[1] + B[1]) / 2; if (hyp(px - C[0], pz - C[1]) * k > 5) continue; const pr = last.get(t); if (pr && pr.some(([a, b]) => hyp(a - x, b - y) < 340)) continue;
        const ux = dx / d, uz = dz / d, m = Math.max(2, Math.round(w / 11)), mx = toX(px), my = toY(pz); let ok = true; for (let j = 0; j <= m && ok; j++) { const q = (j / m - .5) * w; ok = free(mx + ux * q, my + uz * q, 6.5); } if (!ok) continue; for (let j = 0; j <= m; j++) { const q = (j / m - .5) * w; boxes.push([mx + ux * q, my + uz * q, 7]); }
        g.save(); g.translate(mx, my); g.rotate(ux < 0 ? Math.atan2(-uz, -ux) : Math.atan2(uz, ux)); g.font = f; halo(t, 0, .5, big ? "#ffffff" : "#cfd9e1"); g.restore(); if (pr) pr.push([x, y]); else last.set(t, [[x, y]]); hit = true; break; } void hit; } }
    // the address and the driver
    if (gp) { g.save(); g.translate(gp[0], gp[1]); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-4, -8, -12, -12, -12, -21); g.arc(0, -21, 12, Math.PI, 0); g.bezierCurveTo(12, -12, 4, -8, 0, 0); g.closePath(); g.fillStyle = v.goalCol; g.fill(); g.lineWidth = 2.4; g.strokeStyle = "#fff"; g.stroke(); g.beginPath(); g.arc(0, -21, 4.6, 0, 7); g.fillStyle = "#fff"; g.fill(); g.restore(); }
    if (far) { g.save(); g.translate(far[0], far[1]); g.beginPath(); g.arc(0, 0, 15, 0, 7); g.fillStyle = v.goalCol; g.fill(); g.lineWidth = 2.4; g.strokeStyle = "#fff"; g.stroke(); g.rotate(far[2]); g.beginPath(); g.moveTo(8.5, 0); g.lineTo(-4, -6.5); g.lineTo(-4, 6.5); g.closePath(); g.fillStyle = "#fff"; g.fill(); g.restore(); }
    if (chip) { const [x, y, w, f] = chip; g.beginPath(); g.roundRect(x, y, w, 26, 8); g.fillStyle = "rgba(14,21,28,.94)"; g.fill(); g.lineWidth = 1.8; g.strokeStyle = v.goalCol; g.stroke(); g.font = f; g.fillStyle = "#fff"; g.textAlign = "left"; g.fillText(v.goal.name, x + 10, y + 13.5); }
    g.save(); g.translate(me[0], me[1]); g.beginPath(); g.arc(0, 0, 19, 0, 7); g.fillStyle = "rgba(255,255,255,.2)"; g.fill(); g.rotate(Math.PI - v.h); g.beginPath(); g.moveTo(0, -15); g.lineTo(11, 12); g.lineTo(0, 6); g.lineTo(-11, 12); g.closePath(); g.fillStyle = "#fff"; g.fill(); g.lineWidth = 3; g.lineJoin = "round"; g.strokeStyle = "#14263f"; g.stroke(); g.restore();
    // the scale
    { let s = 50; for (const q of [50, 100, 200, 500, 1000, 2000]) if (q * k <= 130) s = q; const i = $(".kx-s i"), b = $(".kx-s b"), n = Math.round(s * k) + "px", q = s < 1000 ? `${s} ${tr(KXL.m)}` : `${s / 1000} ${tr(KXL.km)}`; if (i.style.width !== n) i.style.width = n; if (b.textContent !== q) b.textContent = q; }
  }
  function tick() { raf = 0; if (!on) return; if (anim) anim(); const more = work(anim || ptr.size ? 5 : 11); render(); if (more || anim) ask(); }

  // ---------- opening, closing, keys ----------
  const labels = () => { const n = tr(KXL.open) + (touch ? "" : " (N)"); if (btn) { btn.setAttribute("aria-label", n); btn.title = n; } small.setAttribute("aria-label", n); small.title = n; el.setAttribute("aria-label", tr(KXL.title)); const set = (q, t) => { const b = $(q); b.setAttribute("aria-label", t); b.title = t; }; set(".kx-x", tr(KXL.close) + (touch ? "" : " (N, Esc)")); set("[data-z=in]", tr(KXL.zin)); set("[data-z=out]", tr(KXL.zout)); set("[data-z=me]", tr(KXL.me)); set("[data-z=all]", tr(KXL.all)); };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const legend = () => { const row = (h, n) => `<span>${h}${esc(n)}</span>`, dot = (c, i) => `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="${c}"/>${i === "fuel" ? `<g transform="translate(4.600 4.600) scale(.62)"><path d="${PUMP}" fill="none" stroke="${c === "#ffcf1f" ? "#15171c" : "#fff"}" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></g>` : ""}</svg>`;
    $(".kx-l").innerHTML = row(`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="1" width="22" height="22" rx="5" fill="#1560d4" stroke="#fff" stroke-width="1.600"/><g transform="translate(2.400 2.700) scale(.8)"><path d="${CAM}" fill="#fff"/><circle cx="12" cy="13.200" r="3.300" fill="#1560d4"/></g></svg>`, tr(KXL.cam)) + (v.legend || []).map((q) => row(dot(q.c, q.icon), q.name)).join("") + row(`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#c22f3b"/><text x="12" y="17" text-anchor="middle" font-size="14" font-weight="800" fill="#fff" font-family="Arial">M</text></svg>`, tr(KXL.metro)); };
  function open() {
    if (on || !can()) return false; if (!hold(key)) return false; on = true; v = view(); if (!chains) build(); if (!base) startBase(v.x, v.z); el.hidden = false; $(".kx-t b").textContent = v.title; $(".kx-t span").textContent = [v.sub, tr(KXL.stop)].filter(Boolean).join(" · "); $(".kx-t").title = tr(touch ? KXL.hintT : KXL.hint); legend(); size(); fit(false); work(14); render(); ask(); try { panel.focus({ preventScroll: true }); } catch (e) {} return true;
  }
  function close() { if (!on) return; on = false; anim = null; ptr.clear(); if (raf) cancelAnimationFrame(raf); raf = 0; el.hidden = true; clearTiles(); hold(null); back(); }
  /** keys while it is open; false: the browser does its own thing with this key (Tab, Enter on a button) */
  function key(e) {
    if (e.ctrlKey || e.metaKey || e.altKey || e.key === "Tab") return false; if ((e.key === "Enter" || e.key === " ") && el.contains(e.target) && e.target.tagName === "BUTTON") return false;
    if (e.key === "Escape" || e.code === "KeyN" && !e.repeat || e.key === "Enter") close(); else if (e.key === "+" || e.key === "=" || e.code === "NumpadAdd") zoomAt(1.35); else if (e.key === "-" || e.key === "_" || e.code === "NumpadSubtract") zoomAt(1 / 1.35);
    else { const s = 90 / k, q = { ArrowLeft: [-s, 0], KeyA: [-s, 0], ArrowRight: [s, 0], KeyD: [s, 0], ArrowUp: [0, -s], KeyW: [0, -s], ArrowDown: [0, s], KeyS: [0, s] }[e.code]; if (q) { cx += q[0]; cz += q[1]; limit(); ask(); } }
    return true;
  }
  $(".kx-x").onclick = close; el.addEventListener("click", (e) => { if (e.target === el) close(); });
  $(".kx-z").addEventListener("click", (e) => { const b = e.target.closest("[data-z]"); if (!b) return; const z = b.dataset.z; if (z === "in") glide(cx, cz, k * 1.6); else if (z === "out") glide(cx, cz, k / 1.6); else if (z === "me") glide(v.x, v.z, Math.max(k, .75)); else fit(true); });
  // dragging and pinching
  const ptr = new Map(); let pinch = 0;
  cv.addEventListener("pointerdown", (e) => { if (e.button > 0) return; ptr.set(e.pointerId, [e.clientX, e.clientY]); pinch = ptr.size > 1 ? mid()[2] : 0; anim = null; cv.classList.add("g"); try { cv.setPointerCapture(e.pointerId); } catch (q) {} });
  cv.addEventListener("pointermove", (e) => { const p = ptr.get(e.pointerId); if (!p) return; const r = cv.getBoundingClientRect(), x = e.clientX, y = e.clientY;
    if (ptr.size === 1) { cx -= (x - p[0]) / k; cz -= (y - p[1]) / k; p[0] = x; p[1] = y; limit(); ask(); return; }
    const m0 = mid(); p[0] = x; p[1] = y; const m1 = mid(), d = m1[2]; if (pinch && d > 12) { cx -= (m1[0] - m0[0]) / k; cz -= (m1[1] - m0[1]) / k; zoomAt(d / pinch, m1[0] - r.left, m1[1] - r.top); } pinch = d; });
  const mid = () => { const [a, b] = [...ptr.values()]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, hyp(a[0] - b[0], a[1] - b[1])]; };
  for (const n of ["pointerup", "pointercancel"]) cv.addEventListener(n, (e) => { ptr.delete(e.pointerId); pinch = ptr.size > 1 ? mid()[2] : 0; if (!ptr.size) cv.classList.remove("g"); ask(); });
  cv.addEventListener("wheel", (e) => { e.preventDefault(); anim = null; const r = cv.getBoundingClientRect(), d = e.deltaMode === 1 ? e.deltaY * 18 : e.deltaMode === 2 ? e.deltaY * 300 : e.deltaY; zoomAt(Math.exp(-clamp(d * (e.ctrlKey ? .011 : .0026), -.5, .5)), e.clientX - r.left, e.clientY - r.top); }, { passive: false });
  cv.addEventListener("dblclick", (e) => { const r = cv.getBoundingClientRect(), x = cx + (e.clientX - r.left - W / 2) / k, z = cz + (e.clientY - r.top - H / 2) / k; glide(x + (cx - x) / 1.8, z + (cz - z) / 1.8, k * 1.8); });
  // the small map is the way in
  small.setAttribute("role", "button"); small.addEventListener("click", open); if (btn) btn.addEventListener("click", (e) => { e.preventDefault(); btn.blur(); open(); });
  if (signal) signal.addEventListener("abort", () => { on = false; if (raf) cancelAnimationFrame(raf); ro.disconnect(); clearTiles(); base = null; });
  labels();
  return { open, close, labels, get on() { return on; }, /* for tests */ get at() { return { cx, cz, k, kMin, W, H, D, wait: todo ? todo.length : -1, tiles: cache.map((m) => m.size), px }; }, zoomAt, fit, finish() { while (work(200)); render(); }, get chains() { return chains; } };
}
