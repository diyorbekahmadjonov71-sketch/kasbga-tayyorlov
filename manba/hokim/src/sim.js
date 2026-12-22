// Month-by-month models: the hokim's own money and family, the district's taxes, coal, reserve stocks and discipline.
// Personal money is in million so'm, district money in billion so'm (mlrd). Prices and rates are game assumptions.
export const OY = ["Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun", "Iyul", "Avgust", "Sentyabr", "Oktyabr", "Noyabr", "Dekabr"];
export const seasonOfMonth = mo => (mo === 11 || mo <= 1) ? "winter" : mo <= 4 ? "spring" : mo <= 7 ? "summer" : "autumn";
const clamp = (v, a = 0, b = 100) => Math.max(a, Math.min(b, v));
export function mulberry(seed){ let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const gauss = r => { let u = 0, v = 0; while(!u) u = r(); while(!v) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };

// ---------------- personal life ----------------
export const SALARY = 12; // mln so'm per month (game assumption)
export function freshLife(){
  return {
    cash: 18, dep: 0, gold: 0, usd: 0, aksiya: 0, biz: 0, pir: 0, pirM: 0, pirLife: 4, debt: 0,
    happy: 62, health: 78, smoke: false, drink: 0, gamble: 0, bukmeker: false, betsThisMonth: 0, lostGamble: 0,
    taken: 0, takenM: -1, repaidM: -1, rule: "", rec: [], jarima: false, ledger: null, grant: null, tutor: false,
    out: false, outMonths: 0, events: [], uy: "kv", uyM: -1, ipo: 0, ipoPay: 0
  };
}
export const ASSETS = {
  dep: { t: "Bank omonati", d: "Xavfsiz. Oyiga taxminan 1,4% foiz qo'shiladi, istalgan payt yechish mumkin." },
  gold: { t: "Oltin", d: "Uzoq muddatda qimmatini saqlaydi, lekin oyma-oy narxi tebranadi." },
  usd: { t: "Dollar", d: "So'm qadrsizlansa foyda beradi. Foiz bermaydi." },
  aksiya: { t: "Aksiyalar (fond birjasi)", d: "Daromadi yuqoriroq bo'lishi mumkin, lekin xavfi ham katta: bir oyda 10% tushishi mumkin." },
  biz: { t: "Do'stning biznesi", d: "Yaxshi oylarda 3% daromad, lekin biznes kasod bo'lsa, pulning katta qismi yo'qoladi." }
};
// one month of personal money; returns ledger { lines:[[label, mln]], wealth:[[label, mln]] }
export function lifeMonth(S, r){
  const L = S.life, mo = S.m % 12, sea = seasonOfMonth(mo); const lines = [], wealth = [];
  const add = (t, v) => { if(Math.abs(v) < .005) return; lines.push([t, v]); L.cash += v; };
  if(L.out){ L.outMonths++; lines.push(["Maosh yo'q: lavozimdan chetlatilgansiz", 0]); } else add("Oylik maosh", SALARY);
  if(L.rule === "turmush") add("Turmush o'rtog'ingiz tejadi", .5);
  if(L.jarima){ add("Intizomiy jarima (maoshning 30%)", -SALARY * .3); L.jarima = false; }
  add("Uy xarajatlari: oziq-ovqat, yo'l kira", -5.8);
  add(sea === "winter" ? "Kommunal: gaz, svet (qish)" : "Kommunal: gaz, svet, suv", { winter: -1.5, summer: -.7, spring: -.4, autumn: -.5 }[sea] * (L.uy === "hovli" ? 1.45 : 1));
  // mortgage: 18% a year, fixed monthly payment
  if(L.ipo > .01){ const i = L.ipo * .015, pay = Math.min(L.ipoPay, L.ipo + i); add("Ipoteka to'lovi (hovli uchun)", -pay); L.ipo = L.ipo + i - pay; wealth.push(["Ipoteka foizi (yiliga ~18%)", -i]); }
  add("Bolalar: maktab, bog'cha, kiyim", -.8);
  if(L.smoke) add("Sigaret: kuniga bir quti × 30 kun", -.75);
  L.rec = L.rec.filter(x => { add(x.t, -x.v); x.n--; return x.n > 0; });
  // loan
  if(L.debt > .01){ const i = L.debt * .028; L.debt += i; const pay = Math.min(L.debt, Math.max(1.2, L.debt * .09)); add("Kredit to'lovi (foizi bilan)", -pay); L.debt -= pay; wealth.push(["Kredit foizi (oyiga 2,8%)", -i]); }
  // automatic saving rule
  if(L.rule === "jamgarma" && L.cash > 4){ const s = Math.min(SALARY * .2, L.cash - 4); L.cash -= s; L.dep += s; lines.push(["Avtomatik jamg'arma (omonatga)", -s]); }
  // investments
  const ch = (k, g) => { if(L[k] > .01){ const d = L[k] * g; L[k] += d; wealth.push([ASSETS[k].t, d]); } };
  ch("dep", .014); ch("gold", .008 + gauss(r) * .035); ch("usd", .005 + gauss(r) * .018); ch("aksiya", .01 + gauss(r) * .06);
  if(L.biz > .01){ if(r() < .025){ const lost = L.biz * .6; L.biz -= lost; wealth.push(["Do'stning biznesi kasod bo'ldi", -lost]); L.events.push("biz_kasod"); } else ch("biz", .03); }
  if(L.pir > .01){ L.pirM++; if(L.pirM <= L.pirLife){ add("«Loyiha» to'lovi (oyiga 10%)", L.pir * .1); } else { wealth.push(["«Loyiha» yopildi, pul qaytmadi", -L.pir]); L.pir = 0; L.events.push("piramida"); } }
  // body and family
  L.health = clamp(L.health + (L.smoke ? -1 : .4) - (S.meters && S.meters.bosim > 75 ? 1 : 0) + (70 - L.health) * .02);
  L.happy = clamp(L.happy + (55 - L.happy) * .04 - (S.meters && S.meters.bosim > 70 ? 2 : 0) - (L.gamble > 50 ? 3 : 0) - (L.debt > 40 ? 2 : 0));
  if(!L.betsThisMonth) L.gamble = clamp(L.gamble - 3); L.betsThisMonth = 0;
  L.ledger = { m: S.m, lines, wealth, cash: L.cash };
  return L.ledger;
}
export const netWorth = L => L.cash + L.dep + L.gold + L.usd + L.aksiya + L.biz + L.pir - L.debt;
// one bet in the bookmaker app: 45% chance to win 1.9x (expected loss about 15%)
export function bet(L, v, r){
  v = Math.min(v, Math.max(0, L.cash)); if(v <= 0) return null;
  const win = r() < .45; L.cash -= v; L.betsThisMonth++;
  if(win){ L.cash += v * 1.9; L.gamble = clamp(L.gamble + 6); L.lostGamble -= v * .9; }
  else { L.gamble = clamp(L.gamble + 10); L.lostGamble += v; }
  L.happy = clamp(L.happy - 1);
  return { win, v };
}

// ---------------- district economy ----------------
const TAX_SEAS = [.85, .8, .95, 1, 1, .95, .9, .9, 1, 1.2, 1.35, 1.1];
const PRICE_SEAS = {
  kartoshka: [1.15, 1.25, 1.35, 1.4, 1.3, 1.05, .85, .7, .65, .7, .85, 1.0],
  piyoz: [1.2, 1.4, 1.6, 1.7, 1.5, 1.0, .7, .55, .5, .6, .8, 1.0]
};
export const GOODS = {
  kartoshka: { t: "Kartoshka", base: 4000, sig: .12, rot: .025 },
  piyoz: { t: "Piyoz", base: 3200, sig: .25, rot: .035 }
};
export const OMBOR_CAP = 1500; // tonnes of cold storage
const SEV = { mild: .78, normal: 1, harsh: 1.3 };
export const SEV_T = { mild: "iliq qish", normal: "odatiy qish", harsh: "qattiq qish" };
export function freshEcon(seed){
  const r = mulberry(seed || 7);
  const sev = []; for(let y = 0; y < 6; y++){ const x = r(); sev.push(x < .25 ? "mild" : x < .72 ? "normal" : "harsh"); }
  const shock = {}; for(const g in GOODS){ shock[g] = []; for(let y = 0; y < 7; y++) shock[g].push(Math.exp(gauss(r) * GOODS[g].sig)); }
  return { nazorat: 1, koef: "", sev, shock, komir: 1700, ombor: { kartoshka: 0, piyoz: 0 }, price: {}, priceHist: { kartoshka: [], piyoz: [] }, hist: [], eksport: false, lastShort: false };
}
export function komirPrice(mo){ const s = seasonOfMonth(mo); return { summer: .72, autumn: .86, winter: 1.15, spring: .8 }[s]; } // mln so'm per tonne
export function komirNeed(E, m){ const mo = m % 12, y = Math.floor((m + 1) / 12); const f = SEV[E.sev[Math.min(y, E.sev.length - 1)]] || 1; return (mo === 11 || mo <= 1 ? 650 : (mo === 10 || mo === 2) ? 200 : 0) * f; }
// probabilities the weather service gives in September for the coming winter
export function winterForecast(E, m){
  const y = Math.floor((m + 4) / 12); const truth = E.sev[Math.min(y, E.sev.length - 1)];
  return { mild: { mild: .5, normal: .38, harsh: .12 }, normal: { mild: .22, normal: .56, harsh: .22 }, harsh: { mild: .1, normal: .4, harsh: .5 } }[truth];
}
export function goodPrice(E, g, m, r){
  const mo = m % 12, y = Math.floor((m + 5) / 12); const G = GOODS[g];
  const p = G.base * PRICE_SEAS[g][mo] * E.shock[g][Math.min(y, 6)] * (1 + (r ? gauss(r) * (g === "piyoz" ? .06 : .035) : 0)) * Math.pow(1.007, m);
  return Math.round(p / 10) * 10;
}
// forecast for k months ahead: mean and band (so'm/kg)
export function goodForecast(E, g, m, k){
  const mo = m % 12, G = GOODS[g];
  const cur = E.price[g] || goodPrice(E, g, m);
  const est = cur / (G.base * PRICE_SEAS[g][mo] * E.shock[g][Math.min(Math.floor((m + 5) / 12), 6)] * Math.pow(1.007, m)) * E.shock[g][Math.min(Math.floor((m + 5) / 12), 6)];
  const newHarvest = Math.floor((m + 5) / 12) !== Math.floor((m + k + 5) / 12);
  const mean = G.base * PRICE_SEAS[g][(mo + k) % 12] * Math.pow(1.007, m + k) * (newHarvest ? 1 : est);
  const band = mean * (.05 + .04 * k + (newHarvest ? G.sig : 0));
  return { mean, lo: mean - band, hi: mean + band };
}
export const tonValue = (t, p) => t * p / 1e6; // mlrd so'm
export const TAX_BASE = 2.6; // mlrd per month, own revenues of the district budget
const EV = [.22, .15, .1];
export function taxPlan(E, m){ const mo = m % 12, y = Math.floor(m / 12); const k = E.koef === "prog" ? 1.08 : E.koef === "chek" ? 1.05 : 1; return TAX_BASE * TAX_SEAS[mo] * Math.pow(1.05, y) * k; }
export function taxExpected(E, m, tadbir){ const ev = EV[E.nazorat] + (E.koef === "prog" ? .03 : E.koef === "chek" ? .015 : 0); return taxPlan(E, m) * (1 - ev) / (1 - .15) * (.9 + tadbir / 500); }
// what the district must pay every month whatever the hokim decides (mlrd so'm): the budget runs out on these
export const MAND = [
  ["Maktab, bog'cha va poliklinikalar kommunal to'lovi", mo => .36 * [1.9, 1.8, 1.3, 1, 1, 1, 1.05, 1.05, 1, 1.1, 1.35, 1.85][mo]],
  ["Obodonlashtirish va ko'cha yoritish", mo => [3, 4, 5, 6, 7, 8].includes(mo) ? .26 : .17],
  ["Yo'llarni saqlash va qor tozalash", mo => [11, 0, 1].includes(mo) ? .28 : .13],
  ["Bog'cha va maktab oshxonalari", mo => [6, 7].includes(mo) ? .1 : .24],
  ["Bayram tadbirlari (viloyat topshirig'i)", mo => mo === 2 ? .3 : mo === 8 ? .38 : mo === 11 ? .18 : 0]
];
export const AVARIYA = ["Suv quvuri yorildi: shoshilinch ta'mir", "Transformator kuydi: yangisi olindi", "Maktab tomi oqdi: shoshilinch ta'mir", "Qozonxona qozoni ishdan chiqdi", "Ko'prik tayanchi yemirildi", "Kanalizatsiya kollektori to'sildi", "Bog'cha isitish tizimi buzildi", "Sel: ariq va yo'l yuvilib ketdi"];
// expected obligations over a year (shown when the year's budget arrives)
export function mandYear(y){ let t = 0; for(let mo = 0; mo < 12; mo++) for(const [, f] of MAND) t += f(mo); return (t + 12 * .3 * .42) * Math.pow(1.06, y); }
// one month for the district; returns report pieces and side effects to apply
export function econMonth(S, r){
  const E = S.econ, m = S.m, mo = m % 12; const out = { lines: [], flags: [] };
  for(const g in GOODS){ E.price[g] = goodPrice(E, g, m, r); E.priceHist[g].push([m, E.price[g]]); if(E.priceHist[g].length > 24) E.priceHist[g].shift(); }
  // taxes
  const plan = taxPlan(E, m), fact = taxExpected(E, m, S.groups.tadbir) * (1 + gauss(r) * .05);
  E.hist.push([m, plan, fact]); if(E.hist.length > 24) E.hist.shift();
  S.budget += fact - plan; out.tax = { plan, fact };
  if(fact < plan * .87) out.flags.push("soliq_kam");
  if(E.nazorat === 2){ S.groups.tadbir = clamp(S.groups.tadbir - 1.5); }
  if(E.nazorat === 0){ S.groups.tadbir = clamp(S.groups.tadbir + .8); }
  // coal
  const need = komirNeed(E, m);
  if(need > 0){
    if(E.komir >= need){ E.komir -= need; out.komir = { need, short: 0 }; E.lastShort = false; }
    else { const short = need - E.komir; E.komir = 0; const cost = short * komirPrice(mo) * 1.5 / 1000; S.budget -= cost; out.komir = { need, short, cost }; out.flags.push("komir_kam"); E.lastShort = true; }
  }
  // reserve stocks: spoilage and storage cost
  let st = 0;
  for(const g in GOODS){ const t = E.ombor[g]; if(t > 0){ E.ombor[g] = t * (1 - GOODS[g].rot); st += t; } }
  if(st > 0){ const c = st / 100 * .0035; S.budget -= c; out.ombor = { cost: c, rot: true }; }
  // obligations: utilities, kitchens, roads, holidays, breakdowns, and loans or programmes the hokim took on
  const grow = Math.pow(1.06, Math.floor(m / 12)), mand = [];
  for(const [t, f] of MAND){ let v = f(mo) * grow; if(E.tejash > 0 && (t.startsWith("Obod") || t.startsWith("Yo'l"))) v *= .5; if(v > .001) mand.push([t, v]); }
  if(r() < .3) mand.push([AVARIYA[Math.floor(r() * AVARIYA.length)], .15 + r() * .55]);
  for(const x of S.recur || []) if(x.n > 0){ mand.push([x.t, x.v]); x.n--; }
  S.recur = (S.recur || []).filter(x => x.n > 0);
  if(E.tejash > 0) E.tejash--;
  out.mand = mand; out.mandTot = mand.reduce((a, x) => a + x[1], 0); S.budget -= out.mandTot;
  return out;
}
// buy or sell reserve stock; returns { ok, msg, mlrd }
export function trade(S, g, t, kind){
  const E = S.econ, p = E.price[g] || goodPrice(E, g, S.m);
  if(kind === "buy"){
    const used = E.ombor.kartoshka + E.ombor.piyoz; t = Math.min(t, OMBOR_CAP - used); if(t <= 0) return { ok: false, msg: "Ombor to'la" };
    const v = tonValue(t, p * 1.02); if(v > S.budget) return { ok: false, msg: "Budjetda mablag' yetmaydi" };
    S.budget -= v; E.ombor[g] += t; return { ok: true, mlrd: -v, t };
  }
  t = Math.min(t, E.ombor[g]); if(t <= 0) return { ok: false, msg: "Omborda yo'q" };
  const high = PRICE_SEAS[g][S.m % 12] >= 1.3;
  if(kind === "sell"){ const v = tonValue(t, p * .95); S.budget += v; E.ombor[g] -= t; return { ok: true, mlrd: v, t, trust: high ? t / 200 : 0 }; }
  if(kind === "export"){ const v = tonValue(t, p * 1.22) - t / 100 * .03; S.budget += v; E.ombor[g] -= t; return { ok: true, mlrd: v, t, trust: high ? -t / 200 : 0 }; }
  return { ok: false };
}
export function buyKomir(S, t){ const v = t * komirPrice(S.m % 12) / 1000; if(v > S.budget + 5) return { ok: false, msg: "Budjetda mablag' yetmaydi" }; S.budget -= v; S.econ.komir += t; return { ok: true, mlrd: -v }; }

// ---------------- discipline ----------------
export const SANCTION = ["", "Hayfsan", "Jarima: maoshning 30%", "Lavozimidan ozod etish"];
export function freshDisc(){ return { pts: 0, level: 0, last: -99, log: [] }; }
// add a fault; returns the new sanction level if one is applied
export function fault(S, why){
  const D = S.disc; D.pts++; D.log.push({ m: S.m, why });
  if(D.pts >= 3){ D.pts = 0; D.level = Math.min(3, D.level + 1); D.last = S.m; if(D.level === 2) S.life.jarima = true; return D.level; }
  return 0;
}
// after 12 clean months with good trust a sanction expires
export function discRelief(S, trustNow){ const D = S.disc; if(D.level > 0 && D.level < 3 && S.m - D.last >= 12 && trustNow >= 55 && !D.log.some(l => S.m - l.m < 6)){ D.level--; D.last = S.m; return true; } return false; }
// chance that money taken from the budget is found this month
export function auditRisk(S){ const L = S.life; if(L.taken <= 0) return L.repaidM >= 0 && S.m - L.repaidM < 8 ? .015 : 0; return Math.min(.6, .05 + L.taken / 120 + (S.m - L.takenM) * .012); }
