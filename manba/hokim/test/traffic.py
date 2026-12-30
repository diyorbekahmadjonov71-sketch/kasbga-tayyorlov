# Simulate traffic without drawing and count overlaps between vehicles (oriented boxes) and respawns
import os
from playwright.sync_api import sync_playwright
PORT = os.environ.get('PORT', '8777')
JS = r"""
() => {
  const W = HK_W, T = W._traffic;
  const dims = c => c.g.userData.dim || [.5, .23];
  const corners = c => { const [L, Wd] = dims(c), g = c.g, f = [Math.sin(g.rotation.y), Math.cos(g.rotation.y)], r = [-f[1], f[0]]; return [[1,1],[1,-1],[-1,-1],[-1,1]].map(([a,b]) => [g.position.x + f[0]*L/2*a + r[0]*Wd/2*b, g.position.z + f[1]*L/2*a + r[1]*Wd/2*b]); };
  const sep = (A, B) => { for(const P of [A, B]) for(let i = 0; i < 4; i++){ const p = P[i], q = P[(i+1)%4], nx = -(q[1]-p[1]), nz = q[0]-p[0]; let a0=1e9,a1=-1e9,b0=1e9,b1=-1e9; for(const v of A){ const d = v[0]*nx+v[1]*nz; a0=Math.min(a0,d); a1=Math.max(a1,d); } for(const v of B){ const d = v[0]*nx+v[1]*nz; b0=Math.min(b0,d); b1=Math.max(b1,d); } if(a1 < b0 - 1e-4 || b1 < a0 - 1e-4) return true; } return false; };
  const log = []; let over = 0, pairs = new Set(), samples = 0, moving = 0;
  const pos0 = T.map(c => [c.g.position.x, c.g.position.z]);
  for(let k = 0; k < 1200; k++){
    W._sim(4, .05);
    const C = T.map(corners);
    for(let i = 0; i < T.length; i++) for(let j = i + 1; j < T.length; j++){ const a = T[i].g.position, b = T[j].g.position; if(Math.hypot(a.x-b.x, a.z-b.z) > 1.2) continue; if(!sep(C[i], C[j])){ over++; if(!pairs.has(i+"-"+j) && log.length < 14){ const A = T[i], B2 = T[j]; log.push([A.kind, B2.kind, a.x.toFixed(1), a.z.toFixed(1), b.x.toFixed(1), b.z.toFixed(1), "dot", (A.dx*B2.dx+A.dz*B2.dz).toFixed(2), "turn", A.turn, B2.turn, "v", A.v.toFixed(2), B2.v.toFixed(2), "off", A.off.toFixed(2), B2.off.toFixed(2), "w", (A.wait||0).toFixed(1)].join(" ")); } pairs.add(i+"-"+j); } }
    samples++;
  }
  T.forEach((c, i) => { if(Math.hypot(c.g.position.x - pos0[i][0], c.g.position.z - pos0[i][1]) > 2) moving++; });
  return JSON.stringify({ simSeconds: 1200*4*.05, respawns: W._respawn(), overlapSamples: over, pairs: pairs.size, cars: T.length, moved: moving, peds: W._peds.length, log });
}
"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':800,'height':500})
    pg.on('pageerror',lambda e: print('PAGEERROR',str(e)[:300],flush=True))
    pg.goto('http://localhost:' + PORT + '/scene.html#scene=@walk&m=6')
    pg.wait_for_function('window.READY||window.HK_W&&HK_W._wk&&HK_W._wk.me',timeout=90000); pg.wait_for_timeout(1500)
    pg.evaluate("()=>{HK_W.walk.placeJam=()=>false; HK_W.walk.stop(); HK_W.setExtraTraffic(13)}")
    print(pg.evaluate(JS))
    b.close()
