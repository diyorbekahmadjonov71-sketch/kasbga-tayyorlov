// Balance check of the month models: personal cash and district taxes/coal over 60 months.
import { freshLife, freshEcon, freshDisc, lifeMonth, econMonth, buyKomir, netWorth, mulberry } from "../src/sim.js";
const runs = +(process.argv[2] || 300); const agg = { neg: 0, soliqKam: 0, komirKam: 0, endCash: [], endWorth: [], budget: [] };
for(let r = 0; r < runs; r++){
  const rnd = mulberry(r + 1);
  const S = { m: 0, life: freshLife(), econ: freshEcon(r * 31 + 7), disc: freshDisc(), budget: 38, groups: { tadbir: 55 }, meters: { bosim: 40 } };
  const rule = r % 3 === 0 ? "jamgarma" : r % 3 === 1 ? "turmush" : ""; S.life.rule = rule;
  for(S.m = 0; S.m < 60; S.m++){
    const mo = S.m % 12;
    if([1, 8, 13, 20, 25].includes(S.m)) S.life.cash -= 9;
    if(r % 2 && [8, 13, 20, 25, 32, 37, 44, 49, 56].includes(S.m)) S.life.cash -= 8.5;
    if(mo === 5) S.life.cash -= 8;
    if(rnd() < .3) S.life.cash -= 1.5 + rnd() * 4;
    if(S.m === 15) S.life.cash -= 25;
    if(S.m === 45) S.life.cash -= 50;
    if(mo === 8){ const need = Math.max(0, 2400 - S.econ.komir); buyKomir(S, need); }
    if(mo === 0) S.budget += 22;
    const e = econMonth(S, rnd); if(e.flags.includes("soliq_kam")) agg.soliqKam++; if(e.flags.includes("komir_kam")) agg.komirKam++;
    lifeMonth(S, rnd);
    if(S.life.cash < 0){ agg.neg++; S.life.debt += -S.life.cash + 2; S.life.cash = 2; }
  }
  agg.endCash.push(S.life.cash); agg.endWorth.push(netWorth(S.life)); agg.budget.push(S.budget);
}
const avg = a => (a.reduce((x, y) => x + y, 0) / a.length).toFixed(1);
console.log({ runs, negMonthsPerGame: (agg.neg / runs).toFixed(2), soliqKamPerGame: (agg.soliqKam / runs).toFixed(2), komirKamPerGame: (agg.komirKam / runs).toFixed(2), endCash: avg(agg.endCash), endWorth: avg(agg.endWorth), budget: avg(agg.budget) });
