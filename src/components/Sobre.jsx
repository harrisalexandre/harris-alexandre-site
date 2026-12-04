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

        <Reveal className="prof">
          <div className="prof-n"><Icon n="robot" size={40} /><b>2 anos</b><span>em sala de aula</span></div>
          <div className="prof-t">
            <p className="kicker">Também ensino</p>
            <h3>Professor de programação e robótica no CNA</h3>
            <p>Há 2 anos levo lógica, jogos, Arduino, Micro:bit, web e dados para jovens de 7 a 17 anos. Explicar tecnologia para quem está começando me fez comunicar melhor com clientes e equipes.</p>
            <ul className="chips">
              {['Lógica de programação', 'Criação de jogos', 'Arduino', 'Micro:bit', 'Web', 'Dados'].map(t => <li key={t}>{t}</li>)}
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
        </Reveal>
      </div>
    </section>
  );
}
