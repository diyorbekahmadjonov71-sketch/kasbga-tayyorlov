// Tezkor patrul mashinasining dvigateli: 8 silindrli, ikki turboli dvigatel ovozi. Fayl yuklanmaydi, hammasi shu yerda hisoblanadi.
// Bir necha aylanish tezligi uchun dvigatelning to'liq sikllari oldindan yozib olinadi (gaz bosilgan va qo'yib yuborilgan holatda);
// o'yinda ular aylanishga qarab tezlashtirib ijro etiladi, qo'shnilari bir-biriga o'tkaziladi. Ustiga turbina hushtagi,
// gaz qo'yib yuborilganda klapan shivirlashi, chiqindi trubadagi otilishlar, uzatma almashgandagi zarba va cheklovchi qo'shiladi.

/** base speeds of the recorded cycles, rpm */
const BANDS = [850, 1300, 2000, 3000, 4500, 6600];
/** firing order 1-8-4-3-6-5-7-2 of a cross-plane V8: [crank angle in the 720° cycle, bank]; odd cylinders on the left bank.
 *  Each bank fires unevenly (270-180-90-180°), which gives the uneven burble when the two banks sound different. */
const FIRE = [[0, 0], [90, 1], [180, 1], [270, 0], [360, 1], [450, 0], [540, 0], [630, 1]];
/** exhaust of each bank: pipe delay (s), its feedback, and resonances [Hz, Q, gain] of the pipes and silencers */
const PIPE = [
  { d: .0031, fb: .36, res: [[74, .8, 1.0], [180, 1.5, .75], [410, 2.1, .5], [1020, 2.4, .26], [2500, 1.8, .1]] },
  { d: .0036, fb: .33, res: [[83, .8, 1.0], [198, 1.5, .75], [450, 2.1, .5], [1130, 2.4, .26], [2780, 1.8, .1]] },
];

const rng = (seed) => { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return (s >>> 0) / 4294967296; }; };
/** band-pass with 0 dB at its peak */
const bp = (f, q, sr) => { const w = (2 * Math.PI * f) / sr, al = Math.sin(w) / (2 * q), a0 = 1 + al; return { b0: al / a0, b2: -al / a0, a1: (-2 * Math.cos(w)) / a0, a2: (1 - al) / a0, x1: 0, x2: 0, y1: 0, y2: 0 }; };
const run = (F, x) => { const y = F.b0 * x + F.b2 * F.x2 - F.a1 * F.y1 - F.a2 * F.y2; F.x2 = F.x1; F.x1 = x; F.y2 = F.y1; F.y1 = y; return y; };

/** a seamless loop of whole engine cycles at about R rpm; load = gas pressed. Returns [left, right, the exact rpm of the loop] */
export function engineCycles(sr, R, load, seed) {
  const Lc = Math.round((120 / R) * sr), R1 = (120 * sr) / Lc, N = Math.max(4, Math.round((.42 * sr) / Lc)), warm = 5, tot = (N + warm) * Lc, r = rng(seed);
  const amp = FIRE.map(() => 1 + (r() - .5) * .2), lope = R < 1100 ? .34 : R < 1800 ? .2 : .1;
  // every cycle a little different; the pattern repeats after N cycles, so the end of the loop meets its start
  const per = []; for (let k = 0; k < N; k++) per.push(FIRE.map(() => [r(), (r() - .5) * .0003 * sr, r()]));
  const tau = (load ? .0008 : .0011) * sr, nt = (load ? .0009 : .0006) * sr, len = Math.ceil(tau * 10) + 2, nz = new Float32Array(len);
  for (let i = 0; i < len; i++) nz[i] = r() * 2 - 1;
  const x = [new Float32Array(tot + Lc + len + 8), new Float32Array(tot + Lc + len + 8)];
  for (let k = 0; k <= N + warm; k++) { // one cycle more: its early pulses reach back into the end of the loop
    const pk = per[(k - warm + N * 4) % N];
    for (let i = 0; i < 8; i++) {
      const [deg, bank] = FIRE[i], [ra, sh, rb] = pk[i]; let a = amp[i] * (1 + (ra - .5) * (load ? lope : lope * 2.2));
      if (!load) a *= rb < .22 ? 1.5 : .3 + rb * .35; // a closed throttle burns unevenly
      const t0 = Math.round(k * Lc + (deg / 720) * Lc + sh) + 4, mix = load ? .32 : .55;
      for (let j = 0; j < len; j++) { const t = j / tau; x[bank][t0 + j] += a * (t * Math.exp(1 - t) + nz[j] * Math.exp(-j / nt) * mix); }
    }
  }
  const out = [new Float32Array(N * Lc), new Float32Array(N * Lc)], kl = 1 - Math.exp((-2 * Math.PI * 3200) / sr), dc = 1 - (2 * Math.PI * 30) / sr;
  for (let b = 0; b < 2; b++) {
    const P = PIPE[b], D = Math.round(P.d * sr), y = new Float32Array(tot), F = P.res.map(([f, q, g]) => [bp(f, q, sr), g * 2.2]); let lp = 0, h0 = 0, h1 = 0;
    for (let n = 0; n < tot; n++) {
      const c = x[b][n] + (n >= D ? P.fb * y[n - D] : 0); y[n] = c; lp += (c - lp) * kl; let s = lp * .22; for (const [f, g] of F) s += run(f, c) * g;
      const hp = s - h0 + dc * h1; h0 = s; h1 = hp; // no constant offset
      if (n >= warm * Lc) { const m = n - warm * Lc; out[0][m] += hp * (b ? .42 : .8); out[1][m] += hp * (b ? .8 : .42); }
    }
  }
  let pk = 0; for (const c of out) for (let i = 0; i < c.length; i++) pk = Math.max(pk, Math.abs(c[i]));
  const k = load ? 2.4 : 1.4, th = Math.tanh(k); let e = 0;
  for (const c of out) for (let i = 0; i < c.length; i++) { const v = Math.tanh((k * c[i]) / pk) / th; c[i] = v; e += v * v; }
  const g = (load ? .27 : .19) / Math.sqrt(e / (2 * out[0].length)); for (const c of out) for (let i = 0; i < c.length; i++) c[i] *= g;
  return [out[0], out[1], R1];
}

