/* hue: a casinha-calendário. Medidas em unidades de cena: L comprimento, D fundo, H parede, RY cumeeira. */
const $=q=>document.querySelector(q),calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,espera=t=>new Promise(r=>setTimeout(r,t)),rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a),PI=Math.PI;
const mob=()=>innerWidth<=760,L=1.5,D=1.1,H=.55,RY=1.1,R2=Math.SQRT1_2,ESC='#1B0D0B',VERM='#F2101F',AZUL='#0A7CC4',CREME='#F1E8D8',PREGO=.003;
const MARCA='M57 70H163V293H178C204 252 248 232 300 232C398 232 461 300 461 395V659H354V410C354 355 321 322 268 322C208 322 163 360 163 432V659H57ZM564 241H670V497C670 548 704 577 757 577C818 577 862 540 862 465V241H968V659H864V604H850C824 642 782 665 727 665C628 665 564 598 564 500ZM1476 480H1172C1178 540 1221 577 1282 577C1326 577 1356 556 1376 516L1463 561C1426 630 1362 671 1278 671C1152 671 1064 582 1064 451C1064 320 1150 228 1274 228C1398 228 1476 316 1476 440ZM1174 402H1369C1364 352 1328 322 1274 322C1221 322 1186 351 1174 402Z';
$('#marca').setAttribute('d',MARCA);

/* ================= som, tudo sintetizado ================= */
let ac,sai,mudo=false,ruido;
function AC(){if(ac)return;try{ac=new(window.AudioContext||webkitAudioContext)()}catch(e){return}
 sai=ac.createGain();sai.gain.value=.8;const c=ac.createDynamicsCompressor();sai.connect(c).connect(ac.destination);
 ruido=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=ruido.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
const G=(v,ate=sai)=>{const g=ac.createGain();g.gain.value=v;g.connect(ate);return g};
function sopro(f0,f1,dur,v,q=1,tipo='bandpass',at=.01,ate=sai,quando=0){if(!ac||mudo)return;const t=ac.currentTime+quando,s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=G(0,ate);s.buffer=ruido;b.type=tipo;b.Q.value=q;b.frequency.setValueAtTime(f0,t);b.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+at);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(b).connect(g);s.start(t,rnd(1.2));s.stop(t+dur+.05)}
function tom(f0,f1,dur,v,tipo='sine',ate=sai,quando=0){if(!ac||mudo)return;const t=ac.currentTime+quando,o=ac.createOscillator(),g=G(0,ate);o.type=tipo;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);o.start(t);o.stop(t+dur+.05)}
const som={
 folha:()=>{sopro(900,3800,.26,.2,.8);sopro(2600,5200,.16,.07,1.4,'bandpass',.05)},
 pouso:(f=1)=>{sopro(1900,420,.09,.38*f,.7);tom(190,90,.07,.16*f)},
 bate:q=>{tom(rnd(228,246),120,.11,.75,'sine',sai,q);sopro(900,260,.05,.6,.9,'bandpass',.001,sai,q)},
 porta:()=>{tom(150,62,.22,.9);sopro(700,120,.2,.7,.6,'lowpass')},
 range:()=>{for(let i=0;i<9;i++)tom(rnd(380,460)+i*16,rnd(360,420)+i*15,.045,.05,'sawtooth',sai,i*.045)},
 tampa:()=>{sopro(500,2400,.22,.2,.8);tom(210,130,.09,.2)},
 pingo:(v=1)=>{tom(rnd(620,820),rnd(1500,1900),.07,.13*v);sopro(4200,2500,.03,.05*v)},
 balde:()=>{const f=rnd(900,1020);tom(f,f*.98,.35,.16);tom(f*2.71,f*2.7,.2,.06);tom(500,1400,.06,.07)},
 agua:()=>{sopro(700,2600,.35,.8,.4,'lowpass',.05);sopro(3000,900,.9,.3,.5,'bandpass',.08);for(let i=0;i<14;i++)tom(rnd(500,1100),rnd(1200,2200),.06,.05,'sine',sai,.25+rnd(.9))},
 trovao:()=>{sopro(160,40,2.6,1.6,.4,'lowpass',.05);sopro(420,70,.7,.8,.4,'lowpass',.01)},
 clique:()=>{sopro(3200,2100,.025,.28,1.5);tom(1500,900,.02,.08)},
 lagartixa:()=>{for(let i=0;i<5;i++)tom(2300,1500,.03,.09,'triangle',sai,i*.085)},
 quique:(v)=>{tom(230,95,.12,.5*v);sopro(600,200,.06,.3*v)},
 vai:()=>sopro(300,1500,.3,.12,.7),
 ventinho:()=>sopro(260,640,1.1,.1,.6,'bandpass',.4)};
/* voz de quem mora dentro: serrote com formantes, atrás de uma porta */
function voz(txt,aberta){if(!ac||mudo)return;const sil=Math.min(16,Math.max(3,Math.round(txt.length/3.1))),lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=aberta?3400:720;lp.Q.value=.8;lp.connect(G(aberta?.55:.95));
 let t=ac.currentTime+.03;const o=ac.createOscillator();o.type='sawtooth';const g=ac.createGain();g.gain.value=0;const VG=[[700,1200],[400,2100],[300,2500],[480,900],[330,750]],f1=ac.createBiquadFilter(),f2=ac.createBiquadFilter();for(const f of[f1,f2]){f.type='bandpass';f.Q.value=6;o.connect(f);f.connect(g)}g.connect(lp);
 for(let i=0;i<sil;i++){const d=rnd(.075,.125),v=VG[Math.random()*5|0],p=250+Math.sin(i*1.7)*42+(i>sil-3?(txt.endsWith('?')?90:-45):0);o.frequency.setTargetAtTime(p,t,.018);f1.frequency.setTargetAtTime(v[0],t,.014);f2.frequency.setTargetAtTime(v[1],t,.014);g.gain.setTargetAtTime(1.5,t,.01);g.gain.setTargetAtTime(.02,t+d*.7,.012);t+=d}
 o.start();g.gain.setTargetAtTime(0,t,.02);o.stop(t+.2)}
const MET={moeda:[[4100,6700,9100],.42,.17],chave:[[2900,4700,7300],.22,.15],clipe:[[5200,8300],.07,.09]};
function toque(tipo,v,abafa){if(!ac||mudo)return;let o=sai;if(abafa){o=ac.createBiquadFilter();o.type='lowpass';o.frequency.value=1500;o.connect(G(1.7));tom(rnd(170,210),110,.07,.4*v)}
 if(MET[tipo]){const[f,d,g]=MET[tipo],k=rnd(.96,1.04);f.forEach((x,i)=>tom(x*k,x*k*.995,d/(1+i*.6),g*v/(1+i),'sine',o));sopro(5000,2500,.02,.2*v,1,'bandpass',.001,o)}
 else if(tipo==='borracha')tom(150,80,.09,.6*v,'sine',o);
 else if(tipo==='bala'){sopro(6000,3200,.05,.3*v,1,'bandpass',.001,o);tom(900,600,.03,.2*v,'triangle',o)}
 else sopro(2400,900,.05,.3*v,.7,'bandpass',.001,o)}

/* ================= palco ================= */
const cv=$('#cv'),rdr=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'});
rdr.shadowMap.enabled=true;rdr.shadowMap.type=T.PCFShadowMap;rdr.toneMapping=T.NeutralToneMapping;rdr.toneMappingExposure=1;
const cena=new T.Scene,cam=new T.PerspectiveCamera(25,1,.5,60),giro=new T.Group,casa=new T.Group;cena.add(giro);giro.add(casa);
const sol=new T.SpotLight('#ffe9c8',3.6,0,.42,.05,0),ceu=new T.HemisphereLight('#fff6ea','#b98',1.15);sol.castShadow=true;sol.shadow.mapSize.setScalar(mob()?2048:3072);sol.shadow.camera.near=6;sol.shadow.camera.far=24;sol.shadow.bias=-.0004;sol.shadow.normalBias=.012;sol.shadow.radius=1.6;
cena.add(sol,sol.target,ceu);sol.target.position.set(0,.5,0);
/* reflexo: uma sala simples, para as argolas e a água */
{const s=new T.Scene,b=(c,i,p,e)=>{const m=new T.Mesh(new T.BoxGeometry(...e),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i)}));m.position.set(...p);s.add(m)};const f=new T.Mesh(new T.BoxGeometry(20,20,20),new T.MeshBasicMaterial({color:'#6b625a',side:T.BackSide}));s.add(f);b('#fff2dc',7,[-5,7,5],[3,3,.3]);b('#fff',4,[6,5,-3],[.3,6,5]);b('#ffd9a8',2,[0,9,0],[7,.3,7]);
 const p=new T.PMREMGenerator(rdr);cena.environment=p.fromScene(s,.03).texture;cena.environmentIntensity=.12;p.dispose()}

/* papel: grão fino e sombra encostada no beiral, calculados na superfície */
const CHAO='vP',tempo={value:0};
function papel(m,{grao=.05,beiral=0,esc=230}={}){m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vP;float hh(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z);}')
 .replace('#include <color_fragment>',`#include <color_fragment>\nfloat gr=vn(vP*${esc}.)*.6+vn(vP*${esc/3|0}.)*.4;diffuseColor.rgb*=1.+(gr-.5)*${(grao*2).toFixed(3)};`+(beiral?`float be=${RY.toFixed(2)}-abs(vP.z)-vP.y;diffuseColor.rgb*=mix(vec3(.86,.66,.58),vec3(1),smoothstep(-.03,.13,be));diffuseColor.rgb*=mix(.86,1.,smoothstep(0.,.07,vP.y));`:''))};m.customProgramCacheKey=()=>'p'+grao+beiral+esc;return m}
const MS=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.82,metalness:0,...o}),MP=(c,o={},p)=>papel(MS(c,o),p);
const matCreme=MP(CREME,{},{beiral:1,grao:.055}),matCremeL=MP(CREME),matVerm=MP(VERM,{roughness:.72}),matAzul=MP(AZUL,{roughness:.6}),matEsc=MS('#140807'),matBranco=MP('#F7F2E8');
const Me=(g,m,pai,p,sombra=3)=>{const o=new T.Mesh(g,m);if(p)o.position.set(...p);o.castShadow=!!(sombra&1);o.receiveShadow=!!(sombra&2);pai&&pai.add(o);return o};
const ext=(sh,d,b=0,seg=10)=>new T.ExtrudeGeometry(sh,{depth:d-2*b,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelOffset:-b,bevelSegments:2,curveSegments:seg}).translate(0,0,b);
const arco=(w,h,C=T.Shape)=>{const s=new C,r=w/2;s.moveTo(-r,0);s.lineTo(r,0);s.lineTo(r,h-r);s.absarc(0,h-r,r,0,PI,false);s.lineTo(-r,0);return s};
const ret=(x0,y0,x1,y1,r,C=T.Shape)=>{const s=new C;s.moveTo(x0+r,y0);s.lineTo(x1-r,y0);s.absarc(x1-r,y0+r,r,-PI/2,0);s.lineTo(x1,y1-r);s.absarc(x1-r,y1-r,r,0,PI/2);s.lineTo(x0+r,y1);s.absarc(x0+r,y1-r,r,PI/2,PI);s.lineTo(x0,y0+r);s.absarc(x0+r,y0+r,r,PI,PI*1.5);return s};

/* fundo infinito com a cor do mês, que se espalha a partir da casa */
const fundo={a:{value:new T.Color('#EF4423')},b:{value:new T.Color('#EF4423')},r:{value:99}};
const matFundo=MS('#fff',{roughness:.95});matFundo.envMapIntensity=.3;
matFundo.onBeforeCompile=s=>{Object.assign(s.uniforms,{uA:fundo.a,uB:fundo.b,uR:fundo.r});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;uniform vec3 uA,uB;uniform float uR;').replace('#include <color_fragment>',`float di=length(vW.xz)+max(0.,vW.y);diffuseColor.rgb=mix(uA,uB,smoothstep(uR-.015,uR,di));`)};
{const p=[],rr=.16,z0=-1.64;for(let z=9;z>z0;z-=1.2)p.push([z,0]);for(let i=0;i<=14;i++){const a=i/14*PI/2;p.push([z0-Math.sin(a)*rr,rr-Math.cos(a)*rr])}for(let y=1.2;y<12;y+=2)p.push([z0-rr,y]);
 const g=new T.BufferGeometry,v=[],ix=[];p.forEach(([z,y],i)=>{v.push(-14,y,z,14,y,z);if(i){const k=i*2;ix.push(k-2,k-1,k,k-1,k+1,k)}});g.setAttribute('position',new T.BufferAttribute(new Float32Array(v),3));g.setIndex(ix);g.computeVertexNormals();Me(g,matFundo,cena,0,2)}
/* sombra de contato sob a casa */
{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.filter='blur(13px)';x.fillStyle='#000';x.fillRect(46,46,164,164);const t=new T.CanvasTexture(c),m=Me(new T.PlaneGeometry(L*1.56,D*1.56),new T.MeshBasicMaterial({map:t,color:'#1b0d0b',transparent:true,opacity:.55,depthWrite:false}),giro,[0,.002,0],0);m.rotation.x=-PI/2;m.renderOrder=1}

/* letras gigantes na parede */
const letras=[0,1].map(i=>{const c=document.createElement('canvas');c.width=2048;c.height=720;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const u={value:99},v={value:i};const m=MS('#fff',{map:t,transparent:true,roughness:.95,depthWrite:false});m.envMapIntensity=.3;m.onBeforeCompile=s=>{s.uniforms.uR=u;s.uniforms.uV=v;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;uniform float uR,uV;').replace('#include <color_fragment>','float di=length(vW.xz)+max(0.,vW.y);if(uV>.5?di>uR:di<uR)discard;')};
 const o=Me(new T.PlaneGeometry(1,720/2048),m,cena,[0,1.3,-1.785],2);o.userData={c,t,u,v};return o});
let letraAt=0;
function escreve(txt,cor){letraAt^=1;const n=letras[letraAt],a=letras[letraAt^1],{c,t}=n.userData,x=c.getContext('2d');x.clearRect(0,0,2048,720);x.fillStyle=cor;
 if(txt==='hue'){x.save();x.translate(1024,398);x.scale(1.02,1.02);x.translate(-767,-370);x.fill(new Path2D(MARCA));x.restore();n.userData.lar=.8}
 else{x.font='700 400px Space';x.textAlign='center';x.textBaseline='alphabetic';let w=x.measureText(txt).width;const f=Math.min(560,400*1960/w);x.font=`700 ${f}px Space`;x.letterSpacing=-f*.045+'px';x.fillText(txt,1024-f*.02,540)}
 t.needsUpdate=true;n.userData.v.value=1;a.userData.v.value=0;n.renderOrder=3;a.renderOrder=2}

/* gobo: a sombra da janela, projetada pela luz e diferente em cada mês */
const alvoG=new T.WebGLRenderTarget(mob()?512:1024,mob()?512:1024,{depthBuffer:false}),gobo={uA:{value:0},uB:{value:0},uM:{value:1},uT:tempo,uF:{value:1},uV:{value:0},uL:{value:.34}};
const camG=new T.OrthographicCamera(-1,1,1,-1,0,1),cenaG=new T.Scene;
cenaG.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:gobo,depthTest:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`
varying vec2 v;uniform int uA,uB;uniform float uM,uT,uF,uV,uL;
float h1(float n){return fract(sin(n*91.7)*43758.5);}float h2(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
mat2 rt(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float cx(vec2 p,vec2 b,float s){vec2 d=abs(p)-b;return smoothstep(s,-s,max(d.x,d.y));}
float jan(vec2 p,float n,float m,vec2 c,float bar,float s){vec2 t=vec2(n,m)*c*.5;vec2 q=mod(p+t,c)-c*.5;return cx(q,(c-bar)*.5,s)*cx(p,t,s);}
float folha(vec2 p,float w,float l){p.y/=l;p.x/=w;float r=abs(p.x)-(1.-p.y*p.y)*.5;return smoothstep(.12,-.12,r)*step(abs(p.y),1.);}
float ramo(vec2 o,vec2 p,float a,float esc,float ve){float r=0.;vec2 q=rt(a+sin(uT*.8*ve+o.x)*.06*ve)*(p-o)/esc;float yy=q.y+q.x*q.x*.12;r=smoothstep(.05,.0,abs(yy))*step(0.,q.x)*step(q.x,3.3);
 for(int i=0;i<9;i++){float f=float(i),sd=mod(f,2.)*2.-1.;vec2 c=vec2(.25+f*.36,-pow(.25+f*.36,2.)*.12);vec2 d=rt(sd*(.95+.13*sin(uT*1.7*ve+f*1.3)*ve)+.1*sin(uT*2.3*ve+f))*(q-c);d.y-=.62*sd*-1.*-1.;d.y*=1.;r=max(r,folha(d,.34,.62));}return r;}
float caus(vec2 p){p*=1.5;vec2 i=p;float c=1.;for(int n=0;n<4;n++){float t=uT*.8*(1.-3.5/float(n+1));i=p+vec2(cos(t-i.x)+sin(t+i.y),sin(t-i.y)+cos(t+i.x));c+=1./length(vec2(p.x/(sin(i.x+t)/.012),p.y/(cos(i.y+t)/.012)));}c/=4.;c=1.17-pow(c,1.4);return clamp(pow(abs(c),8.),0.,1.);}
float chuva(vec2 p,float n){float r=0.;for(int k=0;k<2;k++){float fk=float(k);vec2 g=vec2(.34-.1*fk,.5);p+=fk*3.7;float c=floor(p.x/g.x),s=h1(c+fk*31.);float y=p.y+uT*(.12+.5*s*s)*(.3+n)+s*9.;float r2=floor(y/1.5);float ex=(fract(p.x/g.x)-.5)*g.x+sin(p.y*6.+s*20.)*.025;float yy=mod(y,1.5)-.4;float on=step(1.-n,h2(vec2(c,r2)));
 float got=length(vec2(ex*1.15,yy));r+=on*(smoothstep(.085,.055,got)*(.35+1.1*smoothstep(-.01,-.05,yy+got*.2)));r+=on*smoothstep(.022,.0,abs(ex))*smoothstep(0.,.1,yy)*smoothstep(1.,.2,yy)*.5;}return r;}
float pad(int i,vec2 p){vec2 q=rt(.1)*p;
 if(i==0){float w=jan(q+vec2(.2,.1),2.,2.,vec2(2.35,2.1),.2,.035);return w*(1.-.92*ramo(vec2(3.5,1.7),p,-2.75,.95,.6));}
 if(i==1)return jan(rt(.16)*p+vec2(.1,-.1),4.,2.,vec2(1.1,2.5),.13,.012);
 if(i==2){vec2 c=rt(-.12)*p;return smoothstep(1.98,1.93,length(c))*(1.-smoothstep(.07,.05,abs(c.x))*.95)*(1.-smoothstep(.07,.05,abs(c.y-.1))*.95);}
 if(i==3)return smoothstep(-.12,.05,abs(fract(q.y*2.3+.03*sin(uT*.5))-.5)-.17)*cx(q,vec2(2.7,2.35),.05);
 if(i==4)return .35+.95*caus(p);
 if(i==5)return 1.-.9*max(ramo(vec2(3.1,2.3),p,-2.55,1.15,2.2),ramo(vec2(-3.1,2.5),p,-.62,1.05,2.));
 if(i==6)return jan(q,2.,2.,vec2(2.3,2.2),.16,.09)*(.8+.4*chuva(p,.25));
 if(i==7)return jan(q,3.,2.,vec2(1.55,2.2),.14,.14)*(.62+.6*chuva(p*1.1,.55));
 if(i==8)return .5+uV*jan(rt(-.2)*p,3.,3.,vec2(1.4,1.5),.17,.01);
 if(i==9)return jan(q,1.,2.,vec2(4.4,2.2),.18,.1)*(.55+.75*chuva(p*1.25,.85));
 if(i==10)return jan(rt(.2)*p+vec2(.3,0),2.,1.,vec2(2.,3.6),.16,.02)*(1.-.9*ramo(vec2(-3.4,1.9),p,-.5,1.,1.3));
 if(i==11){float d=length(p-vec2(.2,.1));return smoothstep(2.02,1.96,d);}
 return jan(rt(.06)*p,4.,3.,vec2(1.05,1.25),.13,.02);}
void main(){vec2 p=(v-.5)*10.;float g=mix(pad(uA,p),pad(uB,p),uM)*uF;g=max(g,0.);vec3 s=vec3(uL*.82,uL*.92,uL*1.16);gl_FragColor=vec4(mix(s,vec3(1.),g),1.);}`})));
sol.map=alvoG.texture;

