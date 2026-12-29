// Collects every line the game can show (narration, characters, hokim's answers, news headlines)
// by playing the story many times with random choices. Output: ovoz/lines.json
// Run from the manba/hokim folder after "node build.mjs":  node ovoz/collect.mjs
import fs from "fs";
import { Story } from "inkjs";
import { hashLine, voiceParams } from "../src/voice.js";
import { createTil } from "../src/til.js";
import { CHARS, PLAN, HOT, MUST, FOLLOW } from "../src/data.js";
import { MORE, MORE_FOLLOW, MORE_MUST, templateSpots } from "../src/hot.js";

const json = fs.readFileSync("build/story.json", "utf8");
// the story holds marks, the Uzbek texts are in storytil.json (the recorded voices are Uzbek only)
const TL = createTil({ texts: JSON.parse(fs.readFileSync("build/storytil.json", "utf8")), lang: "uz" }), tx = s => TL.tx(s), fill = x => Array.isArray(x) ? TL.T(...x) : x;
const out = new Map();
const add = (who, text, spec, ayol) => {
  if(!text) return;
  const v = voiceParams(who, spec, ayol);
  const h = hashLine(v.who, text);
  if(!out.has(h)) out.set(h, { h, who: v.who, text, female: v.female, pitch: +v.pitch.toFixed(3), rate: +v.rate.toFixed(3) });
};
const tagsOf = arr => { const o = {}; (arr || []).forEach(t => { const i = t.indexOf(":"); o[(i < 0 ? t : t.slice(0, i)).trim()] = i < 0 ? true : t.slice(i + 1).trim(); }); return o; };
const RUNS = +(process.argv[2] || 400);
const EXTRA = [...json.matchAll(/"(h_[a-z_]+|e_[a-z_]+|k_kompyuter|k_tender_maktab|k_avtopark|k_majlis|l_[a-z_]+|o_orinbosar[12]|s_navroz|s_aquapark|s_muz|s_qovun|n_yangi_yil|c_[a-z]+|t_maktab_avtobus|s_kech_[a-z0-9]+|b_kamomad|n_oylik_kechikdi|m_hayfsan|m_intizom_ozod|m_xazina_fosh|m_pora_fosh|m_qarz_yakun)"/g)].map(m => m[1]).filter((v, i, a) => a.indexOf(v) === i);
const res = (w, ayol) => w === "turmush" ? (ayol ? "rustam" : "feruza") : w;
// same apostrophe rules as build.mjs, so the hash matches the text the game shows
const conv = t => t.replace(/([oOgG])'(?=[A-Za-z])/g, "$1ʻ").replace(/([A-Za-z])'(?=[A-Za-z])/g, "$1ʼ").replace(/([gG])'(?=[\s,.;:!?»"\)\]])/g, "$1ʻ");
// a place's resident is either a CHARS id or an inline { n, r, spec }; inline residents speak as "hot_<id>"
const spot = (h, id, say) => { const inl = typeof h.who !== "string"; add(inl ? "hot_" + id.replace(/_tek$/, "") : h.who, conv(fill(say)), inl ? h.who.spec : CHARS[h.who].spec, false); };
for(const h of [...HOT, ...MUST, ...MORE, ...MORE_MUST, ...templateSpots()]) spot(h, h.id, h.say);
for(const [id, f] of Object.entries({ ...FOLLOW, ...MORE_FOLLOW })) for(const v of [f.ok, f.no]) spot(f, id, v.say);
for(let run = 0; run < RUNS; run++){
  const ayol = run % 2 === 1;
  const st = new Story(json); const sched = [];
  for(const n of ["m", "g", "pul", "ko", "qur", "keyin", "karta", "sahna", "hamyon", "baxt", "sogliq", "odat", "intizom", "xazina", "pora", "invest", "qarz", "tolov", "rejim", "ochish", "toy", "komir_gacha", "zaxira", "sotish", "soliq", "uyi", "ipoteka", "ijro", "vada_ber", "majburiyat", "tejash"]) st.BindExternalFunction(n, (...a) => { if(n === "keyin") sched.push(a[0]); return 0; }, false);
  st.BindExternalFunction("stavka", () => Math.random() < .5 ? 1 : 0, false);
  st.variablesState["ayol"] = ayol;
  let ended = false;
  for(let qi = 0; qi < 20 && !ended; qi++){
    st.variablesState["yil"] = Math.floor(qi / 4) + 1; st.variablesState["chorak"] = qi % 4 + 1;
    st.variablesState["ishonch"] = 30 + (run * 7) % 60; st.variablesState["halollik"] = 30 + (run * 11) % 60; st.variablesState["viloyat_ish"] = 20 + (run * 13) % 70;
    const p = PLAN[qi]; const items = typeof p === "function" ? p({ buyruq: st.variablesState["buyruq"], sotildi: st.variablesState["sotildi"] }) : p;
    const life = []; for(let i = 0; i < 3; i++) life.push(EXTRA[Math.floor(Math.random() * EXTRA.length)]);
    for(const v of ["grant", "k_bekzod", "k_sevara", "chekadi"]) st.variablesState[v] = Math.random() < .5;
    st.variablesState["toy_tur"] = ["kichik", "katta", "homiy"][run % 3]; st.variablesState["jazo"] = 1 + run % 2;
    for(const k of [...sched.splice(0), ...life, ...items]){
      try { st.ChoosePathString(k); } catch(e){ continue; }
      let first = true, news = false, guard = 0;
      while(guard++ < 200){
        while(st.canContinue){
          const text = tx(st.Continue()); const T = tagsOf(st.currentTags);
          if(first){ news = T.kind === "yangilik"; if(news) add(null, tx(T.title) || text); first = false; }
          if(news || !text) continue;
          const w0 = res(T.who, ayol); const who = w0 && CHARS[w0] ? w0 : null;
          add(who, text, who ? CHARS[who].spec : null, ayol);
        }
        const ch = st.currentChoices; if(!ch.length) break;
        ch.forEach(c => add("hokim", tx(c.text), null, ayol));
        st.ChooseChoiceIndex(run % 5 === 0 ? 0 : run % 5 === 1 ? ch.length - 1 : Math.floor(Math.random() * ch.length));
      }
      if(st.variablesState["yakun"]){ ended = true; break; }
    }
  }
}
const list = [...out.values()];
fs.writeFileSync("ovoz/lines.json", JSON.stringify(list, null, 1));
const chars = list.reduce((a, l) => a + l.text.length, 0);
console.log(`${list.length} ta satr, ${chars} ta belgi -> ovoz/lines.json`);
