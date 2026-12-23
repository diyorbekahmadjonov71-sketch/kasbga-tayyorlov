#!/usr/bin/env python3
# Ichki xona sirtlari rasmlari (hammasi shu yerda chiziladi, tashqi manba yo'q): python3 ichki/tex.py assets/klinika
import sys, os, numpy as np, cv2
from PIL import Image
O=sys.argv[1]; os.makedirs(O,exist_ok=True); R=np.random.default_rng(5)
def noise(h,w,fy,fx,oc=4,p=.55): # tiles without a seam
    a=np.zeros((h,w)); k=1; s=0
    for o in range(oc):
        g=R.standard_normal((max(1,int(fy*2**o)),max(1,int(fx*2**o)))); g=np.pad(g,2,"wrap"); y=(np.arange(h)+.5)/h*(g.shape[0]-4)+1.5; x=(np.arange(w)+.5)/w*(g.shape[1]-4)+1.5; a+=k*cv2.remap(g.astype(np.float32),*np.meshgrid(x.astype(np.float32),y.astype(np.float32)),cv2.INTER_CUBIC); s+=k*k; k*=p
    return a/np.sqrt(s)
def save(n,a,q=80): Image.fromarray(np.clip(a,0,255).astype(np.uint8)).save(f"{O}/{n}.webp",quality=q,method=6); print(n,a.shape,os.path.getsize(f"{O}/{n}.webp"))
def pol(N=512): # porcelain tiles 60 x 60 cm, two by two
    b=np.array([196,191,182.]); c=noise(N,N,5,5,5)[...,None]*3.2+noise(N,N,60,60,2)[...,None]*3.0; a=b+c*np.array([1,1,.95]); sp=noise(N,N,170,170,1); a[sp>2.05]-=24; a[sp<-2.15]+=17
    for i in range(2):
        for j in range(2): a[i*N//2:(i+1)*N//2,j*N//2:(j+1)*N//2]+=R.normal(0,2.2)
    m=np.zeros((N,N)); 
    for k in (0,N//2): m[k:k+2,:]=1; m[:,k:k+2]=1
    m=cv2.GaussianBlur(m,(0,0),.7)[...,None]; return a*(1-m*.8)+np.array([128,124,117.])*m*.8
def shift(N=256):
    a=np.full((N,N,3),236.)+noise(N,N,40,40,2)[...,None]*1.6; f=noise(N,N,64,22,2); a[f>1.55]-=20; a[noise(N,N,120,120,1)>2.0]-=26
    for k in (0,N//2): a[k:k+4,:]=[246,246,244]; a[:,k:k+4]=[246,246,244]; a[(k+4)%N,:]-=26; a[:,(k+4)%N]-=26
    return a
def oak(h,w,fy,fx,b=(196,158,113)):
    warp=noise(h,w,3,2,3)*.35; y=np.arange(h)[:,None]/h*fy+warp; ring=np.sin(y*2*np.pi)*.5+np.sin(y*4*np.pi+1.7)*.3; g=noise(h,w,h/5,fx,3); p=noise(h,w,h/2.2,fx*3,1); t=ring*5+g*6; a=np.array(b,float)+t[...,None]*np.array([1,1.02,1.0]); a[p>1.75]-=np.array([20,21,20]); return a+noise(h,w,2,2,3)[...,None]*4
def eshik(h=592,w=256):
    a=np.rot90(oak(w,h,7,3,(190,151,107))).copy(); 
    def line(x0,y0,x1,y1,c,t=2): cv2.rectangle(a,(x0,y0),(x1,y1),c,t)
    line(34,52,w-35,h//2-32,(146,112,76),2); line(36,54,w-33,h//2-30,(214,178,134),1); line(34,h//2+8,w-35,h-96,(146,112,76),2); line(36,h//2+10,w-33,h-94,(214,178,134),1); k=a[h-62:h-8,10:w-10]; k[:]=np.array([176,180,183])+noise(k.shape[0],k.shape[1],40,2,2)[...,None]*4; line(10,h-62,w-11,h-9,(120,124,128),1); a[:2]*=.7; a[-3:]*=.6; a[:,:2]*=.75; a[:,-2:]*=.75; return a
def papka(h=192,w=548): # medical cards and files on the shelves
    a=np.full((h,w,3),[92,78,62.]); x=0; C=[(222,205,170),(214,196,160),(230,220,196),(205,186,150),(86,120,150),(120,150,120),(196,120,92),(226,214,186),(178,160,130)]
    while x<w: 
        t=int(R.integers(5,17)); c=np.array(C[int(R.integers(len(C)))],float)*R.uniform(.86,1.04); y=int(R.integers(8,44)); a[y:,x:x+t]=c; a[y:,x:x+1]*=.62; a[y:,x+t-1:x+t]*=.8; a[y:y+2,x:x+t]*=1.08
        if t>9: a[y+22:y+52,x+2:x+t-2]=[240,238,230]; a[y+30:y+32,x+3:x+t-3]=[90,90,100]; a[y+38:y+39,x+3:x+t-3]=[120,120,130]
        x+=t
    a*=np.linspace(.62,1.05,h)[:,None,None]**.8; return a+R.normal(0,2,(h,w,1))
save("pol",pol(),82); save("shift",shift(),70); save("yog",oak(512,512,9,3),76); save("eshik",eshik(),78); save("papka",papka(),70)
