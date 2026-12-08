import io, re, os, builtins
from PIL import Image, ImageFilter, ImageOps
V2=open('/private/tmp/claude-501/s/570712662864/scratchpad/layout6/v2.py').read()
A,B=V2.split('# ================= ARQUITETURA =================')
g={}
exec(A.split("orn='<div")[0],g); CSS_ADV=g['css']; BASE,JS=g['BASE'],g['JS']
exec(B.split("planta='<svg")[0],g); CSS_ARQ=g['css']
PLANTA=eval(re.search(r"\nplanta=('.*?')\n",B,re.S).group(1))
ARQJS=re.search(r"js='''(.*?)'''",B,re.S).group(1)
ICO=eval(re.search(r"\nic=(\[.*?\])\n",B,re.S).group(1))
def doc(t,desc,f,css,corpo,js=''):
    return f'<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="description" content="{desc}"><meta property="og:title" content="{t}"><title>{t}</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?{f}&display=swap"><style>{BASE}{css}</style></head><body>{corpo}{JS}{js}</body></html>'
SV={'ig':'<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".6"/></svg>','zap':'<svg viewBox="0 0 24 24"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.8zM9 8.5c0 4 2.7 6.5 6.5 6.8l1-1.8-2.2-1-1 1c-1.5-.6-2.4-1.6-3-3l1-1-1-2.2z"/></svg>','pin':'<svg viewBox="0 0 24 24"><path d="M12 21s-7-6-7-11.5a7 7 0 0 1 14 0C19 15 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>'}
img=lambda n:f'../_img/l6_{n}'
def tel(w): n=w[2:]; return f'({n[:2]}) {n[2:-4]}-{n[-4:]}'
def rod(d,marca,nav,cp):
    mapa=f"https://www.google.com/maps/search/?api=1&query={d['geo']}"; w=d['wa']; ig=d['ig']
    return f'''<footer class="rod"><div class="w"><div class="rg"><div class="rm">{marca}<p>{d['frase_rod']}</p></div><div><h4>Navegação</h4><a href="#">Início</a>{"".join(f'<a href="{h}">{t}</a>' for h,t in nav)}</div><div><h4>Contato</h4><a href="https://wa.me/{w}">{tel(w)}</a><a href="{mapa}">{d['end']}, Santiago, RS</a><a href="https://instagram.com/{ig}">@{ig}</a></div><div><h4>Conecte-se</h4><div class="rs"><a href="https://instagram.com/{ig}" aria-label="Instagram">{SV['ig']}</a><a href="https://wa.me/{w}" aria-label="WhatsApp">{SV['zap']}</a><a href="{mapa}" aria-label="Mapa">{SV['pin']}</a></div></div></div><div class="cp">{cp}<br><a href="https://www.harrisalexandre.com.br/">Site por Harris Alexandre</a></div></div></footer>'''
def mapa(k,d): return f'<a class="map r d1" href="https://www.google.com/maps/search/?api=1&query={d["geo"]}"><img src="{img(k+"_map.jpg")}" alt="Mapa da região"><span>© OpenStreetMap</span></a>'
rota=lambda d:f'https://www.google.com/maps/dir/?api=1&destination={d["geo"]}'

