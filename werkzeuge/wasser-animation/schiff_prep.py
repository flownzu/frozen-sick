import numpy as np
from PIL import Image,ImageDraw,ImageFilter
S=35; W,H=32*S,18*S   # 35 px je Feld
m=Image.new('L',(W,H),0); d=ImageDraw.Draw(m)
hull=[(3.72,6.3),(5.04,5.8),(7,5.45),(10,5.3),(14,5.28),(18,5.3),(20.5,5.55),(22.4,6.05),(24.4,6.8),(26.1,7.75),(27.7,9),(26.1,10.25),(24.4,11.2),(22.4,11.95),(20.5,12.45),(18,12.7),(14,12.72),(10,12.7),(7,12.55),(5.04,12.2),(3.72,11.7)]
hull=[(x+(.2 if x>27 else (-.45 if x<4 else 0)),y+(-.42 if y<9 else .42 if y>9 else 0)) for x,y in hull]
d.polygon([(x*S,y*S) for x,y in hull],fill=255)
ks=[(np.asarray(m)>0,1.0)]
m=Image.new('L',(W,H),0); d=ImageDraw.Draw(m)
for x in(330,1590,2855,4111,5376,6640,7893):
    for y in(170,955): d.ellipse([(x/256-.27)*S,(y/256-.27)*S,(x/256+.27)*S,(y/256+.27)*S],fill=255)
ks.append((np.asarray(m)>0,.5))
m=Image.new('L',(W,H),0)
for n,(cx,cy) in{'a':(1585,1995),'b':(4050,640),'c':(4190,1734)}.items():
    b=Image.open(f'schiff-boot-{n}.webp').convert('RGBA'); a=b.resize((b.width//4,b.height//4)).split()[3].point(lambda v:255 if v>200 else 0)
    m.paste(255,(cx//4-a.width//2,cy//4-a.height//2),a)
m=m.filter(ImageFilter.MinFilter(7)).filter(ImageFilter.MaxFilter(7)); ks.append((np.asarray(m)>0,.5))
R=52; best=np.full((H,W),1e6)
for s,k in ks:
    g=np.where(s,0.,1e6)
    for x in range(1,W): g[:,x]=np.minimum(g[:,x],g[:,x-1]+1)
    for x in range(W-2,-1,-1): g[:,x]=np.minimum(g[:,x],g[:,x+1]+1)
    q=np.full((H,W),1e12); G=g*g
    for dy in range(-R,R+1):
        a=slice(max(0,-dy),min(H,H-dy)); b=slice(max(0,dy),min(H,H+dy)); q[a]=np.minimum(q[a],G[b]+dy*dy)
    best=np.minimum(best,np.sqrt(q)/k)
Image.fromarray((best/R*255).clip(0,255).astype('uint8')).save('wv/dist.png')
# Schlagschatten des Rumpfs abschwaechen, damit die Gischt sichtbar bleibt (Steg unveraendert)
o=np.array(Image.open('schiff-deck.webp').convert('RGBA')); f=np.ones(o.shape[0]); f[640:]=.4; f[600:640]=np.linspace(1,.4,40)
al=o[...,3].astype(float); sh=(o[...,:3].max(2)<12); g2=f[:,None]+(1-f[:,None])*np.clip((al-110)/80,0,1); al=np.where(sh,al*g2,al); o[...,3]=al.astype('uint8'); Image.fromarray(o).save('schiff-deck-v2.webp',quality=90)
# wv/water.jpg: Forgotten Adventures, Water_Pattern Water_A_01.jpg, auf 2048 x 2048 gebracht
Image.open('schiff-deck-v2.webp').resize((2240,1260)).save('wv/deck.png')