/* ================= a casinha ================= */
const deita=g=>g.rotateY(-PI/2);
const oitao=(porta)=>{const s=new T.Shape;s.moveTo(-D/2,0);s.lineTo(D/2,0);s.lineTo(D/2,H);s.lineTo(0,RY);s.lineTo(-D/2,H);s.lineTo(-D/2,0);if(porta)s.holes.push(arco(.38,.6,T.Path));return s};
function casca(pai,mt,porta=1){const e=.032;Me(deita(ext(oitao(porta),e,0,24)).translate(-L/2+e,0,0),mt,pai);Me(deita(ext(oitao(0),e)).translate(L/2,0,0),mt,pai);
 for(const z of[1,-1])Me(new T.BoxGeometry(L-e*2,H,e).translate(0,H/2,z*(D/2-e/2)),mt,pai);Me(new T.BoxGeometry(L-.05,.02,D-.05).translate(0,.012,0),mt,pai)}
casca(casa,matCreme);
/* água da frente: origem na cumeeira, y sobe, z sai da superfície */
const aba=(ang=0)=>{const g=new T.Group;g.position.set(0,RY,0);g.rotation.set(0,ang,0);const i=new T.Group;i.rotation.x=-PI/4;g.add(i);return[g,i]};
const [gf,abaF]=aba(),[gt,abaT]=aba(PI);casa.add(gf,gt);
const LS=.9,LP=L+.07,pasLaje=.776;
{const s=ret(-L/2+.003,-pasLaje,L/2-.003,-.004,.01);s.holes.push(ret(-L/2+.09,-pasLaje+.075,L/2-.09,-.13,.05,T.Path));Me(ext(s,.022,.002),matCremeL,abaF);Me(ext(ret(-L/2+.003,-pasLaje,L/2-.003,-.004,.01),.022,.002),matCremeL,abaT)}
const folhaForma=(l,r=.1,lp=LP)=>{const s=new T.Shape,w=lp/2;s.moveTo(-w,-.03);s.lineTo(-w,-l+r);s.absarc(-w+r,-l+r,r,PI,PI*1.5);s.lineTo(w-r,-l);s.absarc(w-r,-l+r,r,PI*1.5,PI*2);s.lineTo(w,-.03);return s};
const C={y:RY+.06,z:0},RA=.183;
/* placa da frente (tampa) gira em torno do centro das argolas */
const tampa=new T.Group;tampa.position.set(0,C.y,0);casa.add(tampa);{const i=new T.Group;i.position.y=RY-C.y;i.rotation.x=-PI/4;tampa.add(i);Me(ext(folhaForma(LS),.02,.003),matVerm,i,[0,0,.024])}
Me(ext(folhaForma(LS),.02,.003),matVerm,abaT,[0,0,.024]);
/* o recado do verso, igual ao da peça */
{const c=document.createElement('canvas');c.width=1024;c.height=590;const x=c.getContext('2d');x.fillStyle=ESC;x.textAlign='center';x.font='500 46px Space';window.verso=()=>{x.font='500 46px Space';['Hey!','Thank you for choosing me','as your 2027 calendar :)'].forEach((t,i)=>x.fillText(t,512,420+i*56));tx.needsUpdate=true};const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;const m=Me(new T.PlaneGeometry(LP,LS),MS('#fff',{map:tx,transparent:true,depthWrite:false}),abaT,[0,-LS/2,.0452],2);window.recado=m}
/* argolas */
const matArg=new T.MeshPhysicalMaterial({color:'#f3e4dc',roughness:.22,transparent:true,opacity:.84,clearcoat:.6,envMapIntensity:5,emissive:'#a08478',emissiveIntensity:.22});
const argX=[-.5,-.3,-.1,.1,.3,.5];for(const x of argX){const m=Me(new T.TorusGeometry(RA,.021,16,56).rotateY(PI/2),matArg,casa,[x,C.y,0]);m.rotation.y=.1;m.renderOrder=5}
/* porta azul */
const porta=new T.Group;porta.position.set(-L/2-.002,.004,-.185);casa.add(porta);const folhaPorta=Me(deita(ext(arco(.37,.59),.026,.003,24)).translate(.02,0,.185),matAzul,porta);
/* placa pendurada depois da visita */
const placa=new T.Group;placa.position.set(-.012,.46,.185);placa.visible=false;porta.add(placa);let txPlaca;
{const c=document.createElement('canvas');c.width=400;c.height=240;txPlaca=new T.CanvasTexture(c);txPlaca.colorSpace=T.SRGBColorSpace;txPlaca.anisotropy=8;const g=new T.Group;placa.add(g);const b=Me(new T.BoxGeometry(.008,.15,.25),matBranco,g,[-.006,-.16,0]);const f=Me(new T.PlaneGeometry(.25,.15),MS('#fff',{map:txPlaca}),g,[-.0106,-.16,0],2);f.rotation.y=-PI/2;for(const s of[1,-1]){const h=Me(new T.CylinderGeometry(.003,.003,.125),matEsc,g,[-.006,-.043,s*.052]);h.rotation.x=-s*.98}Me(new T.SphereGeometry(.011,12,8),matEsc,placa,[-.005,0,0])}
const luzD=new T.PointLight('#ffc36a',0,1.6,1.4);luzD.position.set(-.35,.42,.1);casa.add(luzD);

