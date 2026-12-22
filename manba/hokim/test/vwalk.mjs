// Headless walker for the minister story: every month's plan, department and evening knots with random choices.
import fs from "fs";
import { Story } from "inkjs";
import * as esbuild from "esbuild";
await esbuild.build({ entryPoints: ["src/vdata.js"], bundle: true, outfile: "build/vdata.test.mjs", format: "esm", platform: "node", loader: { ".glb": "base64", ".png": "dataurl" }, logLevel: "error", nodePaths: ["node_modules"] });
const { monthPlan, DEPT, DEPT_FIX, CHARS, CARDS, TOUR, FAMILY } = await import("../build/vdata.test.mjs");
const json = fs.readFileSync("build/vstory.json", "utf8");
const src = fs.readFileSync("build/vstory.ink", "utf8");
const defined = [...src.matchAll(/^=== (\w+) ===/gm)].map(m => m[1]);
const whos = [...new Set([...src.matchAll(/#who:(\w+)/g)].map(m => m[1]))].filter(w => w !== "turmush" && !CHARS[w]);
const cards = [...new Set([...src.matchAll(/(?:#karta:|karta\(")(\w+)/g)].map(m => m[1]))].filter(c => !CARDS[c]);
const visited = new Map(), errors = [];
const EXTRA = ["b_kassa", "n_reyting_tush", "n_reyting_kot", "n_taqchil", "n_yaxshi_yil", "m_pora_fosh", "v_yakun", "vs_dilfuza", "vs_rashid", "vs_jasurbek", "vh_kech", "vh_telefon", "vh_janjal", "vh_tugilgan", "vh_ultimatum", "vh_sovuq", "vh_kechki", "t_kol_intizom"];
for(let run = 0; run < 300; run++){
  const st = new Story(json); const sched = [];
  for(const n of ["m", "g", "xarajat", "daromad", "bir", "tushum", "qarz", "xususiy", "limit", "reyt", "infl", "osish", "tejash", "qqs", "tarif", "islohot", "tayyor", "keyin", "karta", "sahna", "ochish", "ijro", "baxt", "hamyon", "sogliq", "pora", "shok", "kelasi", "oila"]) st.BindExternalFunction(n, (...a) => { if(n === "keyin") sched.push(a[0]); return 0; }, false);
  let cur = ""; st.onError = m => errors.push(cur + ": " + m);
  for(let m = 0; m < 60; m++){
    const vs = st.variablesState; vs["yil"] = Math.floor(m / 12) + 1; vs["oy"] = m % 12; vs["tayyor_p"] = [40, 100][run % 2]; vs["gazna"] = Math.random() * 20; vs["reyting"] = ["BB", "BB+", "BB-"][run % 3]; vs["ochiqlik_bor"] = run % 2 === 0; vs["limit_qoldi"] = run % 3 ? 20 : 3;
    const fx = DEPT_FIX[m % 12];
    const dept = Object.values(DEPT).flat(); vs["aqsh"] = run % 4 !== 0 || m < 10; vs["kech_qoldi"] = run % 2 === 0; vs["hamyon_t"] = "120";
    const list = [...sched.splice(0), ...monthPlan(m), ...(fx ? [fx[1]] : []), ...(m === 0 ? [...TOUR.map(t => t[1]), "vh_birinchi_kech"] : [dept[Math.floor(Math.random() * dept.length)]]), ...(FAMILY[m] ? [FAMILY[m]] : []), ...(m % 9 === 5 ? ["vh_pul_tanqis"] : []), EXTRA[Math.floor(Math.random() * EXTRA.length)]];
    for(const k of list){
      try { st.ChoosePathString(k); } catch(e){ errors.push("missing knot " + k); continue; }
      visited.set(k, (visited.get(k) || 0) + 1); cur = k; let g = 0;
      while(g++ < 200){ while(st.canContinue){ const t = st.Continue(); if(/\{|\}|\[|\]|->/.test(t)) errors.push("raw markup in " + k + ": " + t.slice(0, 80)); } const ch = st.currentChoices; if(!ch.length) break; st.ChooseChoiceIndex(Math.floor(Math.random() * ch.length)); }
    }
  }
}
console.log("errors:", [...new Set(errors)].slice(0, 15));
console.log("unknown speakers:", whos, "unknown cards:", cards);
console.log("knots", defined.length, "never visited:", defined.filter(k => !visited.has(k)));
