import React from 'react';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import { cases, outros } from '../data.js';

// Quando não há print real, mostra uma moldura neutra de tela. Troque preenchendo "img" em data.js.
function Tela({ c }) {
  if (c.img) return <img className="print" src={c.img} alt={`Tela do projeto ${c.titulo}`} loading="lazy" />;
  return (
    <div className="tela" role="img" aria-label={`Espaço reservado para a tela do projeto ${c.titulo}`}>
      <div className="tela-barra"><i /><i /><i /></div>
      <div className="tela-corpo"><span /><span /><span /><span /></div>
    </div>
  );
}

export default function Cases() {
  return (
    <section id="cases" className="sec bege sec-sem-topo">
      <div className="wrap">
        <Reveal className="cab">
          <div><p className="kicker">Cases de sucesso</p><h2>Projetos que geram resultado.</h2></div>
          <p>Conheça alguns dos projetos que unem tecnologia, design e estratégia digital para resolver problemas, organizar rotinas e gerar resultados.</p>
        </Reveal>
        <div className="cases">
          {cases.map((c, i) => (
            <Reveal as="article" key={c.id} delay={i * 80} className={'case ' + c.tom}>
              <header>
                <img src={c.logo} alt="" width="44" height="44" />
                <div><h3>{c.titulo}</h3><p className="cat">{c.cat}</p></div>
                {c.href && <a className="ext" href={c.href} target="_blank" rel="noopener noreferrer" aria-label={`Abrir ${c.titulo}`}><Icon n="ext" size={18} /></a>}
              </header>
              <p>{c.txt}</p>
              <Tela c={c} />
              <ul className="tags">{c.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            </Reveal>
          ))}
        </div>

        <Reveal className="outros">
          <p>Outros projetos que também fazem parte da minha jornada:</p>
          <ul>
            {outros.map(([i, t, d, href]) => {
              const inner = (<><Icon n={i} size={30} /><span><b>{t}</b><small>{d}</small></span></>);
              return <li key={t}>{href ? <a href={href} target="_blank" rel="noopener noreferrer">{inner}</a> : <div>{inner}</div>}</li>;
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