/* ================= folhas do calendário ================= */
const NM=['January','February','March','April','May','June','July','August','September','October','November','December'],NF=14,PF=.0088,EF=.0062,RS=.1;
const LX=mob()?1024:1536,LY=Math.round(LX*LS/LP);
function pinta(k){const c=document.createElement('canvas');c.width=LX;c.height=LY;const x=c.getContext('2d'),e=LX/1536;x.scale(e,e);x.fillStyle='#fff';x.fillRect(0,0,1536,900);x.fillStyle=VERM;x.fillRect(0,0,1536,900);
 for(const a of argX){x.fillStyle='#4a0408';x.beginPath();x.arc((a/LP+.5)*1536,102,25,0,7);x.fill()}
 x.fillStyle=ESC;if(k===0){x.font='700 330px Space';x.letterSpacing='-16px';x.textAlign='center';x.fillText('2027',768,690);x.letterSpacing='0px'}
 else if(k<13){const m=k-1;x.textAlign='left';let f=150;x.font=`700 ${f}px Space`;x.letterSpacing='-5px';const w=x.measureText(NM[m]).width;if(w>520){f*=520/w;x.font=`700 ${f}px Space`}x.fillText(NM[m],74,806);x.letterSpacing='0px';
  const x0=690,dx=128,y0=246,dy=101;x.textAlign='center';x.font='500 40px Space';['M','T','W','T','F','S','S'].forEach((d,i)=>x.fillText(d,x0+i*dx,y0));
  const p=(new Date(2027,m,1).getDay()+6)%7,n=new Date(2027,m+1,0).getDate();x.font='700 62px Space';for(let d=1;d<=n;d++){const i=p+d-1,cx=x0+i%7*dx,cy=y0+88+(i/7|0)*dy;if(m===3&&d>12&&d<16||m===11&&d===31){x.fillStyle=ESC;x.beginPath();x.arc(cx,cy-21,48,0,7);x.fill();x.fillStyle='#FF3A34'}x.fillText(d,cx,cy);x.fillStyle=ESC}}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
/* malha: tampo, fundo e borda, com os cantos de baixo redondos */
const LIN=[];for(let i=0;i<=12;i++)LIN.push(.03+(LS-RS-.03)*i/12);for(const a of[.3,.55,.75,.9,1])LIN.push(LS-RS+RS*Math.sin(a*PI/2));const COL=9,NL=LIN.length;
const larg=s=>s<=LS-RS?LP/2:LP/2-RS+Math.sqrt(Math.max(0,RS*RS-(s-LS+RS)**2));
const ixF=[];{const at=(f,i,j)=>f*NL*COL+i*COL+j;for(let i=0;i<NL-1;i++)for(let j=0;j<COL-1;j++){ixF.push(at(0,i,j),at(0,i+1,j),at(0,i,j+1),at(0,i,j+1),at(0,i+1,j),at(0,i+1,j+1));ixF.push(at(1,i,j),at(1,i,j+1),at(1,i+1,j),at(1,i,j+1),at(1,i+1,j+1),at(1,i+1,j))}
 /* borda com vértices próprios */}
const BORDA=[];for(let i=0;i<NL;i++)BORDA.push([i,0]);for(let j=1;j<COL;j++)BORDA.push([NL-1,j]);for(let i=NL-2;i>=0;i--)BORDA.push([i,COL-1]);
{const b=2*NL*COL;for(let k=0;k<BORDA.length-1;k++){const a=b+k*2;ixF.push(a,a+1,a+2,a+1,a+3,a+2)}}
const NV=2*NL*COL+BORDA.length*2,TMIN=-PI/4,TMAX=PI*1.25;
class Folha{constructor(k){this.k=k;this.lado=0;this.th=TMIN;this.w=0;this.b=[0,0];this.vb=[0,0];this.alvo=null;this.quer=0;this.ativa=false;
 const g=this.g=new T.BufferGeometry,uv=new Float32Array(NV*2);this.p=new Float32Array(NV*3);g.setAttribute('position',new T.BufferAttribute(this.p,3).setUsage(T.DynamicDrawUsage));
 for(let f=0;f<2;f++)for(let i=0;i<NL;i++)for(let j=0;j<COL;j++){const q=(f*NL*COL+i*COL+j)*2,x=(j/(COL-1)*2-1)*larg(LIN[i]);uv[q]=f?.02:x/LP+.5;uv[q+1]=f?.02:1-LIN[i]/LS}for(let q=2*NL*COL*2;q<uv.length;q++)uv[q]=.02;
 g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setIndex(ixF);this.m=Me(g,papelF(pinta(k)),casa);this.m.frustumCulled=false;this.sujo=true}
 molda(lid){/* perfil da folha no plano zy, com curvatura diferente em cada lado */
  const hF=.0465+(NF-1-this.k)*PF,hT=.0465+this.k*PF,v=.1,p=cl((this.th-TMIN)/(TMAX-TMIN));
  const zf=v*R2+hF*R2,yf=RY-C.y-v*R2+hF*R2,zt=-(v*R2+hT*R2),yt=RY-C.y-v*R2+hT*R2;
  const ra=mix(Math.hypot(zf,yf),Math.hypot(zt,yt),p),fa=mix(Math.atan2(yf,zf),Math.atan2(yt,zt)+PI*2,p)+(this.lado||p>.01?0:lid),th=this.th+(p>.01?0:lid);
  const P=this.p,MNL=NL*COL,cx=[],cy=[],dd=[];
  for(let j=0;j<COL;j++){const u=j/(COL-1),b=mix(this.b[0],this.b[1],u);let z=ra*Math.cos(fa)-Math.cos(th)*(v-.03),y=C.y+ra*Math.sin(fa)-Math.sin(th)*(v-.03),s0=.03;
   for(let i=0;i<NL;i++){const s=LIN[i],k=(s+s0)/2,t=cl((k-.1)/(LS-.1)),d=lid&&p<.01?th:cl(th+b*t*(1.6-.6*t),TMIN,TMAX);z+=Math.cos(d)*(s-s0);y+=Math.sin(d)*(s-s0);s0=s;const x=(u*2-1)*larg(s),q=(i*COL+j)*3,nz=-Math.sin(d)*EF,ny=Math.cos(d)*EF;P[q]=x;P[q+1]=y+ny;P[q+2]=z+nz;const r=q+MNL*3;P[r]=x;P[r+1]=y;P[r+2]=z}}
  BORDA.forEach(([i,j],k)=>{const a=(i*COL+j)*3,b=a+MNL*3,q=(2*MNL+k*2)*3;for(let n=0;n<3;n++){P[q+n]=P[a+n];P[q+3+n]=P[b+n]}});
  this.g.attributes.position.needsUpdate=true;this.g.computeVertexNormals()}
 passo(dt,vento){if(!this.ativa&&!vento)return false;
  const bm=(this.b[0]+this.b[1])/2;let acc=-10*Math.cos(this.th+bm*.45);
  if(this.roteiro){const r=this.roteiro;r.t+=dt;const u=cl(r.t/r.d);const e=u*u*(3-2*u);this.alvo=r.a+(r.z-r.a)*e;this.pega=r.x;if(u>=1){this.roteiro=null;this.alvo=null;this.quer=r.q}}
  if(this.alvo!=null)acc+=190*(cl(this.alvo-.35*Math.sign(this.alvo-this.th)*Math.min(1,Math.abs(this.alvo-this.th)*3),TMIN,TMAX)-this.th)-17*this.w;else acc+=(this.quer?7:-7);
  this.w+=acc*dt;this.w*=Math.exp(-1.5*dt);this.th+=this.w*dt;
  if(this.th<TMIN){this.th=TMIN;if(this.w<-1.5)som.pouso(.35);this.w*=-.1}if(this.th>TMAX){this.th=TMAX;if(this.w>1.5)som.pouso(.5);this.w*=-.1}
  const lado=this.pega??.5;for(let n=0;n<2;n++){let b0=-.32*Math.cos(this.th)*cl((this.th-TMIN)*3)*cl((TMAX-this.th)*3)-this.w*.11;if(this.alvo!=null)b0+=cl(this.alvo-this.th,-1.7,1.7)*(1-.62*Math.abs(n-lado));if(vento)b0+=vento*(.5+.5*Math.sin(tempo.value*9+n*1.1+Math.sin(tempo.value*3.1)*2));
   const a0=this.b[n];this.vb[n]+=((b0-this.b[n])*250-15*this.vb[n])*dt;this.b[n]+=this.vb[n]*dt;const pt=this.th+this.b[n];
   if(pt>TMAX&&this.th>2.5){if(this.vb[n]>3)som.pouso(.55);this.b[n]=TMAX-this.th;this.vb[n]*=-.12}if(pt<TMIN){if(this.vb[n]<-3)som.pouso(.4);this.b[n]=TMIN-this.th;this.vb[n]*=-.12}}
  if(this.alvo==null&&!vento&&Math.abs(this.w)<.05&&(this.th===TMIN||this.th===TMAX||this.th-TMIN<.004||TMAX-this.th<.004)&&Math.abs(this.b[0])+Math.abs(this.b[1])<.02&&Math.abs(this.vb[0])<.2){this.ativa=false;this.th=this.quer?TMAX:TMIN;this.b=[0,0];this.vb=[0,0];this.w=0}
  this.sujo=true;return true}}
const papelF=t=>MP('#fff',{map:t,roughness:.7,side:T.FrontSide},{grao:.045,esc:210});
let folhas=[];
const viradas=()=>folhas.reduce((s,f)=>s+(f.k<13&&(f.ativa?f.th>PI/2:f.quer)?1:0),0);

/* ================= tapete do dia 31: o último papel desenrola pelo telhado, parede e mesa ================= */
const TAP={on:false,S:0,v:0,max:mob()?2.95:2.5,N:150};{const Rb=.09,zE=.66,hR=.052;
 /* caminho: descida, curva, parede, curva, mesa */
 const n=[R2,R2],p0=[hR*R2,RY+hR*R2],a1=.905;const seg=[];let z=p0[0],y=p0[1];const pt=(l,d)=>{seg.push({l,d,z,y})};
 pt(a1,-PI/4);z+=a1*R2;y-=a1*R2;const cr=.07,arcL=cr*PI/4;const s1={l:arcL,arc:1,cz:z-cr*R2,cy:y-cr*R2,r:cr,a0:PI/4,s:-1};seg.push(s1);z=s1.cz+cr;y=s1.cy;const vL=y-Rb-.012;pt(vL,-PI/2);y-=vL;const s2={l:Rb*PI/2,arc:1,cz:z+Rb,cy:y,r:Rb,a0:PI,s:1};seg.push(s2);z+=Rb;y-=Rb;pt(9,0);
 TAP.pt=s=>{for(const g of seg){if(s<=g.l||g.l===9){if(g.arc){const a=g.a0+g.s*s/g.r;return[g.cz+Math.cos(a)*g.r,g.cy+Math.sin(a)*g.r,g.s<0?a-PI/2:a+PI/2]}return[g.z+Math.cos(g.d)*s,g.y+Math.sin(g.d)*s,g.d]}s-=g.l}};
 TAP.corte=[a1,a1+arcL,a1+arcL+vL,a1+arcL+vL+s2.l];
 const N=TAP.N,g=new T.BufferGeometry,v=new Float32Array((N+1)*4*3),ix=[],uv=new Float32Array((N+1)*8);for(let i=0;i<N;i++){const k=i*4,q=k+4;ix.push(k,q,k+1,k+1,q,q+1, k+2,k+3,q+2,k+3,q+3,q+2)}g.setAttribute('position',new T.BufferAttribute(v,3).setUsage(T.DynamicDrawUsage));g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setIndex(ix);TAP.g=g;TAP.v=v;TAP.m=Me(g,MP(VERM,{roughness:.7},{grao:.045,esc:210}),casa);TAP.m.visible=false;TAP.m.frustumCulled=false;
 TAP.molda=()=>{const S=TAP.S,resta=TAP.max-S,ro=Math.sqrt(.022*.022+resta*.0052);for(let i=0;i<=N;i++){const s=i/N*TAP.max;let z,y,d;if(s<=S)[z,y,d]=TAP.pt(s);else{const[a,b,c]=TAP.pt(S);let u=s-S,r=ro,an=-PI/2,passos=Math.max(1,Math.ceil(u/.02));const nz=-Math.sin(c),ny=Math.cos(c);const rr=Math.sqrt(Math.max(.0004,ro*ro-u*.0052));an=c-PI/2+2*(ro-rr)/.0052*1;z=a+nz*ro+Math.cos(an)*rr;y=b+ny*ro+Math.sin(an)*rr;d=an+PI/2}
   const nz=-Math.sin(d)*.007,ny=Math.cos(d)*.007,w=LP/2,q=i*12;v[q]=-w;v[q+1]=y+ny;v[q+2]=z+nz;v[q+3]=w;v[q+4]=y+ny;v[q+5]=z+nz;v[q+6]=-w;v[q+7]=y;v[q+8]=z;v[q+9]=w;v[q+10]=y;v[q+11]=z}
  g.attributes.position.needsUpdate=true;g.computeVertexNormals()}}

/* ================= água: gotas, respingos e ondinhas ================= */
const NG=320,gotas=[],o3=new T.Object3D,v3=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const matAgua=new T.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:`varying vec3 n,q;void main(){vec4 p=vec4(position,1.);vec3 m=normal;
#ifdef USE_INSTANCING
p=instanceMatrix*p;m=mat3(instanceMatrix)*(m/vec3(dot(instanceMatrix[0].xyz,instanceMatrix[0].xyz),dot(instanceMatrix[1].xyz,instanceMatrix[1].xyz),dot(instanceMatrix[2].xyz,instanceMatrix[2].xyz)));
#endif
n=normalMatrix*normalize(m);p=modelViewMatrix*p;q=-p.xyz;gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec3 n,q;void main(){vec3 a=normalize(n),v=normalize(q);float f=pow(1.-max(0.,dot(a,v)),2.2),s=pow(max(0.,dot(a,normalize(vec3(-.45,.75,.75)))),60.),b=smoothstep(.1,.9,dot(a,normalize(vec3(.5,-.8,.35))));vec3 c=mix(vec3(.04,.12,.16),vec3(1.),clamp(b*.9+s*2.,0.,1.));gl_FragColor=vec4(c,clamp(.1+f*.42+b*.42+s,0.,1.));
#include <colorspace_fragment>
}`});
const mGota=new T.InstancedMesh(new T.SphereGeometry(1,12,9),matAgua,NG);mGota.frustumCulled=false;mGota.castShadow=true;mGota.count=0;giro.add(mGota);
const ondas=[];for(let i=0;i<14;i++){const m=Me(new T.RingGeometry(.84,1,40),new T.MeshBasicMaterial({color:'#fff',transparent:true,opacity:0,depthWrite:false}),giro,[0,.006,0],0);m.rotation.x=-PI/2;m.renderOrder=4;ondas.push({m,t:9})}
function onda(x,z,f=1){const o=ondas.reduce((a,b)=>b.t>a.t?b:a);o.t=0;o.f=f;o.m.position.set(x,.006+Math.random()*.002,z)}
const gota=(p,v,r,filha)=>{if(gotas.length<NG)gotas.push({p,v,r,filha,t:0})};
const dentroCasa=(p,m=0)=>Math.abs(p.x)<L/2+m&&Math.abs(p.z)<D/2+m&&p.y<RY+.12-Math.abs(p.z)+m;
function passoAgua(dt){for(let i=gotas.length-1;i>=0;i--){const g=gotas[i];g.t+=dt;g.v.y-=8.5*dt;g.p.addScaledVector(g.v,dt);const bateu=dentroCasa(g.p),chao=g.p.y<.012;if(bateu||chao||g.t>4){if(g.t<4&&!g.filha){if(g.r>.017||g.som)for(let k=0;k<3;k++){const n=bateu?v3(rnd(-.7,.7),rnd(.5,1.7),rnd(-.3,1.3)):v3(rnd(-.7,.7),rnd(.6,1.5),rnd(-.7,.7));gota(g.p.clone().addScaledVector(n,.03),n,g.r*rnd(.25,.45),1)}if(chao&&(g.som||Math.random()<.16))onda(g.p.x,g.p.z,g.r*9);if(g.som)som.pingo(g.som)}gotas.splice(i,1)}}
 gotas.forEach((g,i)=>{o3.position.copy(g.p);const v=g.v.length();o3.quaternion.setFromUnitVectors(v3(0,1,0),g.v.clone().normalize());const e=1+Math.min(1.3,v*.13);o3.scale.set(g.r/Math.sqrt(e),g.r*e,g.r/Math.sqrt(e));o3.updateMatrix();mGota.setMatrixAt(i,o3.matrix)});mGota.count=gotas.length;mGota.instanceMatrix.needsUpdate=true;
 for(const o of ondas)if(o.t<1.1){o.t+=dt;const u=o.t/1.1;o.m.scale.setScalar(.02+o.f*(1-(1-u)**2)*1.1);o.m.material.opacity=.55*(1-u)}else o.m.material.opacity=0}
/* contas d'água paradas no telhado molhado */
const mConta=new T.InstancedMesh(new T.SphereGeometry(1,12,8,0,PI*2,0,PI/2),matAgua,150);mConta.count=150;mConta.visible=false;mConta.frustumCulled=false;abaF.add(mConta);const contas=[];for(let i=0;i<150;i++)contas.push({x:rnd(-LP/2+.05,LP/2-.05),y:-rnd(.17,LS-.05),r:rnd(.005,.019)**1,v:0});let molhado=0;
function passoContas(dt){mConta.visible=molhado>.01;if(!mConta.visible)return;contas.forEach((c,i)=>{if(c.r>.013){c.v=mix(c.v,Math.random()<.02?rnd(.35):c.v,.5);c.y-=c.v*dt;if(c.y<-LS+.02){if(molhado>.5){const q=v3(c.x,RY-LS*R2+.1,LS*R2+.11);gota(q,v3(0,-.1,.05),.02)}c.y=-rnd(.17,.3);c.x=rnd(-LP/2+.05,LP/2-.05)}}o3.position.set(c.x,c.y,.17);o3.rotation.set(PI/2,0,0);o3.scale.set(c.r,c.r*.6,c.r*1.15).multiplyScalar(Math.max(.001,molhado));o3.updateMatrix();mConta.setMatrixAt(i,o3.matrix)});mConta.instanceMatrix.needsUpdate=true}

/* ================= física das coisas ================= */
const V=(x,y,z)=>new T.Vec3(x,y,z),mundoF=new T.World({gravity:V(0,-9.5,0)});mundoF.allowSleep=true;mundoF.defaultContactMaterial.friction=.42;mundoF.defaultContactMaterial.restitution=.28;mundoF.solver.iterations=14;
const FORA=1,DENTRO=2,PF_=4,PD_=8;
const estatico=(sh,g,m,p,q)=>{const b=new T.Body({mass:0,shape:sh,collisionFilterGroup:g,collisionFilterMask:m});b.position.set(...p);if(q)b.quaternion.copy(q);mundoF.addBody(b);return b};
const qE=(x,y,z)=>{const q=new T.Quat;q.setFromEuler(x,y,z);return q};
estatico(new T.Plane,PF_,FORA,[0,0,0],qE(-PI/2,0,0));
for(const s of[1,-1]){estatico(new T.Box(V(L/2,H/2-.01,.025)),PF_,FORA,[0,H/2,s*(D/2-.02)]);estatico(new T.Box(V(.025,.46,D/2-.1)),PF_,FORA,[s*(L/2-.02),.46,0])}
const qT=qE(-PI/4,0,0);qT.setFromAxisAngle(V(1,0,0),-PI/4);const q45=qE(0,0,0);q45.setFromAxisAngle(V(1,0,0),PI/4);
const telF=estatico(new T.Box(V(LP/2,.05,LS/2)),PF_,FORA,[0,RY-.45*R2+.05,.45*R2+.05],q45);const qB=qE(0,0,0);qB.setFromAxisAngle(V(1,0,0),-PI/4);estatico(new T.Box(V(LP/2,.05,LS/2)),PF_,FORA,[0,RY-.45*R2+.05,-.45*R2-.05],qB);
const plano=(p,ax,an)=>{const q=new T.Quat;q.setFromAxisAngle(V(...ax),an);return estatico(new T.Plane,PD_,DENTRO,p,q)};
plano([0,.024,0],[1,0,0],-PI/2);plano([L/2-.034,0,0],[0,1,0],-PI/2);plano([-L/2+.034,0,0],[0,1,0],PI/2);plano([0,0,-D/2+.034],[1,0,0],0);plano([0,0,D/2-.034],[0,1,0],PI);
const qAba=s=>{const q=new T.Quat;q.setFromVectors(V(0,0,1),V(0,-R2,-s*R2));return q};
{const b=estatico(new T.Plane,PD_,DENTRO,[0,RY-.01,0],qAba(-1))}const tetoF=estatico(new T.Plane,PD_,DENTRO,[0,RY-.01,0],qAba(1));
const MINI={x:-.5,z:-.18};estatico(new T.Box(V(.15,.18,.17)),PD_,DENTRO,[MINI.x,.18,MINI.z]);
const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
const metal=(c,r=.3)=>new T.MeshStandardMaterial({color:c,metalness:1,roughness:r,envMapIntensity:10});
const coisas=[];
function coisa(tipo,nome,malha,formas,massa,pos){const b=new T.Body({mass:massa,collisionFilterGroup:FORA,collisionFilterMask:FORA|PF_,linearDamping:.12,angularDamping:.28});formas.forEach(([s,o,q])=>b.addShape(s,o,q));b.allowSleep=true;b.sleepSpeedLimit=.12;b.sleepTimeLimit=.5;const c={tipo,nome,m:malha,b,pos,dentro:false,mesa:false,seg:null,u:0};malha.userData.t='coisa';malha.userData.c=c;malha.visible=false;giro.add(malha);{const px=new T.Mesh(new T.BoxGeometry(...({clipe:[.44,.1,.2],chave:[.62,.1,.3],moeda:[.38,.1,.38],borracha:[.46,.18,.24],bala:[.48,.24,.26],foto:[.48,.08,.54]}[tipo])),new T.MeshBasicMaterial);px.visible=false;malha.add(px)}b.position.set(0,-9,0);
 b.addEventListener('collide',e=>{const v=Math.abs(e.contact.getImpactVelocityAlongNormal()),t=T0*1000;if(v>.35&&t-c.u>55&&c.mesa){c.u=t;toque(tipo,cl(v/3.4,.06,1),c.dentro&&!aberta());if(c.dentro&&e.body.mass===0&&aberta()&&v>1.3&&Math.hypot(b.position.x-MINI.x,b.position.z-MINI.z)<.34&&b.position.y>.3)ai()}});coisas.push(c);return c}
function fazCoisas(){
 {const g=new T.Group,p=[[-.17,.05],[-.17,-.045],[.13,-.045],[.17,-.0],[.13,.05],[-.11,.05],[-.14,.022],[-.11,-.015],[.09,-.015]].map(([x,z],i)=>v3(x,i*.0022,z));const m=Me(new T.TubeGeometry(new T.CatmullRomCurve3(p,false,'catmullrom',.35),90,.0095,10),metal('#5fa9dc',.25),g);coisa('clipe','paper clip',g,[[new T.Box(V(.18,.012,.056)),V(0,0,0)]],.25,[-.72,1.02])}
 {const g=new T.Group,s=new T.Shape;s.absarc(-.17,0,.105,.38,PI*2-.38,false);s.lineTo(.12,-.032);s.lineTo(.12,-.09);s.lineTo(.155,-.09);s.lineTo(.155,-.05);s.lineTo(.185,-.05);s.lineTo(.185,-.105);s.lineTo(.225,-.105);s.lineTo(.225,-.032);s.lineTo(.26,0);s.lineTo(.225,.035);s.lineTo(-.07,.035);const h=new T.Path;h.absarc(-.205,0,.036,0,PI*2);s.holes.push(h);Me(ext(s,.032,.005,20).translate(0,0,-.016).rotateX(-PI/2),metal('#e2b24a',.28),g);coisa('chave','key',g,[[new T.Box(V(.1,.016,.1)),V(-.17,0,0)],[new T.Box(V(.17,.016,.036)),V(.1,0,0)],[new T.Box(V(.05,.016,.035)),V(.17,0,.07)]],.7,[-.12,1.2])}
 {const g=new T.Group,anel=ext((()=>{const s=new T.Shape;s.absarc(0,0,.15,0,PI*2);const h=new T.Path;h.absarc(0,0,.092,0,PI*2);s.holes.push(h);return s})(),.03,.004,36).translate(0,0,-.015).rotateX(-PI/2);Me(anel,metal('#d9d9d6',.26),g);Me(new T.CylinderGeometry(.092,.092,.026,40),metal('#e3b04b',.3),g);const t=tex(256,256,(x)=>{x.fillStyle='#d8a23c';x.fillRect(0,0,256,256);x.fillStyle='#7a5512';x.font='700 150px Space';x.textAlign='center';x.fillText('10',128,182)});for(const s of[1,-1]){const f=Me(new T.CircleGeometry(.09,40),new T.MeshStandardMaterial({map:t,metalness:.75,roughness:.35,envMapIntensity:4}),g,[0,s*.0135,0],2);f.rotation.x=-s*PI/2}
  coisa('moeda','coin',g,[[new T.Cylinder(.15,.15,.03,14),V(0,0,0)]],.6,[.34,1.02])}
 {const g=new T.Group;Me(ext(ret(-.2,-.09,.2,.09,.028),.12,.012,8).translate(0,0,-.06).rotateX(-PI/2),MP('#F6A9B4',{roughness:.9}),g);Me(new T.BoxGeometry(.25,.127,.187),matAzul,g,[.076,0,0]);coisa('borracha','eraser',g,[[new T.Box(V(.2,.063,.093)),V(0,0,0)]],.5,[.8,1.16])}
 {const g=new T.Group,t=tex(256,128,(x)=>{x.fillStyle='#FFD21F';x.fillRect(0,0,256,128);x.fillStyle='#FF5A2B';for(let i=0;i<8;i++)x.fillRect(i*32,0,14,128)}),mt=new T.MeshPhysicalMaterial({map:t,roughness:.3,clearcoat:.8,envMapIntensity:2,side:T.DoubleSide});const c=Me(new T.SphereGeometry(.098,28,18).rotateZ(PI/2),mt,g);c.scale.set(1.22,.9,1);for(const s of[1,-1]){const q=new T.ConeGeometry(.092,.12,18,3,true),p=q.attributes.position;for(let i=0;i<p.count;i++){const a=Math.atan2(p.getZ(i),p.getX(i)),r=1+.24*Math.sin(a*9);p.setX(i,p.getX(i)*r);p.setZ(i,p.getZ(i)*r*.62)}q.computeVertexNormals();const o=Me(q,mt,g,[s*.166,0,0]);o.rotation.z=s*PI/2}
  coisa('bala','candy',g,[[new T.Sphere(.092),V(0,0,0)],[new T.Box(V(.06,.03,.06)),V(.17,0,0)],[new T.Box(V(.06,.03,.06)),V(-.17,0,0)]],.35,[-.5,1.46])}
 {const g=new T.Group,W=.44,Hh=.5;Me(new T.BoxGeometry(W,.009,Hh),matBranco,g);const t=new T.Texture(imagem);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.needsUpdate=true;const f=Me(new T.PlaneGeometry(W-.036,(W-.036)*540/520),MS('#fff',{map:t,roughness:.45}),g,[0,.0052,-.012],2);f.rotation.x=-PI/2;{const v=f.clone();v.position.y=-.0052;v.rotation.x=PI/2;g.add(v)}coisa('foto','photo',g,[[new T.Box(V(W/2,.011,Hh/2)),V(0,0,0)]],.2,[.3,1.5])}}
