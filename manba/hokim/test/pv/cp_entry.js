// Checkpoint preview: stepped frames (window.step), the site, the lane, a queue and one traveller at the window.
import { createStage } from "../../build/src/vstage.js";
import { createCheckpoint } from "../../build/src/checkpoint.js";
const cv = document.createElement("canvas"); cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%"; document.body.appendChild(cv);
const W = createStage(cv, { keep: true }); W.pause();
const q = new URLSearchParams(location.hash.slice(1));
const C = createCheckpoint(W, { lowPower: !!q.get("low") }); W.setView(C); window.C = C;
C.setMe({ seed: 8, female: !!q.get("f"), age: "adult", uniform: "#4b5a2c", hat: "furaj", rank: 1, capBand: "#1f6b3a", hair: "#2b211b", scarf: null });
C.setSite(q.get("site") || "termiz"); if(q.get("tod")) C.setTOD(q.get("tod")); C.setLane(q.get("lane") || "kirish");
const specs = []; for(let i = 0; i < 14; i++) specs.push({ seed: 3000 + i * 7, bag: i % 3 === 0 ? "case" : i % 3 === 1 ? "bag" : null });
C.setQueue(specs, 38);
let t = 0; window.step = (sec, dt = 1 / 30) => { const n = Math.max(1, Math.round(sec / dt)); for(let i = 0; i < n; i++){ t += dt; C.render(dt, t, i < n - 1); } };
window.ready = 1;
