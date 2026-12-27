"""Gera <pasta>/pronto.html, um arquivo único. Uso: python3 rascunhos/juntar.py <pasta>
Regras no index.html: imagens no JS sempre por A('img/x.webp'); fontes em url(...) no CSS;
scripts locais por <script src="..."></script>; CSS local por <link rel="stylesheet" href="...">."""
import base64,json,pathlib,re,sys
d=(pathlib.Path(__file__).parent/sys.argv[1]).resolve();s=(d/'index.html').read_text()
MT={'.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.woff2':'font/woff2','.mp3':'audio/mpeg'}
uri=lambda p:f"data:{MT[p.suffix]};base64,"+base64.b64encode(p.read_bytes()).decode()
css=lambda t,base:re.sub(r'url\(["\']?(?!data:|#)([^)"\']+)["\']?\)',lambda m:f'url({uri((base/m[1]).resolve())})',t)
s=re.sub(r'<style>(.*?)</style>',lambda m:'<style>'+css(m[1],d)+'</style>',s,flags=re.S)
s=re.sub(r'<link rel="stylesheet" href="(?!http)([^"]+)">',lambda m:'<style>'+css((d/m[1]).read_text(),d)+'</style>',s)
s=re.sub(r'<script src="(?!http)([^"]+)"></script>',lambda m:'<script>'+(d/m[1]).read_text()+'</script>',s)
dados={f'img/{p.name}':uri(p) for p in sorted((d/'img').iterdir()) if p.suffix in MT and f'{p.name.split(".")[0]}' in s}
i=s.index('<script>');a,b=s[:i],s[i:]
a=re.sub(r'(<img[^>]*?)src="(img/[^"]+)"',r'\1data-s="\2"',a)
s=a+'<script>window.DADOS='+json.dumps(dados)+';document.querySelectorAll("img[data-s]").forEach(i=>i.src=DADOS[i.dataset.s])</script>'+b
(d/'pronto.html').write_text(s);print(d.name,round(len(s)/1e6,2),'MB',len(dados),'imagens')
