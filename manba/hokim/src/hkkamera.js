// Hokim piyoda bo'lganda (joydagi suhbat, bekatgacha yurish) kamera odamlarni uy yoki devor to'sib qo'ymaydigan tomondan ko'rsatadi (daraxt barglari o'zi ochiladi: shdaraxt.js dagi cutTo).
// Shahar xaritasidan hisoblanadi: uylar balandligi bilan (shxarita.js), hovli devorlari (hkreja.js), qarorlar bilan qurilgan binolar (hkqurilish.js), bekatlar, daraxt tanalari
// va qo'lda yasalgan narsalarning o'z uchburchaklari (hkbino.js: bozor darvozasi, ustun, soyabon).
// Sinovi: test/hokim/kamera.py (hamma joy va darvozalar).
import { YK } from "./shxarita.js";
import { K, HOVLI } from "./hkreja.js";
import { STOPS, PLACES, HOUSES } from "./map.js";
import { JOY } from "./hkqurilish.js";

// qayerdan qarash mumkin (odamga nisbatan, map.js birligida; 1 birlik = 8 metr): birinchisi odatiysi, u ochiq bo'lsa, hech narsa o'zgarmaydi
export const EYES = [[.42, .6, 1.12], [-.42, .6, 1.12], [1.12, .6, .42], [-1.12, .6, .42], [1.12, .6, -.42], [-1.12, .6, -.42], [.42, .6, -1.12], [-.42, .6, -1.12],
  [.32, 1.05, .85], [-.32, 1.05, .85], [.85, 1.05, -.32], [-.85, 1.05, -.32], [.32, 1.05, -.85], [-.32, 1.05, -.85], [.1, 1.5, .4]];
// suhbat: yaqinroqdan (taxminan 7 metr) va sal yondan, kinodagidek hokimning yelkasi ortidan; hech biri to'g'ri kelmasa, yuqoridagilar
const RING = (r, h, n) => Array.from({ length: n }, (_, i) => [Math.sin(i / n * Math.PI * 2) * r, h, Math.cos(i / n * Math.PI * 2) * r]);
export const TALK = [...RING(.88, .36, 16), ...RING(1.06, .52, 12)];
const HEAD = .2, FEET = .05;

