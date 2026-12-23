// Mashinadagi musiqa (taksi va YPX o‘yinlari): o‘yinchi YouTube’dagi playlist yoki qo‘shiq havolasini qo‘yadi, YouTube’ning o‘z
// pleyeri panelda ko‘rinib turib chaladi (YouTube qoidasi: pleyer kamida 200×200 va ko‘rinib turadi; panel yopilsa, musiqa to‘xtaydi).
// Tashqi pleyerga ruxsat bermaydigan sahifada (masalan, Claude artefakti) pleyer o‘rniga «YouTube’da ochish» havolasi qoladi.
// Matnlarda o‘zbekcha ʻ va ʼ to‘g‘ridan-to‘g‘ri yozilgan, shuning uchun bu fayl tutuq belgisi o‘zgartiriladigan ro‘yxatda emas.
const KEY = "kasb-musiqa-v1", MAX = 5;
const T = {
  btn: ["Musiqa", "Музыка", "Music"],
  sub: ["YouTube", "YouTube", "YouTube"],
  close: ["Yopish: musiqa to‘xtaydi", "Закрыть: музыка остановится", "Close: the music stops"],
  ph: ["YouTube havolasi: playlist yoki qo‘shiq", "Ссылка YouTube: плейлист или песня", "YouTube link: playlist or song"],
  play: ["Qo‘yish", "Включить", "Play"],
  how: ["YouTube’da playlist yoki qo‘shiqni oching, «Ulashish» → «Nusxalash» ni bosing va havolani shu yerga qo‘ying.", "Откройте плейлист или песню на YouTube, нажмите «Поделиться» → «Копировать» и вставьте ссылку сюда.", "Open a playlist or song on YouTube, press Share → Copy and paste the link here."],
  bad: ["Bu YouTube havolasiga o‘xshamaydi. Playlist yoki qo‘shiq sahifasidagi havolani qo‘ying.", "Это не похоже на ссылку YouTube. Вставьте ссылку со страницы плейлиста или песни.", "This doesn’t look like a YouTube link. Paste the link from a playlist or song page."],
  recent: ["Oxirgilar", "Недавние", "Recent"],
  list: ["Playlist", "Плейлист", "Playlist"],
  song: ["Qo‘shiq", "Песня", "Song"],
  find: ["YouTube’dan topish", "Найти на YouTube", "Find on YouTube"],
  q: ["musiqa playlist", "музыка плейлист", "music playlist"],
  open: ["YouTube’da ochish", "Открыть в YouTube", "Open in YouTube"],
  other: ["Boshqasi", "Другое", "Change"],
  stop: ["To‘xtatish", "Стоп", "Stop"],
  note: ["Musiqa pleyer ko‘rinib turganda chaladi; panelni yopsangiz, to‘xtaydi.", "Музыка играет, пока виден плеер; закроете панель — остановится.", "The music plays while the player is visible; closing the panel stops it."],
  blocked: ["Bu sahifa YouTube pleyerini ichida ochishga ruxsat bermaydi. «YouTube’da ochish» ni bosing: musiqa yangi oynada chaladi.", "Эта страница не разрешает встроенный плеер YouTube. Нажмите «Открыть в YouTube»: музыка заиграет в новом окне.", "This page doesn’t allow the built-in YouTube player. Press Open in YouTube: the music plays in a new window."]
};
const ID = /^[\w-]+$/, HOSTS = /^(www\.|m\.|music\.)?(youtube\.com|youtube-nocookie\.com)$|^youtu\.be$/;

