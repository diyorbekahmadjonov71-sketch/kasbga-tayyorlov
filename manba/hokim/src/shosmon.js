// Osmon, quyosh, tuman va kun vaqti. T: soat (6..24). Rasm panoramalari kunduz va shom uchun aralashtiriladi.
import * as THREE from "three";
import { WX } from "./shobhavo.js";

const KEY = [ // hour, sun height deg, sun colour, sun power, sky light, ground light, ambient, haze colour, dusk 0..1, night 0..1, brightness of the sky picture
  [5.5, 2, "#ff9a5a", .5, "#8d93c4", "#4a4038", .75, "#c9a08c", .9, .5, .62],
  [7, 14, "#ffc78e", 2.1, "#b4c8ea", "#7d6b55", 1.0, "#d8ccba", .30, 0, .95],
  [9, 36, "#ffe6c4", 3.1, "#bcd4f5", "#8c7b62", 1.12, "#cfd8de", 0, 0, 1.05],
  [13, 62, "#fff3e0", 3.5, "#bfd8fa", "#94846a", 1.2, "#cddae3", 0, 0, 1.12],
  [16.5, 36, "#ffe2b8", 3.1, "#bcd3f2", "#8f7b5f", 1.12, "#d6d6cc", 0, 0, 1.05],
  [18.4, 14, "#ffb871", 2.4, "#b8c0e0", "#8a7058", 1.16, "#e0bf98", .45, .06, .92],
  [19.5, 5, "#ff8f4c", 1.25, "#9a9cc8", "#6a5850", 1.06, "#cf9478", .95, .45, .72],
  [20.6, -4, "#8f9cd8", .3, "#6f7ab4", "#4a4346", .95, "#3d4262", 1, 1, .34],
  [24, -30, "#8f9cd8", .26, "#5c68a2", "#3c3840", .86, "#20253c", 1, 1, .18],
];
export function createSky(scene, tex, hi) {
  const env = { sky: tex.osmon, night: { value: 0 }, skyK: { value: 1 }, dusk: 0, haze: new THREE.Color(), dir: new THREE.Vector3(0, 1, 0) }, A = new THREE.Color(), B = new THREE.Color();
  const mat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false, uniforms: { a: { value: tex.osmon }, b: { value: tex.shom }, k: { value: 0 }, p: { value: 1 }, ov: { value: 0 }, sw: WX.snow, haze: { value: env.haze }, sun: { value: env.dir }, sc: { value: new THREE.Color() }, night: env.night, rot: { value: 0 } },
    vertexShader: "varying vec3 v; void main(){ v=position; vec4 q=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=q.xyww; }",
    fragmentShader: `uniform sampler2D a; uniform sampler2D b; uniform float k; uniform float p; uniform float ov; uniform float sw; uniform vec3 haze; uniform vec3 sun; uniform vec3 sc; uniform float night; uniform float rot; varying vec3 v;
      float h1(vec3 q){ q=fract(q*.1031); q+=dot(q,q.zyx+31.32); return fract((q.x+q.y)*q.z); }
      void main(){ vec3 d=normalize(v); float el=asin(clamp(d.y,-1.,1.))/1.5708; vec2 u=vec2(atan(d.x,d.z)*.15915+.5,clamp(el*.97+.012,.012,.985)); float dx=fwidth(u.x); vec2 us=vec2(fract(u.x-(atan(sun.x,sun.z)*.15915+.5)+.5+0.),u.y);
        vec3 c=mix(textureLod(a,u,0.).rgb,textureLod(b,us,0.).rgb,k)*p*.92; float s=max(0.,dot(d,sun)); float ly=dot(c,vec3(.3,.5,.2)); c=mix(c,ly*vec3(.42,.55,1.05),night*.86); vec3 oc=mix(vec3(.66,.69,.73),vec3(.50,.53,.58),smoothstep(-.05,.55,d.y))*(1.+sw*.12)*p*(1.-night*.8)*(.92+.08*h1(floor(d*40.))); c=mix(c,oc,ov); c+=sc*(pow(s,900.)*6.+pow(s,60.)*.35+pow(s,7.)*.10)*(1.-night)*(1.-ov*.97); vec3 g=floor(d*430.); float sr=h1(g), st=step(.99915,sr)*night*smoothstep(.05,.4,d.y); c+=st*(.18+.5*fract(sr*7919.));
        float hz=exp(-max(0.,d.y)*(k>.5?11.:13.)); vec3 hc=haze+sc*pow(s,8.)*.16*(1.-night);
        #if defined( TONE_MAPPING )
          hc=toneMapping(hc);
        #endif
        c=mix(c,hc,clamp(hz*1.04,0.,1.)); gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }` });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 24), mat); dome.frustumCulled = false; dome.renderOrder = -10; scene.add(dome);
  const sun = new THREE.DirectionalLight("#fff", 3), hemi = new THREE.HemisphereLight("#bcd4f5", "#8c7b62", 1.1); scene.add(sun, sun.target, hemi); scene.fog = new THREE.FogExp2("#cfd8de", .00085);
  env.sun = sun; env.hemi = hemi; env.mat = mat; env.dome = dome;
  env.set = (T) => {
    let i = 0; while (i < KEY.length - 2 && T > KEY[i + 1][0]) i++; const p = KEY[i], q = KEY[i + 1], t = Math.max(0, Math.min(1, (T - p[0]) / (q[0] - p[0]))), mx = (j) => p[j] + (q[j] - p[j]) * t, col = (j, o) => { A.set(p[j]); B.set(q[j]); return o.copy(A).lerp(B, t); };
    const el = Math.max(3.5, mx(1)) * Math.PI / 180, f = Math.max(-1.1, Math.min(1.1, (T - 13) / 7.2)) * 1.72; // east in the morning, south at noon, west in the evening
    env.dir.set(-Math.sin(f) * Math.cos(el), Math.sin(el), Math.cos(f) * Math.cos(el)).normalize(); const night = mx(9); env.night.value = night; env.dusk = mx(8); env.skyK.value = mx(10);
    const ov = WX.ov || 0; col(2, sun.color); sun.intensity = mx(3) * (1 - ov * .8); col(4, hemi.color); col(5, hemi.groundColor); hemi.intensity = mx(6) * (1 + ov * .08); col(7, env.haze); if (ov) { const l = env.haze.r * .3 + env.haze.g * .5 + env.haze.b * .2; A.setRGB(l * .97, l, l * 1.04); env.haze.lerp(A, ov * .85); A.setRGB(.62, .66, .72); hemi.color.lerp(A, ov * .6); } scene.fog.color.copy(env.haze); scene.fog.density = .00085 * (1 + (WX.fog || 0)); mat.uniforms.ov.value = ov; mat.uniforms.k.value = env.dusk; mat.uniforms.p.value = mx(10); mat.uniforms.sc.value.copy(sun.color).multiplyScalar(mx(1) > 0 ? 1 : 0);
  };
  env.follow = (cam) => { dome.position.copy(cam.position); };
  return env;
}
