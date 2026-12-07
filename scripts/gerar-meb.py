# MEB tem página própria (letras com foto, vídeos do Mixkit, licença livre). Uso: python3 scripts/gerar-meb.py
from urllib.parse import quote
WA='5555996441608'
def wa(t='Oi! Vi o site do Salão MEB e quero agendar um horário.'): return f'https://wa.me/{WA}?text={quote(t)}'
def q(s): return wa(f'Oi! Vi o site do Salão MEB e quero agendar: {s}.')
MAP='https://www.google.com/maps/search/?api=1&query='+quote('Salão MEB Rua Tito Beccon 578 Santiago RS')
IG='https://www.instagram.com/mebsalao/'
AG='https://popa546.gendo.app'
def vid(n,rotulo,pos='50% 50%',cls=''):
    return f'<video class="{cls}" muted loop playsinline preload="none" poster="/a/_video/{n}.jpg" aria-label="{rotulo}" style="object-position:{pos}"><source src="/a/_video/{n}.mp4" type="video/mp4"></video>'
def letra(i,l,foto,y):
    return f'''<svg class="lt l{i}" viewBox="0 0 100 190" aria-hidden="true"><defs><clipPath id="c{i}"><text x="50" y="186" text-anchor="middle" textLength="{96}" lengthAdjust="spacingAndGlyphs">{l}</text></clipPath></defs><g clip-path="url(#c{i})"><image href="{foto}" x="-30" y="{y}" width="160" height="214" preserveAspectRatio="xMidYMid slice"/></g></svg>'''
