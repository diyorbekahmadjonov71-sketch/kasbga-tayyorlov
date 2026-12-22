// Minister mode: the state budget month by month (trillion so'm). Starting numbers follow the draft 2027 State Budget law and Budgetnoma.
export const OY = ["Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun", "Iyul", "Avgust", "Sentyabr", "Oktyabr", "Noyabr", "Dekabr"];
export const Y0 = 2027;
// 2027 draft: revenue 416, spending 464.7 (incl. 28.5 interest), overall fiscal deficit 83.4 = 3% of GDP 2 802; debt ~25% of GDP;
// debt repayment 43.9; one limit of 85 for new borrowing to support the budget.
export const BASE = { gdp: 2802, rev: 416, exp: 436.2, int: 28.5, quasi: 34.7, debt: 615, principal: 43.9, limit: 85, cash: 22, usd: 12080 };
const RS = [.86, .86, 1.0, 1.04, .95, 1.0, 1.0, 1.0, 1.0, 1.05, 1.04, 1.2]; // revenue by month (sum 12)
const XS = [.74, .86, .96, 1.0, 1.0, 1.0, 1.02, .96, 1.0, 1.0, 1.04, 1.42]; // spending by month (December rush)
const norm = a => { const s = a.reduce((x, y) => x + y, 0); return a.map(v => v * 12 / s); };
const RSN = norm(RS), XSN = norm(XS);
export const clamp = (v, a = 0, b = 100) => Math.max(a, Math.min(b, v));
export function mulberry(a){ return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const gauss = r => { let u = 0, v = 0; while(!u) u = r(); while(!v) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };

export function freshFisc(){
  return {
    y: 0, plan: { rev: BASE.rev, exp: BASE.exp, quasi: BASE.quasi, gdp: BASE.gdp },
    gdp: BASE.gdp, g: 7, pi: 6, usd: BASE.usd, debt: BASE.debt, rate: BASE.int / BASE.debt, cash: BASE.cash,
    ytd: { rev: 0, exp: 0, int: 0, quasi: 0, borrow: 0, priv: 0, revPlan: 0, expPlan: 0 },
    hist: [], rexp: [], rrev: [], auction: BASE.limit / 12, shocks: [], rating: 50, outlook: 0, arrears: 0, tayyor: 0, qqs: "odatiy", tariff: 0,
    tejash: 0, gold: 1, reforms: {}, nextAdd: { rev: 0, exp: 0 }, lastYear: null
  };
}
export const RATING = s => s >= 72 ? "BBB-" : s >= 60 ? "BB+" : s >= 45 ? "BB" : s >= 35 ? "BB-" : "B+";
export const yieldUSD = E => 6.4 - (E.rating - 50) * .04 + (E.shocks.some(s => s.k === "bozor") ? 1.1 : 0);
export const yieldUZS = E => 12.25 + Math.max(0, E.pi - 6) * .8 - (E.rating - 50) * .03;
export const limitY = E => BASE.limit * Math.pow(1.14, E.y) + (E.limitAdd || 0);
export const debtGdp = E => { const k = Math.min(12, E.ytd.m || 0) / 12, prev = E.gdpPrev || E.gdp / 1.134; return E.debt / (prev + (E.gdp - prev) * k) * 100; };
// overall fiscal deficit this year, % of GDP (state budget deficit + lending financed by external debt)
export const defGdp = E => (E.ytd.exp + E.ytd.int + E.ytd.quasi - E.ytd.rev) / E.gdp * 100;
export const yearDefProj = E => { const m = Math.max(1, E.ytd.m || 1); const k = 12 / m; return (E.ytd.exp * (m < 12 ? 1 + (k - 1) * .98 : 1) + E.ytd.int * k + E.ytd.quasi * k - E.ytd.rev * k) / E.gdp * 100; };

// one month; returns report pieces
export function fiscMonth(S, r){
  const E = S.fisc, m = S.m, mo = m % 12, out = { lines: [], flags: [] };
  const sh = k => E.shocks.filter(s => s.k === k && s.n > 0).reduce((a, s) => a + s.v, 0);
  // revenue: plan share, noise, gold, remittances, VAT refund policy, recurring changes from decisions
  const qqs = E.qqs === "tez" ? -.012 : E.qqs === "sekin" ? .01 : 0;
  let rev = E.plan.rev / 12 * RSN[mo] * (1 + gauss(r) * .025 + sh("daromad") + qqs) * E.gold;
  for(const x of E.rrev) if(x.n !== 0){ rev += x.v; if(x.n > 0) x.n--; }
  // spending: plan share, December rush, recurring commitments; austerity trims the non-protected part
  let exp = E.plan.exp / 12 * XSN[mo] * (1 + sh("xarajat")) * (E.tejash > 0 ? .975 : 1);
  const extra = []; for(const x of E.rexp) if(x.n !== 0){ exp += x.v; extra.push([x.t, x.v]); if(x.n > 0) x.n--; }
  E.rexp = E.rexp.filter(x => x.n !== 0); E.rrev = E.rrev.filter(x => x.n !== 0);
  if(E.tejash > 0) E.tejash--;
  const int = E.debt * E.rate / 12, quasi = E.plan.quasi / 12, principal = BASE.principal * Math.pow(1.08, E.y) / 12;
  // financing: monthly domestic auctions (within the limit), project loans for the external-debt lending
  let borrow = Math.min(E.auction, Math.max(0, limitY(E) - E.ytd.borrow));
  const cash0 = E.cash;
  E.cash += rev - exp - int - principal + borrow;
  E.debt += borrow + quasi - principal;
  E.rate = (E.rate * (E.debt - borrow - quasi) + borrow * (.6 * yieldUSD(E) + .4 * yieldUZS(E)) / 100 + quasi * .035) / Math.max(1, E.debt);
  // exchange rate and revaluation of the external debt (about 80% of the stock)
  const dep = .004 + gauss(r) * .004 + sh("kurs");
  E.debt += E.debt * .8 * dep; E.usd *= 1 + dep;
  // inflation and growth drift towards their anchors
  E.pi += ((5.5 + Math.max(0, yearDefProj(E) - 3) * .5 + sh("infl") * 12) - E.pi) * .08 + E.tariff * .05;
  E.tariff = Math.max(0, E.tariff - .2);
  E.g += ((7 + sh("osish") * 12 + (S.groups.biznes - 55) * .02) - E.g) * .1;
  // year to date
  Object.assign(E.ytd, { rev: E.ytd.rev + rev, exp: E.ytd.exp + exp, int: E.ytd.int + int, quasi: E.ytd.quasi + quasi, borrow: E.ytd.borrow + borrow, m: mo + 1,
    revPlan: E.ytd.revPlan + E.plan.rev / 12 * RSN[mo], expPlan: E.ytd.expPlan + E.plan.exp / 12 * XSN[mo] });
  E.shocks.forEach(s => s.n--); E.shocks = E.shocks.filter(s => s.n > 0);
  // cash gap: payments stop
  if(E.cash < 1.5){ out.flags.push("kassa"); E.arrears++; } else if(E.cash < 6) out.flags.push("kassa_xavf");
  // rating drifts with debt, deficit and arrears
  const dg = debtGdp(E), dp = yearDefProj(E);
  E.rating = clamp(E.rating + (dg > 35 ? -.4 : dg < 28 ? .08 : 0) + (dp > 3.5 ? -.35 : dp < 2.8 ? .1 : 0) - (out.flags.includes("kassa") ? 1.5 : 0));
  Object.assign(out, { rev, exp, int, quasi, borrow, principal, extra, cash0, cash: E.cash, dep });
  E.hist.push({ m, rev, exp: exp + int, cash: E.cash, debt: dg, def: dp }); if(E.hist.length > 24) E.hist.shift();
  return out;
}
// end of a year: results, next year's plan (with the commitments taken this year), GDP
export function fiscYear(S){
  const E = S.fisc;
  const res = { y: Y0 + E.y, def: defGdp(E), debt: debtGdp(E), rev: E.ytd.rev, revPlan: E.ytd.revPlan, exp: E.ytd.exp + E.ytd.int, expPlan: E.ytd.expPlan + E.plan.exp * 0 + BASE.int, g: E.g, pi: E.pi, arrears: E.arrears, rating: RATING(E.rating), cash: E.cash };
  E.lastYear = res;
  const nom = (1 + E.g / 100) * (1 + E.pi / 100);
  E.gdpPrev = E.gdp; E.gdp *= nom; E.y++;
  E.plan = { rev: E.plan.rev * nom * (1 + E.nextAdd.rev), exp: E.plan.exp * nom * (1 + E.nextAdd.exp), quasi: E.plan.quasi * (1.1 + (E.reforms.qayta ? -.15 : 0)), gdp: E.gdp };
  E.nextAdd = { rev: 0, exp: 0 };
  E.ytd = { rev: 0, exp: 0, int: 0, quasi: 0, borrow: 0, priv: 0, revPlan: 0, expPlan: 0, m: 0 };
  E.arrears = 0; E.tayyor = 0; E.limitAdd = 0; E.auction = limitY(E) / 12;
  return res;
}
// personal life of the minister (million so'm)
// the minister's own money, million so'm. A big salary, but a villa, three children in expensive schools and the eldest in the USA:
// the family spends more than it earns and lives on its savings unless something changes
export const SALARY_V = 85;
export function freshLifeV(){ return { cash: 900, happy: 62, health: 80, debt: 0, ...lifeDefaults() }; }
export function lifeDefaults(){ return { usa: true, tuitionUSD: 27000, liveUSD: 1500, usa2: false, tuition2USD: 0, live2USD: 0, school: { sevara: 18, jasur: 7, mohinur: 6.5 }, upkeep: 27, rent: 0, loan: 0, loanPay: 0 }; }
export function fillLife(L){ const d = lifeDefaults(); for(const k in d) if(L[k] === undefined) L[k] = typeof d[k] === "object" ? { ...d[k] } : d[k]; return L; }
export function lifeMonthV(S, r){
  const L = fillLife(S.life), mo = S.m % 12, usd = (S.fisc && S.fisc.usd || 12080) / 1e6;
  const salary = SALARY_V + (mo === 11 ? SALARY_V : 0), rent = L.rent;
  const home = L.upkeep + r() * 4 + (mo === 0 || mo === 1 || mo === 11 ? 5 : 0); // winter gas and electricity for the house
  const school = Object.values(L.school).reduce((a, b) => a + b, 0);
  const usa = (L.usa ? L.liveUSD : 0) * usd + (L.usa2 ? L.live2USD : 0) * usd;
  const tuition = ((mo === 0 && S.m > 0) || mo === 7) ? ((L.usa ? L.tuitionUSD : 0) + (L.usa2 ? L.tuition2USD : 0)) * usd : 0;
  const loan = L.loan > 0 ? Math.min(L.loan + L.loan * .02, L.loanPay + L.loan * .02) : 0;
  if(L.loan > 0) L.loan = Math.max(0, L.loan - Math.max(0, loan - L.loan * .02));
  const spend = home + school + usa + tuition + loan;
  L.cash += salary + rent - spend;
  L.happy = clamp(L.happy + (L.happy < 50 ? .6 : -.2) - (L.cash < 0 ? 3 : 0)); L.health = clamp(L.health + (S.meters.bosim > 70 ? -1.2 : .3));
  return { salary, rent, home, school, usa, tuition, loan, spend, cash: L.cash };
}
