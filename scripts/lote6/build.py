import os, shutil, glob, re
from PIL import Image, ImageDraw
from gerar import *
from lojas import ADV, ARQ
shutil.rmtree('a',ignore_errors=True); os.makedirs('a/_img')
usados=set()
for grupo,fn in ((ADV,adv),(ARQ,arq)):
    for k,d in grupo.items():
        if fn is arq: traco(f"img/{d['traco']}",f'img/{k}_traco.jpg')
        h=fn(k,d); usados|=set(re.findall(r'\.\./_img/l6_([\w.]+)',h))
        os.makedirs(f"a/{d['slug']}"); open(f"a/{d['slug']}/index.html",'w').write(h)
for u in usados: shutil.copy(f'img/{u}',f'a/_img/l6_{u}')
print(len(ADV)+len(ARQ),'paginas',len(usados),'imagens')
# o telefone do Émerson não tem WhatsApp: contato vai para o direct
f='a/emerson-ibarr-arquitetura/index.html'; h=open(f).read(); W='https://wa.me/5555997434740'
h=h.replace(f'<a href="{W}">(55)','<a href="tel:+5555997434740">(55)').replace(f'<a href="{W}" aria-label="WhatsApp">{SV["zap"]}</a>','').replace(W,'https://ig.me/m/emersonibarr').replace('Falar pelo WhatsApp','Enviar mensagem')
assert 'wa.me' not in h; open(f,'w').write(h)
