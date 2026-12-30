"""Makes the construction paper grain: a seamless, see-through tile of light and dark fibers that works over any solid color.
Run: uv run --with numpy --with pillow python scripts/paper-grain.py
Shown at 256px, so it stays sharp on phones."""
import numpy as np
from PIL import Image
STRENGTH=.5  # 1 is rougher; above 1, white text on green gets too hard to read
N=512; r=np.random.default_rng(7)
f=np.hypot(np.fft.fftfreq(N)[:,None],np.fft.fftfreq(N)[None,:])*N
def noise(lo,hi):  # band-limited noise; the FFT wraps, so edges always meet
    a=np.fft.ifft2(np.fft.fft2(r.normal(size=(N,N)))*np.exp(-(f/hi)**2)*(1-np.exp(-(f/lo)**2))).real
    return a/a.std()
g=.55*noise(60,170)+.35*noise(18,60)+.12*noise(5,14)
def fibers(n,sign):
    a=np.zeros((N,N))
    for _ in range(n):
        x,y=r.uniform(0,N,2);t=r.uniform(0,2*np.pi);c=r.normal(0,.035);w=r.uniform(.5,1)
        for _ in range(int(r.uniform(14,46))):
            x+=np.cos(t);y+=np.sin(t);t+=c
            i,j=int(np.floor(y)),int(np.floor(x));u,v=y-i,x-j
            for di,dj,k in((0,0,(1-u)*(1-v)),(0,1,(1-u)*v),(1,0,u*(1-v)),(1,1,u*v)):
                a[(i+di)%N,(j+dj)%N]=max(a[(i+di)%N,(j+dj)%N],k*w)
    return sign*a
g+=1.5*fibers(420,1)+1.3*fibers(380,-1)
g=np.clip((g-g.mean())/g.std(),-3.2,3.2)
A=np.where(g>0,g*11,-g*9)
A=((np.round(A/3)*3).clip(0,40)*STRENGTH).astype('uint8')
L=np.where(g>0,255,0).astype('uint8')
OUT='src/assets/textures/paper-grain.webp'
Image.merge('LA',(Image.fromarray(L),Image.fromarray(A))).convert('RGBA').save(OUT,lossless=True,quality=100,method=6)
print('wrote',OUT)
