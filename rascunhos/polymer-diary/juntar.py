"""Junta tudo num arquivo só, para abrir com dois cliques: python3 juntar.py"""
import base64,mimetypes,pathlib,re
d=pathlib.Path(__file__).parent;s=(d/'index.html').read_text()
mt={'.avif':'image/avif','.webp':'image/webp','.woff2':'font/woff2'}
uri=lambda p:f"data:{mt[pathlib.Path(p).suffix]};base64,"+base64.b64encode((d/p).read_bytes()).decode()
s=re.sub(r'url\((fonts/[^)]+)\)',lambda m:f'url({uri(m[1])})',s)
imgs={f'img/{p.name}':uri(f'img/{p.name}') for p in (d/'img').iterdir()}
# caminhos montados no script passam por um mapa; os do HTML também, para não repetir os dados
import json
s=s.replace('<script>','<script>const DADOS='+json.dumps(imgs)+';document.querySelectorAll("img[data-s]").forEach(i=>i.src=DADOS[i.dataset.s]);\nconst troca_=h=>h.replace(/src="(img\\/[^"]+)"/g,(m,p)=>`src="${DADOS[p]}"`);\n',1)
a,b=s.split('<script>',1+0)
a=re.sub(r'src="(img/[^"]+)"',r'data-s="\1"',a)
b=b.replace('i.src=s;','i.src=DADOS[s];').replace('b.innerHTML=`<img src="img/${c.id}.webp" alt="">`','b.innerHTML=troca_(`<img src="img/${c.id}.webp" alt="">`)')
b=re.sub(r"L\.innerHTML=(.*?\.join\(''\));",lambda m:'L.innerHTML=troca_('+m[1]+');',b,count=1,flags=re.S)
(d/'polymer-diary-duas-leituras.html').write_text(a+'<script>'+b)
