import re,html,pathlib
d=pathlib.Path(__file__).parent;v=(d/'dados-antigos.html').read_text()
IDI={'pt':['celinch','sabor-de-infancia','danilo-miniaturas','pincel-de-madeira','papel-e-arte','diamondecor'],'es':['didosclay','creaciones-adys'],'fr':['rosie-flower']}
NI={'pt':'Português','es':'Espanhol','fr':'Francês','en':'Inglês'}
TR=[("I&#x27;m Alexandre, a designer from Brazil","I&#x27;m Harris Alexandre, a designer and developer from Brazil"),("Soy Alexandre, diseñador en Brasil","Soy Harris Alexandre, diseñador y desarrollador en Brasil"),("Je suis Alexandre, designer au Brésil","Je suis Harris Alexandre, designer et développeur au Brésil"),("Sou o Alexandre, designer","Sou o Harris Alexandre, designer e desenvolvedor")]
def pega(sec):
  o=[]
  for m in re.finditer(r'<article id="([^"]+)">(.*?)</article>',sec,re.S):
    i,t=m.groups();g=lambda r:re.search(r,t,re.S).group(1)
    q=re.search(r'<p class="q"><a href="([^"]+)"[^>]*>(@[^<]+)</a><br>(.*?)</p><p>(.*?)</p>',t,re.S)
    msg=g(r'<pre[^>]*>(.*?)</pre>')
    for a,b in TR: msg=msg.replace(a,b)
    assert 'Harris Alexandre' in msg,i
    o.append(dict(i=i,n=g(r'<h3>(.*?)</h3>'),ig=q[1],at=q[2],b=q[3],idea=q[4],pc=g(r'<div class="pc">(.*?)</div></div>')+'</div>',msg=msg,l=next((k for k,x in IDI.items() if i in x),'en')))
  return o
ss=[pega(s) for s in re.split(r'<section>',v)[1:4]]
FORA={'pipepets','polymer-diary','embroiderycode','celinch'}
G=['Mais fáceis de chamar','Deixa para depois','Vale a tentativa']
todos=[(p,G[k]) for k,s in enumerate(ss) for p in s if p['i'] not in FORA]
assert len(todos)==17
cards=''.join(f'''<button class="c" type="button" data-l="{p['l']}" data-a="d-{p['i']}"><img src="img/{p['i']}.jpg" width="960" height="504" loading="lazy" alt=""><span class="cx"><b>{p['n']}</b><span>{p['b']}</span><i>{NI[p['l']]}</i></span></button>''' for p,_ in todos)
dl=''.join(f'''<dialog id="d-{p['i']}" aria-labelledby="t-{p['i']}"><button class="x" type="button" aria-label="Fechar">×</button><img src="img/{p['i']}.jpg" width="960" height="504" loading="lazy" alt="Página antiga de {html.escape(p['n'])}"><div class="dt"><h3 id="t-{p['i']}">{p['n']}</h3><p class="so"><a href="{p['ig']}" target="_blank" rel="noopener">{p['at']}</a> · {p['b']} · {NI[p['l']]} · {g}</p><p>{p['idea']}</p><div class="pc">{p['pc']}</div><p class="ac"><a class="bt" href="https://www.harrisalexandre.com.br/a/{p['i']}/" target="_blank" rel="noopener">Ver a página antiga</a></p><h4>Mensagem, só depois de refazer a página</h4><pre id="m-{p['i']}">{p['msg']}</pre><button class="bt v" type="button" data-c="m-{p['i']}">Copiar mensagem</button></div></dialog>''' for p,g in todos)
ls=[l for l in ['en','pt','es','fr']]
chips='<button type="button" data-f="" aria-pressed="true">Todas, 17</button>'+''.join(f'<button type="button" data-f="{l}" aria-pressed="false">{NI[l]}, {sum(p["l"]==l for p,_ in todos)}</button>' for l in ls)
t=(d/'modelo.html').read_text()
(d/'index.html').write_text(t.replace('%%CARDS%%',cards).replace('%%DL%%',dl).replace('%%CHIPS%%',chips))
