# Préparation des médias web (WebP) depuis Moriah-Gift/ vers public/assets/ — originaux jamais modifiés.
import os, subprocess, json
from PIL import Image
S='/mnt/user-data/uploads/moriah-gift-immersive/Moriah-Gift/'
PF=S+'03_PRODUCTION/images-flow/'; ID=S+'03_PRODUCTION/identite/declinaisons/'
O='/home/claude/moriah/public/assets/'
def webp(src,dst,w=None,q=82,lossless=False):
    im=Image.open(src); im=im.convert('RGBA') if im.mode in('RGBA','LA','P') else im.convert('RGB')
    if w and im.width>w: im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
    im.save(dst,'WEBP',quality=q,method=6,lossless=lossless); return im.size
sizes={}
# brand
for n in ['moriah-gift-original','moriah-gift-ivoire-or','moriah-gift-blanc','moriah-gift-bordeaux']:
    sizes[n]=webp(ID+n+'.png',O+'brand/'+n+'.webp',lossless=True)
webp(ID+'monogramme-m-192.png',O+'brand/monogramme.webp',lossless=True)
# scene
sc='scene/'
sizes['MG01']=webp(PF+'MG01-coffret-ferme.png',O+'scene/coffret-noue.webp',q=84)
webp(PF+'MG01-coffret-ferme.png',O+'scene/coffret-noue-m.webp',w=900,q=80)
sizes['MG21']=webp(sc+'MG21-coffret-ferme-denoue.png',O+'scene/coffret-denoue.webp',q=84)
webp(sc+'MG21-coffret-ferme-denoue.png',O+'scene/coffret-denoue-m.webp',w=900,q=80)
sizes['plate']=webp(sc+'plate.png',O+'scene/plateau.webp',q=84)
webp(sc+'plate.png',O+'scene/plateau-m.webp',w=900,q=80)
for n in ['lid','front','carnet','gourde','mug','parfum','ecrin','carte']:
    sizes[n]=webp(sc+n+'.png',O+'scene/'+n+'.webp',q=86)
# objets / univers (vertical 1122x1402)
obj={'MG05-parfums-deodorants':'parfum-deodorant','MG06-beaute':'beaute','MG07-cahier':'cahier','MG08-gourde':'gourde','MG09-mug':'mug','MG10-stylo':'stylo','MG11-bijoux-ecrin':'bijou-ecrin','MG12-sac-chaussures':'sac-chaussures','MG13-album':'album','MG14-enveloppe':'enveloppe','MG16-coffret-feminin':'coffret-feminin','MG17-coffret-masculin':'coffret-masculin','MG03-coffret-garni':'coffret-garni','MG04-ruban':'ruban'}
for k,v in obj.items():
    sizes[v]=webp(PF+k+'.png',O+'objets/'+v+'.webp',w=1100,q=80)
    webp(PF+k+'.png',O+'objets/'+v+'-s.webp',w=560,q=78)
for k,v in {'MG18-preparation':'preparation','MG19-reception':'reception','MG15-cadeau-numerique':'cadeau-numerique','MG20-composition-finale':'composition'}.items():
    sizes[v]=webp(PF+k+'.png',O+'vie/'+v+'.webp',w=1672,q=80)
    webp(PF+k+'.png',O+'vie/'+v+'-s.webp',w=800,q=78)
json.dump(sizes,open('sizes.json','w'),indent=0)
print(sizes)
