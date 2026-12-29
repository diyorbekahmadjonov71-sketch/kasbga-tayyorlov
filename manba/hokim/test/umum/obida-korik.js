// Taniqli joylarni ko'rish sahifasi (o'yinsiz, faqat shahar): obida.py yig'adi va suratga oladi. window.OB.shot([[x,y,z],[tx,ty,tz],fov], soat)
import * as THREE from "three";
import { createShahar, QUALITY } from "../../src/shahar.js";
const q = QUALITY[new URLSearchParams(location.search).get("sifat") || "high"], cv = document.querySelector("canvas"), renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(innerWidth, innerHeight, false); renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, .1, 4000);
createShahar({ scene, renderer, map: window.ShXarita, pack: window.ShRasm, q }).then((S) => {
  S.start(); const env = S.env; window.OB = { S, THREE, renderer, scene, cam, shot([p, t, fov = 60], h = 11, roll = 0) {
    env.set(h); scene.environmentIntensity = (q.hi ? .55 : 0) * Math.max(.12, 1 - env.night.value * .85) * (1 - env.dusk * .3); renderer.toneMappingExposure = .82 + env.night.value * .35; cam.fov = fov; cam.updateProjectionMatrix(); cam.position.set(...p); cam.lookAt(...t); cam.rotateZ(roll); cam.updateMatrixWorld(); S.fill(p[0], p[2]); S.look(cam, 0); env.follow(cam); const dx = t[0] - p[0], dz = t[2] - p[2], l = Math.hypot(dx, dz) || 1; S.light(p[0], p[2], dx / l, dz / l); renderer.render(scene, cam); S.look(cam, 0); renderer.render(scene, cam); const i = renderer.info.render; return [i.calls, i.triangles]; } }; document.title = "tayyor"; }).catch((e) => { document.title = "xato " + e.message + e.stack; });