/** one crack in the exhaust: a low thump and a sharp crack */
function popSound(sr, seed, big) {
  const r = rng(seed), n = Math.round(sr * (big ? .16 : .09)), L = new Float32Array(n), Rr = new Float32Array(n), f0 = (big ? 55 : 75) + r() * 30;
  let lp = 0, ph = 0; for (let i = 0; i < n; i++) {
    const t = i / sr, w = r() * 2 - 1; lp += (w - lp) * .55; ph += (2 * Math.PI * f0 * (1 + .8 * Math.exp(-t * 60))) / sr;
    const thump = Math.sin(ph) * Math.exp(-t * (big ? 26 : 38)) * Math.min(1, t * 900), crack = (w - lp) * Math.exp(-t * (big ? 70 : 110)) * (t < .0015 ? 1.6 : 1), rest = w * Math.exp(-t * 18) * .08 * (big ? 1.5 : 1);
    const v = Math.tanh((thump * (big ? 1.1 : .8) + crack * 1.2 + rest) * 1.6); L[i] = v * (.9 + .1 * r()); Rr[i] = v * (.9 + .1 * r());
  }
  return [L, Rr];
}

/** A = an AudioContext (or OfflineAudioContext), out = where it plays into */
export function createMotor(A, out) {
  const sr = A.sampleRate, buf = (ch) => { const b = A.createBuffer(2, ch[0].length, sr); b.getChannelData(0).set(ch[0]); b.getChannelData(1).set(ch[1]); return b; };
  const G = (v, to) => { const g = A.createGain(); g.gain.value = v; if (to) g.connect(to); return g; };
  // master chain: tone (cabin or street), weight, a soft clipper for grit, cut (shift and limiter)
  const master = G(0, out), tone = A.createBiquadFilter(); tone.type = "lowpass"; tone.frequency.value = 8000; tone.Q.value = .5; tone.connect(master);
  const shaper = A.createWaveShaper(), curve = new Float32Array(2048); for (let i = 0; i < 2048; i++) { const x = (i / 1023.5 - 1) * 1.6; curve[i] = Math.tanh(x * 1.25) / Math.tanh(1.6 * 1.25) * 1.05; } shaper.curve = curve; shaper.oversample = "2x"; shaper.connect(tone);
  const shelf = A.createBiquadFilter(); shelf.type = "lowshelf"; shelf.frequency.value = 130; shelf.gain.value = 5; shelf.connect(shaper);
  const mid = A.createBiquadFilter(); mid.type = "peaking"; mid.frequency.value = 520; mid.Q.value = .8; mid.gain.value = 2.5; mid.connect(shelf);
  const cut = G(1, mid);
  // the recorded cycles: made one at a time between frames, the idle ones first, so the game does not stutter
  const L = BANDS.map(() => [null, null]), todo = []; BANDS.forEach((R, i) => todo.push([i, 0], [i, 1]));
  const make = ([i, load]) => { const [a, b, R1] = engineCycles(sr, BANDS[i], load, 7919 * (i + 1) + load * 104729), s = A.createBufferSource(); s.buffer = buf([a, b]); s.loop = true; const g = G(0, cut); s.connect(g); s.start(); L[i][load] = { s, g, R1 }; };
  let dead = false; const ready = new Promise((ok) => { const next = () => { if (dead) return; if (!todo.length) return ok(); make(todo.shift()); setTimeout(next, 0); }; next(); });
  // noise for the intake, the turbo and the valve
  const nb = A.createBuffer(1, sr * 2, sr), nd = nb.getChannelData(0), r = rng(99); for (let i = 0; i < nd.length; i++) nd[i] = r() * 2 - 1;
  const noise = (type, f, q, g, to) => { const s = A.createBufferSource(); s.buffer = nb; s.loop = true; const b = A.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; const v = G(g, to); s.connect(b).connect(v); s.start(); return [b, v]; };
  const [inF, inG] = noise("bandpass", 700, 1.1, 0, shelf);
  const whine = A.createOscillator(), whine2 = A.createOscillator(), wg = G(0, tone), wg2 = G(0, tone); whine.type = "sine"; whine2.type = "triangle"; whine.connect(wg); whine2.connect(wg2); whine.start(); whine2.start();
  const [spF, spG] = noise("bandpass", 3000, 6, 0, tone);
  const gear = A.createOscillator(), gg = G(0, tone); gear.type = "triangle"; gear.connect(gg); gear.start();
  const pops = [0, 1, 2, 3, 4, 5].map((i) => buf(popSound(sr, 31 + i * 17, false))), bangs = [0, 1, 2].map((i) => buf(popSound(sr, 77 + i * 13, true)));
  const popBus = G(1, tone);
  const st = { wob: 0, wobT: 0, load: 0, boost: 0, armed: false, crackle: 0, shifted: null, t: 0, cutT: 0, lim: 0, w: 0 };
  const pop = (t, big, k) => { const s = A.createBufferSource(), g = G(k, popBus); s.buffer = big ? bangs[(Math.random() * 3) | 0] : pops[(Math.random() * 6) | 0]; s.playbackRate.value = .82 + Math.random() * .42; s.connect(g); s.start(t); s.onended = () => { g.disconnect(); }; };
  const bov = (t, k) => { const s = A.createBufferSource(), f = A.createBiquadFilter(), g = A.createGain(); s.buffer = nb; f.type = "bandpass"; f.Q.value = 1.4; f.frequency.setValueAtTime(2600, t); f.frequency.exponentialRampToValueAtTime(650, t + .42); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.2 * k, t + .02); g.gain.exponentialRampToValueAtTime(.002, t + .5); s.connect(f).connect(g).connect(tone); s.start(t, Math.random()); s.stop(t + .55); };
  const M = {
    ready,
    /** d: rpm, thr (0…1), v (m/s), on, inside, shifted (count of upshifts), red (redline rpm); at = when (for offline rendering) */
    update(d, dt, at = A.currentTime) {
      const t = at, set = (p, x, k = .03) => p.setTargetAtTime(x, t, k), on = d.on ? 1 : 0, red = d.red || 7200, idle = 900;
      st.t += dt; const rpmIn = Math.max(idle * .9, Math.min(red + 150, d.rpm || idle)), idl = Math.max(0, 1 - (rpmIn - idle) / 600);
      if ((st.wobT -= dt) <= 0) { st.wobT = .05 + Math.random() * .1; st.wob0 = Math.random() * 2 - 1; } st.wob += ((st.wob0 || 0) - st.wob) * Math.min(1, dt * 9); // the engine never runs quite even
      const rpm = rpmIn * (1 + idl * (.022 * Math.sin(st.t * 2 * Math.PI * 1.6) + .012 * Math.sin(st.t * 2 * Math.PI * 3.9)) + .0035 * st.wob);
      const thr = d.thr || 0; st.load += ((thr > .08 ? Math.min(1, .25 + thr) : 0) - st.load) * Math.min(1, dt * (thr > st.load ? 10 : 6));
      // which recorded cycles play, and how loud
      const p = Math.log(rpm / BANDS[0]) / Math.log(BANDS[BANDS.length - 1] / BANDS[0]) * (BANDS.length - 1), i0 = Math.max(0, Math.min(BANDS.length - 2, Math.floor(p))), f = Math.max(0, Math.min(1, p - i0));
      const ld = st.load, wOn = Math.sin((ld * Math.PI) / 2), wOff = Math.cos((ld * Math.PI) / 2);
      L.forEach((pair, i) => { const w = i === i0 ? Math.cos((f * Math.PI) / 2) : i === i0 + 1 ? Math.sin((f * Math.PI) / 2) : 0; pair.forEach((q, load) => { if (!q) return; set(q.s.playbackRate, rpm / q.R1, .012); set(q.g.gain, w * (load ? wOn : wOff * .8), .025); }); });
      const rn = Math.max(0, Math.min(1, (rpm - idle) / (red - idle))), vol = on * (d.inside ? .9 : 1) * (.5 + .5 * rn) * (.6 + .4 * ld) * 1.15 * (1 + .06 * st.wob * ld);
      set(master.gain, vol, .05); set(tone.frequency, d.inside ? 2300 + rn * 900 : 7800, .1); set(shelf.gain, d.inside ? 8 : 4.5, .2);
      set(inF.frequency, 380 + rpm * .16, .05); set(inG.gain, .05 * ld * (.25 + rn), .05);
      // turbos: spool up with gas and revs, sing while they turn, the valve sighs when the gas is lifted
      const bt = thr > .25 ? Math.max(0, Math.min(1, (rpm - 1700) / 2300)) * thr : 0; st.boost += (bt - st.boost) * Math.min(1, dt * (bt > st.boost ? 2.2 : 3.5));
      const lift = st.armed && thr < .2; if (thr > .6) st.armed = true; else if (thr < .2) st.armed = false;
      if (lift && st.boost > .35) { bov(t, st.boost * on * (d.inside ? .6 : 1)); st.boost *= .25; }
      const b = st.boost, wf = 1900 + 6400 * b; set(whine.frequency, wf, .06); set(whine2.frequency, wf * 1.52, .06); set(wg.gain, on * .016 * b * b * (d.inside ? .7 : 1), .06); set(wg2.gain, on * .005 * b * b, .06); set(spF.frequency, wf * .6, .06); set(spG.gain, on * .022 * b, .06);
      // gears whine at speed
      set(gear.frequency, 120 + (d.v || 0) * 19, .08); set(gg.gain, on * (d.inside ? .006 : .002) * Math.min(1, (d.v || 0) / 40), .1);
      // overrun: cracks in the exhaust after the gas is lifted at revs
      if (lift && rpm > 2600) st.crackle = Math.min(1.8, .7 + rpm / 5500);
      if (thr > .2) st.crackle = 0; st.crackle = Math.max(0, st.crackle - dt);
      const rate = thr < .15 && rpm > 2200 ? 26 * Math.min(1, st.crackle) * (rpm / 6000) + (rpm > 3500 ? 1.2 : 0) : 0;
      for (let n = 0, k = rate * dt; n < 4 && Math.random() < k; n++, k -= 1) pop(t + Math.random() * dt, false, on * (.12 + Math.random() * .45) * (d.inside ? .7 : 1));
      // a shift under full gas: the ignition is cut for a moment, and it bangs
      if (st.shifted === null) st.shifted = d.shifted || 0;
      if ((d.shifted || 0) > st.shifted) { st.shifted = d.shifted; if (thr > .5 && rpm > 4200 && on) { cut.gain.cancelScheduledValues(t); cut.gain.setValueAtTime(cut.gain.value, t); cut.gain.linearRampToValueAtTime(.18, t + .012); cut.gain.setValueAtTime(.18, t + .07); cut.gain.linearRampToValueAtTime(1, t + .12); pop(t + .03, true, .75 * (d.inside ? .7 : 1)); st.cutT = .13; } }
      st.cutT = Math.max(0, st.cutT - dt);
      // at the red line the limiter stutters
      if (rpmIn > red - 90 && thr > .6) { st.lim += dt; const k = Math.floor(st.lim * 16) % 2 ? .3 : 1; if (st.cutT <= 0) set(cut.gain, k, .004); if (k < 1 && Math.random() < .25) pop(t, false, .3 * on); } else { st.lim = 0; if (st.cutT <= 0) set(cut.gain, 1, .02); }
    },
    stop() { dead = true; try { for (const p of L) for (const q of p) if (q) q.s.stop(); whine.stop(); whine2.stop(); gear.stop(); } catch (e) {} master.disconnect(); },
  };
  return M;
}
