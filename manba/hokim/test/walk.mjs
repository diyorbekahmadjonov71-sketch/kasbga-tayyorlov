// Headless walker: plays the full PLAN with random choices many times, checks ink runtime errors and coverage.
import fs from "fs";
import { Story } from "inkjs";
const json = fs.readFileSync("build/story.json", "utf8");
const src = fs.readFileSync("src/data.js", "utf8");
const defined0 = [...fs.readFileSync("build/story.ink", "utf8").matchAll(/^=== (\w+) ===/gm)].map(m => m[1]);
// crude extraction of PLAN from data.js
const planSrc = src.slice(src.indexOf("export const PLAN"), src.indexOf("export const STAJ"));
const PLAN = eval(planSrc.replace("export const PLAN =", "(") .replace(/;\s*$/, ")"));
const allKnots = new Set();
const visited = new Map(); const endings = {}; const errors = [];
const S0 = () => ({ trust: 55, vil: 60, hal: 70, bud: 38 });
for(let run = 0; run < 600; run++){
  const st = new Story(json);
  const sched = []; let ended = null;
  for(const n of ["m", "g", "pul", "ko", "qur", "keyin", "karta", "sahna", "hamyon", "baxt", "sogliq", "odat", "intizom", "xazina", "pora", "invest", "qarz", "tolov", "rejim", "ochish", "toy", "komir_gacha", "zaxira", "sotish", "soliq", "uyi", "ipoteka", "ijro", "vada_ber", "majburiyat", "tejash"]) st.BindExternalFunction(n, (...a) => { if(n === "keyin") sched.push(a); return 0; }, false);
  st.BindExternalFunction("stavka", () => Math.random() < .45 ? 1 : 0, false);
  const EXTRA = defined0.filter(k => /^(h_|e_|k_kompyuter|k_tender|k_avto|k_majlis|l_|o_orin|s_navroz|s_aqua|s_muz|s_qovun|n_yangi|c_|t_maktab|s_kech|b_kamomad)/.test(k));
  let cur = ""; st.onError = (m) => errors.push(cur + ": " + m + " yil=" + st.variablesState["yil"] + " suv=" + st.variablesState["suv"] + " soxta=" + st.variablesState["soxta_royxat"] + " b=" + st.variablesState["buyruq"]);
  const strat = run % 4; // 0 random, 1 first, 2 last, 3 comply
  for(let qi = 0; qi < 20 && !ended; qi++){
    st.variablesState["yil"] = Math.floor(qi / 4) + 1; st.variablesState["ishonch"] = 40 + (run % 40); st.variablesState["halollik"] = 30 + (run % 60);
    const p = PLAN[qi]; const items = typeof p === "function" ? p({ buyruq: st.variablesState["buyruq"], sotildi: st.variablesState["sotildi"] }) : p;
    const due = sched.splice(0).map(a => a[0]);
    // life & economy knots: a few random ones every quarter with random variables
    const life = []; for(let i = 0; i < 4; i++) life.push(EXTRA[Math.floor(Math.random() * EXTRA.length)]);
    for(const v of ["grant", "k_bekzod", "k_sevara", "chekadi"]) st.variablesState[v] = Math.random() < .5;
    st.variablesState["naqd"] = Math.floor(Math.random() * 60) - 5; st.variablesState["k_summa"] = 9; st.variablesState["jazo"] = 1 + Math.floor(Math.random() * 2);
    st.variablesState["toy_tur"] = ["kichik", "katta", "homiy"][run % 3];
    const ends = qi === 19 && run % 7 === 0 ? ["m_hayfsan"] : [];
    for(const k of [...due, ...life, ...items, ...ends]){
      try { st.ChoosePathString(k); } catch(e){ errors.push("missing knot " + k); continue; }
      visited.set(k, (visited.get(k) || 0) + 1); cur = k;
      let guard = 0;
      while(guard++ < 200){
        while(st.canContinue){ const t = st.Continue(); if(/\{|\}|\[|\]|->/.test(t)) errors.push("raw markup in " + k + ": " + t.slice(0, 80)); }
        const ch = st.currentChoices; if(!ch.length) break;
        let i = strat === 1 ? 0 : strat === 2 ? ch.length - 1 : Math.floor(Math.random() * ch.length);
        if(strat === 3){ const j = ch.findIndex(c => /Bajaraman|Olaman/.test(c.text)); if(j >= 0) i = j; }
        st.ChooseChoiceIndex(i);
      }
      if(st.variablesState["yakun"]){ ended = st.variablesState["yakun"]; break; }
    }
  }
  endings[ended || "none"] = (endings[ended || "none"] || 0) + 1;
}
// list knots defined
const defined = [...fs.readFileSync("build/story.ink", "utf8").matchAll(/^=== (\w+) ===/gm)].map(m => m[1]);
const never = defined.filter(k => !visited.has(k));
console.log("errors:", [...new Set(errors)].slice(0, 15));
console.log("endings:", endings);
console.log("knots defined", defined.length, "never visited:", never);
