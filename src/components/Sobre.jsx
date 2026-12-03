import React from 'react';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import { infos, formacao, certEmpresas, stack } from '../data.js';

export default function Sobre() {
  return (
    <section id="sobre" className="sec bege">
      <div className="wrap">
        <Reveal className="sobre">
          <div>
            <p className="kicker">Sobre mim</p>
            <h2>Engenharia, design e estratégia digital no mesmo projeto.</h2>
          </div>
          <div className="sobre-dir">
            <p>Sou Harris Alexandre, engenheiro de software com 16 anos de experiência em tecnologia. Comecei no suporte e na infraestrutura de TI, cresci para o desenvolvimento e hoje faço integrações corporativas.</p>
            <p>Muitos negócios ainda perdem tempo com processos manuais, sistemas desconectados e comunicação sem estratégia.</p>
            <p>Eu conecto tudo isso em uma solução pensada para o seu negócio: tecnologia, automação, marca e comunicação trabalhando juntas para simplificar sua rotina e impulsionar seus resultados.</p>
            <ul className="infos">
              {infos.map(([i, t]) => <li key={t}><Icon n={i} size={22} /><span>{t}</span></li>)}
            </ul>
          </div>
        </Reveal>

        

        <Reveal className="sobre-2">
          <div>
            <i className="barra" />
            <h3>Formação e experiência</h3>
            <p className="sub">Base sólida em tecnologia, com foco em soluções de negócio.</p>
            <ul className="forma">
              {formacao.map(([i, a, b]) => (
                <li key={a}><span className="ico"><Icon n={i} size={26} /></span><div><b>{a}</b><small>{b}</small></div></li>
              ))}
            </ul>
          </div>
          <div>
            <i className="barra verde" />
            <h3>Ferramentas do dia a dia</h3>
            <p className="sub">Tecnologias e áreas que utilizo para construir soluções completas.</p>
            <ul className="stack">
              {stack.map(([t, m]) => (
                <li key={t}>{m.img ? <img src={`img/tech/${m.img}.svg`} alt="" width="22" height="22" /> : <Icon n={m.ic} size={22} />}{t}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
