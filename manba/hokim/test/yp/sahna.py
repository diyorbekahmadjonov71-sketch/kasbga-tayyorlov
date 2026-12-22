# YPX: bitta topshiriqni ochib, skrinshot oladi. python3 test/yp/sahna.py <kun 0-4> <tartib> [uz|ru|en] [papka] [phone]
import sys,re,os
src=open(os.path.join(os.path.dirname(__file__),"hafta.py")).read()
d,k=sys.argv[1],sys.argv[2]; rest=sys.argv[3:]; sys.argv=["x","good"]+rest
src=src.replace("window.BOT={","window.BOT={one:1,").replace('if(b){b.click()} await nap();continue}','if(BOT.one&&BOT.started&&g.D&&g.D.over){BOT.done=true;break} if(b){b.click()} if(!BOT.started&&g.S.day===0&&nm.indexOf("0-")>0&&document.querySelector(".hk-ov").hidden===false&&h&&!ov.querySelector(".gsel")){} await nap();continue}')
src=src.replace("  const D=g.D;","  const D=g.D; if(!BOT.started&&!g.busy){BOT.started=1;g.jump(%s,%s);BOT.k=%s;await nap();continue} if(BOT.started&&g.D.k>BOT.k||(BOT.started&&g.D.day!==%s)){BOT.done=true;break}"%(d,k,k,d))
exec(src)
