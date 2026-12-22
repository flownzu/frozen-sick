import numpy as np
from PIL import Image, ImageFilter
D='C:/Users/FlorianJäckel/AppData/Local/battlemap-mcp/mcp_output/'
deck=Image.open(D+'export-d00db98e745f429bad40e1b6721db169.png').convert('RGB')
hold=Image.open(D+'export-047a24b69b6c406b92b143d418750a19.png').convert('RGB')
print(deck.size,hold.size)
W,H=4480,2520
deck=deck.crop((0,0,W,H)); hold=hold.crop((0,0,W,H))
p=np.asarray(deck).astype(float)
w=np.median(p[2100:2400,2500:4000].reshape(-1,3),axis=0); print('water',w)
r=p/w; m=r.mean(2); spread=np.abs(r-m[...,None]).max(2)
shadow=(spread<0.07+0.03/np.maximum(m,.15))&(m<=1.03)
a=np.where(shadow,np.clip(1-m,0,1),1.0)
rgb=np.where(shadow[...,None],0,p)
a[a<0.02]=0
ov=np.dstack([rgb,a*255]).round().clip(0,255).astype('uint8')
# hull interior must be opaque: grey-blue pixels inside the hull/dock could pass as shadow
from PIL import ImageDraw
mk=Image.new('L',(W,H),0); d=ImageDraw.Draw(mk)
hull=[(3.72,6.3),(5.04,5.8),(7,5.45),(10,5.3),(14,5.28),(18,5.3),(20.5,5.55),(22.4,6.05),(24.4,6.8),(26.1,7.75),(27.6,9),(26.1,10.25),(24.4,11.2),(22.4,11.95),(20.5,12.45),(18,12.7),(14,12.72),(10,12.7),(7,12.55),(5.04,12.2),(3.72,11.7)]
d.polygon([(x*140,y*140) for x,y in hull],fill=255)
ins=np.asarray(mk)>0
ov[ins]=np.dstack([p,np.full((H,W),255.)]).astype('uint8')[ins]
o=Image.fromarray(ov,'RGBA')
k=140/256
boats={'boot-a':(1340,1840,1830,2150,1580,1995),'boot-b':(3840,545,4260,735,4040,640),'boot-c':(3946,1560,4435,1909,4130,1720)}
for n,(x0,y0,x1,y1,sx,sy) in boats.items():
    A=ov[y0:y1,x0:x1,3]; c=np.where(A>235,255,0).astype('uint8').copy(); c[0,:]=c[-1,:]=0; c[:,0]=c[:,-1]=0
    ci=Image.fromarray(c).copy()
    ys,xs=np.nonzero(c); i=np.argmin((ys-(sy-y0))**2+(xs-(sx-x0))**2)
    ImageDraw.floodfill(ci,(int(xs[i]),int(ys[i])),128)
    comp=Image.fromarray(((np.asarray(ci)==128)*255).astype('uint8')).copy(); ImageDraw.floodfill(comp,(0,0),77)
    sil=np.asarray(comp)!=77
    ov[y0:y1,x0:x1][sil]=np.dstack([p,np.full((H,W),255.)])[y0:y1,x0:x1][sil].astype('uint8')
    m=Image.fromarray(((np.asarray(ci)==128)*255).astype('uint8')).filter(ImageFilter.MaxFilter(13)).filter(ImageFilter.GaussianBlur(2))
    f=np.asarray(m)/255.; cut=ov[y0:y1,x0:x1].copy(); rest=cut.copy()
    cut[...,3]=(cut[...,3]*f).astype('uint8'); rest[...,3]=(rest[...,3]*(1-f)).astype('uint8')
    ov[y0:y1,x0:x1]=rest
    Image.fromarray(cut,'RGBA').save(f'schiff-{n}.webp',quality=92); print(n,cut.shape,(f>.5).mean())
o=Image.fromarray(ov,'RGBA')
o.save('schiff-deck.webp',quality=90)
flat=Image.new('RGBA',(W,H),tuple(int(v) for v in w)+(255,)); 
Image.alpha_composite(flat,o).convert('RGB').save('schiff-oberdeck.webp',quality=88)
hold.save('schiff-laderaum.webp',quality=88)
# soft structured water
rng=np.random.default_rng(4); acc=np.zeros((630,1120))
for s,amp in((9,1),(20,.7),(45,.4)):
    n=Image.fromarray((rng.random((s*9//16+2,s))*255).astype('uint8')).resize((1120,630),Image.BICUBIC); acc+=amp*(np.asarray(n)/255-.5)
wt=(w[None,None]*(0.92+0.22*acc[...,None])).clip(0,255).astype('uint8'); Image.fromarray(wt).save('schiff-wasser.webp',quality=90)
t=Image.new('RGBA',(W,H),(255,0,255,255)); Image.alpha_composite(t,o).convert('RGB').resize((1400,788)).save('chk.png')
c=Image.new('RGBA',(1500,400),(255,0,255,255)); X=0
for n in boats:
    i=Image.open(f'schiff-{n}.webp').convert('RGBA'); c.alpha_composite(i,(X,0)); X+=i.width+10
c.save('chk2.png')
