/* Cena: malhas, luz, sombra e tinta da bandeja. A bandeja é uma volta completa de um perfil: serve de malha, de forma da cavidade e de mapa para pintar. */
const TAU=Math.PI*2,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255),lin=c=>c.map(v=>Math.pow(v,2.2)),LH=h=>lin(hex(h));
const vs=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],va=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],vk=(a,k)=>[a[0]*k,a[1]*k,a[2]*k],dt3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cx3=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nm=a=>vk(a,1/(Math.hypot(...a)||1)),vmix=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
/* quaternions [x,y,z,w] */
const qe=(e,a)=>{const s=Math.sin(a/2);return[e[0]*s,e[1]*s,e[2]*s,Math.cos(a/2)]},qm=(a,b)=>[a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]],qi=q=>[-q[0],-q[1],-q[2],q[3]],qv=(q,v)=>{const u=[q[0],q[1],q[2]],t=vk(cx3(u,v),2);return va(va(v,t,q[3]),cx3(u,t))};
const qs=(a,b,t)=>{let d=a[0]*b[0]+a[1]*b[1]+a[2]*b[2]+a[3]*b[3],s=1;if(d<0){d=-d;s=-1}let x,y;if(d>.9995){x=1-t;y=t}else{const o=Math.acos(d),k=Math.sin(o);x=Math.sin((1-t)*o)/k;y=Math.sin(t*o)/k}const r=a.map((v,i)=>v*x+b[i]*y*s),l=Math.hypot(...r);return r.map(v=>v/l)};
const qbase=(x,y,z)=>{const m=[x[0],x[1],x[2],y[0],y[1],y[2],z[0],z[1],z[2]],t=m[0]+m[4]+m[8];let q;if(t>0){const s=.5/Math.sqrt(t+1);q=[(m[5]-m[7])*s,(m[6]-m[2])*s,(m[1]-m[3])*s,.25/s]}else if(m[0]>m[4]&&m[0]>m[8]){const s=2*Math.sqrt(1+m[0]-m[4]-m[8]);q=[.25*s,(m[3]+m[1])/s,(m[6]+m[2])/s,(m[5]-m[7])/s]}else if(m[4]>m[8]){const s=2*Math.sqrt(1+m[4]-m[0]-m[8]);q=[(m[3]+m[1])/s,.25*s,(m[7]+m[5])/s,(m[6]-m[2])/s]}else{const s=2*Math.sqrt(1+m[8]-m[0]-m[4]);q=[(m[6]+m[2])/s,(m[7]+m[5])/s,.25*s,(m[1]-m[3])/s]}return q};
const M4=(q,t,s=1)=>{const S=Array.isArray(s)?s:[s,s,s],x=qv(q,[S[0],0,0]),y=qv(q,[0,S[1],0]),z=qv(q,[0,0,S[2]]);return new Float32Array([...x,0,...y,0,...z,0,...t,1])},mm=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o},Q0=[0,0,0,1];

/* ---------- a forma da bandeja dela ---------- */
const NB=16,RB=.228,CY=.172,FY=.1,PAS=TAU/NB,RI=.7,CORE=[1,.125];
const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25},smax=(a,b,k)=>-smin(-a,-b,k);
function bola2(th){const f=((th/PAS)%1+1)%1,d=(f-.5)*PAS,r=x=>Math.sqrt(Math.max(0,RB*RB-Math.sin(x)**2));return[smax(r(d),r(d-Math.sign(d)*PAS),.022),Math.cos(d)]}
function sd2(r,y,b){return smax(smin(Math.hypot(r-b[1],y-CY)-b[0],Math.max(r-1.03,Math.abs(y-FY/2)-FY/2),.03),-y,.016)}
const sd3=p=>sd2(Math.hypot(p[0],p[2]),p[1],bola2(Math.atan2(p[2],p[0])));
const grad=(f,p,e=.004)=>nm([f([p[0]+e,p[1],p[2]])-f([p[0]-e,p[1],p[2]]),f([p[0],p[1]+e,p[2]])-f([p[0],p[1]-e,p[2]]),f([p[0],p[1],p[2]+e])-f([p[0],p[1],p[2]-e])]);
const raioAte=(f,a,mx)=>{const c=Math.cos(a),s=Math.sin(a);let t=mx;const g=t=>f(CORE[0]+c*t,CORE[1]+s*t);const st=mx/50;while(t>st&&g(t)>0)t-=st;let lo=t,hi=t+st;for(let i=0;i<12;i++){const m=(lo+hi)/2;g(m)>0?hi=m:lo=m}return[CORE[0]+c*lo,CORE[1]+s*lo]};
const A0=Math.PI+Math.atan2(CORE[1]-FY,1-RI),A1=-(Math.PI-Math.atan2(CORE[1],1-RI)),AO=Math.atan2(-CORE[1],.13);
/* grade de volta: linhas(th) devolve lista de [r,y,extra] */
function volta(nu,linhas,normal,ext){const P=[],I=[];let nv;for(let i=0;i<=nu;i++){const u=i/nu,th=(i%nu)/nu*TAU,L=linhas(th);nv=L.length;L.forEach((l,j)=>{const p=[Math.cos(th)*l[0],l[1],Math.sin(th)*l[0]],n=normal(p,l,j,th),e=ext(p,l,j,u,n);P.push(...p,...n,u,l[2]??-1,...e);if(i<nu&&j<nv-1){const a=i*nv+j;I.push(a,a+1,a+nv,a+1,a+nv+1,a+nv)}})}return{P:new Float32Array(P),I:new Uint32Array(I),nv,nu}}
function malhaBandeja(q){const nu=NB*q,ns=q*2+12;return volta(nu,th=>{const b=bola2(th),L=[[0,FY],[.3,FY],[.55,FY]];for(let j=0;j<=ns;j++){const a=mix(A0,A1,j/ns),p=raioAte((r,y)=>sd2(r,y,b),a,j==0||j==ns?Math.hypot(1-RI,.03):.5);L.push([Math.max(j&&j<ns?0:RI,p[0]),p[1],j/ns])}L[3]=[RI,FY,0];L[L.length-1]=[RI,0,1];L.push([.55,0,2],[.3,0,2],[0,0,2]);return L},
 (p,l)=>l[0]<=RI?[0,l[1]>.05?1:-1,0]:grad(sd3,p),
 (p,l,j,u,n)=>{const th=u*TAU,b=bola2(th),r=l[0],ci=Math.hypot(r-b[1],p[1]-CY)-b[0],la=p[1]-FY,chao=l[1]>.05&&r<=RI?1:l[1]>.05&&r<1?ss(-.012,.012,ci-la):0,tr=n[1]<-.8&&p[1]<.02?2:0;let ao=0;for(const h of[.03,.08,.16,.28])ao+=cl(sd3(va(p,n,h))/h)/4;return[tr?0:chao,tr?0:ss(.1,1,(b[0]-.1)/(RB-.1))*(1-chao),mix(.25,1,ao),0]})}
