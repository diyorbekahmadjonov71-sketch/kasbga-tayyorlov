// Vazir o'yinini o'zi o'ynaydi: tasodifiy tanlaydi, ekrandagi har matnni yig'adi va tilini tekshiradi.
(() => {
  const RND = (s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; })(window.URUG || 1);
  const seen = window.MATN = new Set(), $ = q => [...document.querySelectorAll(".hk " + q)];
  const note = () => { const w = document.createTreeWalker(document.querySelector(".hk"), NodeFilter.SHOW_TEXT); while(w.nextNode()){ const p = w.currentNode.parentElement; if(p && p.tagName !== "STYLE"){ const t = w.currentNode.textContent.trim(); if(t.length > 1) seen.add(t); } } document.querySelectorAll(".hk [title],.hk [aria-label]").forEach(e => seen.add(e.getAttribute("title") || e.getAttribute("aria-label"))); };
  let n = 0; window.QADAM = 0;
  const pick = a => a[Math.floor(RND() * a.length)];
  window.BOT = setInterval(() => {
    if(!document.querySelector(".hk") || window.TUGADI) return; note();
    if(window.VZ && VZ.S.m >= (window.OY || 3)){ window.TUGADI = "oy"; return; }
    if(++n % 40 === 7){ const b = document.querySelector(".hk-btns [data-a=data]"); b.click(); setTimeout(() => { note(); b.click(); }, 5); }
    const ov = $(".hk-ov:not([hidden]) .md [data-v]"); if(ov.length){ const again = ov.some(b => b.dataset.v === "again"); if(again){ window.TUGADI = "yakun"; return; } if(n % 90 === 11 && $(".hk-ov:not([hidden]) .hist").length === 0){} const ok = ov.filter(b => !/^(exit|l\d)$/.test(b.dataset.v)); window.QADAM++; pick(ok.length ? ok : ov).click(); return; }
    const wk = $(".hk-walk:not([hidden]) .wk-l button:not([disabled])"); if(wk.length){ window.QADAM++; pick(wk).click(); return; }
    const op = $(".hk-ch:not([hidden]) .op"); if(op.length){ window.QADAM++; pick(op).click(); return; }
    const nx = $(".hk-next:not([hidden])"); if(nx.length){ if(n % 60 === 13){ const h = document.querySelector(".hk-btns [data-a=notes]"); h.click(); return; } if(n % 60 === 33){ const h = document.querySelector(".hk-case [data-a=hist]"); if(h && h.offsetParent){ h.click(); return; } } window.QADAM++; nx[0].click(); }
  }, 15);
})();
