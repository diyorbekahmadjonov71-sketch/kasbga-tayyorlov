// Generate a save at quarter QI following strategy: rad | bajardi
import fs from "fs"; import { Story } from "inkjs";
const [,, QI, MODE, OUT] = process.argv; const qiT = +QI;
const json = fs.readFileSync("build/story.json", "utf8");
const src = fs.readFileSync("src/data.js", "utf8");
const PLAN = eval(src.slice(src.indexOf("export const PLAN"), src.indexOf("export const STAJ")).replace("export const PLAN =", "(").replace(/;\s*$/, ")"));
const st = new Story(json); const sites = {}; const cards = [];
for(const n of ["m", "g", "pul", "ko", "qur", "keyin", "karta", "sahna"]) st.BindExternalFunction(n, (...a) => { if(n === "qur") sites[a[0]] = { kind: a[1], done: 0, stage: "done" }; if(n === "karta" && !cards.includes(a[0])) cards.push(a[0]); return 0; }, false);
for(let qi = 0; qi < qiT; qi++){
  st.variablesState["yil"] = Math.floor(qi / 4) + 1;
  const p = PLAN[qi]; const items = typeof p === "function" ? p({ buyruq: st.variablesState["buyruq"], sotildi: st.variablesState["sotildi"] }) : p;
  for(const k of items){ st.ChoosePathString(k); let g = 0; while(g++ < 60){ while(st.canContinue) st.Continue(); const ch = st.currentChoices; if(!ch.length) break; let i = 0; if(k === "m_buyruq"){ const j = ch.findIndex(c => MODE === "rad" ? /Rad etaman/.test(c.text) : /Bajaraman/.test(c.text)); if(j >= 0) i = j; } if(k === "m_ishsiz"){ const j = ch.findIndex(c => /Yo'q|Yoʻq/.test(c.text)); if(j >= 0) i = j; } st.ChooseChoiceIndex(i); } }
}
const S = { v: 1, qi: qiT, step: 0, phase: "start", ayol: MODE === "rad", name: "", meters: { viloyat: 48, halol: 78, bosim: 55 }, groups: { oila: 62, yosh: 60, ishchi: 57, keksa: 61, fermer: 58, tadbir: 56 }, budget: 21.4,
  ind: { aholi: 214600 + qiT * 700, kids: 18400, mtt: 71 + qiT * .3, orin: 35500, oquvchi: 41200 * Math.pow(1.005, qiT), ishsiz: 5.4 - qiT * .04, kambag: 7.1 - qiT * .07, suv: 82.4, yol: 34, havo: 66, migr: 11800 },
  prev: null, births: { 2024: 4690, 2025: 4520, 2026: 4310, 2027: 4290, 2028: 4190, 2029: 4100, 2030: 4010 }, yb: 0, cards, cardYear: Object.fromEntries(cards.map(c => [c, 0])), sched: [], sites, world: { smoke: false }, log: [], malaka: 1, maxBosim: 55, panel: 3, sport: false, ended: null, ink: st.state.toJson(), flags: {} };
for(const y of Object.keys(S.births)) if(+y >= 2027 + Math.floor(qiT / 4)) delete S.births[y];
fs.writeFileSync(OUT, JSON.stringify(S));
console.log("save", OUT, "buyruq", st.variablesState["buyruq"], "bytes", fs.statSync(OUT).size);