let imagem;
const guardadas=()=>coisas.filter(c=>c.dentro);
function poe(c,d){if(c.dentro===d)return;c.dentro=d;c.b.collisionFilterGroup=d?DENTRO:FORA;c.b.collisionFilterMask=d?DENTRO|PD_:FORA|PF_;(d?casa:giro).add(c.m);c.b.wakeUp()}
function espalha(){const e=mob()?.66:1;coisas.forEach((c,i)=>{if(c.mesa)return;c.mesa=true;c.some=0;c.m.visible=true;c.m.scale.setScalar(1);poe(c,false);c.b.type=T.Body.DYNAMIC;c.b.position.set(c.pos[0]*e,2.1+i*.42,c.pos[1]);c.b.velocity.set(0,-1,0);c.b.quaternion.setFromEuler(rnd(-.5,.5),rnd(-.6,.6),rnd(-.5,.5));c.b.angularVelocity.set(rnd(-3,3),rnd(-2,2),rnd(-3,3));if(!mundoF.bodies.includes(c.b))mundoF.addBody(c.b);c.b.wakeUp()})}
function varre(){coisas.forEach(c=>{if(c.mesa&&!c.dentro){c.some=.55;c.b.wakeUp();c.b.velocity.set(rnd(-1,1),1.2,rnd(4,6))}})}
let empX=0,empZ=0,empY=0,passoAcum=0;
function passoFisica(dt){passoAcum=Math.min(.05,passoAcum+dt);while(passoAcum>1/120){passoAcum-=1/120;
  for(const c of coisas){if(!c.mesa)continue;const b=c.b;if(c.dentro&&(empX||empZ||empY)){b.wakeUp();b.force.x+=empX*b.mass;b.force.y+=empY*b.mass;b.force.z+=empZ*b.mass}
   if(c.seg){b.wakeUp();const k=16;b.velocity.set((c.seg.x-b.position.x)*k,(c.seg.y-b.position.y)*k,(c.seg.z-b.position.z)*k);b.angularVelocity.scale(.95,b.angularVelocity)}}
  mundoF.step(1/120)}
 for(const c of coisas){if(!c.mesa)continue;const p=c.b.position;if(c.voo){c.voo-=dt;if(c.voo<=0){c.voo=0;c.b.linearDamping=.12;c.b.velocity.x*=.3;c.b.velocity.z*=.3;poe(c,aberta());if(c.dentro)guardou(c);else{c.b.collisionFilterMask=FORA|PF_}}}else if(!c.dentro&&!c.seg&&aberta()&&Math.abs(p.x)<L/2-.05&&Math.abs(p.z)<D/2-.05&&p.y<RY-.05-Math.abs(p.z)){poe(c,true);guardou(c)}
  if(!c.dentro&&!c.seg&&!c.some&&p.y<.5&&p.z>.6){const lx=mob()?.62:.95,fx=p.x>lx?lx-p.x:p.x<-lx?-lx-p.x:0,fz=p.z>1.32?1.32-p.z:0;if(fx||fz){c.b.velocity.x+=fx*.5;c.b.velocity.z+=fz*.5;c.b.velocity.x*=.94;c.b.velocity.z*=.94}}
  if(p.y<-1||p.length()>9){c.mesa=false;c.m.visible=false}
  if(c.some){c.some-=dt;c.m.scale.setScalar(cl(c.some/.3,.001,1));if(c.some<=0){c.some=0;c.mesa=false;c.m.visible=false;mundoF.removeBody(c.b)}}
  c.m.position.copy(p);c.m.quaternion.copy(c.b.quaternion)}
 for(const f of frutas)if(f.on){f.m.position.copy(f.b.position);f.m.quaternion.copy(f.b.quaternion)}}
function joga(c){if(c.dentro){/* sai de dentro */poe(c,false);const p=c.b.position;p.y=Math.max(p.y,1.15);p.z=Math.max(p.z,.2);c.b.velocity.set(rnd(-.4,.4),2.6,2.1);som.vai();return}
 const p=c.b.position,ty=.75,tz=rnd(-.12,.08),tx=rnd(-.15,.45),vy=Math.sqrt(2*9.5*(1.72-p.y)),t=(vy+Math.sqrt(Math.max(0,vy*vy-2*9.5*(ty-p.y))))/9.5;c.b.wakeUp();c.b.velocity.set((tx-p.x)/t,vy,(tz-p.z)/t);c.b.angularVelocity.set(rnd(-5,5),rnd(-3,3),rnd(-5,5));c.b.collisionFilterMask=0;c.b.linearDamping=0;c.voo=t*.94;dicaFoi('guarda');som.vai()}

/* ================= 2028, que mora lá dentro ================= */
const mini=new T.Group,miniC=new T.Group;mini.add(miniC);casa.add(mini);const MK=.3;let toalha,miniTelhado,espuma;
{const g=new T.Group;g.scale.setScalar(MK);miniC.add(g);casca(g,matCremeL,0);Me(deita(ext(arco(.37,.59),.02,.003,16)).translate(-L/2,0,0),matAzul,g);for(const x of[-.45,-.15,.15,.45])Me(new T.TorusGeometry(.165,.03,10,28).rotateY(PI/2),matArg,g,[x,RY+.1,0]);
 miniTelhado=new T.Group;g.add(miniTelhado);for(const a of[0,PI]){const[o,i]=aba(a);miniTelhado.add(o);Me(ext(folhaForma(LS),.07,.004),matVerm,i,[0,0,.02])}
 espuma=new T.Group;g.add(espuma);const me=new T.MeshStandardMaterial({color:'#fff',roughness:.35,envMapIntensity:1.5,emissive:'#fff',emissiveIntensity:.3});for(let i=0;i<54;i++){const u=rnd(-1,1),lado=rnd(-1,1),r=rnd(.07,.15),m=Me(new T.SphereGeometry(r,16,12),me,espuma,[u*.62,RY-Math.abs(lado)*.46+rnd(.1),lado*.5]);m.userData.f=rnd(6)}
 toalha=new T.Group;miniC.add(toalha);const t=tex(512,300,(x,w,h)=>{x.fillStyle=VERM;x.fillRect(0,0,w,h)});const f=Me(new T.PlaneGeometry(.34,.23,14,8),MS('#fff',{map:t,side:T.DoubleSide,roughness:.7}),toalha);f.rotation.y=-PI/2;const p=f.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,.02*Math.cos(p.getX(i)*7)+.006*Math.sin(p.getX(i)*46)*(.5-p.getY(i)*3));f.geometry.computeVertexNormals();toalha.userData.t=t}
window.pinta28=()=>{const q=(t,txt,f,y)=>{const c=t.image,x=c.getContext('2d');x.fillStyle=ESC;x.textAlign='center';x.font=`700 ${f}px Space`;x.letterSpacing=-f*.04+'px';x.fillText(txt,c.width/2,y);t.needsUpdate=true};q(toalha.userData.t,'2028',170,215);{const x=txPlaca.image.getContext('2d');x.fillStyle='#F7F2E8';x.fillRect(0,0,400,240)}q(txPlaca,'2028',96,108);q(txPlaca,'not ready',64,186)};
const mA={x:.3,y:0,ry:0,ty:-.3,tr:0,sq:0};
function miniEsconde(){mini.position.set(MINI.x,.024,MINI.z);miniC.rotation.set(0,.5,0);miniC.position.set(0,0,0);miniC.scale.setScalar(1);espuma.visible=false;miniTelhado.visible=false;toalha.position.set(0,.4,0);toalha.rotation.set(0,0,-PI/2);toalha.scale.set(1,1.5,1.32)}
let ultimoAi=0;function ai(){const t=performance.now();if(t-ultimoAi<900)return;ultimoAi=t;miniPulo=1;fala(['“Ow.”','“Ow!”','“Hello?!”','“I live here.”'][nAi++%4],1);voz('ow!',1)}let nAi=0,miniPulo=0;

/* ================= estado ================= */
let modo='base',estado=0,vento=0,apaga=0,escuro=0,T0=0;const fila=[];const depois=(t,f,tag)=>fila.push({t,f,tag}),cancela=tag=>{for(let i=fila.length-1;i>=0;i--)if(fila[i].tag===tag)fila.splice(i,1)};
const lid={a:0,v:0,z:0},aberta=()=>lid.z>0;
const bamba={x:0,vx:0,z:0,vz:0,y:0,vy:0,dx:0};/* a casa balança quando leva um tranco */
const tranco=(x=0,z=0,y=0)=>{bamba.vx+=x;bamba.vz+=z;bamba.vy+=y};
let falaT;function fala(l,v=0){const p=$('#fala');clearTimeout(falaT);p.classList.add('muda');falaT=setTimeout(()=>{p.textContent=Array.isArray(l)?l.join('\n'):l;p.classList.toggle('voz',!!v);p.classList.remove('muda')},150)}
const dica={q:null,feitas:{}};function dicaVai(id,txt,onde){if(dica.feitas[id]||modo==='final'||estado===13)return;dica.q={id,onde};$('#dica span').textContent=txt;$('#dica').classList.add('on')}function dicaFoi(id){dica.feitas[id]=1;if(dica.q?.id===id){dica.q=null;$('#dica').classList.remove('on')}}

/* ================= meses ================= */
const claro='#FFF3E2',P1=[-.2,0,1.1];
/* na_: preso à casa (balança junto); sem na_, fica na mesa */
const adereco=(faz,na_)=>{let g;return()=>{if(!g){g=new T.Group;(na_?casa:giro).add(g);faz(g);g.traverse(o=>{if(o.isMesh)o.userData.t??='mes'})}return g}};
const alvoToque=(g,e,p)=>{const m=new T.Mesh(new T.BoxGeometry(...e),new T.MeshBasicMaterial({visible:false}));m.position.set(...p);g.add(m);return m};
/* janeiro: cachecol */
const listra=tex(1024,128,(x)=>{x.fillStyle='#F6C21C';x.fillRect(0,0,1024,128);x.fillStyle='#0A7CC4';for(let i=0;i<16;i++)x.fillRect(i*64,0,26,128);x.fillStyle='#0000001c';for(let i=0;i<128;i++)for(let j=0;j<16;j++){x.beginPath();x.ellipse(i*8+4,j*8+(i%2?4:0),1.6,4.4,i%2?.5:-.5,0,7);x.fill()}});listra.wrapS=listra.wrapT=T.RepeatWrapping;
const cachecol=adereco(g=>{const p=[],a=D/2+.028,b=L/2+.034,r=.05;for(const[x,z,k]of[[b,a,0],[-b,a,1],[-b,-a,2],[b,-a,3]])for(let i=0;i<5;i++){const t=(k+i/4)*PI/2;p.push([x+(x>0?-r:r)+Math.cos(t)*r,z+(z>0?-r:r)+Math.sin(t)*r])}p.push(p[0]);const v=[],uv=[],ix=[];let s=0;const PR=[[0,-.075],[.02,-.07],[.03,-.035],[.032,0],[.03,.035],[.02,.07],[0,.075]];p.forEach(([x,z],i)=>{if(i)s+=Math.hypot(x-p[i-1][0],z-p[i-1][1]);const n=Math.hypot(x/b,z/a),nx=Math.abs(x)>b-.02?Math.sign(x):0,nz=Math.abs(z)>a-.02?Math.sign(z):0,q=Math.hypot(nx,nz)||1;PR.forEach(([o,y],j)=>{v.push(x+nx/q*o,y+.008*Math.sin(s*11),z+nz/q*o);uv.push(s*1.05,j/6);if(i&&j){const c=i*7+j;ix.push(c-8,c-7,c-1,c-7,c,c-1)}})});
 const ge=new T.BufferGeometry;ge.setAttribute('position',new T.BufferAttribute(new Float32Array(v),3));ge.setAttribute('uv',new T.BufferAttribute(new Float32Array(uv),2));ge.setIndex(ix);ge.computeVertexNormals();const m=MS('#fff',{map:listra,roughness:1,side:T.DoubleSide}),c=Me(ge,m,g,[0,.27,0]);g.userData.c=c;g.userData.p=[];
 for(const[k,l]of[[0,.3],[1,.24]]){const pv=new T.Group;pv.position.set(.42+k*.1,.3,D/2+.068+k*.022);g.add(pv);const q=new T.BoxGeometry(.13,l,.022,3,8,1);const u=q.attributes.uv;for(let i=0;i<u.count;i++){const a=u.getX(i),b=u.getY(i);u.setXY(i,b*l*1.05,a)}const t=Me(q,m,pv,[0,-l/2+.03,0]);for(let i=0;i<7;i++)Me(new T.CylinderGeometry(.005,.004,.045,5),m,t,[-.052+i*.0174,-l/2-.018,0]);g.userData.p.push({pv,a:.3,v:0})}Me(new T.SphereGeometry(.062,16,12).scale(1.15,1.2,.6),m,g,[.46,.28,D/2+.07])},1);
/* fevereiro: a conta de luz */
const envelope=adereco(g=>{const t=tex(640,400,(x)=>{x.fillStyle='#F7F1E4';x.fillRect(0,0,640,400);x.strokeStyle='#c9bfae';x.lineWidth=5;x.beginPath();x.moveTo(6,6);x.lineTo(320,235);x.lineTo(634,6);x.stroke();x.fillStyle='#E5304F';x.beginPath();const c=320,y=222;x.moveTo(c,y+52);x.bezierCurveTo(c-86,y-6,c-46,y-66,c,y-24);x.bezierCurveTo(c+46,y-66,c+86,y-6,c,y+52);x.fill()});const v=new T.Group;g.add(v);g.userData.v=v;Me(new T.BoxGeometry(.52,.012,.33),matBranco,v);const f=Me(new T.PlaneGeometry(.52,.33),MS('#fff',{map:t}),v,[0,.0066,0],2);f.rotation.x=-PI/2;g.userData.t=t});
/* março: ventilador */
const ventila=adereco(g=>{const c=MS('#F1E8D8',{roughness:.45}),a=MS(AZUL,{roughness:.4}),m=metal('#e9e4da',.35);g.position.set(P1[0]+.1,0,P1[2]+.02);Me(new T.CylinderGeometry(.15,.17,.045,40),c,g,[0,.024,0]);Me(new T.CylinderGeometry(.02,.024,.26,16),c,g,[0,.17,0]);for(let i=0;i<3;i++)Me(new T.CylinderGeometry(.014,.014,.016,12),i?c:a,g,[-.05+i*.05,.052,.1]);
 const h=new T.Group;h.position.y=.4;g.add(h);g.userData.h=h;const mo=Me(new T.SphereGeometry(.075,24,16).scale(1,1,1.3),c,h,[0,0,.07]);const pa=new T.Group;pa.position.z=-.045;h.add(pa);g.userData.pa=pa;const s=new T.Shape;s.moveTo(0,-.02);s.bezierCurveTo(.06,-.09,.19,-.09,.19,.0);s.bezierCurveTo(.19,.07,.07,.06,0,.02);for(let i=0;i<3;i++){const p=new T.Group;p.rotation.z=i*PI*2/3;pa.add(p);const b=Me(ext(s,.007,.002),a,p);b.rotation.x=.38}Me(new T.SphereGeometry(.036,20,14),c,pa,[0,0,-.01]);
 for(const z of[-.09,.0])Me(new T.TorusGeometry(.225,.0075,8,56),m,h,[0,0,z]);for(let i=0;i<24;i++){const q=i/24*PI*2,cu=new T.CatmullRomCurve3([v3(0,0,-.12),v3(Math.cos(q)*.12,Math.sin(q)*.12,-.118),v3(Math.cos(q)*.225,Math.sin(q)*.225,-.088)]);Me(new T.TubeGeometry(cu,10,.0028,5),m,h,undefined,1)}Me(new T.CylinderGeometry(.045,.045,.008,24).rotateX(PI/2),a,h,[0,0,-.122]);alvoToque(g,[.5,.68,.4],[0,.34,0])});