# ============ ADVOCACIA ============
def adv(k,d):
    c=d['cores']  # fundo, painel, destaque, claro, escuro-do-gradiente, brilho
    css=CSS_ADV
    for de,para in [('#070b16',c[0]),('#0b1122',c[1]),('#c9a45c',c[2]),('#f0d99c',c[3]),('#a98440',c[4]),('#b8924a',c[4]),('#8a6a2e',c[4]),('#fff3cf',c[5]),('#1b2748',c[6]),('#05080f',c[0]),('#1d2745',c[1])]: css=css.replace(de,para)
    if d.get('btxt'): css=css.replace('color:#10131c','color:'+d['btxt'])
    if d.get('fundo'):
        css+=f'.hero{{background:linear-gradient({c[0]}d9,{c[0]}c4 50%,{c[0]}),url({img(d["fundo"])}) center/cover}}@media(min-width:900px){{.hero{{background-attachment:fixed}}}}'
    css+='.mono2{display:grid;place-items:center;margin:0 auto 22px;width:132px;height:132px;border:1px solid var(--o);rotate:45deg;animation:surge 1.4s .3s both}.mono2 b{rotate:-45deg;font:600 40px Cinzel;color:var(--oc)}.mk .mm{display:grid;place-items:center;width:40px;height:40px;border:1px solid var(--o);font:600 13px Cinzel;color:var(--oc)}.banda{height:min(62vh,520px);padding:0;overflow:hidden}.banda img{width:100%;height:100%;object-fit:cover;filter:saturate(.7) brightness(.75)}.banda div{position:absolute;inset:18px;border:1px solid var(--o);pointer-events:none}.ficha{max-width:720px;margin:0 auto;border:1px solid var(--o);padding:40px 26px;text-align:center}.ficha h3{font-size:26px;color:var(--oc);margin-bottom:18px}.ficha li{list-style:none;padding:10px 0;border-top:1px solid #ffffff1c}'
    css+=f':root{{--o:{c[2]};--oc:{c[3]};--rl:{c[2]}4d;--rt:{c[3]};--ra:{c[2]}}}'
    css=css.replace(f':root{{--o:{c[2]};--oc:{c[3]}}}','')
    if d.get('logo'):
        marca_h=f'<img src="{img(d["logo"])}" alt="">'; marca_hero=f'<img src="{img(d["logo"])}" alt="Logo">'
    else:
        marca_h=f'<span class="mm">{d["sigla"]}</span>'; marca_hero=f'<div class="mono2"><b>{d["sigla"]}</b></div>'
    orn='<div class="orn"><i></i></div>'
    w=d['wa']
    nav=[('#escritorio',d['t_quem']),('#areas','Atuação'),('#acolhe','Atendimento'),('#sede','Sede')]
    if d.get('socios'):
        quem=f'<section id="escritorio"><div class="w"><h2 class="r">Os sócios</h2>{orn}<div class="socios">'+"".join(f'<article class="soc r d{i}"><div class="foto"><div><img src="{img(a)}" alt="{n}"></div></div><div class="placa"><h3>{n}</h3><p>{t}</p></div></article>' for i,(a,n,t) in enumerate(d['socios']))+'</div></div></section>'
    else:
        quem=f'<section class="banda"><img src="{img(d["banda"])}" alt="Imagem ilustrativa"><div></div></section><section id="escritorio"><div class="w"><h2 class="r">{d["t_quem"]}</h2>{orn}<div class="ficha r"><h3>{d["ficha_t"]}</h3><ul>{"".join(f"<li>{x}</li>" for x in d["ficha"])}</ul></div></div></section>'
    passos=[('1','Escutamos você','Conte o que aconteceu com calma e com as suas palavras. Não é preciso conhecer termos jurídicos.'),('2','Analisamos','Os documentos são estudados e você recebe explicações em linguagem clara.'),('3','Você decide','Com as informações em mãos, você escolhe o caminho no seu tempo.')]
    rom=['I','II','III','IV','V']
    extra=''.join(f'<dt>{a}</dt><dd>{b}</dd>' for a,b in [('ATENDIMENTO',d.get('hora','Com horário combinado')),('TELEFONE',tel(w))])
    marca=f'<div style="display:flex;align-items:center;gap:14px">{marca_h.replace("<img ","<img style=\'width:58px;margin:0\' ")}<b style="font:600 15px/1.4 Cinzel;color:{c[3]}">{d["curto"]}</b></div>'
    fim=' · Imagens ilustrativas' if not d.get('socios') else ''
    corpo=f'''<header><div class="w"><a class="mk" href="#">{marca_h}<span>{d['curto']}</span></a><nav>{"".join(f'<a href="{h}">{t}</a>' for h,t in nav)}</nav><a class="bt v" href="#sede">Contato</a></div></header>
<section class="hero"><div class="col"></div><div class="col"></div><div class="moldura"></div><div class="in">{marca_hero}<h1>{d['h1']}</h1><p>{d['sub']}</p><div class="ac"><a class="bt" href="https://wa.me/{w}">Falar com o escritório</a><a class="bt v" href="#escritorio">{d['bt2']}</a></div></div></section>
<div class="lema"><div class="w r"><q>{d['lema'][0]}</q><small>{d['lema'][1]}</small></div></div>
{quem}
<section class="areas" id="areas"><div class="w"><h2 class="r">Atuação</h2>{orn}{"".join(f'<div class="area r"><b>{rom[i]}</b><div><h3>{a}</h3><p>{t}</p></div></div>' for i,(a,t) in enumerate(d['areas']))}</div></section>
<section class="acolhe" id="acolhe"><div class="w"><h2 class="r">Seja bem-vindo</h2>{orn}<p class="lead r">Procurar um advogado pode gerar dúvidas. Aqui, cada pessoa é recebida com atenção e respeito.</p><div class="passos">{"".join(f'<div class="passo r d{i}"><b>{n}</b><h3>{t}</h3><p>{x}</p></div>' for i,(n,t,x) in enumerate(passos))}</div></div></section>
<section id="sede"><div class="w sede"><div class="r"><h2 style="text-align:left">A sede</h2><dl><dt>ENDEREÇO</dt><dd>{d['end']}<br>Santiago, RS</dd>{extra}</dl><a class="bt" href="https://wa.me/{w}">Falar pelo WhatsApp</a> <a class="bt v" href="{rota(d)}">Como chegar</a></div>{mapa(k,d)}</div></section>
{rod(d,marca,nav,f"© 2026 {d['nome']}. Conteúdo meramente informativo{fim}.")}'''
    return doc(d['nome'],f"{d['nome']} · {d['sub']}",'family=Cinzel:wght@400;600&family=EB+Garamond:ital,wght@0,400;1,400',css,corpo)

