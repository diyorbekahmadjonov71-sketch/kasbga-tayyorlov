// Voices: 1) pre-generated audio files ovoz/<hash>.mp3 (listed in ovoz/index.json; Uzbek only),
// 2) the browser's speech voice of the chosen language (Uzbek: Microsoft Edge, Madina / Sardor online voices), 3) subtitles only.
export function hashLine(who, text){
  const s = (who || "") + "|" + text;
  let h = 0x811c9dc5;
  for(let i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16).padStart(8, "0");
}
// what TTS should read: spell out units and join thousands so numbers are read as one number
const ruEnd = n => { const k = +n % 100, d = k % 10; return n.includes(",") ? "а" : k > 10 && k < 20 ? "ов" : d === 1 ? "" : d > 1 && d < 5 ? "а" : "ов"; };
export function speakable(text, lang = "uz"){
  const s = String(text).replace(/[«»"“”]/g, "").replace(/(\d)\s(?=\d{3}\b)/g, "$1");
  if(lang === "ru") return s.replace(/(\d+(?:,\d+)?)\s*(млрд|млн)/g, (m, n, u) => n + " " + (u === "млрд" ? "миллиард" : "миллион") + ruEnd(n)).replace(/млрд/g, "миллиардов").replace(/млн/g, "миллионов").replace(/кВт·ч/g, "киловатт-часов").replace(/ГЧП/g, "государственно-частное партнёрство").replace(/\s+—\s+/g, ", ");
  if(lang === "en") return s.replace(/(\d)\s?bn\b/g, "$1 billion").replace(/(\d)M\b/g, "$1 million").replace(/\s+—\s+/g, ", ");
  return s
    .replace(/(\d)\s?%/g, "$1 foiz")
    .replace(/\bmlrd\b/g, "milliard").replace(/\bmln\b/g, "million").replace(/\bkm\b/g, "kilometr").replace(/\bkVt·soat\b/g, "kilovatt soat")
    .replace(/\bO'RQ-|\bOʻRQ-/g, "qonun ").replace(/\s+—\s+/g, ", ").replace(/–/g, " dan ")
    .replace(/[ʻʼ‘’`]/g, "'");
}

// who: "narrator", "hokim" or a character id; spec: that character's look (female, age, seed)
export function voiceParams(who, spec, ayol){
  if(who === "hokim") return { who: ayol ? "hokim_f" : "hokim_m", female: !!ayol, pitch: 1, rate: 1 };
  if(!who) return { who: "narrator", female: false, pitch: .96, rate: .98 };
  const sp = spec || {}; const old = sp.age === "old", young = sp.age === "young" || sp.age === "child";
  return { who, female: !!sp.female, pitch: (old ? .88 : young ? 1.1 : 1) + (((sp.seed || 0) % 5) - 2) * .03, rate: old ? .93 : young ? 1.05 : 1 };
}

export function createVoice(opts = {}){
  const base = opts.base || "ovoz/";
  let files = null; // Set of hashes available as mp3
  let on = true;
  let synthVoices = [];
  let cur = null; // { stop() }
  const listeners = [], lang = opts.lang || (() => "uz"); let voicesOf = "";
  const supported = typeof window !== "undefined" && "speechSynthesis" in window;
  function pickVoices(){
    if(!supported) return;
    const all = window.speechSynthesis.getVoices() || [], l = voicesOf = lang();
    synthVoices = l === "uz" ? all.filter(v => /^uz/i.test(v.lang) || /uzbek|o'zbek|madina|sardor/i.test(v.name)) : all.filter(v => v.lang.toLowerCase().startsWith(l));
    listeners.forEach(f => f());
  }
  if(supported){ pickVoices(); window.speechSynthesis.onvoiceschanged = pickVoices; }
  // manifest of pre-generated audio
  const ready = (async () => {
    try {
      if(!/^https?:$/.test(location.protocol) || opts.noFiles) return;
      const r = await fetch(base + "index.json", { cache: "no-cache" });
      if(r.ok){ const j = await r.json(); files = new Set(Array.isArray(j) ? j : Object.keys(j)); }
    } catch(e){ files = null; }
    listeners.forEach(f => f());
  })();
  function mode(){ if(voicesOf !== lang()) pickVoices(); if(files && files.size && lang() === "uz") return "audio"; if(synthVoices.length) return "browser"; return "none"; }
  function voiceFor(female){
    if(!synthVoices.length) return null;
    const fem = synthVoices.find(v => /madina|female|ayol|svetlana|dariya|irina|milena|katya|alena|jenny|aria|zira|samantha|libby|sonia|hazel|susan/i.test(v.name));
    const mal = synthVoices.find(v => /sardor|male|erkak|dmitry|pavel|yuri|maxim|guy|david|ryan|daniel|george|mark|alex/i.test(v.name) && !/female/i.test(v.name));
    return female ? (fem || synthVoices[0]) : (mal || synthVoices[synthVoices.length - 1]);
  }
  function stop(){ if(cur){ const c = cur; cur = null; c.stop(); } }
  // speak a line; resolves when finished or stopped. info: { who, female, pitch, rate }
  function say(text, info = {}){
    stop();
    if(!on || !text) return Promise.resolve(false);
    const h = hashLine(info.who || "", text);
    if(files && files.has(h)){
      return new Promise(res => {
        const a = new Audio(base + h + ".mp3"); let done = false;
        const fin = ok => { if(done) return; done = true; if(cur && cur.a === a) cur = null; res(ok); };
        a.onended = () => fin(true); a.onerror = () => { fin(false); };
        cur = { a, stop: () => { try { a.pause(); } catch(e){} fin(false); }, hold: v => { try { if(v) a.pause(); else a.play().catch(() => {}); } catch(e){} } };
        a.play().catch(() => fin(false));
      });
    }
    if(voicesOf !== lang()) pickVoices();
    if(!supported || !synthVoices.length) return Promise.resolve(false);
    return new Promise(res => {
      const u = new SpeechSynthesisUtterance(speakable(text, lang()));
      const v = voiceFor(!!info.female); if(v){ u.voice = v; u.lang = v.lang; } else u.lang = { uz: "uz-UZ", ru: "ru-RU", en: "en-GB" }[lang()];
      u.pitch = info.pitch || 1; u.rate = (info.rate || 1) * 1.02;
      let done = false; const fin = ok => { if(done) return; done = true; clearTimeout(guard); if(cur && cur.u === u) cur = null; res(ok); };
      u.onend = () => fin(true); u.onerror = () => fin(false);
      // some browsers never fire onend: guard by length
      let guard = setTimeout(() => fin(true), 4000 + text.length * 110);
      cur = { u, stop: () => { try { window.speechSynthesis.cancel(); } catch(e){} fin(false); }, hold: v => { clearTimeout(guard); try { if(v) window.speechSynthesis.pause(); else { window.speechSynthesis.resume(); guard = setTimeout(() => fin(true), 4000 + text.length * 110); } } catch(e){} } };
      try { window.speechSynthesis.speak(u); } catch(e){ fin(false); }
    });
  }
  return {
    say, stop, ready, mode,
    /** the game is paused (true) or goes on (false): the line being spoken waits */ hold(v){ if(cur && cur.hold) cur.hold(v); },
    /** the game is closed */ close(){ stop(); if(supported) window.speechSynthesis.onvoiceschanged = null; }, get on(){ return on; }, set on(v){ on = !!v; if(!on) stop(); },
    onChange: f => listeners.push(f),
    speaking: () => !!cur
  };
}