/* maio e abril: poça */
const poca=adereco(g=>{const s=new T.Shape,p=[];for(let i=0;i<14;i++){const a=i/14*PI*2,r=1+.16*Math.sin(a*3+1)+.09*Math.sin(a*5);p.push(new T.Vector2(Math.cos(a)*r*1.02,Math.sin(a)*r*.42))}s.moveTo(p[0].x,p[0].y);s.splineThru([...p.slice(1),p[0]]);const m=new T.MeshPhysicalMaterial({color:'#0d2a22',transparent:true,opacity:.42,roughness:.04,envMapIntensity:9,clearcoat:1,depthWrite:false});const q=Me(new T.ShapeGeometry(s,20),m,g,[.05,.004,.98],2);q.rotation.x=-PI/2;q.renderOrder=2});
/* junho: mangostões com física */
const frutas=[];const fruta=adereco(g=>{for(let i=0;i<3;i++){const m=new T.Group;g.add(m);Me(new T.SphereGeometry(.15,36,26).scale(1,.92,1),MP('#4B1233',{roughness:.42,envMapIntensity:2},{grao:.09,esc:60}),m);const v=MP('#8FA63A',{roughness:.7});for(let k=0;k<4;k++){const s=Me(new T.SphereGeometry(.072,16,8,0,PI*2,0,PI/2).scale(1,.35,1),v,m,[Math.cos(k*PI/2)*.055,.118,Math.sin(k*PI/2)*.055]);s.rotation.set(Math.sin(k*PI/2)*.45,0,-Math.cos(k*PI/2)*.45)}Me(new T.CylinderGeometry(.014,.019,.07,10),MS('#6d5a2c'),m,[0,.17,0]);
  const b=new T.Body({mass:1.2,shape:new T.Sphere(.142),collisionFilterGroup:FORA,collisionFilterMask:FORA|PF_,linearDamping:.24,angularDamping:.4});b.addEventListener('collide',e=>{const w=Math.abs(e.contact.getImpactVelocityAlongNormal());if(w>.6){som.quique(cl(w/5));if(b.position.y>.6)tranco(rnd(-.5,.5),rnd(-1,1),-w*.12)}});const f={m,b,on:false};m.userData.t='fruta';m.userData.f=f;frutas.push(f)}});
/* julho: lagartixa */
const bicho=adereco(g=>{const c=MS('#F3C83B',{roughness:.6}),e=[],R=[.052,.06,.045,.05,.056,.055,.047,.038,.031,.026,.021,.017,.013,.01,.007];R.forEach((r,i)=>{const s=Me(new T.SphereGeometry(r,20,14).scale(i?Math.max(1.25,.034/r*1.15):1.15,1,.55),c,g);e.push({s,x:-.2-i*.034,y:.3})});const o=[];for(const s of[1,-1])o.push(Me(new T.SphereGeometry(.0125,12,8),matEsc,e[0].s,[.02,s*.034,.02],0));
 const pe=[];for(const[i,s]of[[3,1],[3,-1],[6,1],[6,-1]]){const l=new T.Group;g.add(l);const a=Me(new T.CapsuleGeometry(.011,.05,4,8).rotateZ(-PI/2).translate(.03,0,0),c,l);for(let k=-1;k<2;k++)Me(new T.CapsuleGeometry(.006,.016,3,6).rotateZ(-PI/2).translate(.012,0,0),c,l,[.064,k*.007,0]).rotation.z=k*.6;pe.push({l,i,s})}g.userData={e,pe,alvo:[.3,.25],t:0,x:-.2,y:.3,an:0,f:0,face:0};alvoToque(g,[.3,.3,.1],[0,0,0]).userData.t='bicho'},1);
/* agosto: porta com luz por baixo */
/* setembro: balde */
const balde=adereco(g=>{g.position.set(...P1);const b=new T.Group;g.add(b);g.userData={b,a:0,v:0,n:.09};const p=[[.0,.01],[.12,.01],[.125,.02],[.175,.3],[.19,.3],[.19,.318],[.165,.318],[.117,.03],[0,.03]].map(([x,y])=>new T.Vector2(x,y));Me(new T.LatheGeometry(p,48),MS(AZUL,{roughness:.35,side:T.DoubleSide,envMapIntensity:2}),b);const a=Me(new T.TorusGeometry(.18,.007,8,40,PI),metal('#d9d5cc',.3),b,[0,.3,0]);a.rotation.x=1.05;const w=Me(new T.CircleGeometry(.15,40),new T.MeshPhysicalMaterial({color:'#bfe6f2',roughness:.05,envMapIntensity:8,transparent:true,opacity:.8}),b,[0,.2,0],2);w.rotation.x=-PI/2;g.userData.w=w;const o=new T.Mesh(new T.RingGeometry(.85,1,32),new T.MeshBasicMaterial({color:'#fff',transparent:true,opacity:0,depthWrite:false}));o.rotation.x=-PI/2;o.position.y=.203;b.add(o);g.userData.o=o;alvoToque(g,[.42,.5,.42],[0,.2,0])});
/* outubro: varal */
const varal=adereco(g=>{const z=D/2+.175,y=.5;const c=new T.CatmullRomCurve3([v3(-.76,y+.02,z),v3(-.3,y-.012,z),v3(.2,y-.018,z),v3(.76,y+.02,z)]);Me(new T.TubeGeometry(c,40,.0045,6),MS('#f7f2e8'),g);
 const cam_=(()=>{const s=new T.Shape;s.moveTo(-.1,0);s.lineTo(-.05,0);s.quadraticCurveTo(0,-.045,.05,0);s.lineTo(.1,0);s.lineTo(.18,-.075);s.lineTo(.135,-.12);s.lineTo(.1,-.09);s.lineTo(.1,-.3);s.lineTo(-.1,-.3);s.lineTo(-.1,-.09);s.lineTo(-.135,-.12);s.lineTo(-.18,-.075);return s})(),meia=(()=>{const s=new T.Shape;s.moveTo(-.035,0);s.lineTo(.035,0);s.lineTo(.035,-.13);s.quadraticCurveTo(.05,-.16,.09,-.165);s.quadraticCurveTo(.115,-.2,.08,-.215);s.lineTo(0,-.215);s.quadraticCurveTo(-.035,-.21,-.035,-.16);return s})(),cal=(()=>{const s=new T.Shape;s.moveTo(-.1,0);s.lineTo(.1,0);s.lineTo(.125,-.21);s.lineTo(.02,-.21);s.lineTo(0,-.09);s.lineTo(-.02,-.21);s.lineTo(-.125,-.21);return s})();
 g.userData.r=[[cam_,'#2F9E62',-.46],[meia,'#F6C21C',-.18],[meia,'#0A7CC4',.0],[cal,'#F58BB0',.28],[cam_,'#F7F2E8',.6]].map(([s,cor,x],i)=>{const pv=new T.Group;pv.position.set(x,y-.012,z);g.add(pv);Me(ext(s,.01,.002),MP(cor,{side:T.DoubleSide}),pv,[0,0,-.005]);const w=i==1||i==2?[0]:[-.075,.075];for(const q of w)Me(new T.BoxGeometry(.014,.045,.024),MS('#d9a76a'),pv,[q,.004,0]);pv.userData.t='roupa';pv.userData.i=i;return{pv,a:0,v:0,cai:0,y:0,vy:0}})},1);
