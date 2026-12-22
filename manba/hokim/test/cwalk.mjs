// Headless walker for the border-guard story: every planned, family and consequence knot with random choices.
import fs from "fs";
import { Story } from "inkjs";
import * as esbuild from "esbuild";
await esbuild.build({ entryPoints: ["src/cdata.js"], bundle: true, outfile: "build/cdata.test.mjs", format: "esm", platform: "node", logLevel: "error" });
const { PLAN, FAMILY, CHARS, CARDS, POSTS, KIND } = await import("../build/cdata.test.mjs");
const json = fs.readFileSync("build/cstory.json", "utf8"), src = fs.readFileSync("build/cstory.ink", "utf8");
const defined = [...src.matchAll(/^=== (\w+) ===/gm)].map(m => m[1]);
const whos = [...new Set([...src.matchAll(/#who:(\w+)/g)].map(m => m[1]))].filter(w => w !== "turmush" && w !== "boshliq" && !CHARS[w]);
const cards = [...new Set([...src.matchAll(/(?:#karta:|karta\(")(\w+)/g)].map(m => m[1]))].filter(c => !CARDS[c]);
const kinds = [...new Set([...src.matchAll(/#kind:(\w+)/g)].map(m => m[1]))].filter(k => !KIND[k]);
const EXTRA = ["cn_qidiruv_oqibat", "cn_savdo_oqibat", "cn_soxta_oqibat", "cn_pora_fosh", "ch_pul_yetmaydi", "ch_tun_qongiroq", "ch_tun_janjal"];
const visited = new Map(), errors = [];
for(let run = 0; run < 200; run++){
  const st = new Story(json);
  for(const n of ["m", "baxt", "hamyon", "sogliq", "pora", "ochish", "karta", "sahna", "keyin", "unvon", "oila", "navbat"]) st.BindExternalFunction(n, () => 0, false);
  let cur = ""; st.onError = m => errors.push(cur + ": " + m);
  for(let m = 0; m < 60; m++){
    const vs = st.variablesState; vs["yil"] = Math.floor(m / 12) + 1; vs["oy"] = m % 12; vs["ayol"] = run % 2 === 1; vs["attest_ok"] = run % 3 !== 0; vs["pora_bor"] = run % 4 === 0; vs["toliq"] = m * 7; vs["xato_soni"] = run % 9;
    const list = [...((PLAN[POSTS[Math.floor(m / 12)]] || {})[m % 12] || []), ...(FAMILY[m] ? [FAMILY[m]] : []), EXTRA[Math.floor(Math.random() * EXTRA.length)]];
    for(const k of list){
      try { st.ChoosePathString(k); } catch(e){ errors.push("missing knot " + k); continue; }
      visited.set(k, (visited.get(k) || 0) + 1); cur = k; let g = 0;
      while(g++ < 200){ while(st.canContinue){ const t = st.Continue(); if(/\{|\}|\[|\]|->/.test(t)) errors.push("raw markup in " + k + ": " + t.slice(0, 80)); } const ch = st.currentChoices; if(!ch.length) break; st.ChooseChoiceIndex(Math.floor(Math.random() * ch.length)); }
    }
  }
}
console.log("errors:", [...new Set(errors)].slice(0, 15));
console.log("unknown speakers:", whos, "unknown cards:", cards, "unknown kinds:", kinds);
console.log("knots", defined.length, "never visited:", defined.filter(k => !visited.has(k)));