# ============ ARQUITETURA ============
def arq(k,d):
    c=d['cores']  # destaque, destaque claro, escuro, papel, rodapé
    css=CSS_ARQ
    for de,para in [('#c8873c',c[0]),('#ffc983',c[1]),('#e0a45c',c[1]),('#231c16',c[2]),('#f3eee7',c[3]),('#171009',c[4]),('#120c07',c[4])]: css=css.replace(de,para)
    css+=f':root{{--rl:#ffffff26;--rt:#fff;--ra:{c[1]}}}.logoh{{width:44px;height:44px}}.mk{{display:flex;gap:12px;align-items:center}}.hero .logog{{width:96px;margin-bottom:20px;animation:sb 1s both}}'
    if d.get('txtbt'): css+=f'.bt{{color:{d["txtbt"]}}}'
    P=d['fotos']; w=d['wa']
    nav=[('#sobre','Sobre'),('#projetos',d.get('t_proj_nav','Projetos')),('#servicos','Serviços'),('#contato','Contato')]
    lg=f'<img class="logoh" src="{img(d["logo"])}" alt="">' if d.get('logo') else ''
    lgh=f'<img class="logog" src="{img(d["logo"])}" alt="Logo">' if d.get('logo') else ''
    serv=[('Projeto arquitetônico','Do primeiro traço à planta pronta para construir ou reformar.'),('Interiores','Marcenaria, luz, cores e materiais pensados para a sua rotina.'),('Obra','Acompanhamento para o resultado sair como foi projetado.')]
    et=[('Escuta','Como você vive e o que o ambiente precisa fazer por você.'),('Conceito','Referências, layout e primeiras ideias.'),('Projeto','Imagens e detalhamento.'),('Realização','A ideia sai do papel.')]
    slides=(P*4)[:4]
    faixa=''.join(f'<span>{x}</span>' for x in ['Casas','Interiores','Cozinhas','Comercial','Reformas','Quartos'])
    marca=f'<b style="font:300 30px/1.1 Fraunces;color:#fff;display:block">{d["curto"]}</b><small style="font-size:10px;letter-spacing:.34em;text-transform:uppercase;color:{c[1]}">Arquitetura e interiores</small>'
    ilus=' Imagens ilustrativas.' if d.get('ilus') else ''
    corpo=f'''<header id="h"><div class="w"><a class="mk" href="#">{lg}<span>{d['curto']}<small>Arquitetura e interiores</small></span></a><nav>{"".join(f'<a href="{h}">{t}</a>' for h,t in nav)}</nav><a class="bt" href="https://wa.me/{w}">Conversar</a></div></header>
<section class="hero">{"".join(f'<img class="slide" src="{img(a)}" alt="">' for a in slides)}{PLANTA}<div class="w">{lgh}<h1><span><b>{d['h1'][0]}</b></span><span><b>{d['h1'][1]}</b></span></h1><p>{d['sub']}</p><a class="bt" href="#projetos">{d.get('bt','Ver projetos')}</a></div></section>
<div class="faixa"><div>{faixa}{faixa}</div></div>
<section id="sobre"><div class="w sobre"><div class="arco cortina" style="border-radius:300px 300px 8px 8px"><img src="{img(d['sobre_foto'])}" alt="Ambiente"></div><div class="r d1"><h2>{d['sobre_t']}</h2>{"".join(f"<p>{x}</p>" for x in d['sobre'])}<small>{d['selo']}</small></div></div></section>
<section id="projetos" style="padding-top:20px;padding-bottom:140px"><div class="w"><h2 class="r">{d['t_proj']}</h2><div class="proj">{"".join(f'<figure class="cortina"><img src="{img(a)}" alt="{n}"><figcaption><small>{cat}</small>{n}</figcaption></figure>' for a,cat,n in d['proj'])}</div></div></section>
<section class="traco" id="traco"><div class="w"><h2 class="r">Do traço <em>ao ambiente</em></h2><div class="comp r" id="comp"><img src="{img(k+'_traco.jpg')}" alt="Desenho"><img class="depois" src="{img(d['traco'])}" alt="Ambiente"><span class="barra"></span><input type="range" min="0" max="100" value="50" aria-label="Comparar desenho e ambiente"></div><p class="s">Arraste para comparar.</p></div></section>
<section id="servicos"><div class="w"><h2 class="r">Como podemos <em>ajudar</em></h2><div class="serv">{"".join(f'<div class="card r d{i}">{ICO[i]}<h3>{t}</h3><p>{x}</p></div>' for i,(t,x) in enumerate(serv))}</div></div></section>
<section style="padding-top:0"><div class="w"><h2 class="r">Passo a <em>passo</em></h2><div class="etapas"><span class="linha"></span>{"".join(f'<div class="et r"><h3>{t}</h3><p>{x}</p></div>' for t,x in et)}</div></div></section>
<section class="fim" id="contato"><img src="{img(d['traco'])}" alt=""><div class="w"><div class="r"><h2>Vamos desenhar <em>o seu?</em></h2><p>{d['end']} · Santiago, RS<br>{tel(w)}</p><a class="bt" href="https://wa.me/{w}">Falar pelo WhatsApp</a> <a class="bt" style="background:none;border:1px solid #fff9;color:#fff" href="{rota(d)}">Como chegar</a></div>{mapa(k,d)}</div></section>
{rod(d,marca,nav,f"© 2026 {d['nome']}. Todos os direitos reservados.{ilus}")}'''
    return doc(d['nome'],f"{d['nome']} · arquitetura em Santiago, RS",'family=Fraunces:ital,opsz,wght@0,9..144,300;1,9..144,300&family=Inter+Tight:wght@400;500',css,corpo,ARQJS)

def traco(src,dst):
    im=Image.open(src).convert('L').filter(ImageFilter.MedianFilter(3)).filter(ImageFilter.GaussianBlur(.7))
    e=ImageOps.invert(im.filter(ImageFilter.FIND_EDGES)).point(lambda v:255 if v>240 else max(40,int(255-(255-v)*5)))
    e=ImageOps.fit(e.crop((4,4,e.width-4,e.height-4)),(526,628)); e.filter(ImageFilter.SMOOTH).save(dst,quality=86)
