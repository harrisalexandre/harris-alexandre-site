"""Lote 4 (padrão do MEB). Uso: python3 scripts/lote4/gerar.py  (gera public/a/<slug>/ e copia as imagens)."""
import os, sys, re, shutil
AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.join(AQUI, '..', '..')
sys.path.insert(0, AQUI)
from urllib.parse import quote
from lojas import LOJAS


def svg(d, t=18):
    return f'<svg width="{t}" height="{t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{d}</svg>'
ZAP = svg('<path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l1.9-5.6A8.4 8.4 0 1 1 21 11.5z"/>')
IGI = svg('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/>')
PIN = svg('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>')

CSS = open(os.path.join(AQUI, 'base.css')).read()
JS = open(os.path.join(AQUI, 'base.js')).read()

def pagina(k, d):
    img = lambda n: f'img/{k}_{n}.jpg'
    logo = f'img/{k}_logo.png'
    def wa(t=None):
        t = t or f"Oi! Vi o site de {d['nome']} e quero agendar um horário."
        return f"https://wa.me/{d['wa']}?text={quote(t)}"
    q = lambda s: wa(f"Oi! Vi o site de {d['nome']} e quero agendar: {s}.")
    ig = f"https://www.instagram.com/{d['ig']}/"
    mapa = 'https://www.google.com/maps/search/?api=1&query=' + quote(f"{d['nome']} {d['end']} {d['cidade']} RS")
    nota = f"<em>★ {d['nota']}</em> no Google" if d.get('nota') else f"@{d['ig']}"
    c = d['cores']
    vars_ = f"--v:{c[0]};--c:{c[1]};--r:{c[2]};--o:{c[3]};--p:{c[4]};--ct:{c[5]};--fd:'{d["fonte"].split(":")[0]}'"
    marca = f'<a class="marca" href="#topo"><span class="lg"><img src="{logo}" alt=""></span><span><strong>{d["curto"]}</strong><small>{nota}</small></span></a>'
    faixa = ''.join(f'<span>{s}</span><i>✦</i>' for s in d['servs'])
    texto = f'''<h1>{d['h1']}</h1><p class="sub">{d['sub']}</p><a class="bt ch" href="{wa()}">{ZAP} Agendar no WhatsApp</a>'''
    if d.get('nota'):
        texto += f'<div class="nota"><b>★★★★★</b>{d["nota"]} em {d["aval"]} {"avaliação" if d["aval"]=="1" else "avaliações"} no Google</div>'
    fotos = d['fotos']
    tipo = d['topo']
    if tipo == 'letras':
        letras = d['letras']
        pool = ''.join(f'<img id="i{n}" src="{img(n)}" alt="">' for n in fotos)
        hero = f'''<section class="hero t-letras"><div class="letreiro" role="img" aria-label="{letras}" data-l="{letras}" data-f="{",".join(map(str, fotos))}" style="--n:{len(letras)}"><canvas></canvas></div><div class="fontes" aria-hidden="true">{pool}</div>{texto}</section>'''
    elif tipo == 'arco':
        slides = ''.join(f'<img src="{img(n)}" alt="" style="animation-delay:{i*3.5}s">' for i, n in enumerate(fotos[:3]))
        hero = f'''<section class="hero t-arco id-{k}"><div class="col">{d.get("marca","")}<h1>{d['h1']}</h1><p class="sub">{d['sub']}</p><a class="bt ch" href="{wa()}">{ZAP} Agendar no WhatsApp</a>{f'<div class="nota"><b>★★★★★</b>{d["nota"]} no Google</div>' if d.get('nota') else ''}</div><div class="arco"><div class="moldura">{slides}</div><span class="selo s1">{d['selos'][0]}</span><span class="selo s2">{d['selos'][1]}</span><span class="bola"><img src="{logo}" alt="{d['nome']}"></span></div></section>'''
    else:
        leque = ''.join(f'<figure class="f{i}"><img src="{img(n)}" alt=""></figure>' for i, n in enumerate(fotos[:3]))
        hero = f'''<section class="hero t-leque"><p class="gigante" aria-hidden="true">{d['gigante']}</p><div class="leque">{leque}</div>{texto}</section>'''
    cards = ''.join(f'<article class="pn" style="background:{c[1] if i == 0 else (d["card2"] if i == 1 else c[0])};color:{c[5] if i == 0 else "#fff"}"><figure><img src="{img(f)}" alt="{t}"></figure><div><h3>{t}</h3><p>{x}</p><a class="bt" href="{q(t)}">Quero esse</a></div></article>' for i, (t, x, f) in enumerate(d['paineis']))
    nums = ''.join(f'<div><b>{a}<i>{b}</i></b><small>{s}</small></div>' for a, b, s in d['nums'])
    infos = f'<div><b>Endereço</b>{d["end"]}<br>{d["cidade"]}, RS</div>'
    infos += f'<div><b>Atendimento</b>{d.get("hora") or "Consulte pelo WhatsApp"}</div><div><b>WhatsApp</b>{d["tel"]}</div>'
    if d.get('agenda'):
        infos += f'<a href="{d["agenda"]}"><b>Ou agende online</b></a>'
    return f'''<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>{d['nome']} · {d['cidade']}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family={d['fonte'].replace(' ', '+')}&family=Montserrat:wght@500;700;800;900&display=swap">
<style>:root{{{vars_}}}
{CSS}
{d.get('extra','')}</style>{d.get('link','')}</head><body>
<header><div class="barraTopo">{marca}<nav><i class="pilula"></i><a href="#destaques">Destaques</a><a href="#servicos">Serviços</a><a href="#local">Onde estamos</a></nav><div class="dir"><a class="ig" href="{ig}" aria-label="Instagram">{IGI}</a><a class="bt ch" href="{wa()}">{ZAP} Agendar</a></div><i class="prog"></i></div></header>
<main id="topo">{hero}
<div class="faixas" aria-hidden="true"><div class="fx f1"><div>{faixa}</div><div>{faixa}</div></div><div class="fx f2"><div>{faixa}</div><div>{faixa}</div></div></div>
<section class="pilha" id="destaques"><div class="w"><h2>{d['t_destaques']}</h2></div>{cards}<div class="respiro"></div></section>
<section class="serv" id="servicos"><div class="w"><h2>{d['t_servs']}</h2>''' + ''.join(f'<a href="{q(s)}">{s}<span>Agendar</span></a>' for s in d['servs']) + f'''</div></section>
<section class="num"><div class="w">{nums}</div></section>
<section class="local" id="local"><div class="w"><h2>{d['t_local']}</h2><div class="g"><div class="info">{infos}<a class="bt" href="{mapa}">Como chegar</a></div><a class="map" href="{mapa}"><img src="img/{k}_map.jpg" alt="Mapa da região"><span>© OpenStreetMap</span></a></div></div></section>
<section class="fim"><h2>{d['t_fim']}</h2><a class="bt" href="{wa()}">{ZAP} Chamar no WhatsApp</a></section></main>
<footer><div class="w"><div class="rg"><div>{marca}<p class="fr">{d['frase']}</p></div><div class="cols"><div><h4>Navegação</h4><a href="#topo">Início</a><a href="#destaques">Destaques</a><a href="#servicos">Serviços</a><a href="#local">Onde estamos</a></div><div><h4>Contato</h4><a href="{wa()}">{ZAP} WhatsApp</a><a href="{ig}">{IGI} Instagram</a><a href="{mapa}">{PIN} {d['end']}</a></div></div><div><h4>Conecte-se</h4><div class="soc"><a href="{ig}" aria-label="Instagram">{IGI}</a><a href="{wa()}" aria-label="WhatsApp">{ZAP}</a><a href="{mapa}" aria-label="Mapa">{PIN}</a></div><span>@{d['ig']}</span></div></div><div class="cp">© 2026 {d['nome']}. Todos os direitos reservados. · <a href="https://www.harrisalexandre.com.br/">Site por Harris Alexandre</a></div></div></footer>
<div class="barra"><a class="bt ch" href="{wa()}">{ZAP} Agendar horário</a></div>
<script>{JS}</script></body></html>'''

SLUGS = {'aurea': 'aurea-clinica-de-estetica', 'bhair': 'bhair-por-roberta-serafini', 'conves': 'conves-tattoo-barber', 'lacalle': 'la-calle-barbearia', 'tais': 'tais-ebling-estudio', 'thassane': 'thassane-graminho-lash', 'bellabom': 'bella-bom-beauty-studio', 'ravalha': 'estudio-leonardo-ravalha', 'jaguari': 'estetica-jaguari', 'jaime': 'jaime-brum-cabeleireiro'}
os.makedirs(os.path.join(RAIZ, 'public/a/_img'), exist_ok=True)
for k, d in LOJAS.items():
    html = pagina(k, d).replace('src="img/', 'src="/a/_img/l4_')
    for nome in sorted(set(re.findall(r'/a/_img/(l4_[\w.-]+)', html))):
        shutil.copyfile(os.path.join(AQUI, 'img', nome[3:]), os.path.join(RAIZ, 'public/a/_img', nome))
    pasta = os.path.join(RAIZ, 'public/a', SLUGS[k])
    os.makedirs(pasta, exist_ok=True)
    open(os.path.join(pasta, 'index.html'), 'w').write(html)
    print(SLUGS[k])
