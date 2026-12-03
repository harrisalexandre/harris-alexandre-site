import React from 'react';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import { servicos } from '../data.js';

export default function Servicos() {
  return (
    <section id="servicos" className="sec bege sec-sem-topo">
      <div className="wrap">
        <Reveal className="cab">
          <div><p className="kicker">O que eu faço</p><h2>Soluções completas para o seu projeto.</h2></div>
          <p>Da tecnologia à comunicação, entrego tudo o que um produto digital precisa para nascer, crescer e gerar resultado.</p>
        </Reveal>
        <div className="servicos">
          {servicos.map((s, i) => (
            <Reveal as="article" key={s.titulo} delay={i * 80} className={'serv ' + s.tom}>
              <Icon n={s.icon} size={44} />
              <div><h3>{s.titulo}</h3><p>{s.txt}</p></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