/* o molde de silicone: por fora um puxadinho, por dentro a cavidade dela */
const ABA=1.36,TA=.62,rAba=th=>{let d=Math.atan2(Math.sin(th-TA),Math.cos(th-TA));return ABA+.2*Math.exp(-Math.pow(d/.17,4))},GR=.055;
const sdM=(r,y,b,ra)=>smin(sd2(r,y,b)-GR,Math.hypot(Math.max(r-ra+.035,0),Math.max(Math.abs(y-.035)-.002,0))-.034,.07),sdM3=p=>{const t=Math.atan2(p[2],p[0]);return sdM(Math.hypot(p[0],p[2]),p[1],bola2(t),rAba(t))};
function malhaMolde(q){const nu=NB*q,ns=q*2+6,nc=q+10;return volta(nu,th=>{const b=bola2(th),ra=rAba(th),L=[[0,FY+GR,0],[.35,FY+GR,0],[RI,FY+GR,0]],a0=Math.PI-.1,a1=Math.atan2(.02-CORE[1],ra-1);for(let j=1;j<=ns;j++){const t=j/ns,p=raioAte((r,y)=>sdM(r,y,b,ra),mix(a0,a1,Math.pow(t,.8)),.75);L.push([p[0],p[1],0])}
  let bo=1;for(let r=1.25;r>1;r-=.004)if(sd2(r,.004,b)<0){bo=r;break}L.push([ra-.02,.0,2],[mix(ra,bo,.5),0,2],[bo+.012,0,2]);const ai=Math.atan2(-CORE[1],bo-1);for(let j=0;j<=nc;j++){const p=j==nc?[RI,FY]:raioAte((r,y)=>sd2(r,y,b),mix(ai,A0,j/nc),.5);L.push([p[0],Math.max(0,p[1]),1])}L.push([.35,FY,1],[0,FY,1]);return L},
 (p,l)=>l[2]==2?[0,-1,0]:l[2]==1?(l[0]<=RI?[0,-1,0]:vk(grad(sd3,p),-1)):l[0]<=RI?[0,1,0]:grad(sdM3,p),
 (p,l,j,u,n)=>{const f=l[2]==1?q=>-sd3(q):l[2]==2?q=>.3:sdM3;let ao=0;for(const h of[.03,.08,.16])ao+=cl(f(va(p,n,h))/h)/3;return[l[2]==1?1:0,0,mix(.35,1,ao),0]})}

/* ---------- peças simples ---------- */
function torno(perf,nu=40,map=p=>p){/* perf: [r,y,(cor)] */const P=[],I=[],n=perf.length;const pt=(i,j)=>{const a=i/nu*TAU;return map([Math.cos(a)*perf[j][0],perf[j][1],Math.sin(a)*perf[j][0]],a,j)};for(let i=0;i<=nu;i++)for(let j=0;j<n;j++){const p=pt(i,j),j0=Math.max(0,j-1),j1=Math.min(n-1,j+1),tv=vs(pt(i,j1),pt(i,j0)),tu=perf[j][0]<1e-4?vs(pt(i+.5,j?j-1:1),pt(i-.5,j?j-1:1)):vs(pt(i+.5,j),pt(i-.5,j));let N=nm(cx3(tv,tu));if(perf[j][0]<1e-4)N=[0,Math.sign(N[1])||1,0];P.push(...p,...N,i/nu,j/(n-1),0,0,perf[j][2]??1,perf[j][3]||0);if(i<nu&&j<n-1){const a=i*n+j;I.push(a,a+1,a+n,a+1,a+n+1,a+n)}}return{P:new Float32Array(P),I:new Uint32Array(I)}}
function cano(pts,r,ns=12,cor=0){const P=[],I=[],n=pts.length;for(let i=0;i<n;i++){const t=nm(vs(pts[Math.min(n-1,i+1)],pts[Math.max(0,i-1)])),a=nm(cx3(t,Math.abs(t[1])>.9?[1,0,0]:[0,1,0])),b=cx3(t,a),R=typeof r=='function'?r(i/(n-1)):r;for(let j=0;j<=ns;j++){const w=j/ns*TAU,N=va(vk(a,Math.cos(w)),b,Math.sin(w));P.push(...va(pts[i],N,R),...N,j/ns,i/(n-1),0,0,1,cor);if(i<n-1&&j<ns){const k=i*(ns+1)+j;I.push(k,k+1,k+ns+1,k+1,k+ns+2,k+ns+1)}}}return{P:new Float32Array(P),I:new Uint32Array(I)}}
function caixa(w,h,d,c=[0,0,0],cor=0){const P=[],I=[];[[0,1],[0,-1],[1,1],[1,-1],[2,1],[2,-1]].forEach(([e,s])=>{const N=[0,0,0];N[e]=s;const a=(e+1)%3,b=(e+2)%3,k=P.length/12;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([x,y])=>{const p=[0,0,0];p[e]=s;p[a]=x;p[b]=y;P.push(p[0]*w/2+c[0],p[1]*h/2+c[1],p[2]*d/2+c[2],...N,(p[0]+1)/2,(1+p[2])/2,0,0,1,cor)});I.push(k,k+1,k+2,k,k+2,k+3)});return{P:new Float32Array(P),I:new Uint32Array(I)}}
function junta(...ms){let np=0,ni=0;ms.forEach(m=>{np+=m.P.length;ni+=m.I.length});const P=new Float32Array(np),I=new Uint32Array(ni);let a=0,b=0;ms.forEach(m=>{P.set(m.P,a);I.set(m.I.map(i=>i+a/12),b);a+=m.P.length;b+=m.I.length});return{P,I}}
function gira(m,q,t=[0,0,0]){for(let i=0;i<m.P.length;i+=12){const p=va(qv(q,[...m.P.subarray(i,i+3)]),t),n=qv(q,[...m.P.subarray(i+3,i+6)]);m.P.set([...p,...n],i)}return m}
const arco=(c,r,a0,a1,n,f)=>Array.from({length:n+1},(_,i)=>{const a=mix(a0,a1,i/n);return f(c,Math.cos(a)*r,Math.sin(a)*r)});

