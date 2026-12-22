/* ================= animated scenes ================= */
const SW = 800, GY = 262;
let SN = 0;
const seeded = seed => { let s = (seed % 2147483646) + 1; return () => (s = s * 16807 % 2147483647) / 2147483647; };
const CONF = ["#e0483e","#f0b429","#14a3ad","#5e548e","#2a9d8f","#ff8fab","#ffffff"];

function sky(t){
 const id = "sk" + (SN++);
 const c = t === "night" ? ["#16213e","#33466f"] : (t === "eve" ? ["#f0965f","#fde0bc"] : ["#8fd3e8","#e8f7fb"]);
 let s = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient></defs><rect width="800" height="320" fill="url(#${id})"/>`;
 if(t === "night"){ const r = seeded(7); for(let i = 0; i < 30; i++) s += `<circle cx="${(r() * 800).toFixed(0)}" cy="${(r() * 150).toFixed(0)}" r="${(r() * 1.4 + .5).toFixed(1)}" fill="#fff" class="tw" style="animation-delay:-${(r() * 3).toFixed(1)}s"/>`; s += `<circle cx="680" cy="56" r="22" fill="#fdf3c7"/><circle cx="690" cy="50" r="20" fill="${c[0]}"/>`; }
 else s += `<circle cx="${t === "eve" ? 120 : 690}" cy="${t === "eve" ? 150 : 58}" r="${t === "eve" ? 34 : 26}" fill="${t === "eve" ? "#ffd27a" : "#fff3b0"}"/>`;
 if(t !== "night") s += `<g class="drift"><ellipse cx="200" cy="60" rx="46" ry="14" fill="#fff" opacity=".85"/><ellipse cx="228" cy="52" rx="26" ry="14" fill="#fff" opacity=".85"/></g><g class="drift d2"><ellipse cx="520" cy="38" rx="38" ry="11" fill="#fff" opacity=".7"/><ellipse cx="542" cy="32" rx="22" ry="11" fill="#fff" opacity=".7"/></g>`;
 return s;
}
function ground(c1, c2){ return `<rect y="${GY}" width="800" height="58" fill="${c1}"/><rect y="${GY}" width="800" height="5" fill="${c2}"/>`; }
function houses(seed, night){
 const r = seeded(seed); let s = "";
 for(let i = 0; i < 9; i++){ const x = i * 96 - 20 + r() * 20, h = 46 + r() * 40, w = 70 + r() * 20, col = ["#e9dcc3","#e3d3b6","#d9cbb0","#efe3cc"][i % 4];
  s += `<rect x="${x.toFixed(0)}" y="${(GY - h).toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" fill="${col}" opacity=".9"/><rect x="${x.toFixed(0)}" y="${(GY - h - 5).toFixed(0)}" width="${w.toFixed(0)}" height="6" fill="#bda98a" opacity=".9"/>`;
  for(let j = 0; j < 2; j++) s += `<rect x="${(x + 12 + j * 30).toFixed(0)}" y="${(GY - h + 14).toFixed(0)}" width="16" height="14" fill="${night ? "#ffd56b" : "#9cc9d8"}" opacity=".9"/>`; }
 for(let i = 0; i < 5; i++){ const x = 40 + i * 180 + r() * 40; s += `<rect x="${x.toFixed(0)}" y="${GY - 30}" width="6" height="30" fill="#7a5a3a"/><circle cx="${(x + 3).toFixed(0)}" cy="${GY - 42}" r="${(16 + r() * 8).toFixed(0)}" fill="#6fae5c"/><circle cx="${(x - 5).toFixed(0)}" cy="${GY - 36}" r="12" fill="#5d9c4c"/>`; }
 return s;
}
function skyline(seed){
 const r = seeded(seed); let s = "";
 for(let i = 0; i < 12; i++){ const x = i * 70 - 10, h = 70 + r() * 110, w = 58 + r() * 18;
  s += `<rect x="${x}" y="${(GY - h).toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" fill="${["#b9ccd8","#a9bfcd","#c6d6df"][i % 3]}"/>`;
  for(let y = GY - h + 10; y < GY - 14; y += 18) s += `<rect x="${x + 10}" y="${y.toFixed(0)}" width="${(w - 20).toFixed(0)}" height="6" fill="#e8f1f5" opacity=".7"/>`; }
 return s;
}
function room(wall, trim, floor){ return `<rect width="800" height="${GY}" fill="${wall}"/><rect y="${GY - 56}" width="800" height="56" fill="${trim}"/><rect y="${GY}" width="800" height="58" fill="${floor}"/><path d="M0 ${GY + 18}H800M0 ${GY + 38}H800" stroke="#000" stroke-opacity=".07"/>`; }
function win(x, y, w, h, night){ const id = "wn" + (SN++); return `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath></defs><rect x="${x - 6}" y="${y - 6}" width="${w + 12}" height="${h + 12}" fill="#fff"/><g clip-path="url(#${id})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${night ? "#22325a" : "#bfe6f3"}"/>${[0,1,2,3,4].map(i => `<rect x="${x + i * w / 5 + 4}" y="${y + h - 30 - (i % 3) * 16}" width="${w / 5 - 8}" height="${40 + (i % 3) * 16}" fill="${night ? "#3a4c78" : "#a7c4d2"}"/>`).join("")}</g><path d="M${x + w / 2} ${y}V${y + h}M${x} ${y + h / 2}H${x + w}" stroke="#fff" stroke-width="5"/>`; }

const BG = {
 street:t => sky(t) + houses(3, t === "night") + ground("#d7cdb9", "#bfb39c"),
 field:t => sky(t) + `<path d="M0 ${GY - 40}Q200 ${GY - 90} 420 ${GY - 50}T800 ${GY - 60}V${GY}H0z" fill="#a8cf8c"/><path d="M0 ${GY - 20}Q260 ${GY - 60} 520 ${GY - 24}T800 ${GY - 30}V${GY}H0z" fill="#8cbf73"/>` + ground("#a9c77a", "#93b465") + `<path d="M0 ${GY + 22}H800M0 ${GY + 44}H800" stroke="#7fa457" stroke-width="3"/>`,
 city:t => sky(t) + skyline(5) + ground("#cdd3d6", "#b3bbbf"),
 office:t => room("#efe7da", "#e3d6c2", "#b98a5a") + win(40, 40, 180, 140, t === "night") + `<rect x="600" y="58" width="110" height="74" fill="#fff" stroke="#8a6a45" stroke-width="5"/><path d="M606 126l30-36 22 22 18-14 28 28z" fill="#7fb59a"/><circle cx="688" cy="80" r="9" fill="#f0b429"/><rect x="738" y="${GY - 46}" width="34" height="46" rx="4" fill="#b5653a"/><path d="M755 ${GY - 46}c-24-30-10-56 0-70 10 14 24 40 0 70z" fill="#4f9a57"/>`,
 hall:t => room("#ece4d6", "#dccfb8", "#8f6b4f") + [70, 230, 570, 730].map(x => `<rect x="${x - 16}" y="20" width="32" height="${GY - 76}" fill="#f7f1e6"/><rect x="${x - 22}" y="14" width="44" height="12" fill="#e2d5bf"/>`).join("") + `<path d="M330 ${GY - 70}V80a70 70 0 0 1 140 0V${GY - 70}z" fill="${t === "night" ? "#22325a" : "#bfe6f3"}" stroke="#fff" stroke-width="8"/><path d="M400 12v-0" />`,
 school:t => room("#f4ecd0", "#e8dcb4", "#c49a6c") + win(24, 46, 130, 120, t === "night") + `<rect x="226" y="30" width="348" height="118" rx="4" fill="#8a5a36"/><rect x="234" y="38" width="332" height="102" fill="#2f5d4a"/><text x="400" y="80" text-anchor="middle" font-size="22" fill="#e9f2ec" font-family="Rubik,sans-serif">3x + 5 = 20</text><text x="400" y="112" text-anchor="middle" font-size="18" fill="#cfe3d7" font-family="Rubik,sans-serif">x = 5</text><rect x="300" y="140" width="40" height="5" fill="#fff"/>`,
 clinic:t => room("#e2f1ee", "#cfe6e1", "#bcc8cc") + `<rect x="610" y="70" width="90" height="${GY - 70}" fill="#f8fbfb" stroke="#9bb8b3" stroke-width="4"/><rect x="638" y="96" width="34" height="34" rx="6" fill="#fff"/><path d="M650 100h10v10h10v10h-10v10h-10v-10h-10v-10h10z" fill="#d23f3f"/><rect x="60" y="60" width="90" height="110" rx="4" fill="#fff" stroke="#c9dcd8" stroke-width="3"/><path d="M72 120h18l8-22 10 40 8-18h22" stroke="#d23f3f" stroke-width="3" fill="none"/>`,
 airport:t => room("#e6ebee", "#d6dde1", "#9aa5ab") + `<rect x="330" y="28" width="470" height="170" fill="${t === "night" ? "#1e2c4d" : "#bfe2f0"}"/><rect x="330" y="150" width="470" height="48" fill="#8a949a"/><path d="M330 174H800" stroke="#fff" stroke-dasharray="20 14" stroke-width="3"/>${[0,1,2,3].map(i => `<rect x="${330 + i * 118}" y="28" width="6" height="170" fill="#cfd8dd"/>`).join("")}<rect x="60" y="22" width="250" height="36" rx="4" fill="#1d2b33"/><text x="185" y="46" text-anchor="middle" font-size="15" font-weight="700" fill="#f0b429" font-family="Rubik,sans-serif">PASPORT NAZORATI</text>`,
 bank:t => room("#e4ecf4", "#d2dde9", "#8c97a3") + `<circle cx="560" cy="84" r="38" fill="#1565c0"/><circle cx="560" cy="84" r="26" fill="none" stroke="#fff" stroke-width="4"/><text x="560" y="91" text-anchor="middle" font-size="20" font-weight="800" fill="#fff" font-family="Rubik,sans-serif">B</text>` + [480, 640].map(x => `<rect x="${x}" y="${GY - 40}" width="6" height="40" fill="#c4a14c"/><circle cx="${x + 3}" cy="${GY - 42}" r="6" fill="#c4a14c"/>`).join("") + `<path d="M486 ${GY - 34}Q563 ${GY - 14} 640 ${GY - 34}" stroke="#b3263a" stroke-width="5" fill="none"/>`,
 cafe:t => room("#f6e6cf", "#e9cfa9", "#9d6b45") + `<g opacity=".25">${Array.from({length:16}, (_, i) => `<rect x="${i * 52}" y="${GY - 52}" width="26" height="26" fill="#14a3ad"/>`).join("")}</g><rect x="70" y="36" width="190" height="104" rx="6" fill="#2b2b2b"/><text x="165" y="64" text-anchor="middle" font-size="16" fill="#f0b429" font-weight="700" font-family="Rubik,sans-serif">MENYU</text><path d="M90 84h130M90 102h110M90 120h120" stroke="#ddd" stroke-width="3"/>` + [420, 560, 700].map((x, i) => `<path d="M${x} 0v40" stroke="#555" stroke-width="2"/><g class="sw" style="animation-delay:-${i * .7}s"><path d="M${x - 20} 58q20-24 40 0z" fill="#f0b429"/><circle cx="${x}" cy="60" r="5" fill="#fff6cc"/></g>`).join(""),
 it:t => room("#edf1f5", "#dfe5ec", "#7d8791") + win(20, 40, 160, 130, t === "night") + `<rect x="230" y="70" width="10" height="${GY - 70}" fill="#dfe5ec"/>`
};

/* ----- buildings (centred at x, standing on GY) ----- */
function sign(x, y, w, txt, bg, fg){ return `<rect x="${x - w / 2}" y="${y}" width="${w}" height="24" rx="4" fill="${bg}"/><text x="${x}" y="${y + 17}" text-anchor="middle" font-size="14" font-weight="800" fill="${fg || "#fff"}" font-family="Rubik,sans-serif" letter-spacing=".04em">${txt}</text>`; }
function shade(x, y, w, h){ return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#000" opacity=".08"/>`; }
const BLD = {
 pharmacy:(x) => { const l = x - 100, t = GY - 128; return `<rect x="${l}" y="${t}" width="200" height="128" fill="#f7faf8"/>${shade(x, t, 100, 128)}<rect x="${l - 8}" y="${t - 12}" width="216" height="14" fill="#1f9d6b"/>${sign(x, t + 14, 130, "DORIXONA", "#1f9d6b")}<g class="pulse"><rect x="${x - 10}" y="${t - 66}" width="20" height="50" rx="3" fill="#22c07a"/><rect x="${x - 25}" y="${t - 51}" width="50" height="20" rx="3" fill="#22c07a"/></g><rect x="${x - 3}" y="${t - 16}" width="6" height="6" fill="#555"/><rect x="${x - 24}" y="${GY - 74}" width="48" height="74" fill="#a7dbe9" stroke="#1f9d6b" stroke-width="4"/><rect x="${l + 14}" y="${GY - 90}" width="52" height="50" fill="#c6ebf3" stroke="#1f9d6b" stroke-width="3"/><rect x="${x + 34}" y="${GY - 90}" width="52" height="50" fill="#c6ebf3" stroke="#1f9d6b" stroke-width="3"/><path d="M${l + 18} ${GY - 66}h44M${x + 38} ${GY - 66}h44" stroke="#1f9d6b" stroke-width="2"/>${[0,1,2].map(i => `<rect x="${l + 20 + i * 14}" y="${GY - 80}" width="9" height="12" fill="${CONF[i]}"/><rect x="${x + 40 + i * 14}" y="${GY - 80}" width="9" height="12" fill="${CONF[i + 2]}"/>`).join("")}`; },
 wedding:(x) => { const l = x - 125, t = GY - 136; let s = `<rect x="${l}" y="${t}" width="250" height="136" fill="#fff1dc"/>${shade(x, t, 125, 136)}<path d="M${x - 46} ${t}a46 46 0 0 1 92 0z" fill="#e2ae48"/><path d="M${x} ${t - 46}v-18" stroke="#e2ae48" stroke-width="4"/><circle cx="${x}" cy="${t - 66}" r="5" fill="#e2ae48"/><rect x="${l - 6}" y="${t - 6}" width="262" height="10" fill="#d9a441"/>${sign(x, t + 12, 140, "TO'YXONA", "#c2185b")}`;
  [-80, 0, 80].map(d => { s += `<path d="M${x + d - 24} ${GY}V${GY - 62}a24 24 0 0 1 48 0V${GY}z" fill="#ffd98a" stroke="#d9a441" stroke-width="3"/>`; });
  for(let i = 0; i < 13; i++){ const px = l + 6 + i * 19.8, py = t - 4 + Math.sin(i / 12 * Math.PI) * 14; s += `<circle cx="${px.toFixed(0)}" cy="${py.toFixed(0)}" r="4" fill="${CONF[i % 6]}" class="blink" style="animation-delay:-${(i % 4) * .25}s"/>`; }
  return s; },
 emptybld:(x, st) => { const l = x - 100, t = GY - 120; let s = `<rect x="${l}" y="${t}" width="200" height="120" fill="#c8c2b8"/>${shade(x, t, 100, 120)}<rect x="${l - 6}" y="${t - 8}" width="212" height="10" fill="#9e968a"/><path d="M${l + 140} ${t + 10}l-10 26 12 10-8 22" stroke="#857d71" stroke-width="2" fill="none"/>`;
  [l + 20, l + 130].forEach(wx => { s += `<rect x="${wx}" y="${GY - 96}" width="50" height="44" fill="#4f4b45"/><path d="M${wx - 4} ${GY - 90}l58 32M${wx - 4} ${GY - 58}l58-32" stroke="#a27b52" stroke-width="7"/>`; });
  s += `<rect x="${x - 22}" y="${GY - 70}" width="44" height="70" fill="#6f665b"/><path d="M${x - 26} ${GY - 52}h52M${x - 26} ${GY - 26}h52" stroke="#a27b52" stroke-width="7"/>${sign(x, t + 10, 70, "BO'SH", "#7d7569")}`;
  if(st === "leak") s += `<path d="M${l + 40} ${t - 8}l20 14 18-14z" fill="#4f4b45"/>` + [0,1,2].map(i => `<circle cx="${l + 58}" cy="${t + 10}" r="3" fill="#7cc7f0" class="drip" style="animation-delay:${i * .5}s"/>`).join("");
  return s; },
 greenhouse:(x, st) => { const small = st === "small"; const n = small ? 1 : 4, bw = 78, l = x - (small ? 140 : n * bw / 2); let s = "";
  for(let i = 0; i < n; i++){ const bx = l + i * bw; s += `<path d="M${bx} ${GY}V${GY - 60}a39 44 0 0 1 78 0V${GY}z" fill="#dff3ec" fill-opacity=".85" stroke="#7fb7a3" stroke-width="3"/><path d="M${bx + 39} ${GY - 104}V${GY}" stroke="#7fb7a3" stroke-width="2"/>`; for(let j = 0; j < 3; j++) s += `<circle cx="${bx + 16 + j * 23}" cy="${GY - 22}" r="12" fill="#4f9a57"/><circle cx="${bx + 12 + j * 23}" cy="${GY - 26}" r="3.5" fill="#e0483e"/><circle cx="${bx + 21 + j * 23}" cy="${GY - 18}" r="3.5" fill="#e0483e"/>`; }
  if(small){ s += `<rect x="${l + 96}" y="${GY - 4}" width="190" height="8" fill="#8a6a45" opacity=".5"/>` + [0,1,2,3,4].map(i => `<rect x="${l + 110 + i * 36}" y="${GY - 28}" width="4" height="28" fill="#8a6a45"/>`).join("") + sign(l + 200, GY - 70, 120, "1,5 ga BO'SH", "#8a6a45"); }
  return s; },
 school:(x, st) => { const l = x - 120, t = GY - 120; let s = `<rect x="${l}" y="${t}" width="240" height="120" fill="#d9775b"/>${shade(x, t, 120, 120)}<path d="M${l - 12} ${t}L${x} ${t - 56}L${l + 252} ${t}z" fill="#8b3a2e"/><circle cx="${x}" cy="${t - 22}" r="13" fill="#fff"/><path d="M${x} ${t - 30}v8l6 4" stroke="#333" stroke-width="2" fill="none"/>`;
  for(let r = 0; r < 2; r++) for(let c = 0; c < 4; c++){ if(r === 1 && (c === 1 || c === 2)) continue; s += `<rect x="${l + 18 + c * 56}" y="${t + 16 + r * 50}" width="36" height="30" fill="#c5e8f3" stroke="#fff" stroke-width="3"/>`; }
  s += `<rect x="${x - 22}" y="${GY - 56}" width="44" height="56" fill="#6b3b2b"/>${sign(x, t + 2, 90, "MAKTAB", "#8b3a2e")}`;
  if(st === "broken") s += `<path d="M${x + 30} ${t - 34}l30 22-18 8z" fill="#2c1d18"/><path d="M${l + 180} ${t + 6}l-8 22 10 16-6 20" stroke="#6b2b22" stroke-width="3" fill="none"/>` + [0,1,2].map(i => `<circle cx="${x + 50}" cy="${t + 2}" r="3" fill="#7cc7f0" class="drip" style="animation-delay:${i * .45}s"/>`).join("") + `<path d="M${x + 38} ${GY - 14}h24l-3 14h-18z" fill="#8a949a"/>`;
  return s; },
 road:(x, st) => { let s = `<rect y="${GY + 6}" width="800" height="34" fill="${st === "ok" ? "#3d4248" : "#5a5f65"}"/>`;
  if(st === "ok") s += `<path d="M0 ${GY + 23}H800" stroke="#fff" stroke-width="3" stroke-dasharray="26 18"/><rect y="${GY + 6}" width="800" height="3" fill="#fff" opacity=".15"/>`;
  if(st === "bad" || st === "stopped") s += [90, 260, 470, 650].map((px, i) => `<ellipse cx="${px}" cy="${GY + 22 + (i % 2) * 6}" rx="${26 + (i % 3) * 8}" ry="7" fill="#2e3236"/>`).join("") + `<ellipse cx="470" cy="${GY + 22}" rx="20" ry="4" fill="#8fc6e0" opacity=".7"/>`;
  if(st === "build" || st === "stopped") s += `<rect x="0" y="${GY + 6}" width="${st === "build" ? 420 : 300}" height="34" fill="#2a2e33"/>` + [330, 380, 430].map(px => `<path d="M${px - 9} ${GY + 30}l9-28 9 28z" fill="#f28c28"/><rect x="${px - 6}" y="${GY + 14}" width="12" height="4" fill="#fff"/>`).join("");
  if(st === "stopped") s += `<rect x="520" y="${GY - 46}" width="150" height="34" fill="#c9372f"/><text x="595" y="${GY - 23}" text-anchor="middle" font-size="15" font-weight="800" fill="#fff" font-family="Rubik,sans-serif">TO'XTATILDI</text><path d="M532 ${GY - 12}v40M658 ${GY - 12}v40" stroke="#666" stroke-width="5"/>`;
  return s; },
 tap:(x, st) => { let s = `<path d="M${x - 110} ${GY}l12-110M${x - 30} ${GY}l-12-110" stroke="#7d8a91" stroke-width="6"/><path d="M${x - 102} ${GY - 70}h64" stroke="#7d8a91" stroke-width="4"/><rect x="${x - 124}" y="${GY - 170}" width="128" height="62" rx="10" fill="#4d8fb3"/><ellipse cx="${x - 60}" cy="${GY - 170}" rx="64" ry="12" fill="#6aa9cc"/><rect x="${x + 40}" y="${GY - 96}" width="14" height="96" fill="#5f6b73"/><path d="M${x + 40} ${GY - 96}h40v12h-10v8h-10v-8h-20z" fill="#5f6b73"/><path d="M${x + 58} ${GY - 32}h34l-4 32h-26z" fill="#a9b4ba"/>`;
  if(st === "ok" || !st) s += `<rect x="${x + 70}" y="${GY - 76}" width="8" height="46" fill="#7cc7f0" class="stream"/><ellipse cx="${x + 75}" cy="${GY - 30}" rx="14" ry="4" fill="#7cc7f0"/>`;
  else s += `<circle cx="${x + 74}" cy="${GY - 74}" r="4" fill="#7cc7f0" class="drip" style="animation-duration:${st === "dry" ? 3 : 1.4}s"/>`;
  return s; },
 stage:(x) => `<rect x="${x - 140}" y="${GY - 40}" width="280" height="40" fill="#3b2f4a"/><path d="M${x - 140} ${GY - 40}V${GY - 170}H${x + 140}V${GY - 40}" stroke="#5a5a66" stroke-width="8" fill="none"/>${sign(x, GY - 166, 160, "TUMAN KUNI", "#c2185b")}<rect x="${x - 132}" y="${GY - 100}" width="30" height="60" fill="#222"/><rect x="${x + 102}" y="${GY - 100}" width="30" height="60" fill="#222"/><g class="spot"><path d="M${x - 60} ${GY - 140}l-60 100h60z" fill="#fff3b0" opacity=".35"/></g><g class="spot s2"><path d="M${x + 60} ${GY - 140}l60 100h-60z" fill="#ffb3d1" opacity=".35"/></g>`,
 construction:(x) => { let s = ""; for(let i = 0; i < 4; i++) s += `<rect x="${x - 90}" y="${GY - 30 - i * 30}" width="180" height="5" fill="#8a949a"/>`; s += [x - 90, x - 30, x + 30, x + 85].map(px => `<rect x="${px}" y="${GY - 120}" width="5" height="120" fill="#8a949a"/>`).join(""); s += `<rect x="${x + 120}" y="${GY - 210}" width="10" height="210" fill="#f0b429"/><g class="crane"><path d="M${x + 125} ${GY - 205}H${x - 60}M${x + 125} ${GY - 205}h40" stroke="#f0b429" stroke-width="8"/><path d="M${x - 40} ${GY - 205}v60" stroke="#555" stroke-width="2"/><rect x="${x - 52}" y="${GY - 146}" width="24" height="14" fill="#c9372f"/></g>${sign(x, GY - 150, 90, "DO'KON", "#5a5a66")}`; return s; },
 ministry:(x) => { const l = x - 140, t = GY - 130; let s = `<rect x="${l}" y="${t}" width="280" height="130" fill="#f1ece2"/>${shade(x, t, 140, 130)}<path d="M${l - 14} ${t}L${x} ${t - 50}L${l + 294} ${t}z" fill="#e2d8c6"/><rect x="${l - 18}" y="${GY - 12}" width="316" height="12" fill="#d6cbb6"/>`; for(let i = 0; i < 6; i++) s += `<rect x="${l + 18 + i * 46}" y="${t + 10}" width="16" height="${118 - 12}" fill="#fff"/>`; return s; },
 bank:(x) => BLD.ministry(x) + `<circle cx="${x}" cy="${GY - 152}" r="14" fill="#f0b429"/><text x="${x}" y="${GY - 147}" text-anchor="middle" font-size="14" font-weight="800" fill="#7a5a12">$</text>`,
 clinicb:(x) => { const l = x - 110, t = GY - 130; return `<rect x="${l}" y="${t}" width="220" height="130" fill="#fbfdfd"/>${shade(x, t, 110, 130)}<rect x="${l - 6}" y="${t - 10}" width="232" height="12" fill="#d23f3f"/><rect x="${x - 18}" y="${t - 52}" width="36" height="36" rx="6" fill="#fff" stroke="#d23f3f" stroke-width="3"/><path d="M${x - 5} ${t - 46}h10v10h10v10h-10v10h-10v-10h-10v-10h10z" fill="#d23f3f"/>${[0,1,2,3].map(i => `<rect x="${l + 16 + i * 52}" y="${t + 20}" width="34" height="28" fill="#c5e8f3"/>`).join("")}<rect x="${x - 26}" y="${GY - 64}" width="52" height="64" fill="#a7dbe9" stroke="#bbb" stroke-width="3"/>${sign(x, t + 56, 120, "SHIFOXONA", "#d23f3f")}`; },
 mtt:(x) => { const l = x - 110, t = GY - 110; return `<rect x="${l}" y="${t}" width="220" height="110" fill="#fff4d6"/>${shade(x, t, 110, 110)}<path d="M${l - 10} ${t}L${x} ${t - 44}L${l + 230} ${t}z" fill="#f28c28"/>${["#e0483e","#f0b429","#2a9d8f","#5e548e"].map((c, i) => `<path d="M${x - 36 + i * 6} ${GY}a${36 - i * 6} ${40 - i * 6} 0 0 1 ${72 - i * 12} 0" stroke="${c}" stroke-width="6" fill="none"/>`).join("")}${[12, 52, 140, 180].map(d => `<rect x="${l + d}" y="${t + 22}" width="28" height="28" fill="#c5e8f3" stroke="#fff" stroke-width="3"/>`).join("")}${sign(x, t + 58, 100, "BOG'CHA", "#2a9d8f")}<path d="M${l + 236} ${GY}l22-60h10l22 60" stroke="#e0483e" stroke-width="5" fill="none"/>`; },
 house:(x) => { const l = x - 90, t = GY - 190; let s = `<rect x="${l}" y="${t}" width="180" height="190" fill="#e8dcc8"/>${shade(x, t, 90, 190)}`; for(let r = 0; r < 5; r++) for(let c = 0; c < 4; c++) s += `<rect x="${l + 14 + c * 42}" y="${t + 14 + r * 34}" width="26" height="20" fill="${(r + c) % 3 ? "#c5e8f3" : "#ffd56b"}"/>`; return s; },
 cafe:(x) => { const l = x - 110, t = GY - 120; let s = `<rect x="${l}" y="${t}" width="220" height="120" fill="#fff6ea"/>${shade(x, t, 110, 120)}${sign(x, t + 6, 90, "KAFE", "#b5602a")}`; for(let i = 0; i < 8; i++) s += `<path d="M${l - 8 + i * 29.5} ${t + 38}h29.5l-4 22h-21.5z" fill="${i % 2 ? "#fff" : "#b5602a"}"/>`; s += `<rect x="${l + 16}" y="${GY - 64}" width="120" height="52" fill="#c5e8f3"/><rect x="${x + 40}" y="${GY - 70}" width="44" height="70" fill="#8a5a36"/><path d="M${l + 40} ${GY - 30}h30M${l + 90} ${GY - 30}h30" stroke="#8a5a36" stroke-width="4"/>`; return s; },
 shop:(x) => { const l = x - 90, t = GY - 104; let s = `<rect x="${l}" y="${t}" width="180" height="104" fill="#fbf3e4"/>${shade(x, t, 90, 104)}${sign(x, t + 6, 90, "DO'KON", "#6a4ca0")}`; for(let i = 0; i < 6; i++) s += `<path d="M${l - 6 + i * 32} ${t + 36}h32l-4 18h-24z" fill="${i % 2 ? "#fff" : "#6a4ca0"}"/>`; s += `<rect x="${l + 14}" y="${GY - 52}" width="96" height="44" fill="#c5e8f3"/>${[0,1,2,3].map(i => `<rect x="${l + 20 + i * 22}" y="${GY - 40}" width="14" height="22" fill="${CONF[i]}"/>`).join("")}<rect x="${x + 30}" y="${GY - 60}" width="40" height="60" fill="#6b4a32"/>`; return s; },
 bakery:(x) => BLD.shop(x).replace("DO'KON", "NON").replace(/#6a4ca0/g, "#c47a2c") + `<path d="M${x - 150} ${GY}a34 30 0 0 1 68 0z" fill="#d8a06a"/><circle cx="${x - 116}" cy="${GY - 16}" r="8" fill="#3a2a20"/><g class="steam"><path d="M${x - 116} ${GY - 36}q6-8 0-16t0-16" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/></g>`,
 workshop:(x) => BLD.shop(x).replace("DO'KON", "TIKUV SEXI").replace(/#6a4ca0/g, "#1565c0"),
 auction:(x) => `<path d="M${x - 70} ${GY}l20-120M${x + 70} ${GY}l-20-120" stroke="#8a5a36" stroke-width="7"/><rect x="${x - 80}" y="${GY - 170}" width="160" height="96" rx="4" fill="#fff" stroke="#8a5a36" stroke-width="5"/><text x="${x}" y="${GY - 138}" text-anchor="middle" font-size="18" font-weight="800" fill="#10242a" font-family="Rubik,sans-serif">AUKSION</text><text x="${x}" y="${GY - 108}" text-anchor="middle" font-size="14" fill="#56707a">Lot № 1</text><g class="gavel"><rect x="${x + 50}" y="${GY - 210}" width="40" height="18" rx="4" fill="#8a5a36"/><rect x="${x + 66}" y="${GY - 194}" width="8" height="40" fill="#6b3b2b"/></g>`
};

/* ----- people ----- */
function guy(x, y, s, seed, mood, o){
 o = o || {};
 const rr = seeded(hash("g" + seed + "|" + seed));
 const sk = SK[Math.floor(rr() * 5)], sh = OUT[Math.floor(rr() * 7)], hc = HC[Math.floor(rr() * 3)], f = o.f != null ? o.f : (rr() < .5 ? 1 : 0);
 const pants = ["#2f3542","#3b3b58","#4b3f35"][Math.floor(rr() * 3)];
 const anim = {h:"hop", a:"shake", s:"sway"}[mood] || "idle";
 const d = rr();
 const arm = (a, b, c, dd) => `<path d="M${a} ${b}L${c} ${dd}" stroke="${sh}" stroke-width="7" stroke-linecap="round"/><circle cx="${c}" cy="${dd}" r="4.5" fill="${sk}"/>`;
 const arms = mood === "h" ? arm(-12, -52, -24, -78) + arm(12, -52, 24, -78) : mood === "a" ? arm(-12, -52, -18, -32) + arm(12, -52, 22, -82) : mood === "s" ? arm(-11, -52, -12, -30) + arm(11, -52, 12, -30) : arm(-12, -52, -17, -31) + arm(12, -52, 17, -31);
 const mouth = mood === "h" ? `<path d="M-5 -67q5 6 10 0z" fill="#7a2b22"/>` : mood === "a" ? `<path d="M-5 -64q5-5 10 0" stroke="#6b2b22" stroke-width="2" fill="none"/><path d="M-8 -79l6 2M8 -79l-6 2" stroke="#222" stroke-width="2"/>` : mood === "s" ? `<path d="M-4 -64q4-4 8 0" stroke="#6b2b22" stroke-width="2" fill="none"/>` : `<path d="M-4 -66h8" stroke="#6b2b22" stroke-width="2"/>`;
 const hair = f ? `<path d="M-13 -72c0-17 26-17 26 0l1 12-6-2v-14c-4-4-12-4-16 0v14l-6 2z" fill="${hc}"/>` : `<path d="M-12 -74c0-14 24-14 24 0-5-5-19-5-24 0z" fill="${hc}"/>`;
 const torso = f ? `<path d="M-14 -60q14-5 28 0l5 36h-38z" fill="${sh}"/>` : `<rect x="-14" y="-60" width="28" height="34" rx="10" fill="${sh}"/>`;
 let sg = "";
 if(o.sign){ const w = Math.max(64, o.sign.length * 9 + 18); sg = `<rect x="-2" y="-120" width="4" height="62" fill="#8a6a45"/><rect x="${-w / 2}" y="-146" width="${w}" height="30" rx="3" fill="#fff" stroke="#333" stroke-width="2"/><text y="-125" text-anchor="middle" font-size="14" font-weight="800" fill="#c9372f" font-family="Rubik,sans-serif">${o.sign}</text>`; }
 const extra = o.phone ? `<rect x="18" y="-92" width="10" height="16" rx="2" fill="#222"/>` : "";
 return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="1" rx="17" ry="4" fill="#000" opacity=".15"/><g class="${anim}" style="animation-delay:-${d}s">${sg}<rect x="-10" y="-30" width="8" height="30" rx="3" fill="${pants}"/><rect x="2" y="-30" width="8" height="30" rx="3" fill="${pants}"/>${torso}${arms}<circle cy="-72" r="12" fill="${sk}"/>${hair}<g class="eye2"><circle cx="-4.5" cy="-73" r="1.7" fill="#222"/><circle cx="4.5" cy="-73" r="1.7" fill="#222"/></g>${mouth}${extra}</g></g>`;
}
function kids(mood){
 const m = mood === "tired" ? "s" : mood;
 if(mood === "empty") return [300, 420, 540, 660].map(x => `<rect x="${x - 34}" y="${GY + 14}" width="68" height="34" fill="#c79a62"/>`).join("");
 let s = "";
 [[340, 252, .62], [460, 252, .62], [580, 252, .62], [700, 252, .62], [300, 304, .74], [420, 304, .74], [540, 304, .74], [660, 304, .74]].forEach((k, i) => { s += guy(k[0], k[1], k[2], "k" + i, m) + `<rect x="${k[0] - 28 * k[2] / .62}" y="${k[1] - 22 * k[2]}" width="${56 * k[2] / .62}" height="${26 * k[2]}" fill="#c79a62"/>`; });
 if(mood === "tired") s += [460, 660].map(x => fxText(x, GY - 70, "z")).join("");
 return s;
}
function fxText(x, y, t){ return `<text x="${x}" y="${y}" font-size="22" font-weight="800" fill="#5e548e" class="rise" font-family="Rubik,sans-serif">${t}</text>`; }

/* ----- the player behind a desk, podium or counter ----- */
function me(x, kind, p, mood){
 const av = ava({...p.av, mo:mood === "worry" ? "worry" : "", pos:`x="${x - 56}" y="${GY - 150}" width="112" height="112"`});
 if(kind === "tribune") return av + `<path d="M${x - 44} ${GY - 64}h88l-10 98h-68z" fill="#7b4a2c"/><path d="M${x - 46} ${GY - 66}h92v10h-92z" fill="#5d3720"/><circle cx="${x}" cy="${GY - 24}" r="12" fill="${p.c}"/><path d="M${x + 22} ${GY - 66}q4-18-8-30" stroke="#333" stroke-width="3" fill="none"/><ellipse cx="${x + 13}" cy="${GY - 98}" rx="5" ry="7" fill="#333"/>`;
 if(kind === "counter") return av + `<rect x="${x - 96}" y="${GY - 156}" width="192" height="92" fill="#bfe3f0" opacity=".25"/><rect x="${x - 96}" y="${GY - 156}" width="192" height="92" fill="none" stroke="#9fb7c2" stroke-width="3"/><rect x="${x - 104}" y="${GY - 66}" width="208" height="12" fill="#5f6b73"/><rect x="${x - 98}" y="${GY - 54}" width="196" height="88" fill="${p.c}"/>${shade(x - 98, GY - 54, 196, 88)}`;
 return av + `<rect x="${x - 104}" y="${GY - 66}" width="208" height="12" rx="3" fill="#8a5a36"/><rect x="${x - 96}" y="${GY - 54}" width="192" height="88" fill="#a06b42"/>${shade(x - 96, GY - 54, 192, 88)}<rect x="${x - 40}" y="${GY - 40}" width="80" height="20" rx="3" fill="${p.c}"/><rect x="${x + 44}" y="${GY - 76}" width="40" height="10" fill="#fff" transform="rotate(-5 ${x + 64} ${GY - 71})"/>`;
}

/* ----- props ----- */
function prop(k, L){
 const [key, st] = k.split(":");
 const mx = L.mx != null ? L.mx : 400;
 switch(key){
  case "police": return `<g class="drive"><g transform="translate(610 ${GY + 8})"><rect x="0" y="-36" width="150" height="36" rx="8" fill="#f5f7fa"/><path d="M28 -36l16-24h60l18 24z" fill="#f5f7fa"/><path d="M48 -54h24v18h-34zM78 -54h24l14 18h-38z" fill="#9fd0e6"/><rect x="0" y="-22" width="150" height="10" fill="#1d4f9c"/><rect x="58" y="-66" width="16" height="8" fill="#e0483e" class="blink"/><rect x="76" y="-66" width="16" height="8" fill="#2f6fe0" class="blink b2"/><circle cx="34" cy="0" r="13" fill="#222"/><circle cx="118" cy="0" r="13" fill="#222"/></g></g>`;
  case "ambulance": return `<g class="drive"><g transform="translate(600 ${GY + 8})"><rect x="0" y="-62" width="160" height="62" rx="8" fill="#fff"/><path d="M120 -62h22l18 26v-0h-40z" fill="#9fd0e6"/><rect x="0" y="-30" width="160" height="8" fill="#d23f3f"/><path d="M52 -52h10v10h10v10h-10v10h-10v-10h-10v-10h10z" fill="#d23f3f"/><rect x="70" y="-72" width="22" height="10" fill="#e0483e" class="blink"/><circle cx="34" cy="0" r="13" fill="#222"/><circle cx="128" cy="0" r="13" fill="#222"/></g></g>`;
  case "truck": return `<g class="away"><g transform="translate(470 ${GY + 8})"><rect x="40" y="-70" width="130" height="62" fill="#c9372f"/><rect x="0" y="-48" width="44" height="40" rx="6" fill="#8a2a24"/><rect x="6" y="-42" width="22" height="16" fill="#9fd0e6"/><circle cx="26" cy="0" r="12" fill="#222"/><circle cx="140" cy="0" r="12" fill="#222"/></g></g>`;
  case "roller": return `<g transform="translate(470 ${GY + 14})"><g class="roll"><circle cx="20" cy="0" r="22" fill="#555"/><rect x="20" y="-50" width="80" height="40" rx="6" fill="#f0b429"/><rect x="40" y="-78" width="40" height="30" fill="#f0b429" stroke="#333" stroke-width="3"/><circle cx="96" cy="0" r="16" fill="#333"/></g></g>`;
  case "plane": case "planeoff": return `<g class="${key === "planeoff" ? "takeoff" : "idle"}"><g transform="translate(520 126)"><path d="M0 0h150q20 0 26 10-6 10-26 10H10z" fill="#fff"/><path d="M60 4l40-34h14l-22 34zM60 16l40 30h14l-22-30zM10 2l-10-22h12l18 22z" fill="#d6dfe4"/><path d="M120 4h30v6h-30z" fill="#1565c0"/></g></g>`;
  case "cars": return [560, 650, 740].map((x, i) => `<g transform="translate(${x - 40} ${GY + 10})"><rect y="-24" width="80" height="24" rx="6" fill="${["#1d1d1d","#3a3a3a","#f5f5f5"][i]}"/><path d="M14 -24l10-16h32l12 16z" fill="${["#1d1d1d","#3a3a3a","#f5f5f5"][i]}"/><path d="M26 -38h28v12h-34z" fill="#9fd0e6"/><circle cx="18" cy="0" r="8" fill="#222"/><circle cx="62" cy="0" r="8" fill="#222"/><path d="M70 -30l6-6" stroke="#f0b429" stroke-width="2" class="tw"/></g>`).join("");
  case "camera": return guy(700, 304, 1, "cam", "c") + `<g transform="translate(640 ${GY - 30})"><rect x="0" y="-40" width="54" height="34" rx="4" fill="#333"/><circle cx="-4" cy="-23" r="12" fill="#555" stroke="#222" stroke-width="3"/><rect x="40" y="-48" width="10" height="8" fill="#e0483e" class="blink"/><path d="M24 -6l-14 70M24 -6l14 70M24 -6v70" stroke="#444" stroke-width="3"/></g>`;
  case "docs": return `<g class="slidein"><g transform="translate(${mx + 54} ${GY - 68})">${[0,1,2].map(i => `<rect x="${-i * 3}" y="${-i * 5}" width="46" height="12" fill="#fff" stroke="#ccc"/>`).join("")}<circle cx="34" cy="-16" r="8" fill="none" stroke="#c9372f" stroke-width="2.5"/></g></g>`;
  case "books": return `<g transform="translate(${mx + 50} ${GY - 66})">${["#e0483e","#14a3ad","#f0b429","#5e548e"].map((c, i) => `<rect x="${i % 2 * 4}" y="${-i * 10 - 10}" width="50" height="10" fill="${c}"/>`).join("")}</g>`;
  case "gift": return `<g class="pulse"><g transform="translate(${mx + 60} ${GY - 66})"><rect x="0" y="-30" width="40" height="30" fill="#c2185b"/><rect x="16" y="-30" width="8" height="30" fill="#f0b429"/><path d="M20 -30c-10-14-22-6-12 0M20 -30c10-14 22-6 12 0" stroke="#f0b429" stroke-width="3" fill="none"/></g></g>`;
  case "calc": return `<g transform="translate(${mx + 50} ${GY - 92})"><rect width="36" height="28" rx="3" fill="#37474f"/><rect x="4" y="4" width="28" height="8" fill="#a3d65c"/>${[0,1,2].map(i => `<rect x="${4 + i * 10}" y="16" width="7" height="7" fill="#cfd8dc"/>`).join("")}</g>`;
  case "vials": return `<g transform="translate(${mx + 46} ${GY - 66})">${[0,1,2,3].map(i => `<rect x="${i * 12}" y="-30" width="8" height="30" rx="3" fill="#cfe9f5" stroke="#7aa9c0"/><rect x="${i * 12}" y="-34" width="8" height="6" fill="#e0483e"/>`).join("")}</g>`;
  case "phone": return `<g transform="translate(${mx + 92} ${GY - 128})"><g class="ring"><rect x="-14" y="-24" width="28" height="48" rx="5" fill="#222"/><rect x="-10" y="-18" width="20" height="32" fill="#14a3ad"/></g><path d="M20 -20q8 8 0 16M26 -26q14 14 0 28" stroke="#e0483e" stroke-width="3" fill="none" class="blink"/></g>`;
  case "letter": return `<g class="fly"><g transform="translate(${mx + 80} ${GY - 120})"><rect x="0" y="0" width="44" height="30" fill="#fff" stroke="#999" stroke-width="2"/><path d="M0 0l22 18 22-18" stroke="#999" stroke-width="2" fill="none"/></g></g>`;
  case "bribe": return `<g class="flip"><g transform="translate(${(L.vx || 560) - 30} ${GY - 110})"><rect x="-22" y="-11" width="44" height="22" rx="2" fill="#3aa860" stroke="#1d6b3a" stroke-width="2"/><circle r="6" fill="#b9e8c6"/></g></g>`;
  case "gavel": return `<g class="gavel"><g transform="translate(${mx + 60} ${GY - 90})"><rect x="0" y="0" width="34" height="14" rx="3" fill="#8a5a36"/><rect x="14" y="12" width="7" height="28" fill="#6b3b2b"/></g></g>`;
  case "piggy": return `<g class="pulse"><g transform="translate(${mx + 60} ${GY - 72})"><ellipse cx="20" cy="-14" rx="24" ry="17" fill="#ff8fab"/><circle cx="40" cy="-16" r="7" fill="#ff6f94"/><rect x="14" y="-34" width="12" height="4" fill="#7a2b44"/><circle cx="30" cy="-20" r="2" fill="#222"/></g></g>`;
  case "printer": return `<g transform="translate(560 ${GY + 6})"><rect x="0" y="-70" width="110" height="70" rx="6" fill="#5f6b73"/><rect x="10" y="-60" width="90" height="12" fill="#222"/>${[0,1,2].map(i => `<g class="fly" style="animation-delay:${i * .5}s"><rect x="30" y="-94" width="50" height="22" rx="2" fill="#3aa860" stroke="#1d6b3a" stroke-width="2"/></g>`).join("")}</g>`;
  case "screen": { const c = st === "red" ? "#e0483e" : (st === "ok" ? "#46c27c" : "#9ec3ff"); return `<rect x="470" y="40" width="290" height="140" rx="8" fill="#1c2430" stroke="#37474f" stroke-width="6"/>${[0,1,2,3,4,5].map(i => `<rect x="490" y="${58 + i * 18}" width="${60 + (i * 47 % 150)}" height="8" rx="3" fill="${i === 3 && st === "red" ? "#e0483e" : c}" opacity="${i === 3 ? 1 : .55}"/>`).join("")}${st === "red" ? `<rect x="470" y="40" width="290" height="140" rx="8" fill="#e0483e" class="blink" opacity=".25"/><text x="615" y="160" text-anchor="middle" font-size="20" font-weight="800" fill="#fff" font-family="Rubik,sans-serif">XATO!</text>` : (st === "ok" ? `<circle cx="720" cy="72" r="18" fill="#46c27c"/><path d="M711 72l7 7 12-13" stroke="#fff" stroke-width="4" fill="none"/>` : "")}<rect x="605" y="180" width="20" height="40" fill="#37474f"/>`; }
  case "server": return `<g transform="translate(640 ${GY})"><rect x="0" y="-200" width="100" height="200" rx="4" fill="#263238"/>${[0,1,2,3,4,5,6,7].map(i => `<rect x="10" y="${-190 + i * 24}" width="80" height="16" fill="#37474f"/><circle cx="20" cy="${-182 + i * 24}" r="3" fill="${st === "red" && i % 3 === 1 ? "#e0483e" : "#46c27c"}" class="blink" style="animation-delay:-${i * .3}s"/>`).join("")}</g>`;
  case "scanner": return `<g transform="translate(520 ${GY})"><rect x="0" y="-130" width="130" height="90" rx="4" fill="#1c2430"/><rect x="10" y="-120" width="110" height="70" fill="#2c4a5e"/><rect x="34" y="-108" width="60" height="44" rx="6" fill="none" stroke="#7fe3ff" stroke-width="2"/>${[0,1,2].map(i => `<rect x="${44 + i * 14}" y="-100" width="10" height="26" fill="#a3d65c" class="blink" style="animation-delay:-${i * .3}s"/>`).join("")}<rect x="56" y="-40" width="16" height="40" fill="#37474f"/></g>`;
  case "box": return `<g transform="translate(${mx + 30} ${GY - 66})"><path d="M0 0h60v-40h-60z" fill="#c8a06a"/><path d="M0 -40l10-12h60l-10 12z" fill="#d9b47c"/><rect x="10" y="-54" width="14" height="18" fill="#14a3ad"/><circle cx="40" cy="-48" r="8" fill="#4f9a57"/></g>`;
 }
 return "";
}

/* ----- effects ----- */
function fx(k, L){
 const r = seeded(hash(k) + (L.seed || 0));
 const cx = L.bx != null ? L.bx : 400;
 switch(k){
  case "confetti": return Array.from({length:34}, (_, i) => `<rect x="${(r() * 800).toFixed(0)}" y="-20" width="${(6 + r() * 6).toFixed(0)}" height="${(4 + r() * 4).toFixed(0)}" fill="${CONF[i % 7]}" class="cf" style="animation-delay:-${(r() * 3).toFixed(2)}s;animation-duration:${(2.4 + r() * 1.8).toFixed(2)}s"/>`).join("");
  case "hearts": return (L.crowdX || [200, 600]).slice(0, 6).map((x, i) => `<g transform="translate(${x} ${GY - 96})"><path d="M0 4c-6-6-12-1-8 4l8 8 8-8c4-5-2-10-8-4z" fill="#e0483e" class="rise" style="animation-delay:-${(i * .45).toFixed(2)}s"/></g>`).join("");
  case "notes": return [0,1,2,3].map(i => `<text x="${cx - 60 + i * 40}" y="${GY - 150}" font-size="26" fill="${CONF[i]}" class="rise" style="animation-delay:-${i * .6}s">${i % 2 ? "♪" : "♫"}</text>`).join("");
  case "coinsin": return Array.from({length:8}, (_, i) => `<g transform="translate(${((L.mx != null ? L.mx : cx) - 70 + r() * 140).toFixed(0)} ${GY - 90})"><g class="drop" style="animation-delay:-${(r() * 2).toFixed(2)}s"><circle r="9" fill="#f0b429" stroke="#c48a12" stroke-width="2"/><text y="4" text-anchor="middle" font-size="10" font-weight="800" fill="#7a5a12">$</text></g></g>`).join("");
  case "coinsout": return Array.from({length:8}, (_, i) => `<g transform="translate(${((L.mx != null ? L.mx : cx) - 50 + r() * 100).toFixed(0)} ${GY - 80})"><g class="flyaway" style="animation-delay:-${(r() * 2.4).toFixed(2)}s"><rect x="-16" y="-8" width="32" height="16" rx="2" fill="#3aa860" stroke="#1d6b3a" stroke-width="2"/></g></g>`).join("");
  case "money": return Array.from({length:6}, (_, i) => `<g transform="translate(${(L.mx != null ? L.mx : 400) + 70} ${GY - 52})"><g class="flip" style="animation-delay:${(i * .16).toFixed(2)}s"><rect x="-20" y="-10" width="40" height="20" rx="2" fill="#3aa860" stroke="#1d6b3a" stroke-width="2"/><circle r="5" fill="#b9e8c6"/></g></g>`).join("") + `<g transform="translate(${(L.mx != null ? L.mx : 400) - 80} ${GY - 72})">${[0,1,2].map(i => `<rect x="${i * 8}" y="${-i * 7}" width="44" height="10" fill="#3aa860" stroke="#1d6b3a"/>`).join("")}</g>`;
  case "rain": return `<g transform="translate(${(L.rainX || 400) - 90} 20)"><ellipse cx="90" cy="30" rx="80" ry="24" fill="#7d8a96"/><ellipse cx="50" cy="22" rx="40" ry="20" fill="#8995a1"/><ellipse cx="130" cy="24" rx="44" ry="20" fill="#8995a1"/>${Array.from({length:12}, (_, i) => `<path d="M${20 + i * 13} 56l-4 14" stroke="#7cc7f0" stroke-width="3" class="rainf" style="animation-delay:-${(r() * 1).toFixed(2)}s"/>`).join("")}</g>`;
  case "snow": return Array.from({length:30}, () => `<circle cx="${(r() * 800).toFixed(0)}" cy="-10" r="${(2 + r() * 3).toFixed(1)}" fill="#fff" class="cf" style="animation-delay:-${(r() * 4).toFixed(2)}s;animation-duration:${(4 + r() * 3).toFixed(1)}s"/>`).join("");
  case "leaves": return Array.from({length:14}, () => `<g transform="translate(${(r() * 800).toFixed(0)} 0)"><path d="M0 0q6-8 12 0-6 8-12 0z" fill="#c98a2c" class="cf" style="animation-delay:-${(r() * 4).toFixed(2)}s;animation-duration:${(4 + r() * 3).toFixed(1)}s"/></g>`).join("");
  case "sparkle": return Array.from({length:7}, (_, i) => `<g transform="translate(${(cx - 150 + r() * 300).toFixed(0)} ${(GY - 40 - r() * 150).toFixed(0)})"><path d="M0 -10L2.5 -2.5 10 0 2.5 2.5 0 10-2.5 2.5-10 0-2.5-2.5z" fill="#fff6b0" stroke="#f0b429" class="tw2" style="animation-delay:-${(i * .35).toFixed(2)}s"/></g>`).join("");
  case "fireworks": return [[180, 70, "#f0b429"], [400, 50, "#ff8fab"], [620, 80, "#7fe3ff"]].map((b, i) => `<g transform="translate(${b[0]} ${b[1]})"><g class="burst" style="animation-delay:-${i * .6}s">${Array.from({length:12}, (_, j) => { const a = j / 12 * Math.PI * 2; return `<path d="M${(Math.cos(a) * 10).toFixed(1)} ${(Math.sin(a) * 10).toFixed(1)}L${(Math.cos(a) * 40).toFixed(1)} ${(Math.sin(a) * 40).toFixed(1)}" stroke="${b[2]}" stroke-width="3" stroke-linecap="round"/>`; }).join("")}</g></g>`).join("");
  case "siren": return `<rect width="800" height="320" fill="#e0483e" class="sirenA" opacity="0"/><rect width="800" height="320" fill="#2f6fe0" class="sirenB" opacity="0"/>`;
  case "alarm": return `<rect x="4" y="4" width="792" height="312" fill="none" stroke="#e0483e" stroke-width="8" class="blink"/>`;
  case "flash": return `<rect width="800" height="320" fill="#fff" class="flash" opacity="0"/>`;
  case "check": return `<g transform="translate(740 60)"><g class="pop"><circle r="30" fill="#1b8a4c"/><path d="M-13 0l9 9 17-18" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/></g></g>`;
  case "cross": return `<g transform="translate(740 60)"><g class="pop"><circle r="30" fill="#c9372f"/><path d="M-11 -11l22 22M11 -11l-22 22" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g></g>`;
  case "shield": return `<g transform="translate(660 60)"><g class="pop" style="animation-delay:.5s"><path d="M0 -28l24 9v17c0 14-10 24-24 27-14-3-24-13-24-27v-17z" fill="#1565c0"/><path d="M-9 0l6 6 12-12" stroke="#fff" stroke-width="5" fill="none"/></g></g>`;
  case "medal": return `<g transform="translate(660 70)"><g class="pop" style="animation-delay:.5s"><path d="M-10 -40l10 22 10-22" fill="#c9372f"/><circle r="22" fill="#f0b429" stroke="#c48a12" stroke-width="3"/><path d="M0 -10l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="#fff"/></g></g>`;
  case "clock": return `<g transform="translate(740 62)"><circle r="28" fill="#fff" stroke="#10242a" stroke-width="4"/><g class="spin"><path d="M0 0v-18" stroke="#c9372f" stroke-width="4" stroke-linecap="round"/></g><path d="M0 0h12" stroke="#10242a" stroke-width="4" stroke-linecap="round"/></g>`;
  case "zzz": return [0,1,2].map(i => `<text x="${(L.mx != null ? L.mx : 400) + 40 + i * 14}" y="${GY - 150 - i * 10}" font-size="${18 + i * 6}" font-weight="800" fill="#5e548e" class="rise" style="animation-delay:-${i * .7}s" font-family="Rubik,sans-serif">z</text>`).join("");
  case "pricesup": return [0,1,2,3].map(i => `<g transform="translate(${180 + i * 150} ${GY - 60})"><g class="rise" style="animation-delay:-${(i * .55).toFixed(2)}s"><path d="M0 0h44l10 12-10 12H0z" fill="#f0b429"/><path d="M14 18V6M8 11l6-6 6 6" stroke="#c9372f" stroke-width="3" fill="none"/></g></g>`).join("");
  case "chartdown": return `<g transform="translate(610 30)"><rect width="160" height="90" rx="8" fill="#fff" opacity=".92"/><path d="M14 20l36 18 30-6 36 30 30 10" stroke="#c9372f" stroke-width="5" fill="none" class="draw"/><path d="M146 66l10 8-12 4" fill="#c9372f"/></g>`;
  case "chartup": return `<g transform="translate(610 30)"><rect width="160" height="90" rx="8" fill="#fff" opacity=".92"/><path d="M14 74l36-18 30 6 36-30 30-10" stroke="#1b8a4c" stroke-width="5" fill="none" class="draw"/></g>`;
  case "heartbeat": return `<g transform="translate(560 40)"><rect width="200" height="70" rx="8" fill="#10242a"/><path d="M10 36h50l10-20 14 40 12-30 8 10h86" stroke="#46c27c" stroke-width="3" fill="none" class="draw"/></g>`;
  case "steam": return [0,1,2].map(i => `<g class="steam" style="animation-delay:-${i * .8}s"><path d="M${cx - 30 + i * 30} ${GY - 130}q8-10 0-20t0-20" stroke="#fff" stroke-width="4" fill="none" opacity=".85"/></g>`).join("");
  case "papers": return [0,1,2,3].map(i => `<g transform="translate(${120 + i * 40} ${GY - 120})"><g class="fly" style="animation-delay:-${(i * .5).toFixed(2)}s"><rect width="28" height="20" fill="#fff" stroke="#999"/></g></g>`).join("");
 }
 return "";
}

/* ----- bubbles ----- */
function bubble(text, ax, ay, kind, delay){
 const fs = 19, w = Math.round(text.length * fs * .56 + 30), h = 40;
 if(kind === "x"){ const x = 400 - w / 2; return `<g class="bpop" style="animation-delay:${delay}s"><rect x="${x}" y="12" width="${w}" height="${h}" rx="20" fill="#10242a"/><text x="400" y="${12 + h / 2 + 6.5}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="#fff" font-family="Inter,sans-serif">${text}</text></g>`; }
 const lo = Math.min(150 + w / 2, 400), hi = Math.max(650 - w / 2, 400);
 const cx = Math.max(lo, Math.min(hi, ax)), x = cx - w / 2, y = ay - h - 14;
 const tx = Math.max(x + 18, Math.min(x + w - 18, ax));
 const col = kind === "a" ? ["#fff", "#c9372f", "#c9372f"] : (kind === "h" ? ["#fff", "#1b8a4c", "#14532d"] : ["#fff", "#10242a", "#10242a"]);
 return `<g class="bpop" style="animation-delay:${delay}s"><path d="M${x + 12} ${y}H${x + w - 12}a12 12 0 0 1 12 12v${h - 24}a12 12 0 0 1 -12 12H${tx + 9}l-9 12-9-12H${x + 12}a12 12 0 0 1 -12 -12v-${h - 24}a12 12 0 0 1 12 -12z" fill="${col[0]}" stroke="${col[1]}" stroke-width="2.5"/><text x="${cx}" y="${y + h / 2 + 6.5}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="${col[2]}" font-family="Inter,sans-serif">${text}</text></g>`;
}

/* ----- compose ----- */
const ROOMS = ["office","hall","school","clinic","airport","bank","cafe","it"];
function scene(sp, p, tone, seed){
 sp = sp || {};
 const t = sp.t || "";
 const bg = sp.bg || p.home || "office";
 const indoor = ROOMS.includes(bg);
 const moodOf = c => (c && /^[hasc]/.test(c)) ? c[0] : ({g:"h", m:"c", b:"s"}[tone] || "c");
 const count = c => { const m = c && String(c).match(/\d+/); return m ? +m[0] : (c ? 4 : 0); };
 const [bk, bst] = (sp.b || "").split(":");
 const [b2k, b2st] = (sp.b2 || "").split(":");
 const meV = sp.me !== undefined ? sp.me : (indoor ? "desk" : "");
 const meKind = meV ? (indoor ? (meV === "tribune" ? "tribune" : (p.desk || "desk")) : "tribune") : null;
 const L = {seed:seed || 0};
 let bx = 400, b2x = null, mx = null, vx = null;
 if(bk && b2k){ bx = 250; b2x = 560; }
 if(meV && bk){ bx = 560; mx = 230; }
 else if(meV){ mx = indoor ? (sp.v ? 300 : 330) : 400; }
 if(sp.v) vx = mx != null ? mx + 230 : 520;
 if(bg === "school" && meV){ mx = 130; vx = sp.v ? 250 : null; }
 if(bg === "school" && sp.v && !sp.me) vx = 180;
 L.bx = bx; L.mx = mx; L.vx = vx;
 let pos;
 if(indoor) pos = {office:[620,680,740,560], hall:[520,590,660,730,460], clinic:[470,540,610,700,760], airport:[560,620,680,740,500], bank:[610,680,750,540], cafe:[560,630,700,760,500], it:[540,610,680,750], school:[]}[bg] || [600,680,740];
 else if(bk && b2k) pos = [40,95,405,705,760,150];
 else if(meV && bk) pos = [40,95,350,410,720,770];
 else if(bk) pos = [60,120,180,620,680,740];
 else pos = [80,720,160,640,240,560,320,480];
 if(vx != null) pos = pos.filter(x => Math.abs(x - vx) > 60);
 if(mx != null) pos = pos.filter(x => Math.abs(x - mx) > 80);
 const cm = moodOf(sp.cr), n = Math.min(count(sp.cr), pos.length);
 const crowdX = pos.slice(0, n);
 L.crowdX = crowdX;
 L.rainX = crowdX.length ? crowdX.reduce((a, b) => a + b, 0) / crowdX.length : (mx || 400);
 let s = (BG[bg] || BG.office)(t);
 if(bk === "road" || b2k === "road") s += BLD.road(0, bk === "road" ? bst : b2st);
 if(bk && bk !== "road" && BLD[bk]) s += BLD[bk](bx, bst);
 if(b2k && b2k !== "road" && BLD[b2k]) s += BLD[b2k](b2x, b2st);
 if(bg === "school") s += kids(sp.kids || ({g:"h", m:"c", b:"s"}[tone] || "c"));
 const props = (sp.pr || "").split(",").filter(Boolean);
 const before = props.filter(k => /^(screen|server|scanner|plane|planeoff|cars|printer)/.test(k));
 before.forEach(k => { s += prop(k, L); });
 if(mx != null){
  s += me(mx, meKind, p, meV === "worry" ? "worry" : "");
 }
 props.filter(k => !before.includes(k)).forEach(k => { s += prop(k, L); });
 let signs = 0;
 crowdX.forEach((x, i) => { const sg = cm === "a" && sp.sign && signs < 2 && x > 85 && x < 715 ? (signs++, sp.sign) : null; s += guy(x, indoor ? 300 : 304, indoor ? .98 : 1.04, (seed || 0) * 13 + i, cm, {sign:sg, phone:sp.phones}); });
 if(vx != null) s += guy(vx, 300, 1.08, "v" + (seed || 0) + (sp.v === "f" ? "f" : ""), sp.vm || moodOf(null), {f:sp.v === "f" ? 1 : 0});
 if(meV === "money") s += fx("money", L);
 (sp.fx || "").split(",").filter(Boolean).forEach(k => { s += fx(k, L); });
 const anchors = {l:[crowdX.filter(x => x < 400)[0] || 140, GY - 104], r:[crowdX.filter(x => x >= 400).slice(-1)[0] || 660, GY - 104], m:[mx || 400, GY - 160], v:[vx || 520, GY - 112], x:[400, 0]};
 const kindOf = w => w === "x" ? "x" : (w === "l" || w === "r" ? cm : (w === "v" ? (sp.vm || moodOf(null)) : (meV === "worry" ? "s" : "c")));
 (sp.say || []).forEach((b, i) => { const a = anchors[b[1]] || anchors.x; s += bubble(b[0], a[0], a[1], kindOf(b[1]), (.35 + i * .7).toFixed(2)); });
 return `<div class="scene"><svg viewBox="0 0 800 320" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${(sp.say || []).map(b => b[0]).join(". ")}">${s}</svg></div>`;
}

/* ----- option pictures ----- */
const PI = {
 handshake:"<path d=\"M3 12l4-4 5 2 5-2 4 4\"/><path d=\"M7 8l5 7 3-2 3 3\"/><path d=\"M3 12l6 6\"/>",
 letter:"<rect x=\"3\" y=\"6\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"M3 7l9 7 9-7\"/>",
 gavel:"<path d=\"M14 4l6 6M11 7l6 6M12.5 5.5l-5 5M15.5 8.5l-5 5\"/><path d=\"M9 12l-6 6\"/><path d=\"M4 21h10\"/>",
 bulb:"<path d=\"M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2v.1h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z\"/>",
 eyeoff:"<path d=\"M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.1A9.7 9.7 0 0 1 12 5c6 0 9.5 7 9.5 7a17 17 0 0 1-3.2 4M6.6 6.6C3.9 8.4 2.5 12 2.5 12S6 19 12 19c1.6 0 3-.4 4.3-1\"/>",
 aplus:"<rect x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"2\"/><path d=\"M8.5 15l2.5-7 2.5 7M9.3 13h3.4M15.5 9v4M13.5 11h4\"/>",
 clipboard:"<rect x=\"5\" y=\"4\" width=\"14\" height=\"17\" rx=\"2\"/><rect x=\"9\" y=\"2\" width=\"6\" height=\"4\" rx=\"1\"/><path d=\"M8 11h8M8 15h6\"/>",
 calendar:"<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 10h18M8 3v4M16 3v4\"/>",
 talk:"<path d=\"M4 5h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z\"/><path d=\"M17 9h3a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v3l-3-3h-3\"/>",
 zzz:"<path d=\"M4 6h6l-6 7h6M13 4h5l-5 6h5M14 15h6l-6 6h6\"/>",
 gift:"<rect x=\"3\" y=\"9\" width=\"18\" height=\"12\" rx=\"1\"/><path d=\"M3 13h18M12 9v12M12 9C9 3 5 6 8 9M12 9c3-6 7-3 4 0\"/>",
 mask:"<path d=\"M3 7c3-2 15-2 18 0 0 7-4 11-9 11S3 14 3 7z\"/><path d=\"M7 10c1-1 3-1 4 0M13 10c1-1 3-1 4 0M9 14c2 1.5 4 1.5 6 0\"/>",
 thermo:"<path d=\"M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0z\"/><path d=\"M12 9v7\"/>",
 pill:"<rect x=\"3\" y=\"9\" width=\"18\" height=\"7\" rx=\"3.5\" transform=\"rotate(-30 12 12.5)\"/><path d=\"M10 8l4 8\"/>",
 door:"<path d=\"M5 21V3h11v18M3 21h18\"/><circle cx=\"13\" cy=\"12\" r=\"1\"/><path d=\"M16 6l4 2v13\"/>",
 truck:"<rect x=\"2\" y=\"6\" width=\"12\" height=\"10\"/><path d=\"M14 9h4l3 4v3h-7z\"/><circle cx=\"6\" cy=\"18\" r=\"2\"/><circle cx=\"17\" cy=\"18\" r=\"2\"/>",
 bill:"<rect x=\"2\" y=\"6\" width=\"20\" height=\"12\" rx=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M6 12h.01M18 12h.01\"/>",
 check:"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M8 12.5l3 3 5-6\"/>",
 cross:"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M9 9l6 6M15 9l-6 6\"/>",
 stamp:"<path d=\"M9 3h6v6l3 3v3H6v-3l3-3z\"/><path d=\"M4 19h16\"/>",
 trash:"<path d=\"M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3\"/>",
 moon:"<path d=\"M20 14A8 8 0 1 1 10 4a6.5 6.5 0 0 0 10 10z\"/>",
 contacts:"<rect x=\"4\" y=\"3\" width=\"16\" height=\"18\" rx=\"2\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/><path d=\"M7.5 17c1-2.4 2.6-3.5 4.5-3.5s3.5 1.1 4.5 3.5\"/>",
 printer:"<rect x=\"5\" y=\"3\" width=\"14\" height=\"6\"/><rect x=\"3\" y=\"9\" width=\"18\" height=\"8\" rx=\"2\"/><rect x=\"7\" y=\"14\" width=\"10\" height=\"7\"/>",
 piggy:"<path d=\"M5 11a7 6 0 0 1 13-2h2v4l-2 1-1 4h-3v-2H9v2H6l-1-4-2-1v-2z\"/><path d=\"M10 7h4\"/>",
 car:"<path d=\"M3 15v-3l2-5h14l2 5v3z\"/><circle cx=\"7\" cy=\"16\" r=\"2\"/><circle cx=\"17\" cy=\"16\" r=\"2\"/>",
 target:"<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"1\"/>",
 arrowup:"<path d=\"M12 20V5M6 11l6-6 6 6\"/><path d=\"M4 21h16\"/>",
 phonex:"<rect x=\"7\" y=\"2\" width=\"10\" height=\"20\" rx=\"2\"/><path d=\"M10 9l4 4M14 9l-4 4\"/>",
 helpphone:"<rect x=\"7\" y=\"2\" width=\"10\" height=\"20\" rx=\"2\"/><path d=\"M10.5 9a1.6 1.6 0 1 1 2 1.5c-.5.2-.5.6-.5 1.2M12 15h.01\"/>",
 shopic:"<path d=\"M3 9l2-5h14l2 5M4 9v11h16V9\"/><path d=\"M3 9h18M9 20v-6h6v6\"/>"
};
const BPICS = ["pharmacy","wedding","auction","emptybld","school","mtt","cafe","shop","workshop","bakery","stage","clinicb","house","greenhouse","ministry","bank"];
function pic(k, c){
 if(BPICS.includes(k)){ return `<svg class="opic" viewBox="270 60 260 210" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><rect x="270" y="60" width="260" height="210" fill="#e6f4f6"/><rect x="270" y="${GY}" width="260" height="10" fill="#d7cdb9"/>${BLD[k](400)}</svg>`; }
 const icn = PI[k] || IC[k] || IC.star;
 return `<span class="opic ic" style="color:${c}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icn}</svg></span>`;
}
