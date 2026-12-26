// Mashinadagi musiqa (taksi va YPX o‘yinlari). O‘yinchi qo‘shiqni o‘yinning o‘zida qidiradi (YouTube Data API, kalit
// oyinlar/musiqa-kalit.json da) yoki YouTube havolasini qo‘yadi; topilganini darhol qo‘yadi yoki navbatga qo‘shadi.
// YouTube’ning o‘z pleyeri chaladi. YouTube qoidasi: pleyer kamida 200×200 va ko‘rinib turadi, shuning uchun qo‘shiq
// chalayotganda panel 200×200 lik pleyergacha kichrayadi, kabinadan qaralganda (C) esa markaziy ekran ustida turadi.
// Panel yopilsa, musiqa to‘xtaydi. Tashqi pleyerga ruxsat bermaydigan sahifada (Claude artefakti) «YouTube’da ochish» havolasi qoladi.
// Matnlarda o‘zbekcha ‘ va ’ to‘g‘ridan-to‘g‘ri yozilgan, shuning uchun bu fayl tutuq belgisi o‘zgartiriladigan ro‘yxatda emas.
import * as THREE from "three";

const KEY = "kasb-musiqa-v1", MAX = 8, QMAX = 40, MIN = 200; // MIN: the smallest player YouTube allows, px
const T = {
  btn: ["Musiqa", "Музыка", "Music"],
  sub: ["YouTube", "YouTube", "YouTube"],
  close: ["Yopish: musiqa to‘xtaydi", "Закрыть: музыка остановится", "Close: the music stops"],
  ph: ["Qo‘shiq, ijrochi yoki YouTube havolasi", "Песня, исполнитель или ссылка YouTube", "Song, artist or a YouTube link"],
  go: ["Qidirish", "Найти", "Search"],
  find: ["Qo‘shiq qidirish", "Искать песню", "Find a song"],
  play: ["Qo‘yish", "Включить", "Play"],
  add: ["Navbatga", "В очередь", "Queue"],
  addL: ["Navbatga qo‘shish", "Добавить в очередь", "Add to the queue"],
  next: ["Keyingisi", "Следующая", "Next"],
  stop: ["To‘xtatish", "Стоп", "Stop"],
  queue: ["Navbatda", "В очереди", "Up next"],
  del: ["Navbatdan olish", "Убрать из очереди", "Remove from the queue"],
  recent: ["Oxirgilar", "Недавние", "Recent"],
  list: ["Playlist", "Плейлист", "Playlist"],
  song: ["Qo‘shiq", "Песня", "Song"],
  wait: ["Qidirilmoqda…", "Ищем…", "Searching…"],
  none: ["Hech narsa topilmadi. Boshqa so‘z bilan qidirib ko‘ring.", "Ничего не найдено. Попробуйте другие слова.", "Nothing found. Try other words."],
  nokey: ["Bu saytda qidiruv hali yoqilmagan (YouTube kaliti qo‘yilmagan). Hozircha YouTube havolasini qo‘yish mumkin.", "Поиск на этом сайте ещё не включён (нет ключа YouTube). Пока можно вставить ссылку YouTube.", "Search isn’t switched on for this site yet (no YouTube key). For now you can paste a YouTube link."],
  quota: ["Bugungi qidiruvlar soni tugadi, ertaga yana ishlaydi. Hozircha YouTube havolasini qo‘yish mumkin.", "Лимит поисков на сегодня исчерпан, завтра заработает снова. Пока можно вставить ссылку YouTube.", "Today’s searches have run out; it works again tomorrow. For now you can paste a YouTube link."],
  fail: ["Qidiruv ishlamadi. Internetni tekshirib, yana urinib ko‘ring.", "Поиск не сработал. Проверьте интернет и попробуйте снова.", "The search didn’t work. Check the internet and try again."],
  bad: ["Bu YouTube havolasiga o‘xshamaydi.", "Это не похоже на ссылку YouTube.", "This doesn’t look like a YouTube link."],
  noemb: ["Bu qo‘shiqni egasi boshqa saytlarda qo‘yishga ruxsat bermagan.", "Владелец запретил показ этой песни на других сайтах.", "Its owner doesn’t allow this song on other sites."],
  open: ["YouTube’da ochish", "Открыть в YouTube", "Open in YouTube"],
  ytq: ["«{0}» ni YouTube’da qidirish", "Искать «{0}» в YouTube", "Search YouTube for “{0}”"],
  blocked: ["Bu sahifa YouTube pleyerini ichida ochishga ruxsat bermaydi (masalan, Claude artefakti): musiqa YouTube’ning o‘zida, yangi oynada chaladi. Saytdagi o‘yinda qo‘shiq shu yerning o‘zida qidiriladi va chaladi.", "Эта страница не разрешает встроенный плеер YouTube (например, артефакт Claude): музыка заиграет в YouTube, в новом окне. В игре на сайте песню можно найти и включить прямо здесь.", "This page doesn’t allow the built-in YouTube player (a Claude artifact, for one): the music plays on YouTube, in a new window. In the game on the website, songs are found and played right here."]
};
const ID = /^[\w-]+$/, VID = /^[\w-]{11}$/, HOSTS = /^(www\.|m\.|music\.)?(youtube\.com|youtube-nocookie\.com)$|^youtu\.be$/;