/* ---------- shaders ---------- */
const VSC=`#version 300 es
precision highp float;precision highp int;precision highp sampler2D;
layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec2 aU;layout(location=3) in vec4 aE;
uniform mat4 uM,uVP;uniform int uDef;uniform float uPu[16];uniform vec4 uDo,uCe;uniform sampler2D uAlt;uniform float uIn;
out vec3 vP,vN,vL;out vec2 vU;out vec4 vE;
const float ST=${(PAS).toFixed(8)};
float S(ivec2 c){return texelFetch(uAlt,clamp(c,ivec2(0),ivec2(127)),0).r;}
void main(){vec3 p=aP,n=aN;vL=aP;vU=aU;vE=aE;
if(uDef==1){int i=min(15,int(aU.x*16.));float a=(float(i)+.5)*ST;vec3 c=vec3(cos(a),${CY},sin(a));float h=uPu[i]*aE.y;p+=(p-c)*h*vec3(-.16,.5,-.16)+vec3(0,h*.09,0);if(uIn!=0.)p+=n*uIn;}
if(uDef==2){vec2 d=uDo.xy;float s=dot(p.xz,d)-uDo.z,k=abs(uDo.w)+1e-4;if(s>0.){s*=1.+uCe.x*smoothstep(0.,1.2,s);float am=uCe.y,a=min(k*s,am),r=max(0.,s-am/k),h=p.y-.06;float al=sin(a)/k+cos(a)*r-sin(a)*h,y=.06+(1.-cos(a))/k+sin(a)*r+cos(a)*h;vec2 q=p.xz-d*dot(p.xz,d);p=vec3(q.x+d.x*(uDo.z+al),y,q.y+d.y*(uDo.z+al));float nd=dot(n.xz,d);vec2 nq=n.xz-d*nd;float n1=nd*cos(a)-n.y*sin(a),n2=nd*sin(a)+n.y*cos(a);n=vec3(nq.x+d.x*n1,n2,nq.y+d.y*n1);}}
if(uDef==3){ivec2 c=ivec2(aU);float h=S(c);p=vec3(aP.x,h,aP.z);vE.x=1.-texelFetch(uAlt,c,0).g;n=normalize(vec3(S(c-ivec2(1,0))-S(c+ivec2(1,0)),${(2*2.7/127).toFixed(6)},S(c-ivec2(0,1))-S(c+ivec2(0,1))));}
if(uDef==4&&p.y<.34){float t=1.-p.y/.34;p.xz+=uCe.xy*t*t;p.y+=uCe.z*t*t;p.xz*=1.+uCe.w*smoothstep(0.,.5,t)*(1.-smoothstep(.75,1.,t)*.4);}
vec4 w=uM*vec4(p,1);vP=w.xyz;vN=mat3(uM)*n;gl_Position=uVP*w;}`;
const FSS=`#version 300 es
precision mediump float;void main(){}`;
const FSC=`#version 300 es
precision highp float;precision highp int;precision highp sampler2D;precision highp sampler2DShadow;
in vec3 vP,vN,vL;in vec2 vU;in vec4 vE;out vec4 o;
uniform int uMat;uniform vec3 uCor,uCor2,uL,uSol,uCeu,uOlho,uJx,uJy;uniform vec4 uPr,uBl[14],uBo;uniform mat4 uLP;uniform sampler2DShadow uSo;uniform sampler2D uPi,uPa,uMa,uTo;uniform float uT,uUm,uRecS,uQ;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
vec3 li(vec3 c){return pow(c,vec3(2.2));}
float cx(float q,float a,float b){return smoothstep(-a-b,-a+b,q)*(1.-smoothstep(a-b,a+b,q));}
/* sol pela janela: caixilhos e umas folhas que balançam */
float gobo(vec3 p){vec2 q=p.xz-uL.xz/uL.y*p.y;float a=.42;q=mat2(cos(a),-sin(a),sin(a),cos(a))*(q-vec2(.15,-.1));float w=cx(q.x,3.1,.09)*cx(q.y,2.05,.09);w*=1.-.9*cx(q.x+1.62,.045,.05);w*=1.-.9*cx(q.x-1.5,.045,.05);
 float f=0.;for(int i=0;i<7;i++){float fi=float(i);vec2 c=vec2(2.95-fi*.27,-1.95+.5*sin(fi*2.1)+fi*.05)+vec2(sin(uT*.8+fi)*.03,cos(uT*.6+fi*1.7)*.04);vec2 d=q-c;float b=fi*1.3+.4+sin(uT*.7+fi)*.12;d=mat2(cos(b),-sin(b),sin(b),cos(b))*d;f=max(f,1.-smoothstep(.75,1.2,length(d/vec2(.34,.125))));}
 return w*(1.-f*.85);}
float som(vec3 p,vec3 n){if(uRecS<.5)return 1.;vec4 s=uLP*vec4(p+n*.012,1);vec3 c=s.xyz*.5+.5;if(any(lessThan(c.xy,vec2(.004)))||any(greaterThan(c.xy,vec2(.996))))return 1.;float r=0.,a=6.283*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));int N=uQ>.5?10:4;for(int i=0;i<N;i++){float t=sqrt((float(i)+.5)/float(N))*.0021,g=float(i)*2.399+a;r+=texture(uSo,vec3(c.xy+vec2(cos(g),sin(g))*t,c.z-.0009));}return r/float(N);}
vec3 env(vec3 r,float g){vec3 z=uL;float d=dot(r,z);vec2 q=vec2(dot(r,uJx),dot(r,uJy))/max(d,.02);float b=.04+g*1.1,m=0.;if(d>0.){m=cx(q.x,.46,b)*cx(q.y,.62,b);m*=1.-.85*cx(q.x,.03,b*.7+.012)*(1.-g);m*=1.-.85*cx(q.y-.02,.03,b*.7+.012)*(1.-g);m/=1.+g*1.5;}
 vec3 c=mix(vec3(.20,.34,.31)*dot(uCeu,vec3(.4)),uCeu*mix(.55,1.05,r.y),smoothstep(-.35,.35,r.y));return c+uSol*m*1.15;}
vec3 luz(vec3 al,vec3 n,vec3 v,float rg,float coat,float ao,float sb,float sss){float nl=dot(n,uL),w=sss*.5;float d=clamp((nl+w)/(1.+w),0.,1.);sb=mix(sb,max(sb,.35),sss);
 vec3 am=mix(vec3(.30,.44,.40)*dot(uCeu,vec3(.36)),uCeu,n.y*.5+.5)*ao;am+=uCeu*.25*max(0.,dot(n,normalize(uL*vec3(1,.4,1))))*ao;
 vec3 c=al*(uSol*d*sb+am*mix(vec3(1),.6+.8*al,(1.-ao)*.8));
 vec3 h=normalize(uL+v);float nh=max(dot(n,h),0.),nv=max(dot(n,v),.001),a=max(rg*rg,.006),a2=a*a,D=a2/(3.1416*pow(nh*nh*(a2-1.)+1.,2.)),F=.04+.96*pow(1.-max(dot(h,v),0.),5.),k=(rg+1.)*(rg+1.)/8.,G=1./((nv*(1.-k)+k)*(max(nl,.001)*(1.-k)+k)*4.);
 float Fv=.045+.955*pow(1.-nv,5.)*(1.-rg);vec3 e=env(reflect(-v,n),rg);
 return c+(uSol*min(D*F*G,7.)*max(nl,0.)*sb+e*Fv*mix(.5,1.,sb*.6+.4)*ao)*coat;}
vec3 sai(vec3 c){c*=.60;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(1./2.2));}
void main(){vec3 n=normalize(vN),v=normalize(uOlho-vP);bool tras=dot(n,v)<0.;float sh=som(vP,n)*gobo(vP);vec3 c;float A=1.;
 if(uMat==0){/* pano xadrez */vec2 q=vP.xz;vec2 dob=q+vec2(vn(q*1.1),vn(q*1.1+7.))*.05;float fo=vn(q*.9+3.)*.6+vn(q*2.1)*.3;n=normalize(vec3((vn(q*1.6+.1)-vn(q*1.6-.1))*.35+(vn(q*4.+.1)-vn(q*4.-.1))*.1,1.,(vn(q*1.6+vec2(5.,.1))-vn(q*1.6+vec2(5.,-.1)))*.35));
  vec2 g=dob/.62;vec2 f=abs(fract(g)-.5),aw=fwidth(g);vec2 l=smoothstep(.25-aw,.25+aw,f);float t=(l.x+l.y)*.5;vec2 th=q*150.;float trama=.5+.25*sin(th.x)*sin(th.y);float fade=1.-smoothstep(.25,.9,fwidth(th.x));
  vec3 al=mix(li(vec3(.70,.905,.865)),li(vec3(.455,.79,.735)),t);al*=1.-(trama-.5)*.35*fade;al*=.9+.16*fo;vec4 pt=texture(uTo,q/6.4+.5);al=mix(al,pt.rgb/max(pt.a,.01)*pt.rgb/max(pt.a,.01),pt.a*.86);
  float ao=1.;for(int i=0;i<14;i++){vec4 b=uBl[i];if(b.w<=0.)continue;float d=length(q-b.xy)-b.z;ao*=1.-b.w*(d<0.?1.:exp(-d/.11)*.75+exp(-d/.4)*.25);}
  c=luz(al,n,v,mix(.85,.3,pt.a),mix(.35,1.,pt.a),ao,sh,0.);
  float vi=length((gl_FragCoord.xy)/uPr.xy-.5);c*=1.-vi*vi*.28;}
 else if(uMat==1){/* bandeja */float m=vE.x,ch=clamp(m,0.,1.),ba=smoothstep(.036,.014,vL.y+(vn(vL.xz*22.)-.5)*.018);m=ba>.5?2.:min(m,1.);ch*=1.-ba;float po=vn(vL.xz*46.+vL.y*31.),p2=vn(vL.xz*7.+vL.y*9.);vec3 al=li(vec3(.955,.93,.885))*(.93+.07*p2)*(1.-.10*smoothstep(.80,.9,po));float ao=vE.z;
  vec4 t=texture(uPi,vU);t*=vU.y<0.||vU.y>1.?0.:(1.-ch)*(1.-ba);float ma=texture(uMa,vL.xz/1.8+.5).a*ch;ma=smoothstep(.12,.55,ma);
  float gl=t.a;vec3 tc=t.a>.01?li(t.rgb/t.a):vec3(0);al=mix(al,tc,smoothstep(0.,.75,t.a));
  if(gl>.02&&gl<.985){float e=smoothstep(.0,.9,gl);n=normalize(n-vec3(dFdx(e),dFdy(e),0)*.0);}
  vec3 pa=pow(li(texture(uPa,vL.xz/1.72+.5).rgb),vec3(1.3))*.86;al=mix(al,pa,ma);gl=max(gl,ma*.96);gl=max(gl,uPr.w*(1.-step(1.5,m)));
  gl*=1.-ba;
  float rg=mix(.78,.13,smoothstep(.1,.8,gl)),co=mix(.35,1.12,gl);n=normalize(n+(vec3(vn(vL.xz*60.),vn(vL.zx*60.+9.),vn(vL.xy*60.+3.))-.5)*mix(.05,.012,gl));
  if(uBo.w>0.)ao*=1.-ch*uBo.w*(length(vP.xz-uBo.xy)<uBo.z?1.:exp(-(length(vP.xz-uBo.xy)-uBo.z)/.07)*.8);
  c=luz(al,n,v,rg,co,ao,sh,.12);
  c+=tc*uSol*.05*gl;}
 else if(uMat==2){/* silicone */if(tras)n=-n;float ao=vE.z,de=vE.x;vec3 al=mix(uCor,uCor*.82,de);float fr=pow(1.-abs(dot(n,v)),2.);al=mix(al,uCor2,fr*.5);c=luz(al,n,v,.36,.9,ao,sh,.9);float tz=max(0.,dot(-n,uL));c+=al*uSol*tz*.22*mix(.4,1.,sh);}
 else if(uMat==3){/* massa */if(vE.x>.5||length(vL.xz)>1.21)discard;vec3 al=li(vec3(.945,.905,.84));float w=uUm;c=luz(al,n,v,mix(.6,.16,w),mix(.4,1.25,w),1.-.0*w,max(sh,uPr.x>.9?.8:.12),.5);}
 else if(uMat==4){/* bolha de ar */float f=pow(1.-max(dot(n,v),0.),2.2);vec3 e=env(reflect(-v,n),.03);c=mix(li(vec3(.96,.92,.86)),li(vec3(.66,.52,.42)),smoothstep(.05,.8,f))*(uSol*sh*(.25+.4*max(dot(n,uL),0.))+uCeu*.6)+e*(.22+f*.5);A=uPr.z*mix(.75,1.,f);}
 else if(uMat==5){/* morango */vec2 g=vU*vec2(11.,9.);g.x+=.5*mod(floor(g.y),2.);vec2 f=(fract(g)-.5)*vec2(1.,1.25);float s=1.-smoothstep(.10,.16,length(f*vec2(1.6,1.)));float cv=smoothstep(.36,.12,length(f*vec2(1.3,1.)));s*=smoothstep(.04,.12,vU.y)*step(vU.y,.86);vec3 al=mix(li(vec3(.86,.10,.16)),li(vec3(.98,.80,.42)),s);al*=1.-.35*cv*(1.-s);if(vE.w>.5)al=li(vec3(.42,.66,.20));c=luz(al,n,v,.3,1.,1.,sh,.35);}
 else if(uMat==6){/* cartão com estampa */vec3 al=vE.w>.5||n.y<.5?vec3(.9):li(texture(uPa,vU).rgb);float b=max(abs(vU.x-.5),abs(vU.y-.5));if(b>.455)al=vec3(.93,.9,.84);c=luz(al,n,v,.55,.6,1.,sh,0.);}
 else if(uMat==7){/* metal */if(tras)n=-n;vec3 r=reflect(-v,n);vec3 al=vE.w>.5?uCor2:uCor;if(vE.w>.5)c=luz(al,n,v,.2,1.,1.,sh,0.);else c=al*(env(r,.18)*1.25+uSol*pow(max(dot(r,uL),0.),40.)*2.*sh+uCeu*.25);}
 else if(uMat==8){/* pincel */float t=vL.y;vec3 al;float rg=.2,co=1.;if(vE.w<.5){float fi=vn(vec2(vU.x*70.,t*5.));al=mix(li(vec3(.80,.60,.36)),li(vec3(.55,.36,.18)),fi*.7);float ca=smoothstep(uPr.x+.05,uPr.x-.05,t+fi*.05);al=mix(al,uCor*(.85+.25*fi),ca*uPr.y);rg=mix(.7,.22,ca*uPr.y);co=mix(.3,1.,ca);}else if(vE.w<1.5){vec3 r=reflect(-v,n);c=vec3(.75,.72,.66)*(env(r,.12)*1.2+uCeu*.3+uSol*sh*.2*max(dot(n,uL),0.));al=vec3(0);}else al=li(vec3(.06,.42,.66));if(vE.w<.5||vE.w>1.5)c=luz(al,n,v,rg,co,1.,sh,.1);}
 else{/* liso: uPr.x brilho; vE.w escolhe a segunda cor */if(tras)n=-n;vec3 al=mix(uCor,uCor2,vE.w);c=luz(al,n,v,uPr.x,uPr.y,vE.z,sh,uPr.z);}
 o=vec4(sai(c),1)*A;}`;
