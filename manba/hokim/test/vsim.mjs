import { freshFisc, fiscMonth, fiscYear, mulberry, debtGdp, defGdp, RATING } from "../src/vsim.js";
const runs = +(process.argv[2] || 200), agg = { kassa: 0, minCash: [], def: [[], [], [], [], []], debt: [[], [], [], [], []], rating: [] };
for(let r = 0; r < runs; r++){
  const rnd = mulberry(r + 3); const S = { m: 0, fisc: freshFisc(), groups: { biznes: 55 }, meters: { bosim: 30 } };
  let minC = 99;
  for(S.m = 0; S.m < 60; S.m++){
    const o = fiscMonth(S, rnd); if(o.flags.includes("kassa")){ agg.kassa++; S.fisc.limitAdd = (S.fisc.limitAdd || 0) + 10; S.fisc.cash += 10; S.fisc.debt += 10; S.fisc.ytd.borrow += 10; } minC = Math.min(minC, S.fisc.cash);
    if(r === 0 && S.m < 14) console.log(S.m, "rev", o.rev.toFixed(1), "exp", o.exp.toFixed(1), "int", o.int.toFixed(2), "borrow", o.borrow.toFixed(1), "cash", S.fisc.cash.toFixed(1), "def%", defGdp(S.fisc).toFixed(2), "debt%", debtGdp(S.fisc).toFixed(1));
    if(S.m % 12 === 11){ const y = fiscYear(S); agg.def[Math.floor(S.m / 12)].push(y.def); agg.debt[Math.floor(S.m / 12)].push(y.debt); }
  }
  agg.minCash.push(minC); agg.rating.push(S.fisc.rating);
}
const avg = a => (a.reduce((x, y) => x + y, 0) / a.length).toFixed(2);
console.log({ kassaPerGame: (agg.kassa / runs).toFixed(2), minCash: avg(agg.minCash), def: agg.def.map(avg), debt: agg.debt.map(avg), rating: avg(agg.rating), R: RATING(+avg(agg.rating)) });
