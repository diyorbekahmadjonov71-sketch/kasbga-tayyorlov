// O'qituvchi o'yinidagi narsalar: sinf va o'qituvchilar xonasi eshiklari, bo'r, jurnal, telefon, sovg'a qutisi, daftarlar, gul, belgilar.
import { createProps, bunch } from "./shbelgi.js";
const P = Math.PI;
export function createThings(G, pics, doors, root) {
  const B = createProps(G.scene, { hi: G.hi }), { M, me, box, rb, cyl, grp, tex } = B; B.doors(doors, pics.eshik, root);
  const white = M("#f5f4ee", .8), dark = M("#1b1e22", .4), blue = M("#2f6ea6", .6), red = M("#b92d28", .6), green = M("#3d9466", .7), brown = M("#6b4a33", .6);
  const glow = new G.THREE.MeshBasicMaterial({ color: "#cfe6ff" }), phone = (c = dark) => grp(me(rb(.074, .154, .009, .004), c), me(new G.THREE.PlaneGeometry(.066, .142), glow, 0, 0, .0052));
  const o = {
    bor: me(cyl(.006, .06, 8), white), jurnal: grp(me(rb(.23, .025, .31, .004), green), me(box(.21, .018, .29), white, .008, 0, 0)), daftar: grp(...Array.from({ length: 7 }, (_, i) => me(box(.165, .008, .205), [blue, green, red, white][i % 4], (i % 3) * .004 - .004, i * .009, (i % 2) * .005, 0, (i % 3 - 1) * .05))), qogoz: grp(...Array.from({ length: 5 }, (_, i) => me(box(.21, .0025, .297), white, 0, i * .003, 0, 0, (i % 3 - 1) * .04))),
    tel: phone(), tel2: phone(M("#c8b6a6", .4)), quti: grp(me(rb(.20, .055, .12, .006), M("#f3f3f0", .5)), me(rb(.204, .02, .124, .006), M("#e7e4dc", .5), 0, .028, 0), me(box(.024, .06, .126), red, 0, .002, 0), me(box(.206, .06, .02), red, 0, .002, 0), me(rb(.06, .016, .03, .006), red, .02, .048, 0, 0, .4), me(rb(.06, .016, .03, .006), red, -.02, .048, 0, 0, -.4)), gul: bunch(B), supurgi: grp(me(cyl(.012, 1.15, 8), brown, 0, .3, 0), me(cyl(.05, .42, 10, .02), M("#b98f4e", .95), 0, -.46, 0)), ruchka: me(cyl(.004, .14, 6), blue),
  }; for (const k in o) { o[k].visible = false; G.scene.add(o[k]); } B.o = o; void tex; void P; return B;
}
/** a phone held in both hands, the screen towards the face */
export const phoneTurn = (o, w) => o.rotation.set(-1.0, w.h + Math.PI, 0, "YXZ");