paineis=[('Noivas e penteados','O dia inteiro pensado em você, do véu ao último fio.','meb-noiva','#E0183C','60% 50%'),
('Make e cabelo para brilhar','Make fast e blindada, penteados e escovaria para a sua festa.','meb-make','#8E0B1C','50% 40%'),
('Um tempo só seu','Salão conceito, focado no bem-estar das mulheres.','/a/_img/me_massagem.jpg','#3A0206','50% 60%')]
servs=['Mechas','Coloração','Escovaria','Linha Kérastase','Penteados','Make fast e blindada','Extensão de unhas','Esmaltação em gel']
faixa=''.join(f'<span>{s}</span><i>✦</i>' for s in servs)
zap='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l1.9-5.6A8.4 8.4 0 1 1 21 11.5z"/></svg>'
H=f'''<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Salão MEB · Santiago</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Montserrat:wght@500;700;800;900&display=swap">
<style>
:root{{--v:#4A0307;--c:#E0183C;--r:#FF9DB0;--o:#FFC24B;--p:#FFF4F2}}
html,body{{margin:0;background:var(--v);overscroll-behavior:none;overflow-x:clip}}html{{scroll-behavior:smooth}}
body{{color:#fff;font:500 16px/1.55 Montserrat,system-ui,sans-serif}}*{{box-sizing:border-box}}a{{color:inherit;text-decoration:none}}h1,h2,h3,p{{margin:0}}
.an,h2,h3{{font-family:Anton,Impact,sans-serif;font-weight:400;text-transform:uppercase;line-height:.95}}
.w{{max-width:1180px;margin:0 auto;padding:0 20px}}
.bt{{display:inline-flex;align-items:center;justify-content:center;gap:10px;background:#fff;color:var(--v);border-radius:99px;padding:17px 30px;font-weight:900;position:relative;overflow:hidden;transition:transform .25s}}
.bt:hover{{transform:translateY(-3px)}}.bt:after{{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 35%,#ffffffcc 50%,transparent 65%);translate:-120% 0;animation:brilho 3.4s infinite}}
.bt.ch{{background:var(--c);color:#fff;box-shadow:0 14px 40px #e0183c80}}
@keyframes brilho{{55%,100%{{translate:120% 0}}}}
header{{position:fixed;top:0;left:0;right:0;z-index:50;background:linear-gradient(#4A0307ee,#4A030700)}}
header .w{{display:flex;align-items:center;justify-content:space-between;height:78px}}.lg{{display:block;width:66px;height:66px;border-radius:50%;overflow:hidden;border:2px solid #ffffffb3;box-shadow:0 8px 22px #0007}}.lg img{{display:block;width:100%;height:100%;scale:1.75}}
nav{{display:none;gap:34px;font-weight:700;font-size:14px}}header .bt{{padding:11px 22px;font-size:14px}}
.hero{{min-height:100svh;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:22px;padding:92px 16px 110px;background:radial-gradient(75% 55% at 50% 40%,#c4102f,transparent 75%),var(--v);overflow:hidden}}
.fundo{{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}}.veu{{position:absolute;inset:0;background:radial-gradient(70% 50% at 50% 42%,#c4102f4d,transparent 80%),linear-gradient(#4a0307b3,#4a030759 40%,#4a0307e6)}}
.luz{{position:absolute;width:130vmax;height:130vmax;left:50%;top:42%;translate:-50% -50%;background:repeating-conic-gradient(#ffffff0b 0 7deg,transparent 7deg 18deg);animation:gira 90s linear infinite;-webkit-mask:radial-gradient(closest-side,#000 20%,transparent);mask:radial-gradient(closest-side,#000 20%,transparent)}}
@keyframes gira{{to{{rotate:360deg}}}}
.meb{{position:relative;display:flex;gap:2vw;width:min(940px,94vw,70svh)}}
.lt{{flex:1;min-width:0;overflow:visible;filter:drop-shadow(0 18px 24px #0008);animation:entra 1.1s cubic-bezier(.16,1,.3,1) backwards}}.l1{{animation-delay:.14s}}.l2{{animation-delay:.28s}}
.lt text{{font:190px Anton,Impact,sans-serif}}
.lt image{{animation:pan 9s ease-in-out infinite alternate;transform-origin:50% 40%}}.l1 image{{animation-delay:-3s}}.l2 image{{animation-delay:-6s}}
@keyframes entra{{from{{opacity:0;translate:0 90px;scale:.8}}}}@keyframes pan{{from{{transform:scale(1) translateY(0)}}to{{transform:scale(1.16) translateY(-7px)}}}}
.hero h1{{position:relative;font:900 clamp(26px,5vw,48px)/1.08 Montserrat;letter-spacing:-.03em;max-width:17ch;animation:entra .9s .45s backwards}}
.hero p{{position:relative;max-width:36ch;color:#ffd9df;animation:entra .9s .55s backwards}}
.hero .bt{{animation:entra .9s .65s backwards}}
.nota{{position:relative;display:flex;gap:10px;align-items:center;font-weight:800;font-size:14px}}.nota b{{color:var(--o);letter-spacing:3px}}
.faixas{{position:relative;z-index:3;margin:-46px 0 -20px;padding:20px 0}}
.fx{{width:110%;margin-left:-5%;overflow:hidden;white-space:nowrap;padding:13px 0;font:400 clamp(24px,4vw,38px) Anton;text-transform:uppercase}}
.fx div{{display:inline-flex;gap:26px;align-items:center;padding-right:26px;animation:corre 28s linear infinite}}.fx i{{font-style:normal;font-size:.6em}}
.f1{{background:#fff;color:var(--c);rotate:-3deg}}.f2{{background:var(--c);rotate:2.4deg;margin-top:-22px}}.f2 div{{animation-direction:reverse}}
@keyframes corre{{to{{transform:translateX(-100%)}}}}
.pilha{{padding:90px 0 30px}}.pilha h2,.serv h2{{font-size:clamp(52px,12vw,130px);text-align:center;margin-bottom:40px}}
.pn{{position:sticky;top:88px;margin:0 auto 12vh;max-width:1140px;width:calc(100% - 24px);height:min(74svh,640px);border-radius:34px;overflow:hidden;display:grid;grid-template-rows:1fr auto;box-shadow:0 -18px 50px #0007}}
.pn:nth-of-type(2){{top:106px}}.pn:nth-of-type(3){{top:124px;margin-bottom:0}}
.pn figure{{margin:0;min-height:0;overflow:hidden}}.pn video{{width:100%;height:100%;object-fit:cover;display:block}}.pn img{{width:100%;height:100%;object-fit:cover;display:block;animation:pan2 12s ease-in-out infinite alternate}}
@keyframes pan2{{to{{transform:scale(1.1)}}}}
.pn div{{padding:26px 24px 28px;display:flex;flex-direction:column;gap:12px;align-items:flex-start}}.pn h3{{font-size:clamp(36px,6vw,74px)}}
.serv{{background:var(--p);color:var(--v);padding:84px 0;margin-top:60px;border-radius:40px 40px 0 0}}
.serv a{{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:18px 20px;margin:0 -20px;border-bottom:2px solid #4a030718;font:400 clamp(30px,6.6vw,68px)/1 Anton;text-transform:uppercase;position:relative;isolation:isolate;transition:color .3s,padding .3s}}
.serv a:before{{content:"";position:absolute;inset:0;background:var(--c);z-index:-1;scale:0 1;transform-origin:left;transition:scale .4s cubic-bezier(.2,.8,.2,1)}}
.serv a:hover,.serv a.on{{color:#fff;padding-left:32px}}.serv a:hover:before,.serv a.on:before{{scale:1 1}}
.serv a span{{font:800 13px Montserrat;text-transform:none;flex:none;border:2px solid currentColor;border-radius:99px;padding:9px 16px}}
.num{{background:var(--c);padding:70px 0}}.num .w{{display:grid;grid-template-columns:1fr 1fr;gap:34px 14px;text-align:center}}
.num b{{display:block;font:400 clamp(64px,13vw,150px)/1 Anton}}.num small{{font-weight:800;font-size:13px}}
.local{{padding:80px 0;background:var(--v)}}.local h2{{font-size:clamp(52px,11vw,120px);margin-bottom:28px}}
.g{{display:grid;gap:16px}}.info{{background:#ffffff12;border-radius:30px;padding:28px;display:flex;flex-direction:column;gap:18px;align-items:flex-start}}.info b{{display:block;color:var(--r)}}.info .bt{{margin-top:auto}}
.map{{position:relative;display:block;min-height:320px;border-radius:30px;overflow:hidden}}.map img{{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}}.map span{{position:absolute;right:8px;bottom:6px;font-size:10px;background:#fffd;color:#333;border-radius:9px;padding:0 7px}}
.fim{{text-align:center;padding:100px 20px;background:radial-gradient(70% 70% at 50% 100%,var(--c),transparent),var(--v)}}.fim h2{{font-size:clamp(60px,14vw,170px);margin-bottom:34px}}
footer{{background:var(--p);color:var(--v);padding:48px 0 100px;font-size:14px}}.rg{{display:grid;gap:30px;padding-bottom:26px;border-bottom:1px solid #4a030725}}.cols{{display:grid;grid-template-columns:1fr 1.3fr;gap:18px}}.cols a{{display:block;padding:5px 0}}.cp{{text-align:center;padding-top:20px;font-size:12px}}
.barra{{position:fixed;left:12px;right:12px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:60}}.barra .bt{{width:100%}}
@media(min-width:900px){{nav{{display:flex}}.barra{{display:none}}.pn{{grid-template-rows:1fr;grid-template-columns:1fr 1fr}}.pn div{{justify-content:center;padding:56px;gap:22px}}.num .w{{grid-template-columns:repeat(4,1fr)}}.g{{grid-template-columns:1fr 1.5fr}}.rg{{grid-template-columns:1.3fr 1.4fr .8fr;gap:56px}}footer{{padding-bottom:36px}}}}
@media(prefers-reduced-motion:reduce){{*{{animation:none!important}}}}
</style></head><body>
<header><div class="w"><a class="lg" href="#topo"><img src="/a/_img/lg_meb.png" alt="MEB Salão"></a><nav><a href="#destaques">Destaques</a><a href="#servicos">Serviços</a><a href="#local">Onde estamos</a></nav><a class="bt" href="{wa()}">Agendar</a></div></header>
<main id="topo">
<section class="hero">{vid('meb-topo','Maquiagem sendo aplicada','55% 30%','fundo')}<i class="veu"></i><i class="luz"></i>
<div class="meb" role="img" aria-label="MEB">{letra(0,'M','/a/_img/me_noiva.jpg',-6)}{letra(1,'E','/a/_img/me_cacheada.jpg',-4)}{letra(2,'B','/a/_img/me_noiva.jpg',-30)}</div>
<h1>Salão conceito, feito para você brilhar</h1>
<p>Cabelo, make e unhas na Rua Tito Beccon, 578, com agenda online.</p>
<a class="bt ch" href="{wa()}">{zap} Agendar no WhatsApp</a>
<div class="nota"><b>★★★★★</b>4,9 em 97 avaliações no Google</div></section>
<div class="faixas" aria-hidden="true"><div class="fx f1"><div>{faixa}</div><div>{faixa}</div></div><div class="fx f2"><div>{faixa}</div><div>{faixa}</div></div></div>
<section class="pilha" id="destaques"><div class="w"><h2>Seu momento</h2></div>
'''+''.join(f'<article class="pn" style="background:{cor}"><figure>{vid(f,t,pos) if f.startswith("meb-") else f'<img src="{f}" alt="{t}" style="object-position:{pos}">'}</figure><div><h3>{t}</h3><p>{x}</p><a class="bt" href="{q(t)}">Quero esse</a></div></article>' for t,x,f,cor,pos in paineis)+f'''</section>
<section class="serv" id="servicos"><div class="w"><h2>Escolha o seu</h2>'''+''.join(f'<a href="{q(s)}">{s}<span>Agendar</span></a>' for s in servs)+f'''</div></section>
<section class="num"><div class="w"><div><b data-n="4.9">4,9</b><small>nota no Google</small></div><div><b data-n="97">97</b><small>avaliações de clientes</small></div><div><b>9,6 mil</b><small>seguidores no Instagram</small></div><div><b data-n="5">5</b><small>categorias vencidas em Os Melhores do Ano, segundo o perfil</small></div></div></section>
<section class="local" id="local"><div class="w"><h2>Vem pro MEB</h2><div class="g"><div class="info"><div><b>Endereço</b>Rua Tito Beccon, 578<br>Vila Nova, Santiago, RS</div><div><b>Atendimento</b>9h às 19h</div><div><b>WhatsApp</b>(55) 99644-1608</div><a href="{AG}"><b>Agendar online</b></a><a class="bt" href="{MAP}">Como chegar</a></div><a class="map" href="{MAP}"><img src="/a/_img/map_meb.jpg" alt="Mapa da Rua Tito Beccon"><span>© OpenStreetMap</span></a></div></div></section>
<section class="fim"><h2>Bora se arrumar?</h2><a class="bt" href="{wa()}">{zap} Chamar no WhatsApp</a></section>
</main>
<footer><div class="w"><div class="rg"><div><span class="lg"><img src="/a/_img/lg_meb.png" alt=""></span><p>Salão conceito para o bem-estar das mulheres.</p></div><div class="cols"><div><b>Navegação</b><a href="#topo">Início</a><a href="#servicos">Serviços</a><a href="#local">Onde estamos</a></div><div><b>Contato</b><a href="{wa()}">WhatsApp</a><a href="{IG}">@mebsalao</a><a href="{MAP}">Rua Tito Beccon, 578</a></div></div><div><b>Conecte-se</b><br><a href="{IG}">Instagram @mebsalao</a></div></div><div class="cp">© 2026 Salão MEB. Todos os direitos reservados. <a href="https://www.harrisalexandre.com.br/">Site por Harris Alexandre</a></div></div></footer>
<div class="barra"><a class="bt ch" href="{wa()}">{zap} Agendar horário</a></div>
<script>(()=>{{const m=matchMedia('(prefers-reduced-motion:reduce)').matches;
const io=new IntersectionObserver(v=>v.forEach(x=>{{if(!x.isIntersecting)return;const e=x.target;io.unobserve(e);const n=+e.dataset.n,d=n%1?1:0,t0=performance.now();if(m)return;const f=t=>{{const k=Math.min((t-t0)/1400,1);e.textContent=(n*(1-(1-k)**3)).toFixed(d).replace('.',',');if(k<1)requestAnimationFrame(f)}};requestAnimationFrame(f)}}),{{threshold:.6}});
const p=new IntersectionObserver(v=>v.forEach(x=>{{x.isIntersecting?x.target.play().catch(()=>{{}}):x.target.pause()}}),{{threshold:.15}});
if(!m)document.querySelectorAll('video').forEach(e=>{{e.muted=true;p.observe(e)}});
document.querySelectorAll('[data-n]').forEach(e=>io.observe(e));
const s=new IntersectionObserver(v=>v.forEach(x=>x.target.classList.toggle('on',x.isIntersecting)),{{rootMargin:'-46% 0px -46% 0px'}});
if(matchMedia('(hover:none)').matches)document.querySelectorAll('.serv a').forEach(e=>s.observe(e));}})()</script>
</body></html>'''
import os
os.makedirs(os.path.join(os.path.dirname(__file__),'..','public/a/salao-meb'),exist_ok=True)
open(os.path.join(os.path.dirname(__file__),'..','public/a/salao-meb/index.html'),'w').write(H)
