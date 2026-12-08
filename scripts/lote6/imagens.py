from PIL import Image, ImageOps, ImageDraw
import glob, sys
T='/var/folders/ks/z2v2bqb91nz3scv3rjmz4jjw0000gn/T/claude-chrome-screenshots-poTrhg'
S='/private/tmp/claude-501/s/570712662864/scratchpad/stock'
L='/private/tmp/claude-501/s/570712662864/scratchpad/layout6/img'
O='/private/tmp/claude-501/s/570712662864/scratchpad/lote6/img'
def shot(n): return Image.open(glob.glob(f'{T}/screenshot-*-{n}.*')[0]).convert('RGB')
def sv(im,n): im.save(f'{O}/{n}.jpg',quality=86)
for n,box,k in [(62,(455,40,718,354),'va1'),(62,(721,40,984,354),'va2'),(62,(988,40,1251,354),'va3'),(62,(188,358,451,634),'va4'),(62,(721,395,984,634),'va5'),(62,(988,395,1251,560),'va6'),
                (73,(188,214,451,526),'lp1'),(73,(454,233,692,505),'lp2'),(73,(721,214,984,526),'lp3'),(73,(454,32,718,170),'lp4'),(73,(721,2,984,172),'lp5')]:
    sv(shot(n).crop(box),k)
def logo(n,k):
    im=shot(n); w=im.width; c=w/2; bg=im.getpixel((w//2,int(w*.13)))
    q0=im.load(); H=min(im.height,w)
    ig=[(x,y) for x in range(w) for y in range(H) if sum(abs(q0[x,y][i]-bg[i]) for i in range(3))<18]
    if sum(bg)>150:
        cx=(min(x for x,y in ig)+max(x for x,y in ig))/2; r=(max(x for x,y in ig)-min(x for x,y in ig))/2; t=min(y for x,y in ig); cy=t+r if t>2 else max(y for x,y in ig)-r
    else: cx,cy,r=c,c,w*.46
    m=Image.new('L',(w,w),0); ImageDraw.Draw(m).ellipse((cx-r*.955,cy-r*.955,cx+r*.955,cy+r*.955),fill=255)
    im=Image.composite(im.crop((0,0,w,w)),Image.new('RGB',(w,w),bg),m); p=im.load()
    pts=[(x,y) for x in range(w) for y in range(w) if (x-cx)**2+(y-cy)**2<(r*.945)**2 and sum(abs(p[x,y][i]-bg[i]) for i in range(3))>120]
    x0,x1=min(x for x,y in pts),max(x for x,y in pts)+1; y0,y1=min(y for x,y in pts),max(y for x,y in pts)+1
    corte=im.crop((x0,y0,x1,y1)); lado=int(((x1-x0)**2+(y1-y0)**2)**.5*1.1)
    q=Image.new('RGB',(lado,lado),bg); q.paste(corte,((lado-corte.width)//2,(lado-corte.height)//2))
    q=q.resize((400,400),Image.LANCZOS).convert('RGBA'); a=Image.new('L',(400,400),0); ImageDraw.Draw(a).ellipse((2,2,397,397),fill=255); q.putalpha(a); q.save(f'{O}/{k}.png')
logo(69,'lg_simoes'); logo(70,'lg_otavio'); logo(71,'lg_rosado'); logo(85,'lg_gardenia'); logo(81,'lg_lima')
for f in glob.glob(f'{S}/*.jpg'):
    n=f.split('/')[-1][:-4]; im=Image.open(f).convert('RGB'); im.thumbnail((1200,1200)); sv(im,'st_'+n)
for f in glob.glob(f'{L}/*'):
    n=f.split('/')[-1]
    if n!='logo.jpg': open(f'{O}/{n}','wb').write(open(f,'rb').read())
