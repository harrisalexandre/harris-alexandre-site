(()=>{const m=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* letreiro: o nome em letras vazadas, cada uma trocando de foto */
const $=i=>document.getElementById(i),box=document.querySelector('.letreiro');
if(box){const cv=box.querySelector('canvas'),cx=cv.getContext('2d'),tm=document.createElement('canvas'),t=tm.getContext('2d'),letras=[...box.dataset.l],ids=box.dataset.f.split(',').map(n=>'i'+n),fam=getComputedStyle(document.documentElement).getPropertyValue('--fd').trim();
let vis=true;new IntersectionObserver(v=>vis=v[0].isIntersecting).observe(cv);
const fonte='200px "'+fam.replace(/['"]/g,'')+'",Montserrat,sans-serif';
/* letras sem esticar: a mesma escala na largura e na altura */
function quadro(agora){requestAnimationFrame(quadro);if(!vis)return;const r=Math.min(devicePixelRatio||1,2),larg=box.clientWidth;if(!larg)return;
cx.font=fonte;const M=letras.map(l=>cx.measureText(l)),vao=14,lw=M.map(x=>x.actualBoundingBoxLeft+x.actualBoundingBoxRight),total=lw.reduce((a,b)=>a+b,0)+vao*(letras.length-1),sobe=Math.max(...M.map(x=>x.actualBoundingBoxAscent)),desce=Math.max(...M.map(x=>x.actualBoundingBoxDescent));
const esc=Math.min((larg-4)/total,innerHeight*.34/(sobe+desce)),alt=Math.ceil((sobe+desce)*esc)+4;if(box.style.height!==alt+'px')box.style.height=alt+'px';
const W=Math.round(larg*r),H=Math.round(alt*r);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
cx.clearRect(0,0,W,H);let x=(W-total*esc*r)/2;const n=letras.length;
letras.forEach((letra,i)=>{const w=Math.max(Math.ceil(lw[i]*esc*r)+2,2),ciclo=m?0:agora/3800+i/n,k=Math.floor(ciclo),f=ciclo-k;tm.width=w;tm.height=H;
t.globalCompositeOperation='source-over';t.globalAlpha=1;t.fillStyle='#888';t.fillRect(0,0,w,H);
const pinta=(j,alfa,z)=>{const e=$(ids[(j+i)%ids.length]);if(!e.complete||!e.naturalWidth)return;const s=Math.max(w/e.naturalWidth,H/e.naturalHeight)*z;t.globalAlpha=alfa;t.drawImage(e,(w-e.naturalWidth*s)/2,(H-e.naturalHeight*s)*.35,e.naturalWidth*s,e.naturalHeight*s)};
pinta(k+ids.length-1,1,1.08);pinta(k,m?1:Math.min(f/.22,1),1+.08*f);
const px=M[i].actualBoundingBoxLeft*esc*r+1,py=sobe*esc*r+2*r;
t.globalAlpha=1;t.globalCompositeOperation='destination-in';t.save();t.translate(px,py);t.scale(esc*r,esc*r);t.font=fonte;t.fillStyle='#000';t.fillText(letra,0,0);t.restore();
cx.drawImage(tm,x,0);cx.save();cx.translate(x+px,py);cx.scale(esc*r,esc*r);cx.font=fonte;cx.lineWidth=1.6/esc;cx.strokeStyle='rgba(255,255,255,.85)';cx.strokeText(letra,0,0);cx.restore();
x+=(lw[i]+vao)*esc*r})}
document.fonts.load(fonte).finally(()=>requestAnimationFrame(quadro))}
/* nav: pílula que acompanha a seção e barra de progresso */
const nv=document.querySelector('nav'),pl=nv.querySelector('.pilula'),ln=[...nv.querySelectorAll('a')],pg=document.querySelector('.prog'),cards=[...document.querySelectorAll('.pn')];
const marca=a=>{ln.forEach(l=>l.classList.toggle('at',l===a));if(a){pl.style.left=a.offsetLeft+'px';pl.style.width=a.offsetWidth+'px';pl.style.opacity=1}else pl.style.opacity=0};
let atual=null;ln.forEach(a=>{a.onmouseenter=()=>marca(a)});nv.onmouseleave=()=>marca(atual);
/* cartões: o de trás encolhe e escurece conforme o próximo chega */
function rola(){pg.style.scale=(scrollY/Math.max(document.documentElement.scrollHeight-innerHeight,1))+' 1';
let a=null;ln.forEach(l=>{if($(l.hash.slice(1)).getBoundingClientRect().top<innerHeight*.45)a=l});if(a!==atual){atual=a;marca(a)}
cards.forEach((c,i)=>{if(c.getBoundingClientRect().top<innerHeight*.72)c.classList.remove('esp');const p=cards[i+1];if(!p||m)return;const t0=parseFloat(getComputedStyle(p).top),k=Math.min(Math.max(1-(p.getBoundingClientRect().top-t0)/(c.offsetHeight*.9),0),1);c.style.scale=1-.07*k;c.style.filter='brightness('+(1-.5*k)+')'})}
if(!m)cards.forEach(c=>{if(c.getBoundingClientRect().top>innerHeight)c.classList.add('esp')});
addEventListener('scroll',rola,{passive:true});addEventListener('resize',rola);rola();
const s=new IntersectionObserver(v=>v.forEach(x=>x.target.classList.toggle('on',x.isIntersecting)),{rootMargin:'-46% 0px -46% 0px'});
if(matchMedia('(hover:none)').matches)document.querySelectorAll('.serv a').forEach(e=>s.observe(e));})();
(()=>{const b=document.querySelector('.barra'),f=()=>b.classList.toggle('fora',scrollY<innerHeight*.55);addEventListener('scroll',f,{passive:true});f()})();