/* tinta: o mapa da borda é desenhado no espaço da própria malha, então a pincelada acerta em 3D */
const VSP=`#version 300 es
precision highp float;layout(location=0) in vec3 aP;layout(location=2) in vec2 aU;layout(location=3) in vec4 aE;out vec3 p;out vec2 u;void main(){p=aP;u=aU;gl_Position=vec4(aU*2.-1.,0,1);}`;
const FSP=`#version 300 es
precision highp float;in vec3 p;in vec2 u;out vec4 o;uniform vec4 uA[12],uB[12],uC[12];uniform int uN;
float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){vec4 c=vec4(0);for(int i=0;i<uN;i++){if(uC[i].w>=0.&&abs(floor(u.x*16.)-uC[i].w)>.5)continue;vec3 a=uA[i].xyz,b=uB[i].xyz-a;float t=clamp(dot(p-a,b)/max(dot(b,b),1e-6),0.,1.),r=uA[i].w,d=length(p-a-b*t);vec3 dr=normalize(b+1e-5);float fi=ns((p-dr*dot(p,dr)*.85)*60.)*.55+ns(p*24.)*.45;float al=(1.-smoothstep(r*.72,r,d+(fi-.5)*min(r*.6,.09)))*uB[i].w;al*=mix(1.,smoothstep(.25,.7,fi),1.-smoothstep(.0,.9,uB[i].w));c=vec4(uC[i].rgb*al,al)+c*(1.-al);}if(c.a<.002)discard;o=c;}`;

