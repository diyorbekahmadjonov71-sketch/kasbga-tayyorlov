// Patrul mashinasi: haqiqiy ko'rinishdagi tana (YPX bo'yog'i bilan), aylanadigan g'ildiraklar, yaltiroq chiroqlar va haydovchi ko'zidan kabina: panel, rul, qo'llar, oyna.
import * as THREE from "three";
import { headlight } from "./shchiroq.js";
import { blinkLamps, lampK, beamK } from "./shradar.js";
import { createCabin, createHands, HINGE } from "./shkabina.js";

/** a number plate of Uzbekistan: the region code on the left, the number, the flag and UZ on the right */
export function plateTexture(plate) {
  const cv = document.createElement("canvas"); cv.width = 512; cv.height = 116; const x = cv.getContext("2d"); x.fillStyle = "#111"; x.fillRect(0, 0, 512, 116); x.fillStyle = "#fbfbf8"; x.fillRect(5, 5, 502, 106); x.fillStyle = "#111"; x.textAlign = "center"; x.textBaseline = "middle";
    // O'zbekiston raqami: chapda viloyat kodi (YPX'da UZ), ajratuvchi chiziq, o'rtada raqam, o'ngda bayroq va UZ
    const [reg, ...rest] = plate.split(" ");
    if (rest.length) { x.font = "700 80px 'Arial Narrow',Arial,sans-serif"; x.fillText(reg, 62, 63, 96); x.fillRect(116, 5, 5, 106); x.font = "700 82px 'Arial Narrow',Arial,sans-serif"; x.fillText(rest.join(" "), 296, 63, 300); }
    else { x.font = "700 84px 'Arial Narrow',Arial,sans-serif"; x.fillText(plate, 222, 63, 400); } // one word (IMRS.uz): across the plate, no region code
    const fx = 452, fy = 22, fw = 44, fh = 30; for (const [c2, y0, h0] of [["#0099b5", 0, 10], ["#fff", 10, 10], ["#1eb53a", 20, 10]]) { x.fillStyle = c2; x.fillRect(fx, fy + y0, fw, h0); } x.fillStyle = "#ce1126"; x.fillRect(fx, fy + 9.3, fw, 1.4); x.fillRect(fx, fy + 19.3, fw, 1.4); x.strokeStyle = "#111"; x.lineWidth = 1.5; x.strokeRect(fx, fy, fw, fh);
    x.fillStyle = "#111"; x.font = "700 30px Arial,sans-serif"; x.fillText("UZ", fx + fw / 2, 80); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

export function createPatrolCar(scene, C, env, { hi = true, plate = "UZ A 021 FB", glow, soft, cabin: withCabin = true } = {}) {
  const c = C.patrul, g = new THREE.Group(); g.rotation.order = "YXZ"; scene.add(g); const u = { uB: { value: new THREE.Vector4() }, uNight: env.night, uLen: { value: new THREE.Vector2(c.L, c.W) } };
  const bodyM = hi ? new THREE.MeshStandardMaterial({ map: c.map, roughness: .5, envMapIntensity: 1.05 }) : new THREE.MeshLambertMaterial({ map: c.map });
  bodyM.onBeforeCompile = (s) => { Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vO;").replace("#include <begin_vertex>", "#include <begin_vertex>\n vO=position;"); s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform vec4 uB; uniform vec2 uLen; uniform float uNight; varying vec3 vO;")
    .replace("#include <map_fragment>", "#include <map_fragment>\n vec3 sq=sqrt(diffuseColor.rgb); float mx=max(sq.r,max(sq.g,sq.b)), mn=min(sq.r,min(sq.g,sq.b)), lum=(sq.r+sq.g+sq.b)/3.; float glossy=step(vMapUv.x,.838)*step(.34,vO.y); float bar=step(1.405,vO.y)*step(abs(vO.x),.62)*step(-.55,vO.z)*step(vO.z,.35); float tail=smoothstep(.16,.34,sq.r-max(sq.g,sq.b))*step(vO.z,-uLen.x*.33)*step(.62,vO.y)*step(vO.y,1.05);")
    .replace("#include <roughnessmap_fragment>", "float roughnessFactor=mix(.7,lum<.3?.10:.17,glossy);").replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n totalEmissiveRadiance+=vec3(1.,.05,.03)*tail*(uB.z*2.8+uNight*.6); { float bl=smoothstep(.05,.3,sq.b-sq.r), rd=smoothstep(.08,.3,sq.r-sq.b); totalEmissiveRadiance+=bar*(vec3(.05,.22,1.)*bl*(uB.x*7.+.12)+vec3(1.,.04,.03)*rd*(uB.y*6.+.10)); } totalEmissiveRadiance+=vec3(1.,.96,.88)*uB.w*step(uLen.x*.36,vO.z)*step(.55,vO.y)*step(vO.y,.86)*smoothstep(.52,.66,lum)*step(.45,abs(vO.x))*1.6;"); };
  const body = new THREE.Mesh(c.body, bodyM); body.castShadow = body.receiveShadow = true; g.add(body); const doorG = new THREE.Group(), door = new THREE.Mesh(c.door, bodyM); doorG.position.copy(HINGE); door.position.copy(HINGE).negate(); door.castShadow = door.receiveShadow = true; doorG.add(door); g.add(doorG); const wm = hi ? new THREE.MeshStandardMaterial({ map: c.map, roughness: .55, metalness: .05 }) : new THREE.MeshLambertMaterial({ map: c.map }), wheels = [];
  for (let i = 0; i < 4; i++) { const f = i < 2, sd = i % 2 ? -1 : 1, p = new THREE.Group(), m = new THREE.Mesh(c.wheel, wm); p.position.set(c.wx * sd, c.R, f ? c.zf : c.zr); p.add(m); if (sd < 0) p.userData.flip = Math.PI; m.castShadow = true; g.add(p); wheels.push({ p, m, f, sd }); }
  // plates
  { const t = plateTexture(plate); const pm = new THREE.MeshLambertMaterial({ map: t }), pg = new THREE.PlaneGeometry(.5, .113); for (const [y, z, r] of [[.56, c.L / 2 + .012, 0], [.80, -c.L / 2 + .045, Math.PI]]) { const m = new THREE.Mesh(pg, pm); m.position.set(0, y, z); m.rotation.y = r; if (r) m.rotation.x = .12; g.add(m); } }
  // soft shadow and the flashing light on the surroundings
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(c.W * 1.0, c.L * 1.1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ alphaMap: soft, color: "#000", transparent: true, opacity: .6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 })); sh.position.y = .03; sh.renderOrder = 1; g.add(sh);
  const flash = new THREE.PointLight("#3c6cff", 0, 26, 1.6); flash.position.set(0, 2.1, -.1); if (hi && withCabin) g.add(flash);
  const spr = [-1, 1].map((s) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: s < 0 ? "#2f66ff" : "#ff2a1c", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); m.position.set(s * .36, 1.53, -.12); m.scale.set(1.5, 1.1, 1); g.add(m); return m; });
  const heads = [-1, 1].map((s) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: "#fff1d6", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 })); m.position.set(s * .66, .7, c.L / 2 - .1); m.scale.set(.9, .9, 1); g.add(m); return m; });
  const bl = blinkLamps(g, [body], { f: [.74, .74], r: [.68, .95], L: c.L, hi, glow });

  // ---- the cabin, drawn only when one looks from inside
  const cabin = withCabin ? createCabin(C, { hi }) : { cab: new THREE.Group(), pivot: new THREE.Group(), update() {}, gauges() {}, setMap() {}, mirrors() {} }, cab = cabin.cab; cab.visible = false; g.add(cab); if (cabin.rc) g.add(cabin.rc); const hands = withCabin ? createHands(C, cabin, { hi }) : { g: new THREE.Group(), update() {} };
  const hide = [body, doorG, cab, sh, /* the flashing light stays: one light less would mean other programs for the whole street */ ...spr, ...heads, ...bl.list, ...wheels.map((w) => w.p)];
  const S = { group: g, body, cab, cabin, hands, wheels, siren: false, C: c, eye: cabin.eye, screen: cabin.screen, get inside() { return !!S.eyes; }, setMap: cabin.setMap, gauges: cabin.gauges,
    /** 0 shut … 1 wide open; from outside the seats and the wheel show through the gap */
    open: 0, setDoor(u) { S.open = u; doorG.rotation.y = cabin.pivot.rotation.y = -1.12 * u; if (!S.eyes) { cab.visible = u > .01; hands.g.visible = false; } },
    inside_(on) { S.eyes = on; hands.g.visible = on; cab.visible = on || S.open > .01; sh.visible = !on; for (const q of [...spr, ...heads]) q.visible = !on; },
    update(d, dt, t) { // d: the physics
      g.position.set(d.x, d.y, d.z); g.rotation.set(d.pitch, d.h, d.roll); for (let i = 0; i < 4; i++) { const w = wheels[i]; w.p.position.y = c.R + d.sus[i]; w.p.rotation.set(0, (w.f ? d.steer : 0) + (w.sd < 0 ? Math.PI : 0), 0); w.m.rotation.x = d.spin * w.sd % 6.2832; } cabin.update(d, dt); u.uB.value.z = d.brk > .05 && d.u > -.3 ? 1 : 0;
      const nt = env.night.value, lk = lampK(d, nt); u.uB.value.w = Math.max(lk, .12); for (const h of heads) h.material.opacity = lk * .9; bl.set(d, nt); if (withCabin) { const f = c.L / 2 - .15; headlight(d.x + Math.sin(d.h) * f, d.y, d.z + Math.cos(d.h) * f, d.h, beamK(d, nt) * 14 * (S.dim ?? 1)); } if (S.siren) { const q = t % .9, b = (q < .08 || (q > .16 && q < .24)) ? 1 : 0, r = (q > .45 && q < .53) || (q > .61 && q < .69) ? 1 : 0; u.uB.value.x = b; u.uB.value.y = r; spr[0].material.opacity = b * (.5 + nt * .5); spr[1].material.opacity = r * (.5 + nt * .5); flash.color.set(r ? "#ff2a1c" : "#2f66ff"); flash.intensity = (b || r) * (14 + nt * 42); } else { u.uB.value.x = u.uB.value.y = 0; spr[0].material.opacity = spr[1].material.opacity = 0; flash.intensity = 0; } if (S.eyes) hands.update(); g.updateMatrixWorld(true); },
    mirror(r, sc, dt) { if (S.eyes) cabin.mirrors(r, sc, dt, hide); }, ready(r, sc) { if (cabin.ready) cabin.ready(r, sc, hide); } };
  return S;
}
