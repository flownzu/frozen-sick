import numpy as np
from PIL import Image,ImageFilter
# Wasserkachel: Szene x 2800-3360, y 0-2240; Karte 70 px je Feld
def place(im,x,y):
    c=Image.new('RGBA',(560,2240)); c.paste(im,(x-2800,y)); return c
kai=place(Image.open('rote-naht-kai.webp').convert('RGBA'),2780,0)
full=Image.open('die-rote-naht-v2.webp').convert('RGBA').crop((2800,0,3360,2240)); full.alpha_composite(kai)
# Treppe aus dem Kai nehmen, sie liegt jetzt im Video
k0=np.array(Image.open('rote-naht-kai.webp').convert('RGBA')); xx=np.arange(320)[None,:]; fa=1-np.clip((xx-36)/24,0,1)
k0[1003:1376,:,3]=(k0[1003:1376,:,3]*fa).astype('uint8'); Image.fromarray(k0).save('rote-naht-kai-v2.webp',quality=92); kai=place(Image.fromarray(k0),2780,0)
boot=place(Image.open('rote-naht-boot.webp').convert('RGBA').resize((560,560),Image.LANCZOS),2828,1410)
def mask(im,clean):
    a=im.split()[3].point(lambda v:255 if v>200 else 0)
    a=a.filter(ImageFilter.MinFilter(clean)).filter(ImageFilter.MaxFilter(clean))
    return np.asarray(a.resize((280,1120),Image.NEAREST))>0
W,H,R=280,1120,105; best=np.full((H,W),1e6)
for s,k in((mask(kai,13),1.),(mask(boot,13),.55)):
    g=np.where(s,0.,1e6)
    for x in range(1,W): g[:,x]=np.minimum(g[:,x],g[:,x-1]+1)
    for x in range(W-2,-1,-1): g[:,x]=np.minimum(g[:,x],g[:,x+1]+1)
    q=np.full((H,W),1e12); G=g*g
    for dy in range(-R,R+1):
        a=slice(max(0,-dy),min(H,H-dy)); b=slice(max(0,dy),min(H,H+dy)); q[a]=np.minimum(q[a],G[b]+dy*dy)
    best=np.minimum(best,np.sqrt(q)/k)
Image.fromarray((best/R*255).clip(0,255).astype('uint8')).save('wv/dist_rn.png')
# ueberflutete Stufen aus der Originalkarte, weich ausgeblendet
m=np.asarray(full.convert('RGB')).copy()
yy,xx=np.mgrid[0:2240,0:560]; f=lambda v,a,b:np.clip((v-a)/(b-a),0,1)
al=f(yy,996,1004)*(1-f(yy,1374,1382))*(1-f(xx,215,275))
Image.fromarray(np.dstack([m,(al*255).astype('uint8')])).save('wv/bed_rn.png')
ov=kai.copy(); ov.alpha_composite(boot); ov.save('rote-naht_overlay.png')