/* ---------- gl ---------- */
let gl;const MA={},TX={},PG={};
function prog(v,f){const p=gl.createProgram();[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]].forEach(([t,s])=>{const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(h));gl.attachShader(p,h)});gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))console.error(gl.getProgramInfoLog(p));const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const k=gl.getActiveUniform(p,i).name.replace('[0]','');u[k]=gl.getUniformLocation(p,k)}return{p,u}}
function sobe(m,dyn){const v=gl.createVertexArray();gl.bindVertexArray(v);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,m.P,dyn?gl.DYNAMIC_DRAW:gl.STATIC_DRAW);[[0,3,0],[1,3,12],[2,2,24],[3,4,32]].forEach(([l,n,o])=>{gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,gl.FLOAT,false,48,o)});const i=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,i);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,m.I,gl.STATIC_DRAW);gl.bindVertexArray(null);return{v,n:m.I.length,b}}
function alvo(w,h){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.bindFramebuffer(gl.FRAMEBUFFER,null);return{t,f,w,h}}
function texCanvas(c){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);const e=gl.getExtension('EXT_texture_filter_anisotropic');if(e)gl.texParameteri(gl.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,8);return t}
const GN=128,GL2=1.35;/* grade da massa: 128 pontos em 2.7 unidades */
let SMB=2048;
function ligaGL(cv,mob){gl=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:true,powerPreference:'high-performance'});if(!gl)return false;
 PG.c=prog(VSC,FSC);PG.s=prog(VSC,FSS);PG.p=prog(VSP,FSP);
 const q=mob?16:22;MA.band=sobe(malhaBandeja(q));MA.molde=sobe(malhaMolde(q-2));
 {const P=[],I=[];for(let z=0;z<GN;z++)for(let x=0;x<GN;x++){P.push((x/(GN-1)*2-1)*GL2,0,(z/(GN-1)*2-1)*GL2,0,1,0,x,z,0,0,1,0);if(x<GN-1&&z<GN-1){const a=z*GN+x;I.push(a,a+GN,a+1,a+1,a+GN,a+GN+1)}}MA.massa=sobe({P:new Float32Array(P),I:new Uint32Array(I)})}
 const quad=(s,uv)=>{const P=[];[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([x,z])=>P.push(x*s,uv?FY:0,z*s,0,1,0,(x+1)/2,(z+1)/2,0,0,1,0));return sobe({P:new Float32Array(P),I:new Uint32Array([0,2,1,0,3,2])})};
 MA.mesa=quad(14);MA.pano=quad(3.2);MA.centro=quad(.9,1);
 /* jarra esmaltada, com bico e alça */
 const bico=(p,a,j)=>{const t=ss(.42,.72,p[1]),d=Math.atan2(Math.sin(a-Math.PI),Math.cos(a-Math.PI)),b=Math.exp(-Math.pow(d/.34,2))*t;return[p[0]*(1+b*.42),p[1]+b*.045,p[2]*(1-b*.12)]};
 MA.jarra=sobe(junta(torno([[0,0],[.2,0],[.235,.012],[.25,.04],[.262,.2],[.262,.4],[.25,.55],[.245,.66],[.262,.715],[.268,.725],[.262,.733,1,1],[.25,.725,1,1],[.232,.66,1,1],[.236,.4,1,1],[.236,.1,1,1],[.2,.04,1,1],[0,.03,1,1]].map(p=>[p[0],p[1],p[2]??1,p[3]||0]),64,bico),cano(arco([.25,.4],.17,1.35,-1.35,20,(c,x,y)=>[c[0]+x*1.05,c[1]+y*1.2,0]),t=>.028+.006*Math.sin(t*3.1),12)));
 MA.jorro=sobe(cano(Array.from({length:33},(_,i)=>[0,1-i/32,0]),.05,14),1);
 {const s=[];for(let j=0;j<=18;j++){const a=-Math.PI/2+j/18*Math.PI;s.push([Math.max(0,Math.cos(a)),Math.sin(a)])}MA.bola=sobe(torno(s,28))}
 /* pincel dela: cabo azul */
 MA.pincel=sobe(torno([[0,0,1,0],[.02,.012,1,0],[.045,.05,1,0],[.072,.11,1,0],[.088,.18,1,0],[.09,.24,1,0],[.08,.3,1,0],[.072,.335,1,0],[.074,.336,1,1],[.079,.35,1,1],[.079,.37,1,1],[.074,.378,1,1],[.074,.47,1,1],[.079,.48,1,1],[.079,.5,1,1],[.07,.51,1,1],[.062,.6,1,1],[.062,.601,1,2],[.078,.7,1,2],[.086,.85,1,2],[.076,1.1,1,2],[.056,1.5,1,2],[.042,1.9,1,2],[.036,2.05,1,2],[.022,2.09,1,2],[0,2.1,1,2]],28));
 MA.pote=sobe(torno([[0,0],[.13,0],[.155,.01],[.165,.035],[.172,.1],[.172,.165],[.166,.178],[.156,.18],[.148,.17],[.146,.12],[0,.118]].map(p=>[p[0],p[1],p[1]>.11&&p[1]<.13?.6:1,0]),40));
 MA.tinta=sobe(torno([[0,.158],[.06,.157],[.12,.153],[.147,.146]],36));
 MA.cartao=sobe(caixa(1,.016,1));
 /* pote rosa da foto dela */
 MA.vaso=sobe(torno([[0,0],[.2,0],[.236,.008],[.254,.03],[.262,.07],[.285,.3],[.302,.52],[.303,.545],[.297,.556],[.285,.556],[.276,.545],[.262,.3],[.24,.07],[.2,.045,.5],[0,.045,.4]].map((p,i)=>[p[0],p[1],p[2]??(i>10?.7:1)]),56));
 const chave=(q,t)=>gira(junta(cano(arco([0,0],.085,0,TAU,26,(c,x,y)=>[x,0,y*.86]),.021,10),caixa(.044,.03,.34,[0,0,.245]),caixa(.07,.028,.032,[.05,0,.39]),caixa(.055,.028,.03,[.045,0,.335]),caixa(.075,.03,.03,[.05,0,.27])),q,t);
 MA.chaves=sobe(junta(cano(arco([0,0],.135,0,TAU,36,(c,x,y)=>[x,.03,y-.04]),.0115,10),chave(qe([0,1,0],.5),[.115,.026,.09]),chave(qm(qe([0,1,0],-.55),qe([0,0,1],.12)),[-.1,.05,.1]),gira(torno([[0,-.045,1,1],[.05,-.043,1,1],[.082,-.03,1,1],[.092,0,1,1],[.082,.03,1,1],[.05,.043,1,1],[0,.045,1,1]],28),qe([0,0,1],.1),[.03,.05,-.24])));
 {const fo=[];for(let i=0;i<7;i++){const a=i/7*TAU,q=qe([0,1,0],-a);const P=[],I=[];const n=6;for(let k=0;k<=n;k++){const t=k/n,w=.055*Math.sin(Math.PI*Math.pow(t,.6))+.004,x=t*.2,y=.375+.05*Math.sin(t*2.6)-t*t*.06;for(const s of[-1,0,1])P.push(x,y-(s?0:-.012),s*w,s*.25,.95,0,t,0,0,0,1,1);if(k<n){const b=k*3;I.push(b,b+1,b+3,b+1,b+4,b+3,b+1,b+2,b+4,b+2,b+5,b+4)}}fo.push(gira({P:new Float32Array(P),I:new Uint32Array(I)},q))}
 MA.morango=sobe(junta(torno([[0,0],[.045,.008],[.09,.035],[.135,.09],[.172,.165],[.192,.24],[.188,.305],[.155,.355],[.09,.385],[0,.38]],44,(p,a)=>[p[0]*(1+.03*Math.sin(a*3)),p[1],p[2]*(1+.03*Math.cos(a*2))]),...fo,cano([[0,.37,0],[.01,.44,.01],[.035,.5,.0]],.013,8,1)))}
 TX.pi=alvo(mob?2048:4096,mob?256:512);TX.ma=alvo(512,512);TX.to=alvo(mob?1024:2048,mob?1024:2048);
 TX.alt=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,TX.alt);gl.texImage2D(gl.TEXTURE_2D,0,gl.RG32F,GN,GN,0,gl.RG,gl.FLOAT,null);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
 SMB=mob?1536:2048;TX.so=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,TX.so);gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,SMB,SMB,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL]])gl.texParameteri(gl.TEXTURE_2D,k,v);
 TX.sf=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,TX.sf);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,TX.so,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);gl.bindFramebuffer(gl.FRAMEBUFFER,null);return true}

