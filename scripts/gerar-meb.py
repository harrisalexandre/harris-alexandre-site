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
header{{position:fixed;top:12px;left:12px;right:12px;z-index:50;display:flex;justify-content:center;pointer-events:none;animation:desce .9s cubic-bezier(.16,1,.3,1) backwards}}
@keyframes desce{{from{{translate:0 -120%;opacity:0}}}}
.barraTopo{{pointer-events:auto;position:relative;overflow:hidden;width:100%;max-width:1140px;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 8px 8px 10px;background:#fff4f2f2;color:var(--v);border-radius:99px;box-shadow:0 18px 44px #0006,inset 0 0 0 1px #fff;-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}}
.prog{{position:absolute;left:0;bottom:0;height:3px;width:100%;background:linear-gradient(90deg,var(--c),var(--o));transform-origin:left;scale:0 1}}
.marca{{display:flex;align-items:center;gap:11px;min-width:0}}.marca strong{{display:block;font:400 22px/1 Anton;letter-spacing:.02em}}.marca small{{display:block;font-weight:800;font-size:11px;white-space:nowrap}}.marca small em{{font-style:normal;color:var(--c)}}
.lg{{display:block;flex:none;width:52px;height:52px;border-radius:50%;overflow:hidden;box-shadow:0 0 0 2px #fff,0 0 0 4px var(--c)}}.lg img{{display:block;width:100%;height:100%;scale:1.75}}
.dir{{display:flex;align-items:center;gap:8px}}.ig{{display:none;width:46px;height:46px;border-radius:50%;place-items:center;border:2px solid #4a030722;transition:background .3s,color .3s,rotate .3s}}.ig:hover{{background:var(--v);color:#fff;rotate:-8deg}}
nav{{display:none;position:relative;gap:4px;font-weight:800;font-size:14px;background:#4a03070d;border-radius:99px;padding:5px}}
nav a{{position:relative;z-index:1;padding:11px 20px;border-radius:99px;transition:color .3s}}nav a:hover,nav a.at{{color:#fff}}
.pilula{{position:absolute;top:5px;bottom:5px;left:0;width:0;border-radius:99px;background:var(--v);opacity:0;transition:left .45s cubic-bezier(.2,.9,.2,1),width .45s cubic-bezier(.2,.9,.2,1),opacity .3s}}
header .bt{{padding:13px 20px;font-size:14px;background:var(--c);color:#fff}}
.hero{{min-height:100svh;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:22px;padding:108px 16px 110px;background:radial-gradient(75% 55% at 50% 40%,#c4102f,transparent 75%),var(--v);overflow:hidden}}
.fundo{{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}}.veu{{position:absolute;inset:0;background:radial-gradient(70% 50% at 50% 42%,#c4102f4d,transparent 80%),linear-gradient(#4a0307b3,#4a030759 40%,#4a0307e6)}}
.meb{{position:relative;width:min(900px,94vw,66svh);aspect-ratio:100/66;filter:drop-shadow(0 22px 30px #0009);animation:entra 1.2s cubic-bezier(.16,1,.3,1) backwards}}
.meb canvas{{display:block;width:100%;height:100%}}.fontes{{position:absolute;width:2px;height:2px;overflow:hidden;opacity:.01;pointer-events:none}}.fontes video{{width:2px;height:2px}}
@keyframes entra{{from{{opacity:0;translate:0 90px;scale:.8}}}}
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
.pn{{--t:92px;position:sticky;top:var(--t);margin:0 auto 22svh;max-width:1140px;width:calc(100% - 24px);height:calc(100svh - 190px);min-height:460px;max-height:660px;border-radius:34px;overflow:hidden;display:grid;grid-template-rows:minmax(0,1fr) auto;box-shadow:0 -22px 60px #0008;transform-origin:50% 0;will-change:scale,filter}}
.pn:nth-of-type(2){{--t:108px}}.pn:nth-of-type(3){{--t:124px;margin-bottom:0}}.respiro{{height:16svh}}
.pn figure{{margin:0;min-height:0;overflow:hidden}}.pn video{{width:100%;height:100%;object-fit:cover;display:block}}.pn img{{width:100%;height:100%;object-fit:cover;display:block;animation:pan2 12s ease-in-out infinite alternate}}
@keyframes pan2{{to{{transform:scale(1.1)}}}}
.pn div{{padding:22px 22px 24px;display:flex;flex-direction:column;gap:10px;align-items:flex-start}}.pn h3{{font-size:clamp(34px,5.4vw,70px)}}
.pn div>*{{transition:translate .8s cubic-bezier(.16,1,.3,1),opacity .8s}}.pn.esp div>*{{translate:0 46px;opacity:0}}.pn div>:nth-child(2){{transition-delay:.1s}}.pn div>:nth-child(3){{transition-delay:.2s}}
.serv{{background:var(--p);color:var(--v);padding:84px 0;margin-top:60px;border-radius:40px 40px 0 0}}
.serv a{{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:18px 20px;margin:0 -20px;border-bottom:2px solid #4a030718;font:400 clamp(30px,6.6vw,68px)/1 Anton;text-transform:uppercase;position:relative;isolation:isolate;transition:color .3s,padding .3s}}
.serv a:before{{content:"";position:absolute;inset:0;background:var(--c);z-index:-1;scale:0 1;transform-origin:left;transition:scale .4s cubic-bezier(.2,.8,.2,1)}}
.serv a:hover,.serv a.on{{color:#fff;padding-left:32px}}.serv a:hover:before,.serv a.on:before{{scale:1 1}}
.serv a span{{font:800 13px Montserrat;text-transform:none;flex:none;border:2px solid currentColor;border-radius:99px;padding:9px 16px}}
.num{{background:var(--c);padding:70px 0}}.num .w{{display:grid;grid-template-columns:1fr 1fr;gap:34px 14px;text-align:center}}
.num b i{{font-style:normal;font-size:.42em;margin-left:.12em;text-transform:uppercase}}.num b{{white-space:nowrap;display:block;font:400 clamp(64px,13vw,150px)/1 Anton}}.num small{{font-weight:800;font-size:13px}}
.local{{padding:80px 0;background:var(--v)}}.local h2{{font-size:clamp(52px,11vw,120px);margin-bottom:28px}}
.g{{display:grid;gap:16px}}.info{{background:#ffffff12;border-radius:30px;padding:28px;display:flex;flex-direction:column;gap:18px;align-items:flex-start}}.info b{{display:block;color:var(--r)}}.info .bt{{margin-top:auto}}
.map{{position:relative;display:block;min-height:320px;border-radius:30px;overflow:hidden}}.map img{{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}}.map span{{position:absolute;right:8px;bottom:6px;font-size:10px;background:#fffd;color:#333;border-radius:9px;padding:0 7px}}
.fim{{text-align:center;padding:100px 20px;background:radial-gradient(70% 70% at 50% 100%,var(--c),transparent),var(--v)}}.fim .bt:after{{animation-duration:2.27s}}.fim h2{{font-size:clamp(60px,14vw,170px);margin-bottom:34px}}
footer{{background:var(--p);color:var(--v);padding:56px 0 104px;font-size:14px}}.rg{{display:grid;gap:34px;padding-bottom:30px;border-bottom:1px solid #4a030725}}
footer .marca{{gap:18px;padding:5px}}footer .lg{{width:64px;height:64px}}footer .fr{{margin-top:18px;max-width:32ch}}
footer h4{{margin:0 0 14px;font:900 14px Montserrat;padding-bottom:9px;background:linear-gradient(var(--c),var(--c)) left bottom/30px 3px no-repeat}}
.cols{{display:grid;grid-template-columns:1fr 1.35fr;gap:20px}}.cols a{{display:flex;gap:9px;align-items:center;padding:6px 0;transition:color .25s,translate .25s}}.cols a:hover{{color:var(--c);translate:4px 0}}.cols svg{{flex:none;color:var(--c)}}
.soc{{display:flex;gap:10px;margin-bottom:12px}}.soc a{{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;background:#4a03070d;transition:background .3s,color .3s,translate .3s}}.soc a:hover{{background:var(--c);color:#fff;translate:0 -4px}}
.cp{{text-align:center;padding-top:22px;font-size:12px;color:#8a5a60}}
.barra{{position:fixed;left:12px;right:12px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:60}}.barra .bt{{width:100%}}
@media(min-width:900px){{nav{{display:flex}}.ig{{display:grid}}.barra{{display:none}}.pn{{grid-template-rows:1fr;grid-template-columns:1fr 1fr}}.pn div{{justify-content:center;padding:56px;gap:22px}}.num .w{{grid-template-columns:repeat(4,1fr)}}.g{{grid-template-columns:1fr 1.5fr}}.rg{{grid-template-columns:1.3fr 1.4fr .8fr;gap:56px}}footer{{padding-bottom:36px}}}}
@media(prefers-reduced-motion:reduce){{*{{animation:none!important}}}}
</style></head><body>
<header><div class="barraTopo"><a class="marca" href="#topo"><span class="lg"><img src="/a/_img/lg_meb.png" alt="MEB Salão"></span><span><strong>MEB SALÃO</strong><small><em>★ 4,9</em> no Google</small></span></a><nav><i class="pilula"></i><a href="#destaques">Destaques</a><a href="#servicos">Serviços</a><a href="#local">Onde estamos</a></nav><div class="dir"><a class="ig" href="{IG}" aria-label="Instagram"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/></svg></a><a class="bt" href="{wa()}">{zap} Agendar</a></div><i class="prog"></i></div></header>
<main id="topo">
<section class="hero">{vid('meb-topo','Maquiagem sendo aplicada','55% 30%','fundo')}<i class="veu"></i>
<div class="meb" role="img" aria-label="MEB"><canvas></canvas></div>
<div class="fontes" aria-hidden="true">'''+''.join(f'<video id="v-{n}" muted loop playsinline autoplay preload="auto" src="/a/_video/{n}.mp4"></video>' for n in ['meb-noiva','meb-make'])+''.join(f'<img id="i-{n}" src="{u}" alt="">' for n,u in [('c','/a/_img/me_cacheada.jpg'),('n','/a/_img/me_noiva.jpg'),('m','/a/_img/me_massagem.jpg'),('pn','/a/_video/meb-noiva.jpg'),('pt','/a/_video/meb-topo.jpg'),('pm','/a/_video/meb-make.jpg')])+f'''</div>
<h1>Salão conceito, feito para você brilhar</h1>
<p>Cabelo, make e unhas na Rua Tito Beccon, 578, com agenda online.</p>
<a class="bt ch" href="{wa()}">{zap} Agendar no WhatsApp</a>
<div class="nota"><b>★★★★★</b>4,9 em 97 avaliações no Google</div></section>
<div class="faixas" aria-hidden="true"><div class="fx f1"><div>{faixa}</div><div>{faixa}</div></div><div class="fx f2"><div>{faixa}</div><div>{faixa}</div></div></div>
<section class="pilha" id="destaques"><div class="w"><h2>Seu momento</h2></div>
'''+''.join(f'<article class="pn" style="background:{cor}"><figure>{vid(f,t,pos) if f.startswith("meb-") else f'<img src="{f}" alt="{t}" style="object-position:{pos}">'}</figure><div><h3>{t}</h3><p>{x}</p><a class="bt" href="{q(t)}">Quero esse</a></div></article>' for t,x,f,cor,pos in paineis)+f'''<div class="respiro"></div></section>
<section class="serv" id="servicos"><div class="w"><h2>Escolha o seu</h2>'''+''.join(f'<a href="{q(s)}">{s}<span>Agendar</span></a>' for s in servs)+f'''</div></section>
<section class="num"><div class="w"><div><b data-n="4.9">4,9</b><small>nota no Google</small></div><div><b data-n="97">97</b><small>avaliações de clientes</small></div><div><b>9,6<i>mil</i></b><small>seguidores no Instagram</small></div><div><b><span data-n="5">5</span><i>x</i></b><small>campeã em Os Melhores do Ano</small></div></div></section>
<section class="local" id="local"><div class="w"><h2>Vem pro MEB</h2><div class="g"><div class="info"><div><b>Endereço</b>Rua Tito Beccon, 578<br>Vila Nova, Santiago, RS</div><div><b>Atendimento</b>9h às 19h</div><div><b>WhatsApp</b>(55) 99644-1608</div><a href="{AG}"><b>Agendar online</b></a><a class="bt" href="{MAP}">Como chegar</a></div><a class="map" href="{MAP}"><img src="/a/_img/map_meb.jpg" alt="Mapa da Rua Tito Beccon"><span>© OpenStreetMap</span></a></div></div></section>
<section class="fim"><h2>Bora se arrumar?</h2><a class="bt" href="{wa()}">{zap} Chamar no WhatsApp</a></section>
</main>
<footer><div class="w"><div class="rg"><div><a class="marca" href="#topo"><span class="lg"><img src="/a/_img/lg_meb.png" alt=""></span><span><strong>MEB SALÃO</strong><small><em>★ 4,9</em> no Google</small></span></a><p class="fr">Salão conceito para o bem-estar das mulheres.</p></div><div class="cols"><div><h4>Navegação</h4><a href="#topo">Início</a><a href="#destaques">Destaques</a><a href="#servicos">Serviços</a><a href="#local">Onde estamos</a></div><div><h4>Contato</h4><a href="{wa()}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l1.9-5.6A8.4 8.4 0 1 1 21 11.5z"/></svg> WhatsApp</a><a href="{IG}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/></svg> @mebsalao</a><a href="{MAP}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg> Rua Tito Beccon, 578</a></div></div><div class="con"><h4>Conecte-se</h4><div class="soc"><a href="{IG}" aria-label="Instagram"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/></svg></a><a href="{wa()}" aria-label="WhatsApp"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l1.9-5.6A8.4 8.4 0 1 1 21 11.5z"/></svg></a><a href="{MAP}" aria-label="Mapa"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg></a></div><span>@mebsalao</span></div></div><div class="cp">© 2026 Salão MEB. Todos os direitos reservados. · <a href="https://www.harrisalexandre.com.br/">Site por Harris Alexandre</a></div></div></footer>
<div class="barra"><a class="bt ch" href="{wa()}">{zap} Agendar horário</a></div>
<script>(()=>{{const m=matchMedia('(prefers-reduced-motion:reduce)').matches;
const io=new IntersectionObserver(v=>v.forEach(x=>{{if(!x.isIntersecting)return;const e=x.target;io.unobserve(e);const n=+e.dataset.n,d=n%1?1:0,t0=performance.now();if(m)return;const f=t=>{{const k=Math.min((t-t0)/1400,1);e.textContent=(n*(1-(1-k)**3)).toFixed(d).replace('.',',');if(k<1)requestAnimationFrame(f)}};requestAnimationFrame(f)}}),{{threshold:.6}});
const p=new IntersectionObserver(v=>v.forEach(x=>{{x.isIntersecting?x.target.play().catch(()=>{{}}):x.target.pause()}}),{{threshold:.15}});
if(!m)document.querySelectorAll('.pn video,.fundo').forEach(e=>{{e.muted=true;p.observe(e)}});
/* letras: cada uma alterna vídeo e foto, sem repetir entre si */
const cv=document.querySelector('.meb canvas'),cx=cv.getContext('2d'),tm=document.createElement('canvas'),t=tm.getContext('2d'),$=i=>document.getElementById(i);
const L=[['M',['v-meb-noiva','i-m'],'i-pn',.5,.5],['E',['i-n','i-c'],'i-n',.5,.2],['B',['v-meb-make'],'i-pm',.45,.5]];
document.querySelectorAll('.fontes video').forEach(v=>{{v.muted=true;if(!m)v.play().catch(()=>{{}})}});
const pronto=e=>e.tagName==='VIDEO'?e.readyState>1:e.complete&&e.naturalWidth;
function pinta(id,reserva,fx,fy,w,h,alfa,z){{let e=$(id);if(!pronto(e))e=$(reserva);if(!pronto(e))return;const iw=e.videoWidth||e.naturalWidth,ih=e.videoHeight||e.naturalHeight,k=Math.max(w/iw,h/ih)*z;t.globalAlpha=alfa;t.drawImage(e,(w-iw*k)*fx,(h-ih*k)*fy,iw*k,ih*k)}}
let vis=true;new IntersectionObserver(v=>vis=v[0].isIntersecting).observe(cv);
function quadro(agora){{requestAnimationFrame(quadro);if(!vis)return;const r=Math.min(devicePixelRatio||1,2),W=Math.round(cv.clientWidth*r),H=Math.round(cv.clientHeight*r);if(!W)return;if(cv.width!==W||cv.height!==H){{cv.width=W;cv.height=H}}
cx.clearRect(0,0,W,H);const g=W*.045,w=Math.floor((W-2*g)/3);tm.width=w;tm.height=H;
L.forEach(([letra,fontes,reserva,fx,fy],i)=>{{const ciclo=m?0:(agora/4200+i/3),n=Math.floor(ciclo),f=ciclo-n,mist=Math.min(f/.2,1),z=1+.08*f;
t.globalCompositeOperation='source-over';t.globalAlpha=1;t.fillStyle='#8e0b1c';t.fillRect(0,0,w,H);
pinta(fontes[(n+fontes.length-1)%fontes.length],reserva,fx,fy,w,H,1,1.08);pinta(fontes[n%fontes.length],reserva,fx,fy,w,H,m?1:mist,z);
t.globalAlpha=1;t.globalCompositeOperation='destination-in';t.font='200px Anton,Impact,sans-serif';const mt=t.measureText(letra),bw=mt.actualBoundingBoxLeft+mt.actualBoundingBoxRight,bh=mt.actualBoundingBoxAscent;
t.save();t.scale(w/bw,H/bh);t.fillStyle='#000';t.fillText(letra,mt.actualBoundingBoxLeft,bh);t.restore();
cx.drawImage(tm,i*(w+g),0);cx.save();cx.translate(i*(w+g),0);cx.scale(w/bw,H/bh);cx.font='200px Anton,Impact,sans-serif';cx.lineWidth=2.5*r/(w/bw);cx.strokeStyle='rgba(255,255,255,.85)';cx.strokeText(letra,mt.actualBoundingBoxLeft,bh);cx.restore()}})}}
document.fonts.load('200px Anton').finally(()=>requestAnimationFrame(quadro));
/* nav: pílula que acompanha a seção e barra de progresso */
const nv=document.querySelector('nav'),pl=nv.querySelector('.pilula'),ln=[...nv.querySelectorAll('a')],pg=document.querySelector('.prog'),cards=[...document.querySelectorAll('.pn')];
const marca=a=>{{ln.forEach(l=>l.classList.toggle('at',l===a));if(a){{pl.style.left=a.offsetLeft+'px';pl.style.width=a.offsetWidth+'px';pl.style.opacity=1}}else pl.style.opacity=0}};
let atual=null;ln.forEach(a=>{{a.onmouseenter=()=>marca(a)}});nv.onmouseleave=()=>marca(atual);
/* cartões: o de trás encolhe e escurece conforme o próximo chega */
function rola(){{pg.style.scale=(scrollY/Math.max(document.documentElement.scrollHeight-innerHeight,1))+' 1';
let a=null;ln.forEach(l=>{{if($(l.hash.slice(1)).getBoundingClientRect().top<innerHeight*.45)a=l}});if(a!==atual){{atual=a;marca(a)}}
cards.forEach((c,i)=>{{if(c.getBoundingClientRect().top<innerHeight*.72)c.classList.remove('esp');const p=cards[i+1];if(!p||m)return;const t0=parseFloat(getComputedStyle(p).top),k=Math.min(Math.max(1-(p.getBoundingClientRect().top-t0)/(c.offsetHeight*.9),0),1);c.style.scale=1-.07*k;c.style.filter='brightness('+(1-.5*k)+')'}})}}
if(!m)cards.forEach(c=>{{if(c.getBoundingClientRect().top>innerHeight)c.classList.add('esp')}});
addEventListener('scroll',rola,{{passive:true}});addEventListener('resize',rola);rola();
document.querySelectorAll('[data-n]').forEach(e=>io.observe(e));
const s=new IntersectionObserver(v=>v.forEach(x=>x.target.classList.toggle('on',x.isIntersecting)),{{rootMargin:'-46% 0px -46% 0px'}});
if(matchMedia('(hover:none)').matches)document.querySelectorAll('.serv a').forEach(e=>s.observe(e));}})()</script>
</body></html>'''
import os
os.makedirs(os.path.join(os.path.dirname(__file__),'..','public/a/salao-meb'),exist_ok=True)
open(os.path.join(os.path.dirname(__file__),'..','public/a/salao-meb/index.html'),'w').write(H)
