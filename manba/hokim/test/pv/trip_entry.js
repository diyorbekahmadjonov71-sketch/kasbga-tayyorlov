// Trip preview: the stage loop is stopped and frames are stepped by hand (window.step), so slow software GL still shows exact moments.
import { createStage } from "../../build/src/vstage.js";
import { createTrip } from "../../build/src/trip.js";
const cv = document.createElement("canvas"); cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%"; document.body.appendChild(cv);
const W = createStage(cv, { keep: true }); W.pause();
const T = createTrip(W, {}); W.setView(T); window.T = T;
T.setMe({ seed: 8, female: false, age: "adult", skin: "#e0ac83", suit: true, tie: "#0d6b74", hair: "#2b211b", hat: "none" });
T.setRetinue([1, 2, 3, 4].map(i => ({ id: "r" + i, spec: { seed: 30 + i, female: i === 2, age: "adult", suit: true, hat: "none" } })));
let t = 0; window.step = (sec, dt = 1 / 30) => { const n = Math.max(1, Math.round(sec / dt)); for(let i = 0; i < n; i++){ t += dt; T.render(dt, t, i < n - 1); } };
window.ready = 1;