/* câmera: D = diâmetro da bandeja na tela (px); cx,cy = onde ela fica */
const FOV=28*Math.PI/180;
function camera(c,W,H){const T=Math.tan(FOV/2),dist=H/2/T/(c.D/2.45),f=[Math.cos(c.el)*Math.sin(c.az),Math.sin(c.el),Math.cos(c.el)*Math.cos(c.az)],r=[Math.cos(c.az),0,-Math.sin(c.az)],u=cx3(f,r),olho=va([c.lx,c.ly,c.lz],f,dist),as=W/H,sx=2*c.cx/W-1,sy=1-2*c.cy/H,n=.1,z=60;
 const V=new Float32Array([r[0],u[0],f[0],0,r[1],u[1],f[1],0,r[2],u[2],f[2],0,-dt3(r,olho),-dt3(u,olho),-dt3(f,olho),1]),P=new Float32Array([1/T/as,0,0,0,0,1/T,0,0,-sx,-sy,(z+n)/(n-z),-1,0,0,2*z*n/(n-z),0]),VP=mm(P,V);
 return{f,r,u,olho,VP,dist,raio(x,y){const a=(2*x/W-1-sx)*T*as,b=(1-2*y/H-sy)*T;return nm(va(va(vk(f,-1),r,a),u,b))},tela(p){const w=VP[3]*p[0]+VP[7]*p[1]+VP[11]*p[2]+VP[15];return[(VP[0]*p[0]+VP[4]*p[1]+VP[8]*p[2]+VP[12])/w*W/2+W/2,H/2-(VP[1]*p[0]+VP[5]*p[1]+VP[9]*p[2]+VP[13])/w*H/2]},chao(x,y,h=0){const d=this.raio(x,y),t=(h-olho[1])/d[1];return va(olho,d,t)}}}

/* pinta uma lista de pinceladas {a,b,r,k,c,i} num alvo */
function carimba(al,malha,l){if(!l.length)return;gl.bindFramebuffer(gl.FRAMEBUFFER,al.f);gl.viewport(0,0,al.w,al.h);gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);const{p,u}=PG.p;gl.useProgram(p);gl.bindVertexArray(malha.v);
 for(let k=0;k<l.length;k+=12){const g=l.slice(k,k+12),A=[],B=[],C=[];g.forEach(s=>{A.push(...s.a,s.r);B.push(...s.b,s.k);C.push(...s.c,s.i??-1)});gl.uniform4fv(u.uA,A);gl.uniform4fv(u.uB,B);gl.uniform4fv(u.uC,C);gl.uniform1i(u.uN,g.length);gl.drawElements(gl.TRIANGLES,malha.n,gl.UNSIGNED_INT,0)}
 gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
const limpa=al=>{gl.bindFramebuffer(gl.FRAMEBUFFER,al.f);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.bindFramebuffer(gl.FRAMEBUFFER,null)};
const bind=(n,t)=>{gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(gl.TEXTURE_2D,t)};