/** qo'lda yasalgan narsalar suhbat joylari atrofida (raw: { p, i }, metrda): nur ularga tegadimi, odam ularning ichida emasmi */
function createSolids(raw){
  const C = 8, cells = new Map(), want = new Set(), out = [], cell = v => Math.floor(v / C), key = (a, b) => a * 4096 + b;
  for(const q of [...Object.values(PLACES).map(p => p.at), ...HOUSES.filter(h => h.gate).map(h => h.gate)]) for(let a = -2; a < 3; a++) for(let b = -2; b < 3; b++) want.add(key(cell(q[0] * K) + a, cell(q[1] * K) + b));
  const { p, i } = raw || { p: [], i: [] };
  for(let k = 0; k < i.length; k += 3){
    const a = i[k] * 3, b = i[k + 1] * 3, c = i[k + 2] * 3; if(Math.max(p[a + 1], p[b + 1], p[c + 1]) < .5) continue; let on = false;
    for(let u = cell(Math.min(p[a], p[b], p[c])), u1 = cell(Math.max(p[a], p[b], p[c])); u <= u1; u++) for(let v = cell(Math.min(p[a + 2], p[b + 2], p[c + 2])), v1 = cell(Math.max(p[a + 2], p[b + 2], p[c + 2])); v <= v1; v++){ const h = key(u, v); if(!want.has(h)) continue; on = true; if(!cells.has(h)) cells.set(h, []); cells.get(h).push(out.length); }
    if(on) out.push(p[a], p[a + 1], p[a + 2], p[b], p[b + 1], p[b + 2], p[c], p[c + 1], p[c + 2]);
  }
  const T = new Float32Array(out), mark = new Int32Array(out.length / 9 + 1); let tick = 0;
  const seg = (x, z, ax, az, bx, bz) => { const dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))); return Math.hypot(ax + dx * t - x, az + dz * t - z); };
  return {
    n: out.length / 9,
    /** o nuqtadan p nuqtagacha biror narsa bormi */
    hit(ox, oy, oz, px, py, pz){
      const dx = px - ox, dy = py - oy, dz = pz - oz, m = Math.ceil(Math.hypot(dx, dz) / 2) + 1; tick++; let was = null;
      for(let s = 0; s <= m; s++){ const h = key(cell(ox + dx * s / m), cell(oz + dz * s / m)); if(h === was) continue; was = h; const l = cells.get(h); if(!l) continue;
        for(const o of l){ if(mark[o / 9] === tick) continue; mark[o / 9] = tick; const e1x = T[o + 3] - T[o], e1y = T[o + 4] - T[o + 1], e1z = T[o + 5] - T[o + 2], e2x = T[o + 6] - T[o], e2y = T[o + 7] - T[o + 1], e2z = T[o + 8] - T[o + 2], hx = dy * e2z - dz * e2y, hy = dz * e2x - dx * e2z, hz = dx * e2y - dy * e2x, a = e1x * hx + e1y * hy + e1z * hz; if(Math.abs(a) < 1e-9) continue;
          const sx = ox - T[o], sy = oy - T[o + 1], sz = oz - T[o + 2], u = (sx * hx + sy * hy + sz * hz) / a; if(u < 0 || u > 1) continue; const qx = sy * e1z - sz * e1y, qy = sz * e1x - sx * e1z, qz = sx * e1y - sy * e1x, v = (dx * qx + dy * qy + dz * qz) / a; if(v < 0 || u + v > 1) continue; const t = (e2x * qx + e2y * qy + e2z * qz) / a; if(t > .01 && t < .985) return true; } }
      return false;
    },
    /** shu yerda (r metr atrofida) odam bo'yidagi narsa bormi */
    near(x, z, r){
      for(const h of new Set([key(cell(x - r), cell(z - r)), key(cell(x + r), cell(z - r)), key(cell(x - r), cell(z + r)), key(cell(x + r), cell(z + r))])) for(const o of cells.get(h) || []){
        if(Math.min(T[o + 1], T[o + 4], T[o + 7]) > 1.9 || Math.max(T[o + 1], T[o + 4], T[o + 7]) < .45) continue; const ax = T[o], az = T[o + 2], bx = T[o + 3], bz = T[o + 5], cx = T[o + 6], cz = T[o + 8];
        if(seg(x, z, ax, az, bx, bz) < r || seg(x, z, bx, bz, cx, cz) < r || seg(x, z, cx, cz, ax, az) < r) return true; const s1 = (bx - ax) * (z - az) - (bz - az) * (x - ax), s2 = (cx - bx) * (z - bz) - (cz - bz) * (x - bx), s3 = (ax - cx) * (z - cz) - (az - cz) * (x - cx); if((s1 > 0 && s2 > 0 && s3 > 0) || (s1 < 0 && s2 < 0 && s3 < 0)) return true; }
      return false;
    }
  };
}

