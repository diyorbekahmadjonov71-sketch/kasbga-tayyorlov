// Generates mp3 files for every line with Microsoft Azure Speech (uz-UZ-MadinaNeural / uz-UZ-SardorNeural).
// Free tier (F0) covers 0.5 million characters per month.
//   AZURE_KEY=... AZURE_REGION=westeurope node ovoz/azure.mjs ../../docs/oyinlar/ovoz
// Already generated files are skipped, so the script can be stopped and run again.
import fs from "fs";
import path from "path";
import { speakable } from "../src/voice.js";

const KEY = process.env.AZURE_KEY, REGION = process.env.AZURE_REGION || "westeurope";
const OUT = process.argv[2] || "../../docs/oyinlar/ovoz";
if(!KEY){ console.error("AZURE_KEY o'rnatilmagan. README dagi ko'rsatmaga qarang."); process.exit(1); }
const lines = JSON.parse(fs.readFileSync("ovoz/lines.json", "utf8"));
fs.mkdirSync(OUT, { recursive: true });
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const pct = v => (v >= 1 ? "+" : "") + Math.round((v - 1) * 100) + "%";
async function one(l){
  const file = path.join(OUT, l.h + ".mp3");
  if(fs.existsSync(file) && fs.statSync(file).size > 500) return "skip";
  const voice = l.female ? "uz-UZ-MadinaNeural" : "uz-UZ-SardorNeural";
  const ssml = `<speak version="1.0" xml:lang="uz-UZ"><voice name="${voice}"><prosody pitch="${pct(l.pitch)}" rate="${pct(l.rate)}">${esc(speakable(l.text))}</prosody></voice></speak>`;
  for(let tries = 0; tries < 4; tries++){
    const r = await fetch(`https://${REGION}.tts.speech.microsoft.com/cognitiveservices/v1`, {
      method: "POST",
      headers: { "Ocp-Apim-Subscription-Key": KEY, "Content-Type": "application/ssml+xml", "X-Microsoft-OutputFormat": "audio-24khz-48kbitrate-mono-mp3", "User-Agent": "kasb-sinovi" },
      body: ssml
    });
    if(r.ok){ fs.writeFileSync(file, Buffer.from(await r.arrayBuffer())); return "ok"; }
    if(r.status === 429){ await new Promise(res => setTimeout(res, 3000 * (tries + 1))); continue; }
    throw new Error(r.status + " " + (await r.text()).slice(0, 200));
  }
  throw new Error("429: juda ko'p so'rov");
}
let done = 0, skipped = 0;
for(let i = 0; i < lines.length; i += 3){
  const res = await Promise.all(lines.slice(i, i + 3).map(one));
  res.forEach(r => r === "skip" ? skipped++ : done++);
  if(i % 60 === 0) console.log(`${i + res.length}/${lines.length}`);
}
const have = lines.filter(l => fs.existsSync(path.join(OUT, l.h + ".mp3"))).map(l => l.h);
fs.writeFileSync(path.join(OUT, "index.json"), JSON.stringify(have));
console.log(`Tayyor: ${done} ta yangi, ${skipped} ta avvaldan bor. ${OUT}/index.json yozildi (${have.length} ta fayl).`);
