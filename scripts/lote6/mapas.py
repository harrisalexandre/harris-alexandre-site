import math, io, time, urllib.request, sys
from PIL import Image, ImageDraw
P=dict(lps=(-29.1888902,-54.8668017),otavio=(-29.1931136,-54.8677617),simoes=(-29.1922044,-54.8707559),rosado=(-29.1950824,-54.8702126),antunez=(-29.1909882,-54.8691035),gardenia=(-29.1907834,-54.8700416),vanise=(-29.193676,-54.8627057),lima=(-29.1938353,-54.8695136),emerson=(-29.193711,-54.8591286),almeida=(-29.1981379,-54.8664635))
def get(u): return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'landing-map-builder/1.0 (local prototype)'}),timeout=30).read()
Z=16
for k,(lat,lon) in P.items():
    n=2**Z; fx=(lon+180)/360*n; fy=(1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*n; cx,cy=int(fx),int(fy)
    c=Image.new('RGB',(1024,768))
    for dx in range(-1,3):
        for dy in range(-1,2):
            c.paste(Image.open(io.BytesIO(get(f'https://tile.openstreetmap.org/{Z}/{cx+dx}/{cy+dy}.png'))).convert('RGB'),((dx+1)*256,(dy+1)*256)); time.sleep(.15)
    px,py=(fx-(cx-1))*256,(fy-(cy-1))*256; l=max(0,min(224,int(px-400))); t=max(0,min(368,int(py-200)))
    o=c.crop((l,t,l+800,t+400)); d=ImageDraw.Draw(o); X,Y=px-l,py-t
    d.ellipse([X-16,Y-16,X+16,Y+16],fill=(224,52,52),outline=(255,255,255),width=4); d.ellipse([X-5,Y-5,X+5,Y+5],fill=(255,255,255))
    o.save(f'img/{k}_map.jpg',quality=82)
print('ok')
