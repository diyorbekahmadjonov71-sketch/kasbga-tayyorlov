// Maktab xonalarining sozlamasi: 9-«B» sinfi, yo'lak, o'qituvchilar xonasi va hovli. O'qituvchi va Ta'lim vaziri o'yinlari birga ishlatadi (oqituvchi-xona.js, oqituvchi-hovli.js).
import { SMATS, SZONES, buildSchool, ROWX, COLZ } from "./shmaktab.js";
import { drawSchoolPics, createBoard } from "./shmkrasm.js";
import { HMATS, HZONES, HOVLI, buildCourt, courtSky } from "./shmhovli.js";

export const SCHOOL = {
  maktab: { file: ["oqituvchi-xona", "ShMaktab"], mats: SMATS, build: buildSchool, zones: SZONES, free: [[-4.5, -6.56, 4.5, -.16], [-13, 0, 13, 3.2], [5.2, -5, 10.4, -.16], [3.1, -.16, 4.0, 0], [6.55, -.16, 7.45, 0]], solids: ROWX.flatMap((x) => COLZ.map((z) => [x - .72, z - .6, x + .25, z + .6])), zone: (x, z) => (z > -.08 ? "y" : x < 4.7 ? "s" : "x"), see: { y: "ysx", s: "sy", x: "xy" }, lit: { s: [[.34, .62, -1], 1.35, 1.82], y: [[.1, .75, 1], 1.05, 1.95], x: [[.3, .6, -1], 1.3, 1.8] },
    pics: async (X, tex, { hi }) => { const p = drawSchoolPics(hi); for (const n of ["pol", "shift", "yog", "eshik", "parket", "kitob"]) p[n] = await tex(X[n]); for (const n of ["tashqi", "ficus"]) p[n] = await tex(X[n], false); p.board = createBoard(hi ? {} : { w: 1024, h: 370 }); p.doska = p.board.tex; return p; } },
  hovli: { file: ["oqituvchi-hovli", "ShHovli"], mats: HMATS, build: buildCourt, zones: HZONES, free: HOVLI.free, zone: () => "h", lit: { h: HOVLI.lit }, sky: courtSky,
    pics: async (X, tex, { rooms }) => { const p = { lavha: rooms.maktab.pics.lavha, stend: rooms.maktab.pics.stend, eshik: rooms.maktab.pics.eshik }; for (const n of ["yolak", "asfalt", "maysa"]) p[n] = await tex(X[n]); for (const n of ["daraxt_s", "buta", "osmon_s"]) p[n] = await tex(X[n], false); return p; } },
};
/** the pupils are drawn only where they can be seen: inside the classroom, through its open door */
export const classSeen = (G) => { const c = G.camera.position, s = G.th.D.s, on = G.cur.name === "maktab" && (c.z < -.1 && c.x < 4.7 || s.a > .06 || c.z > 0 && Math.abs(c.x - 3.55) < 1.2); if (G.K.auto && G.K.vis !== on) { G.K.vis = on; for (const a of G.K.list) a.p.on = on; } };
