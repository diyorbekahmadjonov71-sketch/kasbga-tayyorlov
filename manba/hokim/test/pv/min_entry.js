import { createStage } from "../../build/src/vstage.js";
import { createMinistry } from "../../build/src/ministry.js";
const cv = document.createElement("canvas"); cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%"; document.body.appendChild(cv);
const W = createStage(cv, { keep: true });
const M = createMinistry(W, {});
W.setView(M); window.M = M; window.W = W;
const q = new URLSearchParams(location.hash.slice(1));
M.setMe({ seed: 8, female: false, age: "adult", skin: "#e0ac83", suit: true, tie: "#0d6b74", hair: "#2b211b", hat: "none" });
if(q.get("tod")) M.setTOD(q.get("tod"));
if(q.get("occ")) M.setOccupancy(+q.get("occ"));
if(q.get("board")) M.fillBoard(12);
const room = q.get("room");
if(room){ M.placeMe(room); }
M.mark("gazna", true); M.mark("qarz", true);
(async () => {
  if(q.get("guest")){ await M.enter("g", { seed: 77, female: true, age: "adult", suit: true, hat: "none" }); M.lookAll("g"); }
  M.shot(q.get("shot") || "floor", q.get("arg") || null, .01);
  setTimeout(() => { window.READY = 1; }, 2500);
})();
