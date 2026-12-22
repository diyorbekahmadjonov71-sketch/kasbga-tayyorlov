// Greedy balance check: simulate meters like the engine, pick options greedily by trust+integrity.
import fs from "fs"; import { Story } from "inkjs";
const json = fs.readFileSync("build/story.json", "utf8");
const src = fs.readFileSync("src/data.js", "utf8");
const PLAN = eval(src.slice(src.indexOf("export const PLAN"), src.indexOf("export const STAJ")).replace("export const PLAN =", "(").replace(/;\s*$/, ")"));
const W = { oila: 30, yosh: 22, ishchi: 16, keksa: 12, fermer: 12, tadbir: 8 };
const clamp = v => Math.max(0, Math.min(100, v));
function run(mode){
  const st = new Story(json); let ev = [];
  for(const n of ["m", "g", "pul", "ko", "qur", "keyin", "karta", "sahna"]) st.BindExternalFunction(n, (...a) => { ev.push([n, a]); return 0; }, false);
  const S = { g: { oila: 55, yosh: 55, ishchi: 55, keksa: 55, fermer: 55, tadbir: 55 }, m: { viloyat: 60, halol: 70, bosim: 20 }, bud: 38, sched: [] };
  const trust = () => Object.keys(W).reduce((a, k) => a + S.g[k] * W[k], 0) / 100;
  const apply = (S, list) => { for(const [n, a] of list){ if(n === "g") S.g[a[0]] = clamp(S.g[a[0]] + a[1]); if(n === "m") S.m[a[0]] = clamp(S.m[a[0]] + a[1]); if(n === "pul") S.bud += a[0]; if(n === "keyin") S.sched.push(a); } };
  const score = list => { let t = 0, h = 0, v = 0, b = 0, p = 0; for(const [n, a] of list){ if(n === "g") t += a[1] * W[a[0]] / 100; if(n === "m" && a[0] === "halol") h += a[1]; if(n === "m" && a[0] === "viloyat") v += a[1]; if(n === "m" && a[0] === "bosim") b += a[1]; if(n === "pul") p += a[0]; } return mode === "good" ? t * 2 + h * .6 + v * .15 - b * .1 + p * .05 : mode === "obey" ? v + p * .2 : -t; };
  const runK = k => {
    st.variablesState["ishonch"] = Math.round(trust()); st.variablesState["halollik"] = Math.round(S.m.halol); st.variablesState["viloyat_ish"] = Math.round(S.m.viloyat);
    st.ChoosePathString(k); ev = [];
    let g = 0;
    while(g++ < 100){
      while(st.canContinue) st.Continue();
      apply(S, ev); ev = [];
      const ch = st.currentChoices; if(!ch.length) break;
      let best = 0, bs = -1e9;
      for(let i = 0; i < ch.length; i++){
        const snap = st.state.toJson(); ev = [];
        st.ChooseChoiceIndex(i); let gg = 0; while(gg++ < 50){ while(st.canContinue) st.Continue(); if(!st.currentChoices.length) break; st.ChooseChoiceIndex(0); }
        // penalise delayed bad news crudely
        const sc = score(ev) - ev.filter(e => e[0] === "keyin" && /^n_/.test(e[1][0]) && !/chiroq|gisht_filtr/.test(e[1][0])).length * 4;
        if(sc > bs){ bs = sc; best = i; }
        st.state.LoadJson(snap); ev = [];
      }
      st.ChooseChoiceIndex(best);
    }
  };
  let end = null;
  for(let qi = 0; qi < 20 && !end; qi++){
    st.variablesState["yil"] = Math.floor(qi / 4) + 1;
    if(qi % 4 === 0 && qi) S.bud += [38, 40, 36, 34, 42][qi / 4];
    const due = S.sched.filter(x => x[1] > 0 && x[2] <= qi); S.sched = S.sched.filter(x => !(x[1] > 0 && x[2] <= qi));
    for(const d of due) runK(d[0]);
    const p = PLAN[qi]; const items = typeof p === "function" ? p({ buyruq: st.variablesState["buyruq"], sotildi: st.variablesState["sotildi"] }) : p;
    for(const k of items){ const before = S.sched.length; runK(k); S.sched.slice(before).forEach(x => x[2] = qi + (x[1] <= 0 ? 0 : x[1])); if(st.variablesState["yakun"]){ end = st.variablesState["yakun"]; break; } }
    const now = S.sched.filter(x => x[1] <= 0); S.sched = S.sched.filter(x => x[1] > 0); for(const d of now) runK(d[0]);
    for(const k in S.g) S.g[k] += (50 - S.g[k]) * .03;
    S.m.bosim = clamp(S.m.bosim + (qi >= 8 ? 9 : 6) - 8);
    if(qi % 4 === 3) console.log(mode, "year", qi / 4 + .25 | 0, "trust", trust().toFixed(1), "vil", S.m.viloyat.toFixed(0), "hal", S.m.halol.toFixed(0), "bud", S.bud.toFixed(1), "buyruq", st.variablesState["buyruq"]);
  }
  console.log(mode, "END", end, "trust", trust().toFixed(1), "halol", S.m.halol, "vil", S.m.viloyat);
}
run("good"); run("obey"); run("bad");
