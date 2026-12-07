# Découpe des calques de la scène « L'ouverture » (rembg isnet-general-use) — voir docs/03-architecture-et-decisions.md
# Prérequis : pip install "rembg[cpu]" scipy pillow ; masques produits au préalable dans seg/ (rembg only_mask).
import numpy as np, json
from PIL import Image, ImageFilter
from scipy import ndimage
P='/mnt/user-data/uploads/moriah-gift-immersive/Moriah-Gift/03_PRODUCTION/images-flow/'
OUT='scene/'
mg02=Image.open(P+'MG02-coffret-ouvert.png').convert('RGB'); W,H=mg02.size
mg20=Image.open(P+'MG20-composition-finale.png').convert('RGB').resize((W,H),Image.LANCZOS)
a02=np.asarray(mg02).astype(np.float32)
m02=np.asarray(Image.open('seg/MG02-coffret-ouvert-mask.png')).astype(np.float32)/255
m20=np.asarray(Image.open('seg/MG20-composition-finale-mask.png').resize((W,H))).astype(np.float32)/255
lab02,_=ndimage.label(m02>0.5); lab20,_=ndimage.label(m20>0.5)
def comp(lab,i): return lab==i
lid=comp(lab02,1); base=comp(lab02,2); ribbon=comp(lab02,3)
# --- background model fit on MG02 (exclude all fg dilated + box/ribbon shadow zone)
fg=ndimage.binary_dilation(m02>0.05,iterations=25)
yy,xx=np.mgrid[0:H,0:W]
shadow_zone=(yy>600)&(xx>380)&(xx<1400)
use=~fg & ~shadow_zone
xs=xx[use][::7]/W; ys=yy[use][::7]/H
def feats(x,y): return np.stack([np.ones_like(x),x,y,x*x,y*y,x*y,x**3,y**3,x*x*y,x*y*y],1)
F=feats(xs,ys)
model=np.zeros((H,W,3),np.float32)
Ff=feats((xx/W).ravel(),(yy/H).ravel())
for c in range(3):
    coef,*_=np.linalg.lstsq(F,a02[...,c][use][::7],rcond=None)
    model[...,c]=(Ff@coef).reshape(H,W)
resid=a02-model
print('bg resid std',resid[use].std(0))
rng=np.random.default_rng(1)
noise=rng.normal(0,resid[use].std(0).mean()*0.9,(H,W,1)).astype(np.float32)
fillmask=ndimage.binary_dilation(lid,iterations=10) & ~ndimage.binary_dilation(base,iterations=2)
# feather
fm=ndimage.gaussian_filter(fillmask.astype(np.float32),3)
fm=np.where(ndimage.binary_dilation(base,iterations=2),0,fm)
plate=a02*(1-fm[...,None])+(model+noise)*fm[...,None]
Image.fromarray(np.clip(plate,0,255).astype(np.uint8)).save(OUT+'plate.png')
# --- cutouts with soft alpha
def cut(img,alpha,box,name,pad=6):
    y0,y1,x0,x1=box
    y0=max(0,y0-pad);x0=max(0,x0-pad);y1=min(H,y1+pad);x1=min(W,x1+pad)
    rgba=np.dstack([np.asarray(img)[y0:y1,x0:x1],(np.clip(alpha[y0:y1,x0:x1],0,1)*255).astype(np.uint8)])
    Image.fromarray(rgba,'RGBA').save(OUT+name+'.png')
    return dict(x=int(x0),y=int(y0),w=int(x1-x0),h=int(y1-y0))
meta={'W':W,'H':H}
def bbox(mask):
    ys,xs=np.where(mask); return ys.min(),ys.max()+1,xs.min(),xs.max()+1
# lid from MG02
lidalpha=m02*ndimage.binary_dilation(lid,iterations=3)
meta['lid']=cut(mg02,lidalpha,bbox(lid),'lid')
names={4:'carnet',2:'gourde',1:'mug',3:'parfum',5:'ecrin',6:'carte'}
for i,n in names.items():
    mk=comp(lab20,i); al=m20*ndimage.binary_dilation(mk,iterations=3)
    meta[n]=cut(mg20,al,bbox(mk),n)
# --- front wall of base: base pixels minus lining & back rim
r,g,b=a02[...,0],a02[...,1],a02[...,2]
lining=base&(r<170)&(g<90)
lining=ndimage.binary_closing(lining,iterations=4)
lining=ndimage.binary_fill_holes(lining)
ly,lx=np.where(lining); 
# opening polygon: per column, lining bottom y = rim front edge
front=np.zeros_like(base)
for x in range(W):
    col=base[:,x]
    if not col.any(): continue
    lcol=np.where(lining[:,x])[0]
    if len(lcol): front[lcol.max()+1:,x]=col[lcol.max()+1:]
    else:
        # side walls outside opening: keep below the top of lining region overall
        front[ly.min()+ (0):,x]=col[ly.min():]
frontalpha=m02*ndimage.binary_dilation(front,iterations=2)*(~lining)
meta['front']=cut(mg02,frontalpha,bbox(front),'front',pad=2)
meta['opening']=dict(y=int(ly.min()),ybottom=int(ly.max()),x0=int(lx.min()),x1=int(lx.max()))
json.dump(meta,open(OUT+'meta.json','w'),indent=1)
print(json.dumps(meta))
