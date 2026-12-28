// Pause, shared by all 3D games: the P key or the «Pauza» button in the top bar stops the game; P, Esc, Enter or «Davom ettirish» goes on.
// While paused the game's frame loop does nothing (no time passes in the game, nobody moves), its sounds are silent, keys and clicks
// do not reach it, and PZ.now() (the game's clock in ms) stands still, so timed choices and waits do not run out.
// Each game bundle has its own copy of this module: one pause state per game.

export const PZL = {
  btn: ["Pauza", "Пауза", "Pause"],
  title: ["Pauza", "Пауза", "Paused"],
  sub: ["O'yin to'xtatildi: vaqt yurmaydi, hech kim qimirlamaydi.", "Игра остановлена: время не идёт, никто не двигается.", "The game is stopped: no time passes and nobody moves."],
  go: ["Davom ettirish", "Продолжить", "Resume"],
  keys: ["P yoki Esc", "P или Esc", "P or Esc"]
};

let on = false, since = 0, lost = 0, still = [];
const subs = new Set();
/* the page's own animations (message cards that fade away, curtains) stop with the game and then go on from where they were */
const freeze = (v) => { let l = still; if (v) try { l = still = document.getAnimations().filter((a) => a.playState === "running"); } catch (e) {} for (const a of l) try { if (v) a.pause(); else if (a.playState === "paused") a.play(); } catch (e) {} if (!v) still = []; };
const set = (v) => { v = !!v; if (v === on) return; const n = performance.now(); if (v) since = n; else lost += n - since; on = v; freeze(v); for (const f of [...subs]) try { f(on); } catch (e) {} };

export const PZ = {
  get on() { return on; },
  /** the game's clock in ms: like performance.now(), but it stands still while the game is paused */
  now() { return (on ? since : performance.now()) - lost; },
  /** f(paused) on every change; returns a function that stops it */
  sub(f) { subs.add(f); return () => subs.delete(f); }
};

/** waits s seconds of game time (the pause does not count) */
export const pwait = (s) => new Promise((r) => { const end = PZ.now() + s * 1000; const go = () => { const left = end - PZ.now(); if (left <= 0) return r(); setTimeout(go, on ? 120 : left); }; go(); });

/** setTimeout in game time, for the messages a player reads: they stay while the game is paused or the large map is open. Gives back a function that cancels it */
export const later = (f, ms) => { let t = 0; const end = PZ.now() + ms, go = () => { const left = end - PZ.now(); if (left <= 0) f(); else t = setTimeout(go, on ? 120 : left); }; t = setTimeout(go, ms); return () => clearTimeout(t); };

const CSS = `.pz-ov{position:fixed;inset:0;z-index:2147483600;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(8,14,22,.62);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);font-family:inherit}
.pz-ov[hidden]{display:none}
.pz-c{background:#fff;color:#14202b;border-radius:14px;padding:22px 24px 20px;max-width:360px;width:100%;text-align:center;box-shadow:0 18px 50px rgba(0,0,0,.35)}
.pz-c h2{margin:0 0 6px;font-size:24px;line-height:1.2}
.pz-c p{margin:0 0 16px;font-size:15px;line-height:1.45;color:#3c4a57}
.pz-c button{font:inherit;font-size:16px;font-weight:700;border:0;border-radius:10px;padding:12px 18px;min-height:46px;width:100%;background:#0f6b73;color:#fff;cursor:pointer}
.pz-c button:focus-visible{outline:3px solid #f0b429;outline-offset:2px}
.pz-c small{display:block;margin-top:10px;font-size:13px;color:#5d6b78}
@media (max-height:420px){.pz-c{padding:14px 18px}.pz-c h2{font-size:20px}.pz-c p{margin-bottom:10px}}`;

/**
 * tr(arr): the game's own way to pick [uz, ru, en]; touch: no key hints; onChange(paused): the game's own extras.
 * Returns { toggle, pause, resume, on, label(), stop() }. stop() removes everything and lifts the pause.
 */
export function createPause({ tr = (a) => a[0], touch = false, onChange = null } = {}) {
  const el = document.createElement("div");
  el.className = "pz-ov"; el.hidden = true; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true");
  el.innerHTML = `<style>${CSS}</style><div class="pz-c"><h2></h2><p></p><button type="button"></button>${touch ? "" : "<small></small>"}</div>`;
  document.body.appendChild(el);
  const btn = el.querySelector("button"); let held = null; // held: the key handler of a window of the game that stopped it (hold)
  const show = (v) => {
    if (held || !!v === on) return; set(v); el.hidden = !on;
    if (on) {
      el.querySelector("h2").textContent = tr(PZL.title); el.querySelector("p").textContent = tr(PZL.sub); btn.textContent = tr(PZL.go);
      const k = el.querySelector("small"); if (k) k.textContent = tr(PZL.keys);
      try { btn.focus({ preventScroll: true }); } catch (e) {}
    }
    if (onChange) try { onChange(on); } catch (e) {}
  };
  btn.onclick = () => show(false);
  const keyP = (e) => e.code === "KeyP" || e.key === "p" || e.key === "P";
  const kd = (e) => {
    if (held) { if (held(e) !== false) e.preventDefault(); e.stopImmediatePropagation(); return; } // the window that holds the game gets the keys
    if (on) { // nothing reaches the game while paused
      if (keyP(e) || e.key === "Escape" || e.key === "Enter" || e.key === " ") show(false);
      e.preventDefault(); e.stopImmediatePropagation(); return;
    }
    const t = e.target, typing = t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName || ""));
    if (typing || e.repeat || e.ctrlKey || e.metaKey || e.altKey || !keyP(e)) return;
    e.preventDefault(); e.stopImmediatePropagation(); show(true);
  };
  window.addEventListener("keydown", kd, true);
  return {
    toggle() { show(!on); }, pause() { show(true); }, resume() { show(false); },
    /** stops the game without the card: one of its own windows (the large map) lies over it and gets the keys, keys(e); hold(null) goes on. False if the game is paused already */
    hold(keys) { if (keys ? on : !held) return false; held = keys || null; set(!!held); if (onChange) try { onChange(on); } catch (e) {} return true; },
    get on() { return on; },
    /** the top-bar button's text */
    label() { return tr(PZL.btn) + (touch ? "" : " (P)"); },
    stop() { window.removeEventListener("keydown", kd, true); el.remove(); held = null; set(false); subs.clear(); }
  };
}
