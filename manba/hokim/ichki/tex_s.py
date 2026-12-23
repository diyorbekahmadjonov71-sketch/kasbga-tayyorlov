#!/usr/bin/env python3
# Maktab sirtlari: yog'och pol va kitob javoni (hammasi shu yerda chiziladi): python3 ichki/tex_s.py assets/maktab
import sys, os, numpy as np, cv2
from PIL import Image
O=sys.argv[1]; os.makedirs(O,exist_ok=True); R=np.random.default_rng(11)
def noise(h,w,fy,fx,oc=4,p=.55):
    a=np.zeros((h,w)); k=1; s=0
    for o in range(oc):
        g=R.standard_normal((max(1,int(fy*2**o)),max(1,int(fx*2**o)))); g=np.pad(g,2,"wrap"); y=(np.arange(h)+.5)/h*(g.shape[0]-4)+1.5; x=(np.arange(w)+.5)/w*(g.shape[1]-4)+1.5; a+=k*cv2.remap(g.astype(np.float32),*np.meshgrid(x.astype(np.float32),y.astype(np.float32)),cv2.INTER_CUBIC); s+=k*k; k*=p
    return a/np.sqrt(s)
def save(n,a,q=80): Image.fromarray(np.clip(a,0,255).astype(np.uint8)).save(f"{O}/{n}.webp",quality=q,method=6); print(n,a.shape,os.path.getsize(f"{O}/{n}.webp"))
def parket(N=768,rows=8): # laminate boards 15 cm wide, 1.2 m long, shifted
    a=np.zeros((N,N,3)); h=N//rows
    for r in range(rows):
        sh=int(R.integers(0,N)); g=noise(h,N,2.2,3,4)*7+np.sin((np.arange(h)[:,None]/h*7+noise(h,N,2,2,3)*1.3)*2*np.pi)*3.2; t=R.normal(0,6); b=np.array([184,144,99.])+t*np.array([1,.95,.85]); s=b+g[...,None]*np.array([1,1,.92])+noise(h,N,h/3,24,2)[...,None]*2.2
        k=noise(h,N,3,6,2); s[k>2.3]-=26; s[:, :2]*=.72; s[:2]*=.74; s[-1:]*=.86; a[r*h:(r+1)*h]=np.roll(s,sh,1)
    return a
def kitob(h=224,w=880): # book spines
    a=np.full((h,w,3),[70,56,44.]); x=0; C=[(166,52,44),(38,82,130),(48,112,80),(214,170,66),(120,66,110),(224,216,196),(60,60,72),(196,110,50),(90,140,160),(150,40,60),(232,226,210),(34,96,104)]
    while x<w:
        t=int(R.integers(11,30)); c=np.array(C[int(R.integers(len(C)))],float)*R.uniform(.86,1.06); y=int(R.integers(6,56)); y=min(y,h-90); x1=min(w,x+t); m=np.linspace(-1,1,max(1,x1-x))[None,:,None]; a[y:,x:x1]=c*(1.04-.30*m**2); a[y:y+2,x:x1]*=1.1
        L=235 if c.mean()<150 else 60
        for q in (y+12,h-22): a[q:q+3,x+1:x1-1]=np.array([214,180,96.]) if c.mean()<150 else c*.7
        if t>15: a[y+30:y+30+int(R.integers(34,70)),(x+x1)//2-2:(x+x1)//2+2]=L
        x=x1
        if R.random()<.05: x+=int(R.integers(10,26))
    a*=np.linspace(.74,1.04,h)[:,None,None]**.8; return a+R.normal(0,1.6,(h,w,1))
save("parket",parket(),80); save("kitob",kitob(),76)