/* desenha a lista de peças: sombra e depois cor */
function desenha(itens,L,cam,cv,o){const jx=nm(cx3([0,1,0],L.d)),jy=cx3(L.d,jx),R=3.7,c0=[-.35,.2,.1];
 const LV=new Float32Array([jx[0],jy[0],L.d[0],0,jx[1],jy[1],L.d[1],0,jx[2],jy[2],L.d[2],0,-dt3(jx,c0),-dt3(jy,c0),-dt3(L.d,c0),1]),LP=mm(new Float32Array([1/R,0,0,0,0,1/R,0,0,0,0,-1/7,0,0,0,0,1]),LV);
 bind(4,TX.alt);let{p,u}=PG.s;const arma=(u,it)=>{gl.uniformMatrix4fv(u.uM,false,it.M);gl.uniform1i(u.uDef,it.def||0);if(it.def==1){gl.uniform1fv(u.uPu,it.pulo);gl.uniform1f(u.uIn,it.infla||0)}if(it.def==2||it.def==4){gl.uniform4fv(u.uDo,it.dobra||[0,0,0,0]);gl.uniform4fv(u.uCe,it.ce)}gl.bindVertexArray(it.m.v)};
 gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.disable(gl.BLEND);gl.disable(gl.CULL_FACE);
 gl.bindFramebuffer(gl.FRAMEBUFFER,TX.sf);gl.viewport(0,0,SMB,SMB);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(p);gl.uniform1i(u.uAlt,4);gl.uniformMatrix4fv(u.uVP,false,LP);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.6,2);
 for(const it of itens)if(!it.semSombra){arma(u,it);gl.drawElements(gl.TRIANGLES,it.m.n,gl.UNSIGNED_INT,0)}
 gl.disable(gl.POLYGON_OFFSET_FILL);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 ({p,u}=PG.c);gl.useProgram(p);[['uPi',0,TX.pi.t],['uPa',1,o.estampa],['uMa',2,TX.ma.t],['uTo',3,TX.to.t],['uSo',5,TX.so]].forEach(([n,i,t])=>{bind(i,t);gl.uniform1i(u[n],i)});gl.uniform1i(u.uAlt,4);
 gl.uniformMatrix4fv(u.uVP,false,cam.VP);gl.uniformMatrix4fv(u.uLP,false,LP);gl.uniform3fv(u.uL,L.d);gl.uniform3fv(u.uSol,L.sol);gl.uniform3fv(u.uCeu,L.ceu);gl.uniform3fv(u.uJx,jx);gl.uniform3fv(u.uJy,jy);gl.uniform3fv(u.uOlho,cam.olho);gl.uniform1f(u.uT,o.t);gl.uniform1f(u.uUm,o.umido);gl.uniform1f(u.uQ,o.q);gl.uniform4fv(u.uBo,o.sobre||[0,0,0,0]);
 const bl=new Float32Array(56);itens.filter(i=>i.ao).slice(0,14).forEach((i,k)=>bl.set(i.ao,k*4));gl.uniform4fv(u.uBl,bl);
 for(const it of itens){arma(u,it);gl.uniform1i(u.uMat,it.mat);gl.uniform3fv(u.uCor,it.cor||[1,1,1]);gl.uniform3fv(u.uCor2,it.cor2||it.cor||[1,1,1]);gl.uniform4fv(u.uPr,it.mat==0?[cv.width,cv.height,0,0]:it.pr||[.5,.6,0,0]);gl.uniform1f(u.uRecS,it.semRec?0:1);if(it.tex)bind(1,it.tex);
  if(it.alfa){gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false)}gl.drawElements(gl.TRIANGLES,it.m.n,gl.UNSIGNED_INT,0);if(it.alfa){gl.disable(gl.BLEND);gl.depthMask(true)}if(it.tex)bind(1,o.estampa)}
 gl.bindVertexArray(null)}

