// Hokim piyoda bo'lganda (joydagi suhbat, bekatgacha yurish) kamera odamlarni uy yoki devor to'sib qo'ymaydigan tomondan ko'rsatadi (daraxt barglari o'zi ochiladi: shdaraxt.js dagi cutTo).
// Shahar xaritasidan hisoblanadi: uylar balandligi bilan (shxarita.js), hovli devorlari (hkreja.js), qarorlar bilan qurilgan binolar (hkqurilish.js), bekatlar va daraxt tanalari.
// Sinovi: test/hokim/kamera.py (hamma joy va darvozalar).
import { YK } from "./shxarita.js";
import { K, HOVLI } from "./hkreja.js";
import { STOPS } from "./map.js";
import { JOY } from "./hkqurilish.js";

// qayerdan qarash mumkin (odamga nisbatan, map.js birligida; 1 birlik = 8 metr): birinchisi odatiysi, u ochiq bo'lsa, hech narsa o'zgarmaydi
export const EYES = [[.42, .6, 1.12], [-.42, .6, 1.12], [1.12, .6, .42], [-1.12, .6, .42], [1.12, .6, -.42], [-1.12, .6, -.42], [.42, .6, -1.12], [-.42, .6, -1.12],
  [.32, 1.05, .85], [-.32, 1.05, .85], [.85, 1.05, -.32], [-.85, 1.05, -.32], [.32, 1.05, -.85], [-.32, 1.05, -.85], [.1, 1.5, .4]];
// suhbat: yaqinroqdan (taxminan 7 metr) va sal yondan, kinodagidek hokimning yelkasi ortidan; hech biri to'g'ri kelmasa, yuqoridagilar
const RING = (r, h, n) => Array.from({ length: n }, (_, i) => [Math.sin(i / n * Math.PI * 2) * r, h, Math.cos(i / n * Math.PI * 2) * r]);
export const TALK = [...RING(.88, .36, 16), ...RING(1.06, .52, 12)];
const HEAD = .2, FEET = .05;

/** T: shahar (hkshahar.js), Q: qarorlar bilan qurilgan binolar (createSites) */
export function createEye(T, Q){
  let cur = EYES[0], at = null; const { M } = T, H = M.B.h, RH = M.B.rh || H, n = M.B.n;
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
    let s = (see(x, HEAD, z) ? 3 : 0) + (see(x, FEET, z) ? 1 : 0); if(who) s += (see(who[0], HEAD, who[1]) ? 3 : 0) + (see(who[0], FEET, who[1]) ? 1 : 0);
    const L = Math.hypot(e[0], e[2]), rx = e[2] / L, rz = -e[0] / L; // ekranning o'ng tomoni
    for(const w of [-.62, -.31, .31, .62]) for(const h of [.08, .34]) if(see(x + rx * w * k, h, z + rz * w * k)) s += .5;
    return s + extra(e) + face(e, x, z, who);
  }
  // suhbatdagi baho: ikkala bosh ko'rinishi shart; yuzi ko'rinsin va ikkisi bir-birini to'smasin (45 daraja yondan), kamera bilan odamlar orasida hokimning mashinasi yoki yordamchisi turmasin
  function talk(N, e, x, z, k, who, car, fol){
    const mx = (x + who[0]) / 2, mz = (z + who[1]) / 2, ox = mx + e[0] * k, oy = e[1] * k, oz = mz + e[2] * k, see = (px, py, pz) => clear(N, ox * K, oy * K, oz * K, px * K, py * K, pz * K);
    if(!see(x, HEAD, z) || !see(who[0], HEAD, who[1])) return -9;
    const L = Math.hypot(e[0], e[2]), ux = e[0] / L, uz = e[2] / L, a = who[0] - x, b = who[1] - z, q = Math.hypot(a, b) || 1; let s = (e[1] < .4 ? 1 : 0) - 1.7 * (ux * a + uz * b) / q + 1.6 * Math.abs(ux * b - uz * a) / q + (see(x, FEET, z) ? .8 : 0) + (see(who[0], FEET, who[1]) ? .8 : 0);
    for(const w of [-.5, -.25, .25, .5]) for(const h of [.06, .3]) if(see(mx + uz * w * k, h, mz - ux * w * k)) s += .3;
    const side = (p, r, c) => { const dx = mx - ox, dz = mz - oz, D = Math.hypot(dx, dz), t = ((p[0] - ox) * dx + (p[1] - oz) * dz) / (D * D), l = Math.abs((p[0] - ox) * dz - (p[1] - oz) * dx) / D; if(t > -.15 && t < .97 && l < r) s -= c * (1 - .5 * l / r); };
    if(car) for(const u of [-.2, 0, .2]) side([car[0] + Math.sin(car[2]) * u, car[1] + Math.cos(car[2]) * u], .42, 1.3); if(fol) side(fol, .09, 1.6);
    for(const [tx, tz, R] of N.c){ const d = Math.hypot(ox * K - tx, oz * K - tz); if(d < R + .4) s -= 1.6 * (1 - .5 * d / (R + .4)); } // shoxlar orasidan qaralmaydi
    return s;
  }
  function choose(N, x, z, k, who, car, fol){
    let best = EYES[0], bs = -1; if(who){ for(const e of TALK){ const s = talk(N, e, x, z, k, who, car, fol); if(s > bs + .01){ bs = s; best = e; } } if(bs > 0) return best; bs = -1; }
    for(const e of EYES){ const s = rate(N, e, x, z, k, who); if(s > bs + .01){ bs = s; best = e; } } return best;
  }
  return {
    // har kadrda: odam joyi, suhbatdoshi ([x, z] yoki null), ekran masshtabi, uning mashinasi ([x, z, yo'nalish] yoki null), yordamchisi ([x, z] yoki null); kameraning o'rnini qaytaradi (TALK dan bo'lsa, ikkisining o'rtasiga nisbatan)
    at(x, z, who, k, car = null, fol = null){
      if(!at || Math.hypot(at.x - x, at.z - z) > .5 || at.k !== k || !!at.who !== !!who){ at = { x, z, k, who }; cur = choose(near(x * K, z * K, 13 * k, car), x, z, k, who, car, fol); }
      return cur;
    },
    reset(){ at = null; cur = EYES[0]; },
    /** sinov uchun (test/hokim/joylar.py): kamera o dan p ni ko'radimi (map.js birligida) */
    see(o, p){ const N = near((o[0] + p[0]) / 2 * K, (o[2] + p[2]) / 2 * K, 16); return clear(N, o[0] * K, o[1] * K, o[2] * K, p[0] * K, p[1] * K, p[2] * K); },
    // sinov uchun: shu joyda qaysi tomon tanlanadi va qancha ko'rinadi
    test(x, z, who, k, car = null){ const N = near(x * K, z * K, 13 * k, car), e = choose(N, x, z, k, who, car), f = q => +(rate(N, q, x, z, k, who) - extra(q) - face(q, x, z, who)).toFixed(1), y = TALK.includes(e); return { i: EYES.indexOf(e), yaqin: y, odatiy: f(EYES[0]), tanlangan: f(y ? [e[0] + (who[0] - x) / 2 / k, e[1], e[2] + (who[1] - z) / 2 / k] : e), n: N.w.length + N.t.length + N.q.length }; }
  };
}
