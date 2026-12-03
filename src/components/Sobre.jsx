import React from 'react';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import { infos } from '../data.js';

export default function Sobre() {
  return (
    <section id="sobre" className="sec bege">
      <Reveal className="wrap sobre">
        <div>
          <p className="kicker">Sobre mim</p>
          <h2>Engenharia, design e estratégia digital no mesmo projeto.</h2>
        </div>
        <div className="sobre-dir">
          <p>Sou Harris Alexandre, engenheiro de software, tech lead e criador de produtos digitais. Também atuo com design, branding e social media, conduzindo a criação de soluções completas — da ideia ao produto, da identidade visual à comunicação.</p>
          <ul className="infos">
            {infos.map(([i, t]) => <li key={t}><Icon n={i} size={22} /><span>{t}</span></li>)}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
