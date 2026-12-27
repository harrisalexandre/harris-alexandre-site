/* Entrada do Harris. Uso:
   entrada({lang:'en'|'pt'|'es'|'fr'|'ru', nome:'Violet', perfil:'Polymer Diary', peca:'img/brain.webp', alt:'...', imagens:['img/a.webp',...], abrir(imgs){...}})
   Precisa de <div id="mundo" inert>…</div> no HTML. A(caminho) devolve o endereço da imagem, também no arquivo único. */
const A=p=>(window.DADOS||{})[p]||p;
const carrega=p=>{const i=new Image;i.src=A(p);return i.decode().then(()=>i)};
async function entrada({lang='en',nome,perfil,peca,alt='',imagens=[],abrir=()=>{}}){
 const T={en:[`Hi ${nome}, I’m Harris Alexandre`,`I’m a designer and developer from Brazil. I’d like to show you another way to see ${perfil}, one that gives your profile a clear position and the authority your work already deserves.`,'Loading','Continue'],
 pt:[`Oi ${nome}, eu sou o Harris Alexandre`,`Sou designer e desenvolvedor. Quero te mostrar outra perspectiva para o teu perfil, com o posicionamento e a autoridade que o teu trabalho já merece.`,'Carregando','Continuar'],
 es:[`Hola ${nome}, soy Harris Alexandre`,`Soy diseñador y desarrollador de Brasil. Quiero mostrarte otra perspectiva para tu perfil, con el posicionamiento y la autoridad que tu trabajo ya merece.`,'Cargando','Continuar'],
 fr:[`Bonjour ${nome}, je suis Harris Alexandre`,`Je suis designer et développeur au Brésil. J’aimerais vous montrer une autre façon de voir votre profil, avec le positionnement et l’autorité que votre travail mérite déjà.`,'Chargement','Continuer'],
 ru:[`${nome}, здравствуйте! Меня зовут Harris Alexandre`,`Я дизайнер и разработчик из Бразилии. Хочу показать вам новый взгляд на ваш профиль: с чётким позиционированием и авторитетом, которого ваша работа уже заслуживает.`,'Загрузка','Продолжить']}[lang];
 const s=document.createElement('section');s.id='ent';
 s.innerHTML=`<div class="marca"><svg viewBox="0 0 40 40" fill="none" stroke="#D8AD78" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M20 4L36 36H28L20 19 12 36H4L20 4z"/><path d="M11 29h18"/></svg>Harris Alexandre</div><div class="tx"><h1></h1><p></p><button id="ir" disabled></button></div><div class="palco"><div class="peca"><img class="vz" alt=""><img class="ch"></div></div>`;
 const q=x=>s.querySelector(x),b=q('#ir');q('h1').textContent=T[0];q('p').textContent=T[1];b.textContent=T[2];q('.vz').src=q('.ch').src=A(peca);q('.ch').alt=alt;
 document.body.prepend(s);const m=document.getElementById('mundo'),calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let ok=0,vis=0;const imgs={};const tudo=Promise.all(imagens.map(p=>carrega(p).then(i=>imgs[p]=i).catch(()=>console.error('não abriu: '+p)).finally(()=>ok++)));
 await new Promise(r=>{const f=()=>{vis=Math.min(imagens.length?ok/imagens.length:1,vis+(calmo?1:.012));q('.peca').style.setProperty('--p',vis*100+'%');vis<1?setTimeout(f,16):r()};f()});
 await tudo;await document.fonts.ready;b.disabled=false;b.textContent=T[3];
 b.onclick=()=>{const p=q('.peca').getBoundingClientRect();m.style.setProperty('--x',p.left+p.width/2+'px');m.style.setProperty('--y',p.top+p.height/2+'px');m.inert=false;s.inert=true;void m.offsetWidth;m.classList.add('on');setTimeout(()=>{m.classList.add('fim');s.hidden=true;s.style.display='none'},1000);abrir(imgs)};
}
