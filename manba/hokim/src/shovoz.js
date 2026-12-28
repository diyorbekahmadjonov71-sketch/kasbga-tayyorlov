// Ovozlar: dvigatel, shina, shamol, sirena, urilish, yomg'ir. Hammasi brauzerning o'zida hosil qilinadi, fayl yuklanmaydi.
// motor: tezkor mashina dvigatelini quradigan funksiya (shmotor.js dagi createMotor); YPX beradi, taksi bermaydi.
import { PZ } from "./pauza.js";
export function createSound({ motor = null } = {}) {
  let A = null, N = null, T = 0, HN = null; const v = { on: 0 };
  /** another tab, a locked phone or the pause: the engine and the siren are silent there */
  const hush = () => { if (A) try { if (document.hidden || PZ.on) A.suspend(); else A.resume(); } catch (e) {} }, unsub = PZ.sub(hush);
  const noise = () => { const b = A.createBuffer(1, A.sampleRate * 2, A.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; l = l * .6 + w * .4; d[i] = l; } return b; };
  const start = () => {
    try { A = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; } document.addEventListener("visibilitychange", hush); const out = A.createGain(); out.gain.value = .9; const c = A.createDynamicsCompressor(); out.connect(c).connect(A.destination); const g = (x, to = out) => { const q = A.createGain(); q.gain.value = x; q.connect(to); return q; }, buf = noise(), src = (f, type, q, to) => { const s = A.createBufferSource(); s.buffer = buf; s.loop = true; const b = A.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; s.connect(b).connect(to); s.start(); return b; };
    N = { out, buf, eng: g(0), wind: g(0), skid: g(0), sir: g(0) }; N.low = A.createBiquadFilter(); N.low.type = "lowpass"; N.low.frequency.value = 420; N.low.connect(N.eng); N.osc = [["sawtooth", 1, .5], ["triangle", .5, .8], ["square", 1.5, .10], ["sawtooth", 2.01, .16]].map(([t, k, a]) => { const o = A.createOscillator(), q = g(a, N.low); o.type = t; o.connect(q); o.start(); return [o, k]; }); N.hiss = src(900, "bandpass", .5, g(.35, N.low)); N.wf = src(420, "lowpass", .4, N.wind); N.sf = src(1150, "bandpass", 3.2, N.skid); N.sf2 = src(1900, "bandpass", 5, N.skid); N.rain = g(0); N.rf = src(2400, "bandpass", .45, N.rain); // rain: a hiss outside, a duller drumming on the roof inside
    N.so = A.createOscillator(); N.so.type = "sawtooth"; N.sl = A.createBiquadFilter(); N.sl.type = "lowpass"; N.sl.frequency.value = 1900; N.so.connect(N.sl).connect(N.sir); N.so.start();
  };
  const S = {
    wake() { if (!A) start(); else if (A.state === "suspended" && !PZ.on) A.resume(); },
    beep() { if (!A) return; const o = A.createOscillator(), g = A.createGain(), t = A.currentTime; o.frequency.value = 880; g.gain.setValueAtTime(.05, t); g.gain.exponentialRampToValueAtTime(.0005, t + .22); o.connect(g).connect(N.out); o.start(); o.stop(t + .24); },
    /** the turn signal's relay: a sharp tick as the lamp lights, a softer one as it goes out */
    tick(on) { if (!A) return; const s = A.createBufferSource(), f = A.createBiquadFilter(), g = A.createGain(), t = A.currentTime; s.buffer = N.buf; f.type = "bandpass"; f.frequency.value = on ? 2600 : 1700; f.Q.value = 4; g.gain.setValueAtTime(on ? .22 : .13, t); g.gain.exponentialRampToValueAtTime(.0005, t + .035); s.connect(f).connect(g).connect(N.out); s.start(t, Math.random()); s.stop(t + .05); },
    /** the anti-radar: 0 a camera in sight (two tones), 1 a beep as it nears, 2 over the limit (high and short) */
    chirp(k = 1) { if (!A) return; const t = A.currentTime, one = (f, at, len, v) => { const o = A.createOscillator(), g = A.createGain(); o.type = "square"; o.frequency.value = f; g.gain.setValueAtTime(0, t + at); g.gain.linearRampToValueAtTime(v, t + at + .006); g.gain.exponentialRampToValueAtTime(.0004, t + at + len); o.connect(g).connect(N.out); o.start(t + at); o.stop(t + at + len + .02); };
      if (k === 0) { one(1180, 0, .09, .022); one(1580, .11, .12, .022); } else if (k === 2) { one(2100, 0, .06, .026); one(2100, .09, .06, .026); } else one(1480, 0, .07, .018); },
    /** the horn while it is held: two notes a little apart, as a car's two horns */
    horn(on) { if (!A) return; const t = A.currentTime;
      if (on && !HN) { const f = A.createBiquadFilter(), g = A.createGain(); f.type = "bandpass"; f.frequency.value = 900; f.Q.value = .7; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.16, t + .025); HN = { g, os: [415, 494].map((fr) => { const o = A.createOscillator(); o.type = "sawtooth"; o.frequency.value = fr; o.connect(f); o.start(t); return o; }) }; f.connect(g).connect(N.out); }
      else if (!on && HN) { const h = HN; HN = null; h.g.gain.cancelScheduledValues(t); h.g.gain.setValueAtTime(h.g.gain.value, t); h.g.gain.linearRampToValueAtTime(0, t + .06); for (const o of h.os) o.stop(t + .08); } },
    crash(k = .6) { if (!A || A.currentTime < T) return; T = A.currentTime + .22; const s = A.createBufferSource(), f = A.createBiquadFilter(), g = A.createGain(), t = A.currentTime; s.buffer = N.buf; f.type = "lowpass"; f.frequency.setValueAtTime(1400 + 1800 * k, t); f.frequency.exponentialRampToValueAtTime(160, t + .35); g.gain.setValueAtTime(.5 * k + .06, t); g.gain.exponentialRampToValueAtTime(.001, t + .15 + .4 * k); s.connect(f).connect(g).connect(N.out); s.start(t, Math.random()); s.stop(t + .7); },
    drive(d, dt) {
      if (!A) return; const t = A.currentTime, on = d.on ? 1 : 0, f = Math.max(22, d.rpm / 60 * 2), set = (p, x, k = .06) => p.setTargetAtTime(x, t, k); for (const [o, k] of N.osc) set(o.frequency, f * k, .04); set(N.low.frequency, 230 + d.rpm * .16 + d.thr * 620, .06); set(N.eng.gain, (d.sport ? 0 : on) * (.030 + d.thr * .055 + Math.min(.03, d.rpm / 6000 * .03)) * (d.inside ? .8 : 1), .08); set(N.wind.gain, on * Math.min(.16, (d.v / 45) ** 2 * .22 + d.v * .0009) * (d.inside ? .6 : 1), .15); set(N.wf.frequency, 260 + d.v * 24, .2);
      if (d.sport && motor && !N.motor) N.motor = motor(A, N.out); if (N.motor) N.motor.update({ ...d, on: d.sport ? d.on : 0 }, dt);
      set(N.skid.gain, on * Math.min(1, d.skid) * .13, d.skid > .05 ? .04 : .09); set(N.rain.gain, (d.rain || 0) * (d.inside ? .2 : .1), .5); set(N.rf.frequency, d.inside ? 760 : 2400, .3); v.p = (v.p || 0) + dt; const w = d.wail ? .5 + .5 * Math.sin(v.p * 14) : (v.p % 3.4) / 3.4 < .62 ? (v.p % 3.4) / 2.1 : 1 - ((v.p % 3.4) - 2.1) / 1.3; set(N.so.frequency, 620 + 780 * Math.max(0, Math.min(1, w)), .03); set(N.sir.gain, d.siren ? (d.inside ? .012 : .022) : 0, .05);
    },
    stop() { unsub(); document.removeEventListener("visibilitychange", hush); try { if (N && N.motor) N.motor.stop(); if (A) A.close(); } catch (e) {} A = null; N = null; HN = null; },
  };
  return S;
}