/* novembro: lua */
const lua=(()=>{let o,fase=0,f=0;return{get:()=>{if(!o){o=new T.Mesh(new T.PlaneGeometry(2.5,2.5),new T.ShaderMaterial({transparent:true,uniforms:{f:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform float f;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}void main(){float d=length(v),w=fwidth(d)*1.2;float a=smoothstep(.8,.8-w,d);float x=sqrt(max(0.,.64-v.y*v.y));float lim=x*cos(f*3.14159);float s=smoothstep(-w,w,v.x-(-lim))*1.;float c=0.;c+=smoothstep(.13,.12,length(v-vec2(.25,.3)));c+=smoothstep(.2,.19,length(v-vec2(-.2,-.25)));c+=smoothstep(.07,.06,length(v-vec2(-.35,.25)));c+=smoothstep(.09,.08,length(v-vec2(.35,-.3)));vec3 k=mix(vec3(1.,.93,.74),vec3(.94,.83,.6),min(c,1.));float g=exp(-max(0.,d-.8)*9.)*.28*(1.-a)*smoothstep(1.,.86,d);gl_FragColor=vec4(k,max(a*mix(.05,1.,s),g*(1.-f*.8)));\n#include <colorspace_fragment>\n}'}));o.userData.t='lua';o.renderOrder=1;cena.add(o)}return o},toca(){fase=(fase+1)%5;som.clique()},passo(dt){f+=((fase*.21)-f)*(1-Math.exp(-dt*7));o.material.uniforms.f.value=f},zera(){fase=f=0}}})();
/* dezembro: pisca-pisca */
const pisca=adereco(g=>{const cs=['#FFD21F','#FF4FA0','#36C5F0','#7BE04F','#FF8A1F'],pts=[];const n=17;for(let i=0;i<=60;i++){const u=i/60;pts.push(v3(-LP/2-.012+u*(LP+.024),.475-.03*Math.abs(Math.sin(u*PI*8)),D/2+.172))}const a=[];for(let i=0;i<=12;i++){const u=i/12;a.push(v3(-LP/2-.012,RY+.03-u*.63,.06+u*.66))}Me(new T.TubeGeometry(new T.CatmullRomCurve3([...a,...pts]),220,.0052,6),MS('#0d2a1a'),g);
 g.userData.l=[];const poe=(x,y,z,i)=>{const c=cs[i%5],m=new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:0,roughness:.25,envMapIntensity:3});const b=Me(new T.SphereGeometry(.024,16,12).scale(1,1.45,1),m,g,[x,y-.035,z]);Me(new T.CylinderGeometry(.011,.011,.022,10),matEsc,b,[0,.036,0]);b.userData.t='lamp';b.userData.i=g.userData.l.length;g.userData.l.push({b,m,q:0,h:0})};for(let i=0;i<4;i++){const u=(i+.6)/4.4;poe(-LP/2-.014,RY+.02-u*.63,.06+u*.66,i)}for(let i=0;i<n;i++){const u=i/(n-1);poe(-LP/2+u*LP,.475-.03*Math.abs(Math.sin(u*PI*8)),D/2+.176,i+4)}g.userData.ruim=11;g.userData.luz=new T.PointLight('#ffb066',0,2.4,1.5);g.userData.luz.position.set(.1,.42,1.1);g.add(g.userData.luz)},1);

const SONG=()=>{som.agua();for(let k=0;k<3;k++)depois(k*.05,()=>{for(let i=0;i<85;i++){const a=rnd(-.42,.42),v=rnd(4.2,6.4);gota(v3(-1.9+rnd(-.2,.2),.5+rnd(.35),2.5+rnd(-.2,.2)),v3(v*(.58+a*.35),rnd(1.7,3.3),-v*(.72-a*.3)),rnd()<.14?rnd(.032,.055):rnd(.009,.026))}});depois(.34,()=>{tranco(-1.4,1.3,.5);som.porta()})};
const MES=[
{n:'hue',bg:'#EF4423',tx:'#32130E',f:['I’m 2027,','a whole year under one roof.'],lp:[-3.4,6.4,9.2]},
{n:NM[0],bg:'#A8CFE2',tx:'#F8F4EA',sol:'#fff1d8',lp:[-5.4,4.6,9],f:['Cool season. It’s 22°C.','Get the scarf.'],ent(){const g=this.g=cachecol();g.visible=true;this.t=0;tranco(0,.6,.2)},sai(){this.g&&(this.g.visible=false)},passo(dt){this.t+=dt;const u=this.g.userData,e=Math.min(1,this.t*2.2),k=1+(1-e)**2*.5;u.c.scale.set(k,1,k);u.c.position.y=.27+(1-e)*.5;if(!calmo&&modo!=='porta'&&this.t>1.4&&(this.t%3.4)<.42){bamba.dx=Math.sin(this.t*95)*.0055;empX=Math.sin(this.t*95)*16}for(const p of u.p){if(sac>0)p.v+=Math.sin(sac*17)*60*dt;p.v+=(-34*p.a-3.2*p.v+Math.sin(this.t*2.6)*1.6+Math.sin(this.t*5.1)*.9)*dt;p.a+=p.v*dt;p.pv.rotation.set(-Math.abs(p.a)*.5-.05,0,p.a)}const po=modo==='porta'&&portaA.z>0?.05:.27;this.h=mix(this.h??.27,po,1-Math.exp(-dt*9));if(e===1)u.c.position.y=this.h},toca(){this.g.userData.p.forEach(p=>p.v+=rnd(5,8));tranco(.2,.9,.3);som.vai();fala(['It’s a bit tight.','It’s fine.'])}},
{n:NM[1],bg:'#F4A6BC',tx:'#E03A5E',sol:'#fff0e0',f:['28 days. We counted twice.','Oh, a letter.'],lp:[-3,6.2,9.5],ent(){const g=this.g=envelope();g.visible=true;this.x=-3.4;this.v=3.1;this.a=2.2;this.ab=0},sai(){this.g&&(this.g.visible=false)},passo(dt){const v=this.g.userData.v;if(this.v){this.x+=this.v*dt;this.v=Math.max(.0,this.v-1.05*dt);this.a+=(-.22-this.a)*dt*2.2;if(this.x>-1.08&&this.v>.05){this.v=0;this.x=-1.08;som.bate();tranco(0,-.7,0);portaT(.05)}}v.position.set(this.x,.012,.02);v.rotation.y=PI/2*0+this.a;v.position.y=.012+Math.sin(cl(this.ab)*PI)*.35;v.rotation.z=this.ab*PI*2;if(this.gira){this.ab+=dt*1.9;if(this.ab>=1){this.ab=0;this.gira=0;som.pouso(.5)}}},toca(){this.gira=1;som.folha();fala(['It’s the electricity bill.','With love.'])}},
{n:NM[2],bg:'#F6A81A',tx:'#FFE9B0',sol:'#ffdf9e',si:4.9,f:['Hot.','The fan is doing its best.'],lp:[-1.6,8.4,7.6],ent(){const g=this.g=ventila();g.visible=true;this.t=0;this.w=0;this.vl=1;som.clique()},sai(){this.g&&(this.g.visible=false);vento=0},passo(dt){this.t+=dt;const u=this.g.userData,W=[0,17,34][this.vl];this.w+=(W-this.w)*(1-Math.exp(-dt*1.6));u.pa.rotation.z+=this.w*dt;const o=Math.sin(this.t*.7)*.5;u.h.rotation.y=o;vento=modo==='base'?this.w/34*.55*cl(1-Math.abs(o)*1.1):0;const e=Math.min(1,this.t*2.4);this.g.scale.setScalar(e<1?1-(1-e)**3+Math.sin(e*PI)*.12:1);if(this.w>4&&Math.random()<dt*.9)som.ventinho()},toca(){this.vl=(this.vl+1)%3;som.clique();fala([['Off. Why would you','do that.'],['Hot.','The fan is doing its best.'],['Speed two.','Now it’s doing its job.']][this.vl])}},
{n:NM[3],bg:'#22A7C9',tx:'#DDF7FB',sol:'#fffbe9',si:4.4,f:['Songkran.','Nobody stays dry.'],lp:[-3.4,7,8.4],ent(){poca().visible=true;poca().children[0].material.color.set('#08465a');poca().scale.setScalar(.01);this.p=.01;depois(.35,()=>{if(estado===4){SONG();this.m=1}},'mes');this.m=0},sai(){poca().visible=false;this.m=0},passo(dt){molhado=mix(molhado,this.m,1-Math.exp(-dt*2));this.p=mix(this.p,this.m||.01,1-Math.exp(-dt*1.4));poca().scale.set(this.p,1,mix(1,this.p,.5))},toca(){SONG();fala(['Again?','It’s tradition.'])},casa:1},
{n:NM[4],bg:'#3F7A52',tx:'#BFE08A',t:claro,sol:'#f4ffe2',si:3.5,f:['First rain.','The roof was ready.'],lp:[-4,6.6,8.4],ent(){poca().visible=true;poca().children[0].material.color.set('#0c2416');this.p=.01;this.t=0},sai(){poca().visible=false},passo(dt){this.t-=dt;molhado=mix(molhado,1,1-Math.exp(-dt*1.2));this.p=mix(this.p,.95,1-Math.exp(-dt*.7));poca().scale.set(this.p,1,1);if(this.t<0&&!aberta()){this.t=rnd(.1,.3);gota(v3(rnd(-LP/2+.08,LP/2-.08),.46,D/2+.17),v3(0,-.1,0),rnd(.016,.024));if(Math.random()<.6)gotas[gotas.length-1].som=rnd(.25,.7)}},toca(){SONG();fala(['That was not rain.','That was you.'])},casa:1},
{n:NM[5],bg:'#C8C21C',tx:'#5A1840',sol:'#fff3d0',si:4,f:['Fruit season.','Mind your head.'],lp:[-3.2,6.8,8.8],ent(){this.g=fruta();this.g.visible=true;this.cai()},cai(){frutas.forEach((f,i)=>depois(.25+i*.45,()=>{if(estado!==6)return;f.on=true;if(!mundoF.bodies.includes(f.b))mundoF.addBody(f.b);f.b.wakeUp();f.b.position.set([-.2,.35,.05][i],3+i*.1,[.12,.3,.45][i]);f.b.velocity.set(rnd(-.3,.3),-2,.2);f.b.angularVelocity.set(rnd(3),rnd(3),rnd(3))},'mes'));frutas.forEach(f=>{f.on=false;f.b.position.y=f.m.position.y=-5})},sai(){if(this.g)this.g.visible=false;frutas.forEach(f=>{f.on=false;mundoF.removeBody(f.b)})},passo(){for(const f of frutas)if(f.on){const b=f.b,p=b.position;if(p.y<.3){b.velocity.x+=cl(-.5-p.x,-.6,.6)*.09;b.velocity.z+=cl((p.x<-.95?.2:.95)-p.z,-.6,.6)*.26;b.velocity.x*=.97;b.velocity.z*=.95}}}},
{n:NM[6],bg:'#7F93A6',tx:'#F3C83B',sol:'#eef4ff',si:3.5,f:['There’s a gecko.','It pays no rent.'],lp:[-3.6,6.6,9],ent(){this.g=bicho();this.g.visible=true;const u=this.g.userData;u.x=-.95;u.y=.2;u.alvo=[.25,.26];u.e.forEach((e,i)=>{e.x=u.x-i*.03;e.y=u.y});u.t=1.8;depois(1.2,()=>som.lagartixa(),'mes')},sai(){this.g&&(this.g.visible=false)},passo(dt){lagarto(this.g,dt)},toca(){}},
{n:NM[7],bg:'#3A3A63',tx:'#F2EBDD',t:claro,sol:'#dfe6ff',si:3.3,f:['Big storm.','Who turned off the lights?'],lp:[-3,6.8,9],ent(){this.t=0;this.r=2.2;this.on=0;depois(.5,()=>{raio();som.clique();apaga=1},'mes')},sai(){apaga=0;gobo.uV.value=0},passo(dt){this.t+=dt;this.r-=dt;if(this.r<0){this.r=rnd(3.4,6.5);if(!this.on)raio()}gobo.uV.value*=Math.exp(-dt*5.5);if(gobo.uV.value>.4&&Math.random()<.18)gobo.uV.value*=.3},toca(){this.on^=1;apaga=this.on?0:1;som.clique();if(!this.on)raio();fala(this.on?['There was a switch','the whole time.']:['Big storm.','Who turned off the lights?'])},casa:1},
{n:NM[8],bg:'#8FA08F',tx:'#1F5E8C',sol:'#f0f6f4',si:3.5,f:['Still raining.','That’s what the bucket is for.'],lp:[-3.6,6.8,8.8],ent(){this.g=balde();this.g.visible=true;this.t=1;this.e=0;this.g.userData.n=.09;som.vai()},sai(){this.g&&(this.g.visible=false)},passo(dt){const u=this.g.userData;this.e+=dt;const h=Math.max(0,1.6-4.5*this.e*this.e*1.2);this.g.position.y=h;if(!h&&!this.b){this.b=1;som.quique(.5);som.balde();u.v=2}if(h)this.b=0;u.v+=(-60*u.a-3*u.v)*dt;u.a+=u.v*dt;u.b.rotation.z=u.a*.5;this.t-=dt;if(this.t<0){this.t=1.15;this.gt={y:2.6,v:0};}if(this.gt){this.gt.v-=9*dt;this.gt.y+=this.gt.v*dt;if(!this.gm){this.gm=new T.Mesh(new T.SphereGeometry(.024,14,10).scale(1,1.5,1),matAgua);this.g.add(this.gm)}this.gm.position.y=this.gt.y;if(this.gt.y<u.n+.02){this.gt=null;this.gm.position.y=-9;som.balde();u.n=Math.min(.27,u.n+.012);u.ot=0;for(let i=0;i<5;i++)gota(v3(P1[0],u.n+.05,P1[2]),v3(rnd(-.5,.5),rnd(1,1.9),rnd(-.5,.5)),rnd(.006,.012),1)}}u.ot=(u.ot??1)+dt*1.6;u.o.scale.setScalar(cl(u.ot,.05,1)*.135);u.o.material.opacity=.6*cl(1-u.ot);u.o.position.y=u.n+.002;u.w.position.y=u.n;u.w.scale.setScalar(mix(.8,1,u.n/.3))},toca(){const u=this.g.userData;u.v+=9;som.balde();u.n=.06;for(let i=0;i<46;i++)gota(v3(P1[0],.3,P1[2]),v3(rnd(-1.4,1.4),rnd(1,2.6),rnd(-.4,1.6)),rnd(.01,.03));som.pingo();fala(['Emptied it.','See you in ten minutes.'])}},
{n:NM[9],bg:'#EADFC8',tx:'#EF4423',sol:'#fff0d2',si:4.2,f:['Rain’s over.','Laundry, finally.'],lp:[-4.4,5.8,9],ent(){this.g=varal();this.g.visible=true;this.t=0;this.g.userData.r.forEach((r,i)=>{r.a=-1.5;r.v=0;r.cai=0;r.y=0;r.vy=0;r.pv.position.y=.488})},sai(){this.g&&(this.g.visible=false)},passo(dt){this.t+=dt;this.g.userData.r.forEach((r,i)=>{if(this.t<i*.1)return;const w=Math.max(0,Math.sin(this.t*1.1-i*.35))**2*9;r.v+=(-38*r.a-1.9*r.v+w*(.6+.4*Math.sin(this.t*7+i))+(sac>0?Math.sin(sac*17+i*.7)*46:0))*dt;r.a+=r.v*dt;if(r.a<-.1&&this.t>1.5){r.a=-.1;r.v*=-.2}if(r.cai){r.vy-=6*dt;r.pv.position.y=Math.max(.012,r.pv.position.y+r.vy*dt);if(r.pv.position.y<=.012){r.pv.rotation.x+=(-1.5-r.pv.rotation.x)*(1-Math.exp(-dt*14));r.cai+=dt;if(r.cai>3){r.cai=0;r.pv.position.y=.488;r.a=1;som.clique()}}}else r.pv.rotation.x=-r.a})},roupa(i){const r=this.g.userData.r[i];if(r.cai)return;if(i===1||i===2){r.cai=.01;r.vy=0;som.vai();fala(['One sock down.','As expected.'])}else{r.v+=9;som.folha()}}},
{n:NM[10],bg:'#17234F',tx:'#FF4B2B',t:claro,sol:'#e4e9ff',si:3.1,ci:.62,amb:'#5a6cb8',f:['Full moon.','Free lighting.'],lp:[-4.2,6.6,8.8],ent(){this.o=lua.get();this.o.visible=true;lua.zera();this.t=0},sai(){this.o&&(this.o.visible=false)},passo(dt){this.t+=dt;lua.passo(dt)}},
{n:NM[11],bg:'#3A170F',tx:'#EF4423',t:claro,sol:'#ffd9a6',si:2.7,ci:.75,f:['One bulb is always broken.','It’s tradition.'],lp:[-3.8,6.2,9],ent(){this.g=pisca();this.g.visible=true;this.t=0},sai(){this.g&&(this.g.visible=false)},passo(dt){this.t+=dt;const u=this.g.userData;let s=0;u.l.forEach((l,i)=>{const on=i===u.ruim?(Math.sin(this.t*31)+Math.sin(this.t*13.7)>1.55?.7:.02):(this.t<i*.05?0:.45+.55*(Math.sin(this.t*2.1+i*2.1)>-.2));l.q+=(on-l.q)*(1-Math.exp(-dt*16));l.m.emissiveIntensity=l.q*1.7;if(sac>0)l.h=Math.max(l.h,.45);l.h+=(-l.h)*(1-Math.exp(-dt*6));l.b.rotation.z=Math.sin(this.t*24)*l.h;s+=l.q});u.luz.intensity=s*.022},lamp(i){const u=this.g.userData;u.l[i].h=.8;som.clique();if(i===u.ruim){let n;do n=Math.random()*u.l.length|0;while(n===i);u.ruim=n;fala(['Fixed it.','Oh.'])}else fala(['That one is fine.','Leave it.'])}},
{n:'hue',bg:'#EF4423',tx:'#32130E',lp:[-3,7.2,9],f:['','']}];
function raio(){if(calmo){gobo.uV.value=.5;return}gobo.uV.value=2.6;depois(.35,som.trovao,'mes');depois(.4,()=>tranco(rnd(-.4,.4),rnd(-.7,.7),.35),'mes')}
function lagarto(g,dt){const u=g.userData;u.t-=dt;if(u.t<0){u.t=rnd(1.4,3.2);u.alvo=[rnd(-.6,.62),rnd(.1,.36)]}const dx=u.alvo[0]-u.x,dy=u.alvo[1]-u.y,d=Math.hypot(dx,dy);if(d>.02){const a=Math.atan2(dy,dx);let k=a-u.an;k=Math.atan2(Math.sin(k),Math.cos(k));u.an+=k*(1-Math.exp(-dt*9));const v=Math.min(1.15,d*7+.15);u.f+=dt*v*30;const w=u.an+Math.sin(u.f)*.34;u.x+=Math.cos(w)*v*dt;u.y=cl(u.y+Math.sin(w)*v*dt,.06,.39);u.vel=v}else u.vel=0;
 const E=u.e;E[0].x=u.x;E[0].y=u.y;for(let i=1;i<E.length;i++){const a=E[i-1],b=E[i],q=Math.hypot(b.x-a.x,b.y-a.y)||1,l=i<3?.034:.031;b.x=a.x+(b.x-a.x)/q*l;b.y=a.y+(b.y-a.y)/q*l}const Z=D/2+.022;E.forEach((e,i)=>{e.s.position.set(e.x,e.y,Z);const p=E[Math.max(0,i-1)],n=E[Math.min(E.length-1,i+1)];e.s.rotation.z=Math.atan2(p.y-n.y,p.x-n.x)});
 for(const q of u.pe){const e=E[q.i],a=e.s.rotation.z,f=u.f+(q.s>0?0:PI)+(q.i>4?PI:0);q.l.position.set(e.x-Math.sin(a)*q.s*.03,e.y+Math.cos(a)*q.s*.03,Z-.006);q.l.rotation.z=a+q.s*(1.05+(q.i>4?.55:0))+Math.sin(f)*.45*(u.vel?1:0)}g.children[g.children.length-1].position.set(E[4].x,E[4].y,Z)}
function assusta(){const u=MES[7].g.userData;u.alvo=[u.x>0?-.6:.6,rnd(.1,.36)];u.t=2.5;som.lagartixa();fala(['Still no rent.','Fast, though.'])}

let mesAt=-1;function cor(n){const m=MES[n];const j=fundo.r.value<7;fundo.b.value.copy(j?fundo.a.value:fundo.b.value);[fundo.a.value,fundo.b.value]=[fundo.a.value,fundo.b.value];fundo.b.value.copy(corAtual);fundo.a.value.set(m.bg);corAtual.set(m.bg);fundo.r.value=calmo?30:.2;escreve(m.n,m.tx);$('#logo').classList.toggle('some',m.n==='hue');$('#mundo').style.setProperty('--t',m.t||ESC);$('#mundo').style.background=m.bg;
 gobo.uA.value=gobo.uM.value>.5?gobo.uB.value:gobo.uA.value;gobo.uB.value=n===13?0:n;gobo.uM.value=0;document.querySelectorAll('#meses button').forEach((b,i)=>b.setAttribute('aria-current',i===n-1))}
const corAtual=new T.Color('#EF4423'),luz={c:new T.Color('#ffe9c8'),i:3.6,h:1,p:v3(-3.4,6.4,9.2),amb:new T.Color('#fff6ea'),g:new T.Color('#EF4423')},tmpC=new T.Color;
function trocaMes(n){cancela('mes');if(mesAt>0)MES[mesAt].sai?.();mesAt=n;MES[n].ent?.();if(modo==='base')fala(MES[n].f)}

/* ================= a porta e quem atende ================= */
const portaA={a:0,v:0,z:0,k:60,treme:0},portaT=f=>{portaA.treme=Math.max(portaA.treme,f)};let batidas=0,visitas=0,atende=false,falou=0;
const RESP=['“One minute!”','“It’s open. No it isn’t.”','“If it’s the bill,\nnobody’s home.”','“Too hot to stand up.”','“Is it water?\nIt’s water, isn’t it.”','“Shoes off!\nWait, don’t come in.”','“Just leave the fruit.”','“Is that you, gecko?”','“I can’t find the door.\nOr anything.”','“Not now,\nI’m holding a bucket!”','“My shirt is still\non the line!”','“Do you know\nwhat time it is?”','“Is it January?\nTell me it isn’t.”'];
const RCOISA={chave:'“You dropped a key on me.\nI legally live here now.”',moeda:'“The coin? What coin.”',borracha:'“Thanks for the eraser.\nI’m redoing June.”',clipe:'“Your paper clip is holding\nthe wall up. Go away.”',bala:'“Mmf. What candy.”',foto:'“Nice blazer in that photo.\nTwo minutes!”'};
let ultimaCoisa=null;
function responde(){const g=guardadas();let r;if(visitas&&batidas===1)r=['“Read the sign.”','“Still not ready.”','“You again?”'][(visitas-1)%3];else if(batidas===1)r=RESP[Math.min(12,estado)];else{const c=ultimaCoisa?.dentro?ultimaCoisa:g[0];r=c?RCOISA[c.tipo]:visitas?RESP[Math.min(12,estado)]:'“Two minutes!\nI’m not dressed!”'}
 falou=1;fala(r,1);voz(r,0);for(let i=0;i<4;i++)depois(.1+i*.22,()=>portaT(.35),'porta')}
function bate(){if(modo==='final'||atende)return;const longe=modo!=='porta';if(aberta())fecha(1);if(longe){vista('porta');fala('')}ocioso=0;cancela('volta');cancela('porta');atende=true;dicaFoi('bate');
 const t=longe?.75:0;for(let i=0;i<3;i++)depois(t+i*.16,()=>{som.bate(0);portaT(.7);tranco(0,-.35,0);if(placa.visible)pl.v+=2.4},'porta');batidas++;
 if(batidas<3)depois(t+.85,()=>{responde();atende=false;dica.feitas.bate=0;dicaVai('bate',batidas===1?'again':'one more time','porta')},'porta');else{batidas=0;depois(t+.8,abrePorta,'porta')}}
const pl={a:0,v:0};
function abrePorta(){const pronto=estado>=12;visitas++;mini.visible=true;miniC.scale.setScalar(1);miniTelhado.visible=pronto;espuma.visible=!pronto;toalha.visible=!pronto;toalha.scale.setScalar(1);toalha.rotation.set(0,0,0);Object.assign(mA,{x:-.12,y:0,ry:pronto?0:-1.9,on:1,canta:pronto?0:1,sq:0,jy:0});toalha.position.set(-.33,-.2,0);mA.ty=-.2;mini.position.set(-.12,.024,-.045);mini.rotation.y=0;miniC.rotation.set(0,mA.ry,0);miniC.position.set(0,0,0);mA.k=pronto?.8:1;mA.ryA=mA.ry;mA.xA=-.4;mA.tyA=-.2;
 portaA.k=26;portaA.z=2.05;som.range();if(!pronto)for(let i=0;i<5;i++)tom([392,440,494,440,587][i],[392,440,494,440,587][i],.14,.05,'triangle',sai,.3+i*.17);
 const q=(t,f)=>depois(t,f,'porta');
 if(pronto){q(.8,()=>{mA.jy=1.5;mA.xA=-.5});q(1.05,()=>{fala('“I’m 2028.\nReady since August. Now?”',1);voz('ready since august now?',1);mA.jy=1});q(1.7,()=>mA.jy=1.1);q(3.5,()=>{fala('“Fine. Four more minutes.”',1);voz('four more minutes',1)});q(4.6,fechaPorta)}
 else{q(1.35,()=>{mA.canta=0});q(1.75,()=>{mA.ryA=0});q(2.55,()=>{mA.jy=1.9;mA.tyA=.13;som.folha();voz('aaah!',1);tranco(0,-.3,0)});q(2.9,()=>{fala('“I’m 2028!\nI’m not ready!”',1);voz('I am not ready!',1)});q(4.5,fechaPorta)}}
function fechaPorta(){portaA.k=190;portaA.z=0;portaA.bat=1;depois(.45,()=>{mA.on=0;placa.visible=estado<12;pl.a=.9;pl.v=0;miniEsconde();mini.visible=aberta();atende=false;if(estado<12)fala(['2028 is in the shower.','Sorry about that.']);else fala(['Next year is packed','and waiting.'])},'porta');for(let i=0;i<9&&estado<12;i++){const m=bolhas[i];m.t=0;m.p.set(-L/2-.05,rnd(.15,.5),rnd(-.15,.15));m.v.set(rnd(-1.3,-.3),rnd(.1,.7),rnd(-.5,.5))}}
const bolhas=[];for(let i=0;i<9;i++){const m=Me(new T.SphereGeometry(rnd(.014,.032),14,10),matAgua,casa,[0,-9,0],1);bolhas.push({m,t:9,p:v3(),v:v3()})}

/* ================= virar, abrir, sacudir ================= */
let paraIr=0;
function vira(d=1,forte=1){if(modo==='final'&&d<0){sairFinal()}if(aberta()){fecha();}if(modo==='porta'&&!atende)vista('base');if(atende){cancela('porta');atende=false;batidas=0;portaA.z=0;mA.on=0;mini.visible=false;vista('base')}
 const n=folhas.reduce((s,f)=>s+(f.k<13&&f.quer?1:0),0),f=folhas[d>0?n:n-1];if(!f||f.k>12)return;dicaFoi('puxa');if(f.ativa&&f.roteiro)return;lanca(f,d);som.folha();ocioso=0}
function lanca(f,d,r=1){f.ativa=true;f.quer=d>0?1:0;f.roteiro={t:0,d:(calmo?.12:.5)/r,a:f.th+(f.b[0]+f.b[1])/2,z:d>0?2.35:.75,q:f.quer,x:rnd()<.5?.15:.9};if(calmo){f.th=d>0?TMAX-.4:TMIN+.4}}
function irPara(n){n=cl(n,0,13);if(modo==='final')sairFinal();if(aberta())fecha();if(modo==='porta'){cancela('porta');atende=false;batidas=0;portaA.z=0;mA.on=0;vista('base')}cancela('folheia');dicaFoi('puxa');const a=folhas.reduce((s,f)=>s+(f.k<13&&f.quer?1:0),0),d=Math.sign(n-a);if(!d)return vista('base');const q=Math.abs(n-a),p=q>1?.105:0;for(let i=0;i<q;i++)depois(i*p,()=>{lanca(folhas[d>0?a+i:a-1-i],d,q>2?1.35:1);sopro(1200,4200,.12,.22,1);tom(300,190,.03,.12)},'folheia')}
function abre(){if(modo==='final'||atende)return;if(folhas.some(f=>f.ativa&&!vento)&&folhas.some(f=>f.roteiro))return;vista('aberta');$('#mundo').classList.add('aberta');lid.z=1.92;tetoF.position.y=9;telF.position.y=-9;tetoF.aabbNeedsUpdate=telF.aabbNeedsUpdate=true;som.tampa();dicaFoi('puxa');batidas=0;miniEsconde();mini.visible=true;toalha.visible=true;fala(['open me!','to put stuff inside']);$('#bA span').textContent='close';depois(.35,espalha,'abre');depois(1.9,()=>dicaVai('guarda','tap to put it inside','coisa'),'abre');folhas.forEach(f=>f.sujo=true)}
function fecha(quieto){if(!aberta())return;cancela('abre');lid.z=0;lid.bat=1;tetoF.position.y=RY-.01;telF.position.y=RY-.45*R2+.05;tetoF.aabbNeedsUpdate=telF.aabbNeedsUpdate=true;$('#mundo').classList.remove('aberta');coisas.forEach(c=>c.seg=null);varre();$('#bA span').textContent='open me!';dicaFoi('guarda');dica.feitas.guarda=0;const g=guardadas().length;$('#bS').hidden=!g;if(!quieto){vista('base');fala(g?['Closed.','Now shake it.']:MES[estado].f)}}
const FC={clipe:['One paper clip.','It’s a start.'],chave:['House key,','locked in the house. Great.'],moeda:['Ten baht.','That’s the rent.'],borracha:['An eraser,','for the bad months.'],bala:['One candy.','You’ll find it in August.'],foto:['A photo of the house,','inside the house.']};
function guardou(c){ultimaCoisa=c;dicaFoi('guarda');depois(.25,()=>{if(performance.now()-ultimoAi>700)fala(guardadas().length===6?['That’s everything.','Close it before it asks for more.']:FC[c.tipo])},'abre');$('#bS').hidden=false}
let sac=0;function sacode(){if(modo==='final'||atende)return;if(aberta())fecha(1);vista('base');sac=1.25;ocioso=0;const g=guardadas();fala(g.length>3?['That’s a lot','for one house.']:g.length?['Sounds like '+(g.length===1?'one '+g[0].nome+'.':g.map(c=>(c.tipo==='borracha'?'an ':'a ')+c.nome).join(', ').replace(/, ([^,]*)$/,' and $1')+'.'),'Lovely.']:['Nothing in there.','Officially.']);if(!g.length)depois(.5,()=>voz('hey!',0))}

/* ================= final ================= */
function vaiFinal(){modo='final';vista('final');$('#mundo').classList.add('final');dicaFoi('puxa');if(dica.q){dica.q=null;$('#dica').classList.remove('on')}TAP.S=.02;TAP.v=0;TAP.on=true;TAP.m.visible=true;TAP.molda();folhas[13].m.visible=false}
function sairFinal(){modo='base';vista('base');$('#mundo').classList.remove('final');TAP.on=false;TAP.m.visible=false;folhas[13].m.visible=true;for(const p of['#pa','#pb','#pc'])$(p).classList.remove('on','vivo');$('#pc').inert=true;ocioso=0}
/* cola um bloco de texto numa face do tapete: projeção exata em matrix3d */
function cola(el,w,h,q){const p=q.map(v=>{const a=casa.localToWorld(v3(...v)).project(cam);return[(a.x*.5+.5)*innerWidth,(-a.y*.5+.5)*innerHeight]});const[[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=p,dx1=x1-x2,dy1=y1-y2,dx2=x3-x2,dy2=y3-y2,sx=x0-x1+x2-x3,sy=y0-y1+y2-y3,de=dx1*dy2-dx2*dy1,g=(sx*dy2-dx2*sy)/de,k=(dx1*sy-sx*dy1)/de;
 const a=x1-x0+g*x1,b=x3-x0+k*x3,d=y1-y0+g*y1,e=y3-y0+k*y3;el.style.transform=`matrix3d(${[a/w,d/w,0,g/w,b/h,e/h,0,k/h,0,0,1,0,x0,y0,0,1].map(n=>n.toFixed(8)).join(',')})`}
function painelFinal(){const[a,b,c,d]=TAP.corte,w=LP/2,e=.009,S=TAP.S,k=520/LP;const P=(s,x)=>{const[z,y,g]=TAP.pt(s);return[x,y+Math.cos(g)*e,z-Math.sin(g)*e]};
 for(const[id,s0,s1,h]of[['#pa',0,a-.002,(a)*k],['#pb',b,c,(c-b)*k*.62],['#pc',d,TAP.max-.03,(TAP.max-.03-d)*k*.82]]){const el=$(id);el.style.height=h+'px';cola(el,520,h,[P(s0+.001,-w),P(s0+.001,w),P(s1-.001,w),P(s1-.001,-w)]);const v=cl((S-s0)/(s1-s0));el.classList.toggle('on',v>0&&TAP.on);el.style.clipPath=v<1?`inset(0 0 ${(1-v)*100}% 0)`:'none';if(id==='#pc'){const l=v>=.9;if(el.inert===l){el.inert=!l;el.classList.toggle('vivo',l)}}}}

/* ================= câmera ================= */
const VI={base:{yaw:.62,el:.3,c:[0,.6,0],w:2.42,h:1.98,ox:0,oy:0},porta:{yaw:1.2,el:.13,c:[-L/2,.4,0],w:1.2,h:1.3},aberta:{yaw:.3,el:.8,c:[0,.6,.42],w:2.4,h:2.55},final:{yaw:0,el:.86,c:[0,.46,.72],w:1.72,h:2.36}};
const VM={base:{w:2.08,h:2.1,c:[0,.56,0]},porta:{w:1.22,h:1.2},aberta:{w:2.0,h:2.9,c:[0,.4,.5]},final:{w:1.68,h:2.6,c:[0,.4,.95]}};
const K={yaw:.95,vy:0,el:.6,d:12,x:0,y:.6,z:0,off:0},A_={yaw:.62,el:.3};let vis='base',ocioso=0,girando=0,velG=0,semMola=0;
const VJ=n=>mob()?{...VI[n],...VM[n]}:VI[n];
function vista(n){if(vis===n&&n==='base'){return}vis=n;$('#mundo').classList.toggle('porta',n==='porta');const v=VJ(n);const t=v.yaw;A_.yaw=t+Math.round((K.yaw-t)/(2*PI))*2*PI;A_.el=v.el;semMola=0;if(modo!=='final')modo=n}
function camera(dt){const v=VJ(vis),as=innerWidth/innerHeight,tg=Math.tan(cam.fov*PI/360),ui=mob()?(vis==='final'?90:210):vis==='final'?64:84,hu=innerHeight/Math.max(200,innerHeight-ui);
 const d=Math.max(v.h*hu/2/tg,v.w/2/tg/as)+.3,k=1-Math.exp(-dt*(calmo?40:4.6));
 if(!girando){const f=(A_.yaw-K.yaw)*(semMola?0:26)-K.vy*(semMola?2.1:8.4);K.vy+=f*dt;if(semMola&&Math.abs(K.vy)<.02){A_.yaw=K.yaw}}K.yaw+=K.vy*dt;
 K.el+=(A_.el-K.el)*k;K.d+=(d-K.d)*k;const c=v.c,s=Math.sin(K.yaw),q=Math.cos(K.yaw),wx=c[0]*q+c[2]*s,wz=-c[0]*s+c[2]*q;const kk=vis==='final'||vis==='porta'||vis==='aberta'?k*1.2:k;K.x+=(wx-K.x)*kk;K.y+=(c[1]-K.y)*kk;K.z+=(wz-K.z)*kk;
 const oy=mob()?(vis==='final'?-.02:.075):vis==='final'?-.03:-.015;K.off+=(oy-K.off)*k;
 cam.aspect=as;cam.position.set(K.x,K.y+Math.sin(K.el)*K.d,K.z+Math.cos(K.el)*K.d);cam.lookAt(K.x,K.y,K.z);cam.setViewOffset(innerWidth,innerHeight,0,K.off*innerHeight,innerWidth,innerHeight);giro.rotation.y=K.yaw;
 /* letra da parede: largura cabe no quadro, altura acompanha */
 const dw=cam.position.z+1.785,vw=2*tg*dw*as;for(const o of letras){const larg=Math.min(vw*(mob()?1.0:.9),mob()?9:5.2);const e=mix(o.scale.x,larg,1-Math.exp(-dt*6));o.scale.setScalar(o.userData.ini?e:larg);o.userData.ini=1;o.position.y=letraY(larg)}
 if(MES[11].o){const o=MES[11].o;o.position.set(mob()?-.3:-.8,mix(-.8,mob()?1.05:.62,ss(0,2.2,MES[11].t||0)),-1.793);o.scale.setScalar(mob()?.62:.74)}}
const camL=new T.PerspectiveCamera(25,1,.5,60);let letraC={};function letraY(larg){const ch=innerWidth+'x'+innerHeight;if(letraC.ch!==ch){const v=VJ('base'),as=innerWidth/innerHeight,tg=Math.tan(cam.fov*PI/360),ui=mob()?210:84,d=Math.max(v.h*innerHeight/Math.max(200,innerHeight-ui)/2/tg,v.w/2/tg/as)+.3;camL.aspect=as;camL.position.set(0,v.c[1]+Math.sin(v.el)*d,Math.cos(v.el)*d);camL.lookAt(0,v.c[1],0);camL.setViewOffset(innerWidth,innerHeight,0,(mob()?.075:-.015)*innerHeight,innerWidth,innerHeight);camL.updateMatrixWorld();const p=v3(0,1-2*(mob()?112:78)/innerHeight,.5).unproject(camL).sub(camL.position);letraC={ch,y:camL.position.y+p.y*(-1.785-camL.position.z)/p.z}}return letraC.y-larg*.137}
function projeta(p,g=casa){const v=g.localToWorld(v3(...p)).project(cam);return[(v.x*.5+.5)*innerWidth,(-v.y*.5+.5)*innerHeight]}

/* ================= quadro ================= */
let abL=0,ult=0,lento=0,DPR=1,rodando=false,mesT=0,yawAnt=0,vyAnt=0;
function passo(dt){tempo.value+=dt;T0+=dt;for(let i=0;i<fila.length;i++){const f=fila[i];f.t-=dt;if(f.t<=0){fila.splice(i--,1);f.f()}}
 empX=empZ=empY=0;bamba.dx=0;const M=MES[estado];
 if(mesAt===estado)M.passo?.(dt);
 /* tampa */
 lid.v+=((lid.z-lid.a)*(lid.z?60:46)-lid.v*(lid.z?8:5))*dt;lid.a+=lid.v*dt;if(lid.a<0&&!lid.z){if(lid.bat){lid.bat=0;som.pouso(1);som.quique(.3);tranco(rnd(-.3,.3),.5,.25)}lid.a=0;lid.v*=-.2;if(!mA.on)mini.visible=false}
 tampa.rotation.x=-lid.a;const luaba=lid.a!==lid.ant;lid.ant=lid.a;
 for(const f of folhas){f.passo(dt,vento&&!aberta()&&!f.ativa&&f.k===estado&&f.k<13&&!f.quer?vento:0);if(!vento&&!f.ativa&&(f.b[0]||f.b[1])&&f.k===estado){f.b[0]*=.8;f.b[1]*=.8;if(Math.abs(f.b[0])<.002)f.b=[0,0];f.sujo=true}if(f.sujo||(luaba&&!f.quer)){f.molda(lid.a);f.sujo=false}}
 /* mês vira quando a folha passa do alto */
 const n=viradas();if(n!==estado){estado=n;cor(n);mesT=.32;if(mesAt>0){MES[mesAt].sai?.();mesAt=-1;vento=0;cancela('mes');apaga=0}}
 if(mesT>0&&(mesT-=dt)<=0){if(estado===13){mesAt=13;if(modo!=='final')vaiFinal()}else trocaMes(estado)}
 if(estado!==4&&estado!==5)molhado*=Math.exp(-dt*5);
 fundo.r.value+=dt*(4+fundo.r.value*2.6);letras.forEach(l=>l.userData.u.value=fundo.r.value);gobo.uM.value=Math.min(1,gobo.uM.value+dt*2.2);
 const kl=1-Math.exp(-dt*3.4);escuro+=((apaga?1:0)-escuro)*(1-Math.exp(-dt*(apaga?16:10)));const pis=apaga&&escuro<.9&&Math.random()<.4?.6:1;
 luz.c.lerp(tmpC.set(M.sol||'#ffe9c8'),kl);luz.i+=((M.si||4.2)*.86-luz.i)*kl;luz.h+=((M.ci||1.15)*.87-luz.h)*kl;luz.p.lerp(v3(...M.lp),kl);luz.amb.lerp(tmpC.set(M.amb||'#fff6ea'),kl);luz.g.lerp(tmpC.set(M.bg),kl);
 const rel=gobo.uV.value;sol.color.copy(luz.c);const ab=aberta()?1:0;abL+=(ab-abL)*kl;sol.intensity=mix(luz.i,Math.max(luz.i,3.6),abL)*mix(1,Math.max(.1,abL*.7,Math.min(1.3,rel)),escuro)*pis;ceu.intensity=mix(luz.h,Math.max(.95,luz.h),abL)*mix(1,mix(.44,.8,abL)+rel*.16,escuro);ceu.color.copy(luz.amb);ceu.groundColor.copy(luz.g).lerp(tmpC.set('#fff'),.25);sol.position.copy(luz.p);
 /* casa balança */
 for(const e of['x','z'])bamba['v'+e]+=(-150*bamba[e]-9*bamba['v'+e])*dt,bamba[e]+=bamba['v'+e]*dt;bamba.vy-=11*dt;bamba.y+=bamba.vy*dt;if(bamba.y<0){if(bamba.vy<-.5)som.quique(cl(-bamba.vy*.2));bamba.y=0;bamba.vy*=-.22;if(Math.abs(bamba.vy)<.2)bamba.vy=0}
 let sx=0,sy=0,sr=0;if(sac>0){sac-=dt;const u=1.25-sac,en=Math.sin(cl(u/1.25)*PI);sx=Math.sin(u*21)*.11*en;sy=.15*en+Math.abs(Math.sin(u*21))*.05*en;sr=Math.sin(u*21+.5)*.12*en;empX=Math.sin(u*21)*170*en;empY=Math.sin(u*42)*70*en;empZ=Math.cos(u*17)*80*en}
 const ay=cl((K.vy-vyAnt)/Math.max(dt,.004),-90,90);vyAnt=K.vy;if(Math.abs(ay)>9){empX+=ay*.42;empZ+=Math.abs(ay)*.12}
 if(Math.abs(bamba.vx)+Math.abs(bamba.vz)>.9){empZ+=bamba.vx*6;empX+=bamba.vz*6}
 casa.position.set(bamba.dx+sx,bamba.y+sy,0);casa.rotation.set(bamba.x*.12,0,bamba.z*.12+sr);
 /* porta */
 portaA.v+=((portaA.z-portaA.a)*portaA.k-portaA.v*(portaA.z?7:4))*dt;portaA.a+=portaA.v*dt;if(portaA.a<0){portaA.a=0;if(portaA.bat){portaA.bat=0;som.porta();tranco(0,1.7,.5)}portaA.v=0}portaA.treme*=Math.exp(-dt*11);porta.rotation.y=-portaA.a;folhaPorta.position.x=portaA.treme>.02?Math.sin(T0*130)*.006*portaA.treme:0;luzD.intensity=cl(portaA.a)*2.6+escuro*.35;matAzul.emissive.set('#0a7cc4');matAzul.emissiveIntensity=escuro*.12;
 if(placa.visible){pl.v+=(-70*pl.a-2.6*pl.v)*dt;pl.a+=pl.v*dt;placa.rotation.x=pl.a*.5}
 if(mA.on){mA.ry+=(mA.ryA-mA.ry)*(1-Math.exp(-dt*(mA.canta?4:15)));mA.x+=(mA.xA-mA.x)*(1-Math.exp(-dt*5));mA.vy=(mA.vy||0);if(mA.jy){mA.vy=mA.jy;mA.jy=0}mA.vy-=11*dt;mA.y+=mA.vy*dt;if(mA.y<0){if(mA.vy<-.5){mA.sq=1;som.quique(.25)}mA.y=0;mA.vy=0}mA.sq*=Math.exp(-dt*12);if(mA.canta){mA.ryA=-1.9+Math.sin(T0*7)*.35;miniC.rotation.x=Math.sin(T0*14)*.07;if(Math.sin(T0*14)>.96&&mA.y===0)mA.jy=.45}else miniC.rotation.x*=.8;mini.position.set(mA.x,.024+mA.y,-.045);miniC.rotation.y=mA.ry;miniC.scale.set(1+mA.sq*.16,1-mA.sq*.2,1+mA.sq*.16).multiplyScalar(mA.k);mA.ty+=(mA.tyA-mA.ty)*(1-Math.exp(-dt*16));toalha.position.set(-.27,mA.ty+(mA.tyA>0?Math.sin(T0*44)*.0025:0),0);toalha.visible=mA.ty>-.12}
 else if(mini.visible){miniPulo*=Math.exp(-dt*7);miniC.position.y=Math.abs(Math.sin(miniPulo*9))*.05*miniPulo}
 for(const b of bolhas)if(b.t<1.6){b.t+=dt;b.v.multiplyScalar(Math.exp(-dt*1.6));b.v.y+=dt*.15;b.p.addScaledVector(b.v,dt);b.m.position.copy(b.p);if(b.t>=1.6||(b.t>.9&&Math.random()<dt*2)){b.t=9;b.m.position.y=-9;tom(1600,2600,.03,.05)}}
 passoAgua(dt);passoContas(dt);passoFisica(dt);
 if(TAP.on&&TAP.S<TAP.max){const s=TAP.S;TAP.v+=(s<.9?2.6:s<1.4?3.4:-1.05)*dt;TAP.v=Math.max(.5,TAP.v);TAP.S=Math.min(TAP.max,s+(calmo?9:TAP.v)*dt);TAP.molda();if((TAP.S*9|0)!==(s*9|0))sopro(1400,700,.05,.1,1);if(TAP.S>=TAP.max)som.pouso(1)}
 camera(dt);
 if(modo==='porta'&&!atende&&(ocioso+=dt)>11){batidas=0;vista('base');fala(MES[estado].f);ocioso=0;dicaFoi('bate')}
 if(modo==='base'&&estado===0&&T0>7&&!dica.feitas.puxa&&!dica.q)dicaVai('puxa','pull the roof up','beiral')
}
function desenha(){rdr.setRenderTarget(alvoG);rdr.render(cenaG,camG);rdr.setRenderTarget(null);rdr.render(cena,cam);
 if(TAP.on){casa.updateMatrixWorld();painelFinal()}
 if(dica.q){let p;if(dica.q.onde==='beiral'){p=projeta([mob()?-.2:.3,.44,D/2+.2]);p[1]+=mob()?52:58;p[0]-=10}else if(dica.q.onde==='porta'){p=projeta([-L/2,.08,.25]);p[0]+=mob()?-20:66;p[1]+=mob()?46:26}else{const c=coisas.find(c=>c.mesa&&!c.dentro);if(!c){dica.q=null;$('#dica').classList.remove('on');return}p=projeta(c.b.position.toArray(),giro);p[0]+=62;p[1]+=mob()?66:54}
  const vira_=dica.q.onde==='beiral'&&Math.cos(K.yaw)<.35;$('#dica').style.visibility=vira_?'hidden':'';const w=$('#dica').offsetWidth;$('#dica').style.transform=`translate(${cl(p[0],mob()?66:90,innerWidth-w-16)|0}px,${Math.min(p[1],innerHeight-(mob()?170:46))|0}px)`}}
function quadro(t){if(!rodando)return;requestAnimationFrame(quadro);const dt=Math.min(.05,(t-ult)/1000||.016);ult=t;let r=dt;while(r>1e-4){const d=Math.min(r,1/60);passo(d);r-=d}
 desenha();lento=mix(lento,dt>.027?1:0,.04);if(lento>.72&&DPR>.75&&T0>3){DPR=Math.max(.75,DPR-.25);lento=0;tamanho()}}
function tamanho(){rdr.setPixelRatio(DPR);rdr.setSize(innerWidth,innerHeight,false)}
addEventListener('resize',()=>{tamanho();const v=VJ(vis);A_.el=v.el});

/* ================= mão ================= */
const rc=new T.Raycaster,ndc=new T.Vector2;const PX=(e,p,t,pai=casa,r)=>{const m=new T.Mesh(new T.BoxGeometry(...e),new T.MeshBasicMaterial);m.visible=false;m.position.set(...p);if(r)m.rotation.x=r;m.userData.t=t;pai.add(m);return m};
const pxFrente=PX([LP,LS+.06,.17],[0,-LS/2-.02,.09],'telhado',abaF),pxTras=PX([LP,LS+.06,.17],[0,-LS/2-.02,.09],'costas',abaT),pxPorta=PX([.09,.62,.42],[-L/2-.03,.31,0],'porta'),pxCasa=PX([L,H+.12,D],[0,(H+.12)/2,0],'casa'),pxMini=PX([.46,.44,.36],[MINI.x,.22,MINI.z],'mini');
function raio_(e){ndc.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);rc.setFromCamera(ndc,cam)}
function acha(e){raio_(e);const l=[];if(modo==='final')return null;if(aberta()){coisas.forEach(c=>{if(c.m.visible)l.push(c.m)});l.push(pxMini);const h=rc.intersectObjects(l,true);const q=h.find(x=>{let o=x.object;while(o&&!o.userData.t)o=o.parent;x.d=o;return o});if(q)return q.d.userData;return rc.intersectObject(pxCasa).length?{t:'dentro'}:null}
 l.push(pxFrente,pxTras,pxPorta,pxCasa);const M=MES[mesAt];if(M?.g)l.push(M.g);if(M?.o?.visible)l.push(M.o);const h=rc.intersectObjects(l,true);for(const x of h){let o=x.object;while(o&&!o.userData.t)o=o.parent;if(!o)continue;return o.userData}return null}
let P=null;const DR=[],pertoDaJanela=()=>innerHeight*.42;
cv.addEventListener('pointerdown',e=>{if(e.button)return;try{cv.setPointerCapture(e.pointerId)}catch{}if(P)return;const a=acha(e);ocioso=0;P={id:e.pointerId,x:e.clientX,y:e.clientY,lx:e.clientX,ly:e.clientY,a,t:performance.now(),m:'?',vx:0};
 if(a?.t==='coisa'){P.m='coisa?';P.c=a.c}cv.classList.add('pega')});
cv.addEventListener('pointermove',e=>{if(!P||e.pointerId!==P.id){if(!P&&e.pointerType==='mouse'){const a=acha(e);cv.classList.toggle('puxa',a?.t==='telhado');cv.classList.toggle('dedo',!!a&&!['telhado','costas','dentro'].includes(a.t)&&!(a.t==='casa'&&!MES[mesAt]?.casa));cv.style.cursor=''}return}
 const dx=e.clientX-P.x,dy=e.clientY-P.y,mx=e.clientX-P.lx,my=e.clientY-P.ly;P.lx=e.clientX;P.ly=e.clientY;
 if(P.m==='?'&&Math.hypot(dx,dy)>8){if((P.a?.t==='telhado'||P.a?.t==='costas')&&Math.abs(dy)>Math.abs(dx)*1.05&&modo==='base'){const costas=Math.cos(K.yaw)<0,sobe=dy<0,ida=P.a.t==='telhado'?sobe:!sobe;const n=folhas.reduce((s,f)=>s+(f.k<13&&f.quer?1:0),0),f=ida?folhas[n]:folhas[n-1];if(f&&f.k<13&&!f.roteiro){P.m='folha';dicaFoi('puxa');P.f=f;P.ida=ida;P.g0=f.th;P.y0=e.clientY;f.ativa=true;som.folha();const p=rc.intersectObject(pxFrente)[0];f.pega=p?cl(casa.worldToLocal(p.point.clone()).x/LP+.5):.5;P.f.alvo=f.th}else P.m='gira'}
  else P.m='gira';if(P.m==='gira'){girando=1;semMola=1}}
 if(P.m==='coisa?'&&Math.hypot(dx,dy)>7){P.m='coisa';dicaFoi('guarda');if(P.c.dentro)poe(P.c,false)}
 if(P.m==='gira'){const d=mx*.0072;K.yaw+=d;const dt=Math.max(4,performance.now()-(P.tm||performance.now()-16));P.tm=performance.now();K.vy=mix(K.vy,d/dt*1000,.45);A_.yaw=K.yaw;if(modo==='base'||modo==='porta')A_.el=cl(A_.el+my*.0026,.06,1.05)}
 if(P.m==='folha'){const u=(P.y0-e.clientY)/(innerHeight*(mob()?.34:.44));P.vf=mix(P.vf||0,-my,.5);const g=P.ida?TMIN+u*3.9:TMAX+u*3.9;P.f.alvo=cl(g,TMIN,TMAX)}
 if(P.m==='coisa')mira(e)});
function mira(e){raio_(e);const o=rc.ray.origin.clone(),d=rc.ray.direction;const y=.98,t=(y-o.y)/d.y,p=giro.worldToLocal(o.addScaledVector(d,t));p.x=cl(p.x,-1.5,1.5);p.z=cl(p.z,-.4,1.9);P.c.seg=p}
function solta(e){if(!P||e.pointerId!==P.id)return;const q=P;P=null;cv.classList.remove('pega');girando=0;
 if(q.m==='gira'){if(performance.now()-(q.tm||0)>90)K.vy=0;K.vy=cl(K.vy,-14,14);if(modo!=='base'){semMola=0;A_.yaw=VJ(vis).yaw+Math.round((K.yaw-VJ(vis).yaw)/(2*PI))*2*PI;A_.el=VJ(vis).el}return}
 if(q.m==='folha'){const f=q.f;f.alvo=null;const v=q.vf||0;f.quer=v>5?1:v<-5?0:f.th>PI*.42?1:0;f.w=cl(f.w+v*.12,-9,9);dicaFoi(f.quer?'puxa':'');return}
 if(q.m==='coisa'){const c=q.c,p=c.b.position;c.seg=null;c.b.velocity.scale(.35,c.b.velocity);if(aberta()&&Math.abs(p.x)<L/2+.05&&p.z<D/2+.12&&p.z>-.4){const t=.2;c.b.velocity.set((cl(p.x,-.3,.5)-p.x)/t,.4,(.05-p.z)/t);c.b.collisionFilterMask=0;c.b.linearDamping=0;c.voo=t}return}
 if(q.m==='coisa?'){joga(q.c);return}
 if(e.type==='pointercancel')return;toca(q.a)}
cv.addEventListener('pointerup',solta);cv.addEventListener('pointercancel',solta);
function toca(a){const M=MES[mesAt];if(modo==='final')return;if(!a){if(modo==='porta'&&!atende){batidas=0;dicaFoi('bate');vista('base');fala(MES[estado].f)}else if(modo==='aberta')fecha();else if(M?.casa)M.toca();return}
 if(a.t==='telhado')vira(1);else if(a.t==='costas')vira(estado?-1:1);else if(a.t==='porta')bate();else if(a.t==='mini'){miniPulo=1;fala(['“Nobody in here.”','“This is a box.”','“Shh.”'][nAi++%3],1);voz('nobody in here',1);som.quique(.3)}
 else if(a.t==='mes')M?.toca?.();else if(a.t==='fruta'){const b=a.f.b;b.wakeUp();b.velocity.set(rnd(-1.6,1.6),rnd(2.8,3.8),rnd(-2.4,-.8));b.angularVelocity.set(rnd(-9,9),rnd(-5,5),rnd(-9,9));som.quique(.6);fala(['Mangosteen.','Do not juggle.'])}
 else if(a.t==='bicho')assusta();else if(a.t==='roupa')M.roupa(a.i);else if(a.t==='lua'){lua.toca();fala(['Dimmer.','Still free.'])}else if(a.t==='lamp')M.lamp(a.i);
 else if(a.t==='casa'){if(M?.casa)M.toca();else{tranco(rnd(-.6,.6),rnd(.9,1.4)*(Math.random()<.5?-1:1),.55);som.quique(.5)}}}
let roda=0,rodaT=0;addEventListener('wheel',e=>{if(!rodando)return;const t=performance.now();if(t-rodaT<380)return;if(t-rodaT>900)roda=0;roda+=e.deltaY;if(Math.abs(roda)>30){rodaT=t;const d=Math.sign(roda);roda=0;vira(d)}},{passive:true});
addEventListener('keydown',e=>{if(!rodando||e.metaKey||e.ctrlKey||e.altKey)return;const k=e.key,em=e.target.closest?.('button,a');if(k==='ArrowUp'||k==='PageDown')vira(1);else if(k==='ArrowDown'||k==='PageUp')vira(-1);else if(k==='ArrowLeft'||k==='ArrowRight'){semMola=1;K.vy+=k==='ArrowLeft'?-2.4:2.4}else if(k==='o'||k==='O')aberta()?fecha():abre();else if(k==='k'||k==='K')bate();else if(k==='s'||k==='S')sacode();else if((k==='Enter'||k===' ')&&!em)vira(1);else if(k==='Escape'){if(aberta())fecha();else if(modo==='final')vira(-1)}else return;e.preventDefault()});
$('#bV').onclick=()=>vira(1);$('#bA').onclick=()=>aberta()?fecha():abre();$('#bB').onclick=bate;$('#bS').onclick=sacode;$('#logo').onclick=()=>irPara(0);
$('#som').onclick=e=>{mudo=!mudo;e.currentTarget.textContent=mudo?'Sound off':'Sound on';e.currentTarget.setAttribute('aria-pressed',!mudo)};
$('#meses').innerHTML=NM.map((m,i)=>`<li><button aria-label="${m}">${m[0]}</button></li>`).join('');document.querySelectorAll('#meses button').forEach((b,i)=>b.onclick=()=>irPara(i+1));
{const c=document.createElement('canvas');c.width=c.height=220;const x=c.getContext('2d'),d=x.createImageData(220,220);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}x.putImageData(d,0,0);$('#grao').style.background=`url(${c.toDataURL()}) 0 0/110px`}

/* ================= entrada ================= */
entrada({lang:'en',nome:'hue',perfil:'hue',peca:'img/casinha.webp',alt:'hue’s 2027 calendar, a little house with a red paper roof and a blue door',imagens:['img/blazer.webp'],abrir(im){AC();imagem=im['img/blazer.webp'];monta();rodando=true;ult=performance.now();requestAnimationFrame(quadro);fala(MES[0].f);depois(1.6,()=>dicaVai('puxa','pull the roof up','beiral'));$('#cv').focus({preventScroll:true})}});
function monta(){if(folhas.length)return;DPR=Math.min(2,devicePixelRatio||1);tamanho();verso();pinta28();for(let k=0;k<NF;k++){const f=new Folha(k);folhas.push(f);f.molda(0);f.sujo=false}fazCoisas();mini.visible=false;escreve('hue',MES[0].tx);$('#logo').classList.add('some');letras[letraAt].userData.v.value=1;fundo.r.value=30;const v=VJ('base');K.el=v.el+.35;K.yaw=v.yaw+1.1;A_.yaw=v.yaw;A_.el=v.el;K.d=11}
