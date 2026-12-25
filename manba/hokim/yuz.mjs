// Odamlarning tiniq yuz rasmlari (assets/yuz, ichki/yuz.py yasaydi) odam fayllariga qo'shiladi: {f_<nom>: rasm, f_box: {nom: [x0, y0, eni, bo'yi]}}. Ochilishi: src/shmodel.js, chizilishi: src/shodam.js
import fs from "fs";
const D = "assets/yuz/", J = fs.existsSync(D + "yuz.json") ? JSON.parse(fs.readFileSync(D + "yuz.json", "utf8")) : {};
export const faces = (names) => { const o = {}, box = {}; for (const n of names) if (J[n] && fs.existsSync(D + n + ".webp")) { o["f_" + n] = "data:image/webp;base64," + fs.readFileSync(D + n + ".webp").toString("base64"); box[n] = J[n]; } return { ...o, f_box: box }; };
