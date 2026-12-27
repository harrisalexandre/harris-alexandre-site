import React from 'react';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import { servicos, t } from '../data.js';

export default function Servicos() {
  return (
    <section id="servicos" className="sec bege sec-sem-topo">
      <div className="wrap">
        <Reveal className="cab">
          <div><p className="kicker">{t("O que eu faço", "What I do")}</p><h2>{t("Soluções completas para o seu projeto.", "Everything your project needs.")}</h2></div>
          <p>{t("Da tecnologia à comunicação, entrego tudo o que um produto digital precisa para nascer, crescer e gerar resultado.", "Start with a logo, a page or the whole thing. Each part is made to work with the others.")}</p>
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