/** a YouTube link (or a bare video or playlist id) → { v, list }, or null if it is not one */
export function parseYouTube(text) {
  const s = String(text || "").trim(); if (!s) return null;
  if (VID.test(s) && (/[\d_-]/.test(s) || /[A-Z]/.test(s.slice(1)))) return { v: s }; // an 11-letter word is not an id
  if (/^(PL|OL|UU|FL|LL|RD)[\w-]{10,}$/.test(s)) return { list: s };
  if (!/[./]/.test(s)) return null;
  let u; try { u = new URL(/^https?:\/\//i.test(s) ? s : "https://" + s); } catch (e) { return null; }
  if (!HOSTS.test(u.hostname.toLowerCase())) return null;
  let v = u.searchParams.get("v") || ""; const list = u.searchParams.get("list") || "", parts = u.pathname.split("/").filter(Boolean);
  if (u.hostname.toLowerCase() === "youtu.be") v = parts[0] || "";
  else if (["shorts", "embed", "live", "v"].includes(parts[0]) && parts[1] !== "videoseries") v = parts[1] || v;
  const out = {}; if (VID.test(v)) out.v = v; if (list && ID.test(list) && list.length >= 12) out.list = list;
  return out.v || out.list ? out : null;
}
/** something that looks like an address, not words to search for */
const looksLink = (s) => /^(https?:\/\/|www\.|m\.|music\.|youtu)/i.test(s.trim()) || /\.(com|be)\//i.test(s);
/** the address of YouTube's own player for it (the privacy-enhanced domain), and of its page on YouTube */
export const embedUrl = (p, more = []) => "https://www.youtube-nocookie.com/embed/" + (p.v || "videoseries") + "?" + new URLSearchParams({ ...(p.list ? { list: p.list } : {}), ...(more.length ? { playlist: more.join(",") } : {}), autoplay: "1", rel: "0", playsinline: "1" });
export const watchUrl = (p) => (p.v ? "https://www.youtube.com/watch?v=" + p.v + (p.list ? "&list=" + p.list : "") : "https://www.youtube.com/playlist?list=" + p.list);
const same = (a, b) => a && b && (a.v || "") === (b.v || "") && (a.list || "") === (b.list || "");
/** titles from the YouTube API come with HTML entities */
const unent = (s) => { const t = document.createElement("textarea"); t.innerHTML = String(s || ""); return t.value; };

// the search: YouTube Data API v3 with the site's key (a browser key, limited to the site's addresses in Google Cloud)
let keyP = null;
const siteKey = () => keyP ||= (window.MZ_YT_KEY ? Promise.resolve(String(window.MZ_YT_KEY)) : fetch(new URL("musiqa-kalit.json", document.baseURI), { cache: "no-cache" }).then((r) => (r.ok ? r.json() : {})).then((j) => String((j && j.youtube) || "").trim()).catch(() => ""));
export async function searchYouTube(q, lang = 0) {
  const key = await siteKey(); if (!key) throw Object.assign(new Error("nokey"), { code: "nokey" });
  const ask = (cat) => fetch("https://www.googleapis.com/youtube/v3/search?" + new URLSearchParams({ part: "snippet", type: "video", videoEmbeddable: "true", videoSyndicated: "true", safeSearch: "strict", maxResults: "12", q, key,
    relevanceLanguage: ["uz", "ru", "en"][lang] || "uz", ...(cat ? { videoCategoryId: "10" } : {}), fields: "items(id/videoId,snippet(title,channelTitle,thumbnails/default/url))" }));
  let r = await ask(true), j = await r.json().catch(() => ({}));
  if (r.ok && !(j.items || []).length) { r = await ask(false); j = await r.json().catch(() => ({})); } // nothing among music: try everything
  if (!r.ok) { const why = ((j.error && j.error.errors) || []).map((e) => e.reason).join(" "); throw Object.assign(new Error(why || "http " + r.status), { code: /quota|rateLimit/i.test(why) ? "quota" : r.status === 400 || r.status === 403 ? "nokey" : "fail" }); }
  return (j.items || []).filter((it) => it.id && VID.test(it.id.videoId || "")).map((it) => ({ v: it.id.videoId, t: unent(it.snippet.title), ch: unent(it.snippet.channelTitle), img: /^https:\/\/i\.ytimg\.com\//.test((it.snippet.thumbnails && it.snippet.thumbnails.default && it.snippet.thumbnails.default.url) || "") ? it.snippet.thumbnails.default.url : "" }));
}

// YouTube's player API (for the queue: the next song starts when one ends); without it, a plain player
let apiP = null;
const loadApi = () => apiP ||= new Promise((ok, no) => {
  if (window.YT && window.YT.Player) return ok(window.YT);
  const was = window.onYouTubeIframeAPIReady; window.onYouTubeIframeAPIReady = () => { if (was) try { was(); } catch (e) {} ok(window.YT); };
  const s = document.createElement("script"); s.src = "https://www.youtube.com/iframe_api"; s.async = true; s.onerror = () => no(new Error("api")); document.head.appendChild(s); setTimeout(() => no(new Error("api")), 15000);
});

const IC = { find: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
  next: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 5v14l10-7zM17 5h2.6v14H17z" fill="currentColor"/></svg>',
  stop: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/></svg>' };
const CSS = `
.mz{position:absolute;left:12px;top:calc(var(--topH,64px) + 12px);z-index:4;width:340px;max-width:calc(100% - 16px);max-height:calc(100% - var(--topH,64px) - 140px);overflow:hidden;display:flex;flex-direction:column;background:#fff;color:#15171c;border-radius:14px;box-shadow:0 18px 40px -18px rgba(0,0,0,.7);font:14px/1.4 Inter,system-ui,sans-serif}
.mz[hidden],.mz [hidden]{display:none!important}.mz *{box-sizing:border-box}
.mz-h{flex:none;display:flex;align-items:center;gap:4px;height:36px;background:var(--t,#20232a);color:#fff;padding:0 3px 0 10px;border-bottom:3px solid var(--mz-a,#ffcf1f);cursor:grab;touch-action:none;user-select:none}.mz.drag .mz-h{cursor:grabbing}
.mz-h b{flex:none;font:700 14px Rubik,sans-serif}.mz-h span{flex:1;min-width:0;font-size:12.5px;opacity:.8;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.mz-h button{flex:none;width:30px;height:30px;display:grid;place-items:center;border-radius:8px;border:0;background:rgba(255,255,255,.14);color:#fff;font:700 18px/1 Rubik,sans-serif;cursor:pointer;padding:0}
.mz-h button[aria-pressed=true]{background:var(--mz-a,#ffcf1f);color:#15171c}
.mz button:focus-visible,.mz a:focus-visible,.mz input:focus-visible{outline:3px solid var(--mz-a,#ffcf1f);outline-offset:1px}
.mz-pl{flex:none;position:relative;height:${MIN}px;background:#000}.mz-pl>*{position:absolute;inset:0;width:100%!important;height:100%!important;border:0;display:block}
.mz-c{flex:1 1 auto;display:grid;align-content:start;gap:8px;padding:10px 12px 12px;overflow:auto;min-height:0}
.mz-f{display:flex;gap:6px}.mz-f input{flex:1;min-width:0;height:44px;border:2px solid #d3dbe4;border-radius:12px;padding:0 10px;font:16px Inter,sans-serif;color:#15171c;background:#fff}
.mz-f button{flex:none;min-height:44px;padding:0 14px;border-radius:12px;border:2px solid var(--t,#20232a);background:var(--t,#20232a);color:#fff;font:700 14px Rubik,sans-serif;cursor:pointer}
.mz-res{display:grid;gap:2px;margin:0;padding:0;list-style:none}.mz-res li{display:flex;align-items:center;gap:8px;padding:4px 0;border-bottom:1px solid #edf0f3}
.mz-res img,.mz-res i{flex:none;width:64px;height:48px;border-radius:6px;object-fit:cover;background:#dfe5ea}
.mz-res .tx{flex:1;min-width:0;display:grid}.mz-res .tx b{font:600 13px/1.3 Inter,sans-serif;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.mz-res .tx small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mz-res button{flex:none;min-height:40px;min-width:44px;padding:0 9px;border-radius:10px;border:2px solid var(--t,#20232a);background:var(--t,#20232a);color:#fff;font:700 12.5px Rubik,sans-serif;cursor:pointer}.mz-res button.l{background:#fff;color:var(--t,#20232a)}
.mz-res li[aria-current=true] .tx b{color:var(--t,#20232a);text-decoration:underline;text-underline-offset:3px}
.mz-sec{font:700 12px Rubik,sans-serif;color:#56616e;margin-top:2px}
.mz-r{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.mz a{color:var(--t,#20232a);font:700 13.5px Rubik,sans-serif;text-decoration:underline;text-underline-offset:3px;padding:4px 2px}
.mz small{display:block;color:#56616e;font-size:12.5px;line-height:1.35}.mz .err{color:#a32b22}.mz .blk{color:#6b4a00;background:#fff0c7;border-radius:10px;padding:7px 9px}
.mz.on:not(.find){width:${MIN}px}.mz.on:not(.find) .mz-c,.mz.on:not(.find) .mz-h b,.mz.on:not(.find) .mz-s{display:none}
.mz:not(.on) .mz-pl,.mz:not(.on) .mz-nx,.mz:not(.on) .mz-s,.mz:not(.on) .mz-fd{display:none}
.mz.find{z-index:5}.mz.dock{box-shadow:0 0 0 2px #0b0e12,0 10px 24px -10px rgba(0,0,0,.8);border-radius:6px;max-height:none;max-width:none}.mz.dock .mz-h,.mz.dock .mz-c{display:none}.mz.dock .mz-pl{height:100%}
@media (max-width:620px){.hk-top:has(.mz-b) .hk-me{display:none}.hk-btns .mz-b{font-size:0!important;min-width:40px;padding-inline:8px}.hk-btns .mz-b::before{content:"♪";font:700 18px/1 Rubik,sans-serif}}
.yp .mz{--mz-a:#7fb2ff}.tx .mz{--mz-a:#ffcf1f}.mz-b[aria-pressed=true]{background:var(--mz-a,#ffcf1f);color:#15171c;border-color:#fff}
@media (max-width:900px),(pointer:coarse){.mz{left:8px;top:calc(var(--topH,64px) + 8px);max-height:calc(100% - var(--topH,64px) - 16px)}.mz-c{padding:8px 10px 10px}}
@media (max-height:500px) and (pointer:coarse),(max-height:500px) and (max-width:1000px){.mz{left:auto;right:8px;top:calc(var(--topH,64px) + 4px);max-height:calc(100% - var(--topH,64px) - 8px)}}
`;

/** the panel and its button in the top bar of the game root; lang() is the game's language index (0 uz, 1 ru, 2 en) */
export function createMusic(root, { lang = () => 0, touch = false, signal } = {}) { // signal: aborted when the game is closed, the page's listeners go with it
  const t = (k) => T[k][lang()] || T[k][0];
  let saved = { recent: [], queue: [] }; try { saved = { ...saved, ...(JSON.parse(localStorage.getItem(KEY)) || {}) }; } catch (e) {}
  const okItem = (p) => p && ((p.v && VID.test(p.v)) || (p.list && ID.test(p.list)));
  saved.recent = (Array.isArray(saved.recent) ? saved.recent : []).filter(okItem).slice(0, MAX); saved.queue = (Array.isArray(saved.queue) ? saved.queue : []).filter((p) => p && p.v && VID.test(p.v)).slice(0, QMAX);
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {} };
  if (!document.getElementById("mz-css")) { const st = document.createElement("style"); st.id = "mz-css"; st.textContent = CSS; document.head.appendChild(st); }
  // the button goes in front of «Qoidalar»
  const btns = root.querySelector(".hk-btns"), btn = document.createElement("button"); btn.className = "hk-b mz-b"; btn.type = "button"; btn.setAttribute("aria-pressed", "false");
  btns.insertBefore(btn, btns.querySelector("[data-a=help]") || null);
  const box = document.createElement("section"); box.className = "mz"; box.hidden = true; box.setAttribute("role", "dialog");
  box.innerHTML = `<div class="mz-h"><b></b><span class="mz-now"></span><button type="button" class="mz-fd">${IC.find}</button><button type="button" class="mz-nx">${IC.next}</button><button type="button" class="mz-s">${IC.stop}</button><button type="button" class="mz-x">×</button></div>
  <div class="mz-pl"></div>
  <div class="mz-c"><small class="blk" hidden></small><div class="mz-r mz-yr" hidden><a class="mz-yt" target="_blank" rel="noopener noreferrer"></a></div>
  <form class="mz-f" novalidate><input class="mz-in" type="search" autocomplete="off" spellcheck="false" enterkeyhint="search"><button type="submit" class="mz-go"></button></form><div class="mz-r mz-yqr" hidden><a class="mz-yq" target="_blank" rel="noopener noreferrer"></a></div>
  <small class="mz-msg" hidden></small><ul class="mz-res" aria-live="polite"></ul><div class="mz-sec mz-qh" hidden></div><ul class="mz-res mz-q"></ul><div class="mz-sec mz-rh" hidden></div><ul class="mz-res mz-rc"></ul></div>`;
  root.appendChild(box);
  const $ = (s) => box.querySelector(s), pl = $(".mz-pl"), inp = $(".mz-in"), msg = $(".mz-msg"), blk = $(".blk"), res = $(".mz-res");
  let cur = null, blocked = false, found = [], yt = null, ytReady = false, plain = false, dockR = null;
  // keys typed into the field must not drive the car
  for (const ev of ["keydown", "keyup", "keypress"]) inp.addEventListener(ev, (e) => { e.stopPropagation(); if (e.type === "keydown" && e.key === "Escape") inp.blur(); });
  const say = (k, err) => { msg.dataset.k = k || ""; msg.textContent = k ? t(k) : ""; msg.hidden = !k; msg.classList.toggle("err", !!err); };
  const nameOf = (p, i) => p.t || (p.list ? t("list") : t("song")) + " " + (i + 1);
  /** one row of a list: picture, title and channel, and its buttons */
  function row(p, i, list) {
    const li = document.createElement("li"); li.setAttribute("aria-current", same(p, cur) ? "true" : "false");
    const pic = p.img ? Object.assign(document.createElement("img"), { src: p.img, alt: "", loading: "lazy", referrerPolicy: "no-referrer" }) : document.createElement("i");
    const tx = document.createElement("div"); tx.className = "tx"; const b = document.createElement("b"); b.textContent = nameOf(p, i); tx.appendChild(b); if (p.ch) { const s = document.createElement("small"); s.textContent = p.ch; tx.appendChild(s); }
    li.append(pic, tx);
    const bt = (txt, cls, aria, fn) => { const x = document.createElement("button"); x.type = "button"; x.textContent = txt; if (cls) x.className = cls; if (aria) x.setAttribute("aria-label", aria + ": " + nameOf(p, i)); x.onclick = fn; li.appendChild(x); };
    if (list === "res") { bt(t("play"), "", t("play"), () => play(p)); if (p.v) bt("+", "l", t("addL"), () => enqueue(p)); }
    else if (list === "q") bt("×", "l", t("del"), () => { saved.queue.splice(i, 1); keep(); draw(); });
    else bt(t("play"), "l", t("play"), () => play(p));
    return li;
  }
  function draw() {
    res.replaceChildren(...found.map((p, i) => row(p, i, "res")));
    $(".mz-q").replaceChildren(...saved.queue.map((p, i) => row(p, i, "q"))); $(".mz-qh").hidden = !saved.queue.length; $(".mz-qh").textContent = t("queue") + " · " + saved.queue.length;
    const rc = found.length ? [] : saved.recent; $(".mz-rc").replaceChildren(...rc.map((p, i) => row(p, i, "rc"))); $(".mz-rh").hidden = !rc.length; $(".mz-rh").textContent = t("recent");
    $(".mz-now").textContent = cur ? nameOf(cur, 0) : t("sub"); $(".mz-nx").hidden = !saved.queue.length;
  }
  function labels() {
    btn.textContent = t("btn") + (touch ? "" : " (M)"); btn.setAttribute("aria-label", t("btn"));
    $(".mz-h b").textContent = t("btn"); box.setAttribute("aria-label", t("btn") + " · YouTube");
    for (const [s, k] of [[".mz-x", "close"], [".mz-fd", "find"], [".mz-nx", "next"], [".mz-s", "stop"]]) { $(s).setAttribute("aria-label", t(k)); $(s).title = t(k); }
    inp.placeholder = t("ph"); inp.setAttribute("aria-label", t("ph")); $(".mz-go").textContent = t("go"); $(".mz-yt").textContent = t("open"); blk.textContent = t("blocked"); if ($(".mz-yq").dataset.q) $(".mz-yq").textContent = t("ytq").replace("{0}", $(".mz-yq").dataset.q);
    if (!msg.hidden && msg.dataset.k) say(msg.dataset.k, msg.classList.contains("err")); draw();
  }
  // ---- playing
  function finding(on) { box.classList.toggle("find", on); $(".mz-fd").setAttribute("aria-pressed", String(on)); if (on && !touch) setTimeout(() => inp.focus({ preventScroll: true }), 30); place(); }
  function stop() { if (yt) try { yt.destroy(); } catch (e) {} yt = null; ytReady = false; pl.replaceChildren(); cur = null; box.classList.remove("on"); $(".mz-yr").hidden = true; dock(null); finding(false); draw(); }
  function plainPlayer(p) { const f = document.createElement("iframe"); f.src = embedUrl(p, p.v ? saved.queue.map((q) => q.v) : []); f.title = t("btn") + " · YouTube"; f.allow = "autoplay; encrypted-media; picture-in-picture"; f.referrerPolicy = "strict-origin-when-cross-origin"; f.setAttribute("allowfullscreen", ""); pl.replaceChildren(f); }
  const load = (p) => { if (p.list) yt.loadPlaylist({ listType: "playlist", list: p.list }); else yt.loadVideoById(p.v); };
  async function start() {
    if (!cur) return; if (plain) return plainPlayer(cur);
    if (yt) { if (ytReady) load(cur); return; } // still starting: it loads the current one when ready
    let YT; try { YT = await loadApi(); } catch (e) { plain = true; return cur && !blocked && plainPlayer(cur); }
    if (!cur || yt || blocked) return; const first = cur, el = document.createElement("div"); pl.replaceChildren(el);
    yt = new YT.Player(el, { host: "https://www.youtube-nocookie.com", width: "100%", height: "100%", videoId: first.v || undefined,
      playerVars: { autoplay: 1, rel: 0, playsinline: 1, ...(location.protocol.startsWith("http") ? { origin: location.origin } : {}), ...(first.list ? { listType: "playlist", list: first.list } : {}) },
      events: { onReady: (e) => { ytReady = true; if (!cur) return; if (cur !== first) load(cur); else e.target.playVideo(); },
        onStateChange: (e) => { if (e.data === 1 && cur && !cur.t) { const d = e.target.getVideoData && e.target.getVideoData(); if (d && d.title) { cur.t = d.title; const r = saved.recent.find((q) => same(q, cur)); if (r) { r.t = d.title; keep(); } draw(); } }
          if (e.data === 0 && cur && saved.queue.length && (!cur.list || e.target.getPlaylistIndex() >= (e.target.getPlaylist() || []).length - 1)) next(); },
        onError: (e) => { if ([100, 101, 150].includes(e.data)) { say("noemb", true); if (saved.queue.length) next(); } } } });
    try { const f = yt.getIframe(); f.title = t("btn") + " · YouTube"; f.referrerPolicy = "strict-origin-when-cross-origin"; f.allow = "autoplay; encrypted-media; picture-in-picture"; } catch (e) {}
  }
  function play(p) {
    cur = { ...p }; saved.recent = [cur, ...saved.recent.filter((q) => !same(q, p))].slice(0, MAX); keep(); say(null);
    $(".mz-yt").href = watchUrl(p); $(".mz-yr").hidden = !blocked; blk.hidden = !blocked;
    if (blocked) return draw(); box.classList.add("on"); start(); finding(false); draw();
  }
  function enqueue(p) { if (!cur) return play(p); if (!saved.queue.some((q) => same(q, p)) && !same(p, cur)) saved.queue.push({ v: p.v, t: p.t, ch: p.ch, img: p.img }); saved.queue = saved.queue.slice(0, QMAX); keep(); if (plain && cur.v) plainPlayer(cur); draw(); }
  function next() { const p = saved.queue.shift(); keep(); if (p) play(p); else draw(); }
  // ---- searching
  let asked = 0;
  async function search(q) {
    const n = ++asked; say("wait"); found = []; draw();
    try { found = await searchYouTube(q, lang()); if (n !== asked) return; say(found.length ? null : "none"); }
    catch (e) { if (n !== asked) return; const k = e.code === "quota" ? "quota" : e.code === "nokey" ? "nokey" : "fail"; say(k, true); }
    draw();
  }
  // a page whose rules forbid other sites' players (a Claude artifact): keep the link to YouTube instead of an empty box
  document.addEventListener("securitypolicyviolation", (e) => { if (!/youtube/i.test(e.blockedURI || "") || blocked) return; blocked = true; if (!root.isConnected) return; if (yt) try { yt.destroy(); } catch (q) {} yt = null; pl.replaceChildren(); box.classList.remove("on"); blk.hidden = false; $(".mz-yr").hidden = !cur; if (!box.hidden) finding(true); }, { signal });
  // where the panel stands: on a phone held upright, under the app or radio panel and above the speed and the route hint; it can be dragged by its header
  let moved = false, drag = null;
  const tall = () => matchMedia("(max-width:900px),(pointer:coarse)").matches && !matchMedia("(max-height:500px) and (pointer:coarse),(max-height:500px) and (max-width:1000px)").matches;
  function place() {
    if (box.hidden || moved || dockR) return; box.style.top = ""; box.style.left = ""; box.style.right = ""; box.style.zIndex = ""; box.style.width = ""; box.style.height = ""; if (!tall() || box.classList.contains("find")) return; // searching: over the app panel, for a moment
    const R = root.getBoundingClientRect(), ph = root.querySelector(".tk-phone"), top0 = box.offsetTop, h = box.offsetHeight, limit = R.height - 236; // the speed, the route hint and the pedals take the last 236 px
    let top = top0; if (ph && ph.offsetParent) { const r = ph.getBoundingClientRect(); if (r.left < R.left + 8 + box.offsetWidth) top = Math.max(top0, r.bottom - R.top + 8); }
    if (top + h > limit) { top = Math.max(top0, limit - h); box.style.zIndex = "2"; } // no room: the app panel stays on top
    box.style.top = top + "px";
  }
  new ResizeObserver(place).observe(box); window.addEventListener("resize", place, { signal }); { const ph = root.querySelector(".tk-phone"); if (ph) new ResizeObserver(place).observe(ph); }
  const hd = $(".mz-h");
  hd.addEventListener("pointerdown", (e) => { if (e.target.closest("button") || dockR) return; const R = root.getBoundingClientRect(), b = box.getBoundingClientRect(); drag = { x: e.clientX - b.left, y: e.clientY - b.top, R }; box.classList.add("drag"); try { hd.setPointerCapture(e.pointerId); } catch (q) {} e.preventDefault(); });
  hd.addEventListener("pointermove", (e) => { if (!drag) return; const R = drag.R, w = box.offsetWidth, h = box.offsetHeight; moved = true; box.style.right = "auto"; box.style.bottom = "auto"; box.style.zIndex = "";
    box.style.left = Math.max(0, Math.min(R.width - w, e.clientX - R.left - drag.x)) + "px"; box.style.top = Math.max(0, Math.min(R.height - Math.min(h, 120), e.clientY - R.top - drag.y)) + "px"; });
  for (const n of ["pointerup", "pointercancel"]) hd.addEventListener(n, () => { drag = null; box.classList.remove("drag"); });
  // ---- on the car's middle screen when the driver looks from the cabin
  let pre = null;
  function dock(r) {
    if (!r) { if (dockR) { dockR = null; box.classList.remove("dock"); Object.assign(box.style, pre, { width: "", height: "" }); place(); } return; }
    const R = root.getBoundingClientRect(), w = Math.max(MIN, r.w), h = Math.max(MIN, r.h); // never smaller than YouTube allows: it then covers the screen and a little of the panel under it
    const left = Math.round(Math.max(0, Math.min(R.width - w, r.x + r.w / 2 - w / 2 - R.left))), top = Math.round(Math.max(0, Math.min(R.height - h, r.y - R.top)));
    if (dockR && Math.abs(dockR.left - left) < 1 && Math.abs(dockR.top - top) < 1 && Math.abs(dockR.w - w) < 1 && Math.abs(dockR.h - h) < 1) return;
    if (!dockR) pre = { left: box.style.left, top: box.style.top, right: box.style.right, zIndex: box.style.zIndex };
    dockR = { left, top, w, h }; box.classList.add("dock"); Object.assign(box.style, { left: left + "px", top: top + "px", right: "auto", width: Math.round(w) + "px", height: Math.round(h) + "px", zIndex: "" });
  }
  const V = new THREE.Vector3(), BB = new THREE.Box3();
  /** called after every frame: mesh = the middle screen of the cabin, cam = the game camera, cv = its canvas; on = looking from the driver's seat */
  function follow(mesh, cam, cv, on) {
    if (!on || !cur || box.hidden || blocked || !mesh || box.classList.contains("find") || drag) return dock(null);
    if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox(); BB.copy(mesh.geometry.boundingBox);
    const C = cv.getBoundingClientRect(); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (let i = 0; i < 4; i++) { V.set(i & 1 ? BB.max.x : BB.min.x, i & 2 ? BB.max.y : BB.min.y, (BB.min.z + BB.max.z) / 2).applyMatrix4(mesh.matrixWorld).project(cam); if (V.z > 1 || V.z < -1) return dock(null);
      const x = C.left + (V.x + 1) / 2 * C.width, y = C.top + (1 - V.y) / 2 * C.height; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const w = x1 - x0, h = y1 - y0; // the screen out of sight, or too small to sit on (a phone held upright): the player stays in its corner
    if (x1 < C.left || x0 > C.right || y1 < C.top || y0 > C.bottom || w < 110) return dock(null);
    dock({ x: x0, y: y0, w, h });
  }
  function open(on) {
    if (on === box.hidden) { box.hidden = !on; if (!on) stop(); }
    btn.setAttribute("aria-pressed", String(!box.hidden)); if (on && !cur) finding(true); if (on) loadApi().catch(() => {}); place();
  }
  btn.addEventListener("click", () => { open(box.hidden); btn.blur(); });
  $(".mz-x").onclick = () => open(false);
  $(".mz-s").onclick = stop;
  $(".mz-nx").onclick = next;
  $(".mz-fd").onclick = () => finding(!box.classList.contains("find"));
  $(".mz-f").addEventListener("submit", (e) => { e.preventDefault(); const s = inp.value.trim(); if (!s) return; const p = parseYouTube(s);
    if (p) { inp.value = ""; inp.blur(); found = []; return play(p); }
    if (looksLink(s)) return say("bad", true);
    if (blocked) { const a = $(".mz-yq"); a.href = "https://www.youtube.com/results?search_query=" + encodeURIComponent(s); a.textContent = t("ytq").replace("{0}", s); a.dataset.q = s; $(".mz-yqr").hidden = false; return; }
    inp.blur(); search(s); });
  const onKey = (e) => { if (!root.isConnected) { window.removeEventListener("keydown", onKey); return; } if (e.code !== "KeyM" || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return; const ov = root.querySelector(".hk-ov"), talk = root.querySelector(".yp-talk"); if ((ov && !ov.hidden) || (talk && !talk.hidden)) return; open(box.hidden); };
  window.addEventListener("keydown", onKey, { signal }); if (signal) signal.addEventListener("abort", () => { if (yt) try { yt.destroy(); } catch (q) {} yt = null; });
  labels();
  return { labels, open, stop, follow, search, get playing() { return !!cur; }, get blocked() { return blocked; }, get docked() { return !!dockR; } };
}