/* ---------- estampas, redesenhadas das bandejas dela ---------- */
const semente=s=>()=>(s=(s*16807)%2147483647)/2147483647;
function estampas(){const S=1024,novo=f=>{const c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d');x.lineCap=x.lineJoin='round';f(x);return c};
 const folha=(x,X,Y,a,l,c='#8DB51E',v='#E9F3B4')=>{x.save();x.translate(X,Y);x.rotate(a);x.fillStyle=c;x.beginPath();x.moveTo(0,0);x.bezierCurveTo(l*.3,-l*.42,l*.8,-l*.36,l,0);x.bezierCurveTo(l*.8,l*.36,l*.3,l*.42,0,0);x.fill();x.strokeStyle=v;x.lineWidth=l*.03;x.beginPath();x.moveTo(l*.05,0);x.lineTo(l*.9,0);for(const t of[.28,.46,.64]){x.moveTo(l*t,0);x.lineTo(l*(t+.17),-l*.17);x.moveTo(l*t,0);x.lineTo(l*(t+.17),l*.17)}x.stroke();x.restore()};
 const flor=(x,X,Y,r,a=0)=>{x.save();x.translate(X,Y);x.rotate(a);for(let i=0;i<6;i++){x.rotate(TAU/6);x.fillStyle='#FBF7EE';x.beginPath();x.moveTo(0,0);x.bezierCurveTo(-r*.62,-r*.5,-r*.42,-r*1.08,0,-r*.9);x.bezierCurveTo(r*.42,-r*1.08,r*.62,-r*.5,0,0);x.fill();x.strokeStyle='#E3D9C6';x.lineWidth=r*.035;x.beginPath();x.moveTo(0,-r*.35);x.lineTo(0,-r*.62);x.stroke()}x.fillStyle='#F2A81D';x.beginPath();x.arc(0,0,r*.27,0,TAU);x.fill();x.fillStyle='#F9C64A';x.beginPath();x.arc(-r*.05,-r*.06,r*.15,0,TAU);x.fill();x.restore()};
 const mor=(x,X,Y,s,a)=>{x.save();x.translate(X,Y);x.rotate(a);x.scale(s,s);x.fillStyle='#D91F43';x.beginPath();x.moveTo(0,58);x.bezierCurveTo(-30,48,-58,-2,-47,-32);x.bezierCurveTo(-38,-52,-12,-48,0,-42);x.bezierCurveTo(12,-48,38,-52,47,-32);x.bezierCurveTo(58,-2,30,48,0,58);x.fill();x.fillStyle='#FFD9C4';for(const[u,v]of[[-28,-18],[-8,-22],[14,-20],[33,-14],[-32,4],[-14,0],[5,2],[24,6],[-20,22],[-2,24],[15,26],[-8,42],[7,43]]){x.beginPath();x.ellipse(u,v,2.1,3.5,0,0,TAU);x.fill()}x.fillStyle='#6E9A1F';x.beginPath();x.moveTo(-4,-72);x.quadraticCurveTo(4,-58,3,-50);for(const[u,v,p,q]of[[30,-58,22,-46],[52,-34,28,-36],[24,-26,12,-36],[0,-18,-6,-36],[-24,-26,-26,-37],[-52,-32,-24,-46],[-30,-60,-4,-52]]){x.lineTo(u,v);x.lineTo(p,q)}x.closePath();x.lineWidth=5;x.strokeStyle='#6E9A1F';x.stroke();x.fill();x.restore()};
 const rosa=novo(x=>{x.fillStyle='#F5CDC6';x.fillRect(0,0,S,S);x.strokeStyle='#C49A4A';x.lineWidth=4.5;const c=p=>{x.beginPath();x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=6)x.bezierCurveTo(p[i],p[i+1],p[i+2],p[i+3],p[i+4],p[i+5]);x.stroke()};
  c([170,60,120,150,190,230,262,300]);c([170,60,230,20,300,60,320,130]);c([420,420,330,420,250,520,300,640,340,740,250,760,230,860]);c([560,500,520,620,430,690,470,800,520,880,600,860,640,930]);c([560,500,600,400,700,380,740,300]);c([740,300,760,200,680,160,640,110]);c([860,560,780,560,700,640,720,740]);c([860,560,930,520,900,430,880,380]);c([90,560,60,470,140,430,120,350]);c([470,800,380,800,350,880,400,960]);
  [[150,170,1.0],[262,330,.2],[118,360,2.6],[330,560,.4],[250,520,3.6],[560,640,.3],[440,700,2.8],[705,390,-.4],[640,120,-2.4],[790,560,-.9],[900,470,.2],[720,740,2.5],[250,800,.3],[620,900,-.5],[470,860,.9],[90,560,2.2],[860,800,-.4],[430,90,.4],[880,150,.5]].forEach(p=>folha(x,p[0],p[1],p[2],76));
  [[275,350,.98,.1],[330,150,.92,-.15],[640,335,1,.12],[150,640,.95,-.05],[405,655,.02,0],[555,770,.98,-.2],[820,640,1,.1],[735,840,.95,.08],[320,905,.92,-.1],[850,320,.95,-.1],[560,110,.95,.1],[790,95,.8,-.2],[80,240,.85,0]].forEach(p=>p[2]>.1&&mor(x,...p));
  [[450,440,52,.2],[545,480,42,.6],[395,545,30,0],[200,480,46,.4],[700,250,42,.1],[880,440,44,.5],[660,620,40,.2],[260,690,48,.1],[440,930,42,.4],[890,730,38,0],[130,820,44,.2],[610,960,38,.3],[210,70,42,.4],[470,240,40,.1],[930,220,40,.2],[700,745,28,.2],[60,440,34,0]].forEach(p=>flor(x,...p))});
 const xad=novo(x=>{x.fillStyle='#FFFBF6';x.fillRect(0,0,S,S);x.translate(S/2,S/2);x.rotate(-.42);x.fillStyle='#E8587C66';for(let i=-14;i<14;i+=2){x.fillRect(i*62,-900,62,1800);x.fillRect(-900,i*62,1800,62)}x.strokeStyle='#ffffff30';x.lineWidth=1.5;for(let i=-160;i<160;i++){x.beginPath();x.moveTo(-900,i*7);x.lineTo(900,i*7);x.stroke()}});
 const sol=novo(x=>{x.fillStyle='#F7F8F4';x.fillRect(0,0,S,S);const r=semente(77);const gir=(X,Y,R,a)=>{x.save();x.translate(X,Y);x.rotate(a);for(let k=0;k<2;k++)for(let i=0;i<13;i++){x.save();x.rotate((i+k*.5)/13*TAU);const g=x.createLinearGradient(0,0,0,-R);g.addColorStop(.2,k?'#F0A90F':'#DE8E06');g.addColorStop(.75,k?'#FBD03A':'#F2B51A');g.addColorStop(1,'#FCDD62');x.fillStyle=g;const l=R*(.9+.14*r());x.beginPath();x.moveTo(0,0);x.bezierCurveTo(-R*.24,-l*.45,-R*.13,-l*.85,0,-l);x.bezierCurveTo(R*.13,-l*.85,R*.24,-l*.45,0,0);x.fill();x.strokeStyle='#D9870655';x.lineWidth=2;x.beginPath();x.moveTo(0,-R*.3);x.lineTo(0,-l*.85);x.stroke();x.restore()}const g=x.createRadialGradient(0,0,2,0,0,R*.32);g.addColorStop(0,'#3A1D10');g.addColorStop(.6,'#7B4622');g.addColorStop(1,'#4A2412');x.fillStyle=g;x.beginPath();x.arc(0,0,R*.3,0,TAU);x.fill();x.fillStyle='#C58A4C';for(let i=0;i<40;i++){const a=i*2.4,d=R*.27*Math.sqrt(i/40);x.beginPath();x.arc(Math.cos(a)*d,Math.sin(a)*d,1.8,0,TAU);x.fill()}x.restore()};
  const ramo=(X,Y,a,s,c1,c2)=>{x.save();x.translate(X,Y);x.rotate(a);x.scale(s,s);x.strokeStyle='#5C7F4A';x.lineWidth=3;x.beginPath();x.moveTo(0,60);x.quadraticCurveTo(8,0,0,-70);x.stroke();for(let i=0;i<5;i++){const y=44-i*25;folha(x,3,y,-.65,40-i*3,i%2?c1:c2,'#ffffff55');folha(x,3,y,Math.PI+.65,40-i*3,i%2?c2:c1,'#ffffff55')}folha(x,0,-66,-1.57,32,c1,'#ffffff55');x.restore()};
  const erva=(X,Y,s)=>{x.save();x.translate(X,Y);x.scale(s,s);x.strokeStyle='#A58A4A';x.lineWidth=2.5;for(let i=-3;i<=3;i++){x.beginPath();x.moveTo(0,20);x.quadraticCurveTo(i*6,-10,i*16,-34-6*Math.cos(i));x.stroke();x.fillStyle=i%2?'#E9A94B':'#D98F34';for(let k=0;k<4;k++){x.beginPath();x.arc(i*16+(k%2)*9-4,-40-6*Math.cos(i)-(k>>1)*8,5,0,TAU);x.fill()}}x.beginPath();x.moveTo(0,20);x.quadraticCurveTo(4,60,12,96);x.stroke();x.restore()};
  gir(330,330,125,.2);gir(735,610,135,.6);gir(330,800,98,.1);gir(740,210,92,.4);
  [[530,300,.5,1,'#7FA84B','#9DBF63'],[160,520,-.4,.95,'#2F6B57','#4C8A6C'],[520,560,-.7,1,'#8DB05A','#6E9A4A'],[540,850,.5,.9,'#2F6B57','#5E9A78'],[880,410,.3,.9,'#6E9A4A','#8DB05A'],[190,170,.7,.85,'#4C8A6C','#2F6B57'],[540,110,-.3,.8,'#2F6B57','#4C8A6C'],[900,800,-.5,.9,'#7FA84B','#9DBF63'],[130,740,.2,.7,'#8DB05A','#6E9A4A'],[720,880,.9,.8,'#4C8A6C','#7FA84B']].forEach(p=>ramo(...p));erva(560,430,1);erva(200,640,.9);erva(890,600,.8);erva(430,640,.8)});
 return[rosa,xad,sol]}