/** a YouTube link (or a bare video or playlist id) → { v, list }, or null if it is not one */
export function parseYouTube(text) {
  const s = String(text || "").trim(); if (!s) return null;
  if (/^[\w-]{11}$/.test(s)) return { v: s };
  if (/^(PL|OL|UU|FL|LL|RD)[\w-]{10,}$/.test(s)) return { list: s };
  let u; try { u = new URL(/^https?:\/\//i.test(s) ? s : "https://" + s); } catch (e) { return null; }
  if (!HOSTS.test(u.hostname.toLowerCase())) return null;
  let v = u.searchParams.get("v") || ""; const list = u.searchParams.get("list") || "", parts = u.pathname.split("/").filter(Boolean);
  if (u.hostname.toLowerCase() === "youtu.be") v = parts[0] || "";
  else if (["shorts", "embed", "live", "v"].includes(parts[0]) && parts[1] !== "videoseries") v = parts[1] || v;
  const out = {}; if (/^[\w-]{11}$/.test(v)) out.v = v; if (list && ID.test(list) && list.length >= 12) out.list = list;
  return out.v || out.list ? out : null;
}
/** the address of YouTube's own player for it (the privacy-enhanced domain), and of its page on YouTube */
export const embedUrl = (p) => "https://www.youtube-nocookie.com/embed/" + (p.v || "videoseries") + "?" + new URLSearchParams({ ...(p.list ? { list: p.list } : {}), autoplay: "1", rel: "0", playsinline: "1" });
export const watchUrl = (p) => (p.v ? "https://www.youtube.com/watch?v=" + p.v + (p.list ? "&list=" + p.list : "") : "https://www.youtube.com/playlist?list=" + p.list);
const same = (a, b) => a && b && (a.v || "") === (b.v || "") && (a.list || "") === (b.list || "");

const CSS = `
.mz{position:absolute;left:12px;top:calc(var(--topH,64px) + 12px);z-index:4;width:340px;max-height:calc(100% - var(--topH,64px) - 140px);overflow:auto;background:#fff;color:#15171c;border-radius:16px;box-shadow:0 18px 40px -18px rgba(0,0,0,.7);font:14px/1.4 Inter,system-ui,sans-serif}
.mz[hidden],.mz [hidden]{display:none!important}.mz *{box-sizing:border-box}
.mz-h{display:flex;align-items:center;gap:8px;background:var(--t,#20232a);color:#fff;padding:6px 6px 6px 12px;border-bottom:3px solid var(--mz-a,#ffcf1f)}
.mz-h b{font:700 15px Rubik,sans-serif}.mz-h span{flex:1;font-size:12.5px;opacity:.75}
.mz-h button{flex:none;width:36px;height:36px;border-radius:10px;border:0;background:rgba(255,255,255,.14);color:#fff;font:700 19px/1 Rubik,sans-serif;cursor:pointer}
.mz-h button:focus-visible,.mz button:focus-visible,.mz a:focus-visible,.mz input:focus-visible{outline:3px solid var(--mz-a,#ffcf1f);outline-offset:1px}
.mz-pl iframe{display:block;width:100%;height:200px;border:0;background:#000}
.mz-c{display:grid;gap:9px;padding:10px 12px 12px}
.mz-f{display:flex;gap:6px}.mz-f input{flex:1;min-width:0;height:44px;border:2px solid #d3dbe4;border-radius:12px;padding:0 10px;font:16px Inter,sans-serif;color:#15171c;background:#fff}
.mz-f button,.mz-r button{flex:none;min-height:44px;padding:0 14px;border-radius:12px;border:2px solid var(--t,#20232a);background:var(--t,#20232a);color:#fff;font:700 14px Rubik,sans-serif;cursor:pointer}
.mz-r button.l{background:#fff;color:var(--t,#20232a)}
.mz-rc{display:flex;flex-wrap:wrap;gap:6px}.mz-rc small{width:100%}
.mz-rc button{min-height:36px;max-width:100%;padding:4px 10px;border-radius:10px;border:2px solid #d3dbe4;background:#f4f6f8;color:#15171c;font:600 13px Inter,sans-serif;cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.mz-rc button[aria-current=true]{border-color:var(--t,#20232a);background:#fff}
.mz-r{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.mz a{color:var(--t,#20232a);font:700 13.5px Rubik,sans-serif;text-decoration:underline;text-underline-offset:3px;padding:6px 2px}
.mz small{display:block;color:#56616e;font-size:12.5px;line-height:1.35}.mz .err{color:#a32b22}.mz .blk{color:#6b4a00;background:#fff0c7;border-radius:10px;padding:7px 9px}
.mz.on .mz-set{display:none}.mz-set{display:grid;gap:9px}
@media (max-width:620px){.hk-top:has(.mz-b) .hk-me{display:none}.hk-btns .mz-b{font-size:0!important;min-width:40px;padding-inline:8px}.hk-btns .mz-b::before{content:"♪";font:700 18px/1 Rubik,sans-serif}}
.yp .mz{--mz-a:#7fb2ff}.tx .mz{--mz-a:#ffcf1f}.mz-b[aria-pressed=true]{background:var(--mz-a,#ffcf1f);color:#15171c;border-color:#fff}
.mz-h{cursor:grab;touch-action:none;user-select:none}.mz.drag .mz-h{cursor:grabbing}
@media (max-width:900px),(pointer:coarse){.mz{width:226px;left:8px;top:calc(var(--topH,64px) + 8px);max-height:none}.mz-h{padding:4px 4px 4px 10px}.mz-c{padding:8px 10px 10px;gap:7px}.mz .mz-note{display:none}.mz-r button{min-height:40px;padding:0 10px}.mz a{padding:3px 2px}}
@media (max-height:500px) and (pointer:coarse),(max-height:500px) and (max-width:1000px){.mz{left:auto;right:8px;top:calc(var(--topH,64px) + 4px);max-height:calc(100% - var(--topH,64px) - 8px)}.mz.on .mz-c{display:none}}
`;

/** the panel and its button in the top bar of the game root; lang() is the game's language index (0 uz, 1 ru, 2 en) */
export function createMusic(root, { lang = () => 0, touch = false } = {}) {
  const t = (k) => T[k][lang()] || T[k][0];
  let saved = { recent: [] }; try { saved = JSON.parse(localStorage.getItem(KEY)) || saved; if (!Array.isArray(saved.recent)) saved.recent = []; } catch (e) {}
  saved.recent = saved.recent.filter((p) => p && ((p.v && /^[\w-]{11}$/.test(p.v)) || (p.list && ID.test(p.list))));
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {} };
  if (!document.getElementById("mz-css")) { const st = document.createElement("style"); st.id = "mz-css"; st.textContent = CSS; document.head.appendChild(st); }
  // the button goes in front of «Qoidalar»
  const btns = root.querySelector(".hk-btns"), btn = document.createElement("button"); btn.className = "hk-b mz-b"; btn.type = "button"; btn.setAttribute("aria-pressed", "false");
  btns.insertBefore(btn, btns.querySelector("[data-a=help]") || null);
  const box = document.createElement("section"); box.className = "mz"; box.hidden = true; box.setAttribute("role", "dialog");
  box.innerHTML = `<div class="mz-h"><b></b><span></span><button type="button" class="mz-x">×</button></div><div class="mz-pl"></div>
  <div class="mz-c"><small class="blk" hidden></small><div class="mz-r mz-on" hidden><button type="button" class="l mz-o"></button><button type="button" class="mz-s"></button><a class="mz-yt" target="_blank" rel="noopener noreferrer"></a></div>
  <div class="mz-set"><form class="mz-f" novalidate><input class="mz-in" type="text" inputmode="url" autocomplete="off" spellcheck="false" enterkeyhint="go"><button type="submit" class="mz-p"></button></form><small class="err" hidden></small><small class="mz-how"></small>
  <div class="mz-rc"></div><div class="mz-r"><a class="mz-q" target="_blank" rel="noopener noreferrer"></a></div></div><small class="mz-note"></small></div>`;
  root.appendChild(box);
  const $ = (s) => box.querySelector(s), pl = $(".mz-pl"), inp = $(".mz-in"), err = $(".err"), blk = $(".blk");
  let cur = null, blocked = false;
  // keys typed into the link field must not drive the car
  for (const ev of ["keydown", "keyup", "keypress"]) inp.addEventListener(ev, (e) => { e.stopPropagation(); if (e.type === "keydown" && e.key === "Escape") { inp.blur(); } });
  const name = (p, i) => (p.list ? t("list") : t("song")) + " " + (i + 1);
  function drawRecent() {
    const rc = $(".mz-rc"); rc.innerHTML = saved.recent.length ? `<small>${t("recent")}</small>` : "";
    saved.recent.forEach((p, i) => { const b = document.createElement("button"); b.type = "button"; b.textContent = name(p, i); b.title = watchUrl(p); b.setAttribute("aria-current", same(p, cur) ? "true" : "false"); b.onclick = () => play(p); rc.appendChild(b); });
  }
  function labels() {
    btn.textContent = t("btn") + (touch ? "" : " (M)"); btn.setAttribute("aria-label", t("btn"));
    $(".mz-h b").textContent = t("btn"); $(".mz-h span").textContent = t("sub"); $(".mz-x").setAttribute("aria-label", t("close")); $(".mz-x").title = t("close"); box.setAttribute("aria-label", t("btn") + " · YouTube");
    inp.placeholder = t("ph"); inp.setAttribute("aria-label", t("ph")); $(".mz-p").textContent = t("play"); $(".mz-how").textContent = t("how");
    $(".mz-o").textContent = t("other"); $(".mz-s").textContent = t("stop"); $(".mz-yt").textContent = t("open"); $(".mz-note").textContent = t("note"); blk.textContent = t("blocked");
    const q = $(".mz-q"); q.textContent = t("find"); q.href = "https://www.youtube.com/results?search_query=" + encodeURIComponent(t("q"));
    if (!err.hidden) err.textContent = t("bad"); drawRecent();
  }
  function stop() { pl.innerHTML = ""; cur = null; box.classList.remove("on"); $(".mz-on").hidden = true; drawRecent(); }
  function play(p) {
    cur = p; saved.recent = [p, ...saved.recent.filter((q) => !same(q, p))].slice(0, MAX); keep(); err.hidden = true;
    $(".mz-yt").href = watchUrl(p); $(".mz-on").hidden = false; box.classList.add("on");
    pl.innerHTML = ""; if (!blocked) { const f = document.createElement("iframe"); f.src = embedUrl(p); f.title = t("btn") + " · YouTube"; f.allow = "autoplay; encrypted-media; picture-in-picture"; f.referrerPolicy = "strict-origin-when-cross-origin"; f.setAttribute("allowfullscreen", ""); pl.appendChild(f); }
    blk.hidden = !blocked; drawRecent();
  }
  // a page whose rules forbid other sites' players (a Claude artifact): keep the link to YouTube instead of an empty box
  document.addEventListener("securitypolicyviolation", (e) => { if (!/youtube/i.test(e.blockedURI || "") || blocked) return; blocked = true; if (!root.isConnected) return; pl.innerHTML = ""; blk.hidden = false; });
  // where the panel stands: on a phone held upright, under the app or radio panel and above the speed and the route hint; it can be dragged by its header
  let moved = false, drag = null;
  const tall = () => matchMedia("(max-width:900px),(pointer:coarse)").matches && !matchMedia("(max-height:500px) and (pointer:coarse),(max-height:500px) and (max-width:1000px)").matches;
  function place() {
    if (box.hidden || moved) return; box.style.top = ""; box.style.left = ""; box.style.right = ""; box.style.zIndex = ""; if (!tall()) return;
    const R = root.getBoundingClientRect(), ph = root.querySelector(".tk-phone"), top0 = box.offsetTop, h = box.offsetHeight, limit = R.height - 236; // the speed, the route hint and the pedals take the last 236 px
    let top = top0; if (ph && ph.offsetParent) { const r = ph.getBoundingClientRect(); if (r.left < R.left + 8 + box.offsetWidth) top = Math.max(top0, r.bottom - R.top + 8); }
    if (top + h > limit) { top = Math.max(top0, limit - h); box.style.zIndex = "2"; } // no room: the app panel stays on top
    box.style.top = top + "px";
  }
  new ResizeObserver(place).observe(box); window.addEventListener("resize", place); { const ph = root.querySelector(".tk-phone"); if (ph) new ResizeObserver(place).observe(ph); }
  const hd = $(".mz-h");
  hd.addEventListener("pointerdown", (e) => { if (e.target.closest("button")) return; const R = root.getBoundingClientRect(), b = box.getBoundingClientRect(); drag = { x: e.clientX - b.left, y: e.clientY - b.top, R }; box.classList.add("drag"); try { hd.setPointerCapture(e.pointerId); } catch (q) {} e.preventDefault(); });
  hd.addEventListener("pointermove", (e) => { if (!drag) return; const R = drag.R, w = box.offsetWidth, h = box.offsetHeight; moved = true; box.style.right = "auto"; box.style.bottom = "auto"; box.style.zIndex = "";
    box.style.left = Math.max(0, Math.min(R.width - w, e.clientX - R.left - drag.x)) + "px"; box.style.top = Math.max(0, Math.min(R.height - Math.min(h, 120), e.clientY - R.top - drag.y)) + "px"; });
  for (const n of ["pointerup", "pointercancel"]) hd.addEventListener(n, () => { drag = null; box.classList.remove("drag"); });
  function open(on) {
    if (on === box.hidden) { box.hidden = !on; if (!on) stop(); }
    btn.setAttribute("aria-pressed", String(!box.hidden)); place(); if (on && !cur && !touch) setTimeout(() => inp.focus({ preventScroll: true }), 30);
  }
  btn.addEventListener("click", () => { open(box.hidden); btn.blur(); });
  $(".mz-x").onclick = () => open(false);
  $(".mz-s").onclick = stop;
  $(".mz-o").onclick = () => { box.classList.remove("on"); inp.focus({ preventScroll: true }); };
  $(".mz-f").addEventListener("submit", (e) => { e.preventDefault(); const p = parseYouTube(inp.value); if (!p) { err.textContent = t("bad"); err.hidden = false; return; } inp.value = ""; inp.blur(); play(p); });
  const onKey = (e) => { if (!root.isConnected) { window.removeEventListener("keydown", onKey); return; } if (e.code !== "KeyM" || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return; const ov = root.querySelector(".hk-ov"), talk = root.querySelector(".yp-talk"); if ((ov && !ov.hidden) || (talk && !talk.hidden)) return; open(box.hidden); };
  window.addEventListener("keydown", onKey);
  labels();
  return { labels, open, stop, get playing() { return !!cur; }, get blocked() { return blocked; } };
}
