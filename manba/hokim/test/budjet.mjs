// Budget pressure check: PLAN knots with random choices + monthly obligations + yearly budget. How soon does the money run out?
import fs from "fs";
import { Story } from "inkjs";
import { freshEcon, econMonth, buyKomir, mulberry } from "../src/sim.js";
import { BUDGET_YEAR } from "../src/data.js";
const json = fs.readFileSync("build/story.json", "utf8");
const src = fs.readFileSync("src/data.js", "utf8");
const planSrc = src.slice(src.indexOf("export const PLAN"), src.indexOf("export const STAJ"));
const PLAN = eval(planSrc.replace("export const PLAN =", "(").replace(/;\s*$/, ")"));
const runs = +(process.argv[2] || 200), res = { low: 0, firstLow: [], endB: [], minB: [], spend: [], mand: [], kam: 0 };
for(let r = 0; r < runs; r++){
  const rnd = mulberry(r + 11), st = new Story(json);
  const S = { m: 0, econ: freshEcon(r * 17 + 3), budget: BUDGET_YEAR[0], groups: { tadbir: 55 }, meters: { bosim: 40 }, recur: [] };
  let spend = 0, mandT = 0, first = -1, minB = 99, lastKam = -9;
  for(const n of ["m", "g", "ko", "qur", "keyin", "karta", "sahna", "hamyon", "baxt", "sogliq", "odat", "intizom", "xazina", "pora", "invest", "qarz", "tolov", "rejim", "ochish", "toy", "komir_gacha", "zaxira", "sotish", "soliq", "uyi", "ipoteka", "ijro", "vada_ber", "tejash"]) st.BindExternalFunction(n, (...a) => { if(n === "tejash") S.econ.tejash = a[0]; return 0; }, false);
  st.BindExternalFunction("pul", v => { S.budget += v; if(v < 0) spend -= v; return 0; }, false);
  st.BindExternalFunction("majburiyat", (t, v, n) => { S.recur.push({ t, v, n }); return 0; }, false);
  st.BindExternalFunction("stavka", () => 0, false);
  const play = k => { try { st.ChoosePathString(k); } catch(e){ return; } let g = 0; while(g++ < 200){ while(st.canContinue) st.Continue(); const ch = st.currentChoices; if(!ch.length) break; st.ChooseChoiceIndex(Math.floor(rnd() * ch.length)); } };
  for(let qi = 0; qi < 20; qi++){
    st.variablesState["yil"] = Math.floor(qi / 4) + 1;
    if(qi % 4 === 0 && qi > 0) S.budget += BUDGET_YEAR[qi / 4];
    const p = PLAN[qi]; const items = typeof p === "function" ? p({ buyruq: "", sotildi: false }) : p;
    for(const k of items) if(!k.startsWith("@")) { st.variablesState["budjet"] = Math.round(S.budget); play(k); }
    for(let i = 0; i < 3; i++, S.m++){
      if(S.m % 12 === 8) buyKomir(S, Math.max(0, 2400 - S.econ.komir));
      const e = econMonth(S, rnd); mandT += e.mandTot;
      if(S.budget < 3 && S.m - lastKam >= 3){ lastKam = S.m; res.kam++; st.variablesState["budjet"] = Math.round(S.budget); play("b_kamomad"); }
      minB = Math.min(minB, S.budget); if(S.budget < 3){ res.low++; if(first < 0) first = S.m; }
    }
  }
  res.firstLow.push(first < 0 ? 60 : first); res.endB.push(S.budget); res.minB.push(minB); res.spend.push(spend / 5); res.mand.push(mandT / 5);
}
const avg = a => (a.reduce((x, y) => x + y, 0) / a.length).toFixed(1);
console.log({ runs, lowMonthsPerGame: (res.low / runs).toFixed(1), firstLowMonth: avg(res.firstLow), kamomadPerGame: (res.kam / runs).toFixed(1), minBudget: avg(res.minB), endBudget: avg(res.endB), decisionSpendPerYear: avg(res.spend), obligationsPerYear: avg(res.mand) });
