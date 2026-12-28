// Taksi haydovchisi-bot: navigator chizig'i bo'yicha haydaydi, buyurtmalarni oladi va bajaradi (test/umum/silliq.py ishlatadi).
window.BOT={log:[],msgs:{},hits:[],sim:0,mode:"good"};(async()=>{const G=()=>window.TKG,nap=()=>new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=r;c.port2.postMessage(0)});let guard=0;
 const sim=(s,i)=>{G().sim(s,i);BOT.sim+=s};
 let blk=0,side=0,back=0,bx=0,bz=0,bt=0;
 function drive(){ // follows the navigator's line like a driver: looks ahead, slows down for bends and for cars in front
  const g=G(),c=g.car,D=Object.create(g.D),r=g.route,m=null;D.phase=g.D.ret?'go':g.D.order?'go':'patrol';if(!g.goal||!r)return{brake:Math.abs(c.u)>.3};const P=r.p,dg=Math.hypot(g.goal.x-c.x,g.goal.z-c.z);
  let bi=0,bd=1e9;for(let i=0;i+3<P.length;i+=2){const ax=P[i],az=P[i+1],dx=P[i+2]-ax,dz=P[i+3]-az,L=dx*dx+dz*dz||1,u=Math.max(0,Math.min(1,((c.x-ax)*dx+(c.z-az)*dz)/L)),d=Math.hypot(ax+dx*u-c.x,az+dz*u-c.z);if(d<bd-.01){bd=d;bi=i+u*2}}
  const at=s=>{let i=Math.floor(bi/2)*2,u=(bi-i)/2,x=P[i]+(P[i+2]-P[i])*u,z=P[i+1]+(P[i+3]-P[i+1])*u;while(i+3<P.length){const L=Math.hypot(P[i+2]-x,P[i+3]-z);if(L>=s){const k=s/L;return[x+(P[i+2]-x)*k,z+(P[i+3]-z)*k,(P[i+2]-x)/L,(P[i+3]-z)/L]}s-=L;x=P[i+2];z=P[i+3];i+=2}const n=P.length;return[P[n-2],P[n-1],(P[n-2]-P[n-4])||0,(P[n-1]-P[n-3])||0]};
  const u=Math.abs(c.u),La=5.5+u*.62,t=at(La),n=[-t[3],t[2]],l=Math.hypot(...n)||1,tx=t[0]+n[0]/l*side,tz=t[1]+n[1]/l*side,e=Math.atan2(Math.sin(Math.atan2(tx-c.x,tz-c.z)-c.h),Math.cos(Math.atan2(tx-c.x,tz-c.z)-c.h));
  let v=D.phase==="chase"?26:D.phase==="escort"?14:17;{let h=c.h;for(let s=4;s<20+u*2.2;s+=4){const q=at(s),q2=at(s+6),a=Math.abs(Math.atan2(Math.sin(Math.atan2(q2[2],q2[3])-Math.atan2(q[2],q[3])),Math.cos(Math.atan2(q2[2],q2[3])-Math.atan2(q[2],q[3]))));if(a>.12){const R=6/a,vm=Math.sqrt(4.6*R);v=Math.min(v,Math.sqrt(vm*vm+2*3.5*Math.max(0,s-3)))}}}
  if(Math.abs(e)>.7)v=Math.min(v,5);
  const list=[...g.traffic.cars,...(g.W.extraCars||[])];let block=false;for(const o of list){const dx=o.x-c.x,dz=o.z-c.z;if(Math.abs(dx)>70||Math.abs(dz)>70)continue;const f=dx*Math.sin(c.h)+dz*Math.cos(c.h);if(f<1)continue;let lat=1e9;for(let s=0;s<Math.min(60,f+8);s+=3){const q=at(s),ll=Math.hypot(q[2],q[3])||1,px=q[0]-q[3]/ll*side,pz=q[1]+q[2]/ll*side;const d=Math.hypot(o.x-px,o.z-pz);if(d<lat){lat=d}}
   const al=Math.abs(Math.cos((o.h||0)-c.h)),w=1.35+(o.W||1.8)/2*al+(o.L||4.5)/2*(1-al)*.9;if(lat<w){const gap=f-2.5-(o.L||4.5)/2*al-(o.W||1.8)/2*(1-al),ov=(o.v||0)*Math.cos((o.h||0)-c.h);const vm=Math.sqrt(Math.max(0,2*5.2*(gap-2.2)))+Math.max(0,ov)*.9;if(o===m&&D.phase==="chase"){v=Math.min(v,Math.max(vm,ov+1.5));continue}if(vm<v){v=vm;if(ov<1&&gap<9)block=true}}}
  for(const p of g.W.walkers.list){const dx=p.x-c.x,dz=p.z-c.z,f=dx*Math.sin(c.h)+dz*Math.cos(c.h),s=Math.abs(dx*Math.cos(c.h)-dz*Math.sin(c.h));if(f>1&&f<40&&s<2.6)v=Math.min(v,Math.sqrt(Math.max(0,2*5*(f-5))))}
  const a=g.action();if(m&&(D.phase==="find"||D.phase==="pull")&&dg<34)v=Math.min(v,m.v+Math.max(0,(dg-11))*.45);if(D.phase==="walk"&&dg<34)v=Math.min(v,Math.sqrt(Math.max(0,2*4*(dg-11))));if(D.phase==="go"&&dg<40)v=Math.min(v,Math.sqrt(Math.max(0,2*4*(dg-5))));if(D.phase==="escort"&&dg<50)v=Math.min(v,Math.sqrt(Math.max(0,2*4*(dg-8))));if(a&&D.phase==="walk")v=0;
  
  if(v<.6&&u<.5&&(block||v<.3))blk+=.1;else blk=Math.max(0,blk-.05);if(blk>5){blk=0;side=side?0:(Math.random()<.7?-3.3:3.3);BOT.log.push("  chetlab o'tish "+side+" @"+c.x.toFixed(0)+","+c.z.toFixed(0))}
  bt+=.1;if(bt>3){if(Math.hypot(c.x-bx,c.z-bz)<.7&&v>1){back=1.4;BOT.log.push("  bot orqaga @"+c.x.toFixed(0)+","+c.z.toFixed(0)+" h"+c.h.toFixed(2)+" bd"+bd.toFixed(1))}bx=c.x;bz=c.z;bt=0}
  if(back>0){back-=.1;return{brake:true,left:e<0,right:e>0}}
  if(side&&Math.random()<.012)side=0;
  return{gas:c.u<v-.3,brake:c.u>v+.8,left:e>.035,right:e<-.035}}

 let stuckT=0;
 while(guard++<900000&&!BOT.done){const g=G();if(!document.querySelector(".yp")){BOT.done=true;break}
  if(g.modalOpen){const b=document.querySelector(".hk-ov [data-v=go],.hk-ov [data-v=new]:not(.x)");if(g.S.ended){BOT.done=true;break}if(b)b.click();sim(.1);await nap();continue}
  if(g.talkOpen){const bs=[...document.querySelectorAll(".yp-talk [data-i]")];if(bs.length){bs[Math.floor(Math.random()*bs.length)].click();sim(.1);await nap();continue}}
  if(g.busy){sim(.1);await nap();continue}
  if(g.D.offer){g.accept();sim(.1);await nap();continue}
  const a=g.action();if(a&&a[0]&&Math.abs(g.car.u)<.3){g.act();sim(.1);await nap();continue}
  const o=g.D.order;if(o&&o.st==='ride'&&['bribe','smoke'].includes(o.kind)&&!o.asked){sim(.1,{brake:true});stuckT+=.1;if(stuckT<20){await nap();continue}}
  const G0=g.goal;if(G0&&Math.hypot(G0.x-g.car.x,G0.z-g.car.z)<16){BOT.near=(BOT.near||0)+.1;if(BOT.near>6){g.park();BOT.near=0}}else BOT.near=0;
  sim(.1,g.goal?drive():{brake:Math.abs(g.car.u)>.5});if(guard%2===0)await nap()}
 BOT.end=true})().catch(e=>{BOT.err=String(e&&e.stack||e);BOT.end=true});0