/** T: shahar (hkshahar.js), Q: qarorlar bilan qurilgan binolar (createSites) */
export function createEye(T, Q){
  const SOL = createSolids(T.raw); T.raw = null; let cur = EYES[0], at = null; const { M } = T, H = M.B.h, RH = M.B.rh || H, n = M.B.n;
  // to'siqlar: uzun devorlar [x0, z0, x1, z1, balandlik]
  const D = []; for(const h of HOVLI) for(const w of h.w){ D.push([w[0], w[1], w[2], w[3], YK + w[4]]); if(w[7] && h.g){ const L = Math.hypot(w[2] - w[0], w[3] - w[1]) || 1, a = (w[2] - w[0]) / L * h.g[4], b = (w[3] - w[1]) / L * h.g[4]; D.push([h.g[0] - a, h.g[1] - b, h.g[0] + a, h.g[1] + b, YK + 2.95]); } }
  const TOM = STOPS.map(b => [b.x * K + b.nx * .74, b.z * K + b.nz * .74, Math.cos(b.ry), Math.sin(b.ry), 2.3, .8, YK + 2.75, YK + 2.5]); // bekat tomi: yerdan emas, tepada
  /** atrofdagi (r metr) devorlar, qurilgan binolar va tanalar */
  function near(x, z, r, car){
    const w = D.filter(d => Math.min(d[0], d[2]) < x + r && Math.max(d[0], d[2]) > x - r && Math.min(d[1], d[3]) < z + r && Math.max(d[1], d[3]) > z - r), q = [];
    for(const [id, o] of Q.on){ const J = JOY[id]; if(!J || o.kind === "lunapark" || Math.hypot(J.x - x, J.z - z) > r + (J.w + J.d) / 2) continue; const b = o.stage === "build", c = Math.cos(J.ry), s = Math.sin(J.ry), a = J.w / 2, e = J.d / 2; q.push([J.x, J.z, c, s, a, e, YK + J.h * (b ? .8 : 1)]);
      if(b && J.h > 3){ const P = (u, v) => [J.x + c * u + s * v, J.z - s * u + c * v], f = [P(-a - 3.4, e + 3.4), P(a + 3.4, e + 3.4), P(a + 3.4, -e - 2.6), P(-a - 3.4, -e - 2.6)]; for(let i = 0; i < 4; i++) w.push([...f[i], ...f[(i + 1) % 4], YK + 2]); } }
    for(const b of TOM) if(Math.hypot(b[0] - x, b[1] - z) < r + 3) q.push(b);
    if(car && Math.hypot(car[0] * K - x, car[1] * K - z) < r) q.push([car[0] * K, car[1] * K, Math.cos(car[2]), Math.sin(car[2]), .95, 2.4, 1.35]); // o'z mashinasi
    const t = [], c = []; for(const l of T.S.trunks.values()) for(let i = 0; i < l.length; i += 5) if(l[i + 3] < 3.5 && Math.abs(l[i] - x) < r && Math.abs(l[i + 1] - z) < r){ const H1 = l[i + 2], k = l[i + 3]; t.push([l[i], l[i + 1], k === 3 ? H1 * .2 : .24, k === 3 ? H1 * .7 : 3]); c.push([l[i], l[i + 1], H1 * (k === 2 ? .14 : k === 3 ? .2 : .33)]); } // tanasi va shoxlari (c)
    return { w, q, t, c };
  }
  // o nuqtadan p nuqtagacha hech narsa to'smaydimi (metrda)
  function clear(N, ox, oy, oz, px, py, pz){
    const dx = px - ox, dy = py - oy, dz = pz - oz, L = Math.hypot(dx, dy, dz), m = Math.max(1, Math.ceil(L / .45));
    for(let i = 0; i < m - 1; i++){ const k = i / m, x = ox + dx * k, y = oy + dy * k, z = oz + dz * k; if(y < 30){ const b = M.inB(x, z); if(b >= 0 && y < (b < n ? YK + H[b] + RH[b] * .6 : 13)) return false; } for(const [a, c, r, h] of N.t) if(y < h && (a - x) ** 2 + (c - z) ** 2 < r * r) return false; }
    for(const [a, b, c, d, h] of N.w){ const ex = c - a, ez = d - b, q = dx * ez - dz * ex; if(Math.abs(q) < 1e-9) continue; const u = ((a - ox) * ez - (b - oz) * ex) / q, v = ((a - ox) * dz - (b - oz) * dx) / q; if(u > .01 && u < .985 && v > 0 && v < 1 && oy + dy * u < h) return false; }
    for(const [x, z, c, s, a, e, h, h0 = -1] of N.q) for(let i = 0; i < m - 1; i++){ const k = i / m, y = oy + dy * k; if(y > h || y < h0) continue; const X = ox + dx * k - x, Z = oz + dz * k - z; if(Math.abs(X * c - Z * s) < a && Math.abs(X * s + Z * c) < e) return false; }
    return true;
  }
  // pastroqdan qarash chiroyliroq: tepadan faqat boshqa iloj bo'lmasa
  const extra = e => e === EYES[0] ? 2.2 : e[1] < 1 ? 1.6 : e[1] < 1.2 ? 0 : -2;
  /** suhbatdoshning yuzi ko'ringani yaxshi: kamera uning orqasida turmaydi */
  const face = (e, x, z, who) => { if(!who) return 0; const a = who[0] - x, b = who[1] - z, L = (Math.hypot(a, b) || 1) * Math.hypot(e[0], e[2]); return -1.7 * (e[0] * a + e[2] * b) / L; };
  // baho: boshlar ko'rinishi eng muhim, keyin oyoqlar, keyin ekranning ochiq qismi (odamlar yonidagi sakkizta nuqta); odatiy tomonga ozgina ustunlik
  function rate(N, e, x, z, k, who){
    const ox = x + e[0] * k, oy = e[1] * k, oz = z + e[2] * k, see = (px, py, pz) => clear(N, ox * K, oy * K, oz * K, px * K, py * K, pz * K);
    const head = (px, pz) => see(px, HEAD, pz) && !SOL.hit(ox * K, oy * K, oz * K, px * K, HEAD * K, pz * K);
    let s = (head(x, z) ? 3 : 0) + (see(x, FEET, z) ? 1 : 0); if(who) s += (head(who[0], who[1]) ? 3 : 0) + (see(who[0], FEET, who[1]) ? 1 : 0);
    const L = Math.hypot(e[0], e[2]), rx = e[2] / L, rz = -e[0] / L; // ekranning o'ng tomoni
    for(const w of [-.62, -.31, .31, .62]) for(const h of [.08, .34]) if(see(x + rx * w * k, h, z + rz * w * k)) s += .5;
    return s + extra(e) + face(e, x, z, who);
  }
  // suhbatdagi baho: ikkala bosh ko'rinishi shart; yuzi ko'rinsin va ikkisi bir-birini to'smasin (45 daraja yondan), kamera bilan odamlar orasida hokimning mashinasi yoki yordamchisi turmasin
  // kamera hozir turgan tomon afzal: u odamlarning ustidan uchib o'tmaydi
  const near1 = (e, x, z, from) => { if(!from) return 0; const a = from[0] - x, b = from[1] - z, L = Math.hypot(a, b) * Math.hypot(e[0], e[2]) || 1; return .8 * (e[0] * a + e[2] * b) / L; };
  function talk(N, e, x, z, k, who, car, fol, from){
    const mx = (x + who[0]) / 2, mz = (z + who[1]) / 2, ox = mx + e[0] * k, oy = e[1] * k, oz = mz + e[2] * k, see = (px, py, pz) => clear(N, ox * K, oy * K, oz * K, px * K, py * K, pz * K);
    if(!see(x, HEAD, z) || !see(who[0], HEAD, who[1]) || SOL.hit(ox * K, oy * K, oz * K, x * K, HEAD * K, z * K) || SOL.hit(ox * K, oy * K, oz * K, who[0] * K, HEAD * K, who[1] * K)) return -9;
    const L = Math.hypot(e[0], e[2]), ux = e[0] / L, uz = e[2] / L, a = who[0] - x, b = who[1] - z, q = Math.hypot(a, b) || 1; let s = (e[1] < .4 ? 1 : 0) + near1(e, mx, mz, from) - 1.7 * (ux * a + uz * b) / q + 1.6 * Math.abs(ux * b - uz * a) / q + (see(x, FEET, z) ? .8 : 0) + (see(who[0], FEET, who[1]) ? .8 : 0);
    for(const w of [-.5, -.25, .25, .5]) for(const h of [.06, .3]){ const px = mx + uz * w * k, pz = mz - ux * w * k; if(see(px, h, pz) && !SOL.hit(ox * K, oy * K, oz * K, px * K, h * K, pz * K)) s += .3; }
    const side = (p, r, c) => { const dx = mx - ox, dz = mz - oz, D = Math.hypot(dx, dz), t = ((p[0] - ox) * dx + (p[1] - oz) * dz) / (D * D), l = Math.abs((p[0] - ox) * dz - (p[1] - oz) * dx) / D; if(t > -.15 && t < .97 && l < r) s -= c * (1 - .5 * l / r); };
    if(car) for(const u of [-.2, 0, .2]) side([car[0] + Math.sin(car[2]) * u, car[1] + Math.cos(car[2]) * u], .42, 1.8); if(fol) side(fol, .09, 1.6);
    for(const [tx, tz, R] of N.c){ const d = Math.hypot(ox * K - tx, oz * K - tz); if(d < R + .4) s -= 1.6 * (1 - .5 * d / (R + .4)); } // shoxlar orasidan qaralmaydi
    return s;
  }
  function choose(N, x, z, k, who, car, fol, from){
    let best = EYES[0], bs = -1; if(who){ for(const e of TALK){ const s = talk(N, e, x, z, k, who, car, fol, from); if(s > bs + .01){ bs = s; best = e; } } if(bs > 0) return best; bs = -1; }
    for(const e of EYES){ const s = rate(N, e, x, z, k, who) + near1(e, x, z, from); if(s > bs + .01){ bs = s; best = e; } } return best;
  }
  return {
    // har kadrda: odam joyi, suhbatdoshi ([x, z] yoki null), ekran masshtabi, uning mashinasi ([x, z, yo'nalish] yoki null), yordamchisi ([x, z] yoki null), kamera hozir qayerda ([x, z] yoki null); kameraning o'rnini qaytaradi (TALK dan bo'lsa, ikkisining o'rtasiga nisbatan)
    at(x, z, who, k, car = null, fol = null, from = null){
      if(!at || Math.hypot(at.x - x, at.z - z) > .5 || at.k !== k || !!at.who !== !!who){ at = { x, z, k, who }; cur = choose(near(x * K, z * K, 13 * k, car), x, z, k, who, car, fol, from); }
      return cur;
    },
    reset(){ at = null; cur = EYES[0]; },
    /** sinov uchun (test/hokim/joylar.py): kamera o dan p ni ko'radimi (map.js birligida) */
    see(o, p){ const N = near((o[0] + p[0]) / 2 * K, (o[2] + p[2]) / 2 * K, 16); return clear(N, o[0] * K, o[1] * K, o[2] * K, p[0] * K, p[1] * K, p[2] * K) && !SOL.hit(o[0] * K, o[1] * K, o[2] * K, p[0] * K, p[1] * K, p[2] * K); },
    /** shu yerda ikki kishi gaplashsa, yaqindan ikkalasining yuzi ko'rinadigan tomon bormi */
    ok(x, z, who, k, car){ const N = near(x * K, z * K, 13 * k, car); return TALK.some(e => talk(N, e, x, z, k, who, car) > 0); },
    /** qo'lda yasalgan narsa shu nuqtadan r metrdan yaqinmi (metrda) */
    solid: (x, z, r) => SOL.near(x, z, r),
    // sinov uchun: shu joyda qaysi tomon tanlanadi va qancha ko'rinadi
    test(x, z, who, k, car = null){ const N = near(x * K, z * K, 13 * k, car), e = choose(N, x, z, k, who, car), f = q => +(rate(N, q, x, z, k, who) - extra(q) - face(q, x, z, who)).toFixed(1), y = TALK.includes(e); return { i: EYES.indexOf(e), yaqin: y, odatiy: f(EYES[0]), tanlangan: f(y ? [e[0] + (who[0] - x) / 2 / k, e[1], e[2] + (who[1] - z) / 2 / k] : e), n: N.w.length + N.t.length + N.q.length }; }
  };
}
