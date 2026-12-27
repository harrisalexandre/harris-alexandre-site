import React from 'react';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import { WA, MAIL, ui } from '../data.js';

export default function Contato() {
  return (
    <section id="contato" className="sec off">
      <Reveal className="wrap cta">
        <div>
          <h2>{ui.contato.h2}</h2>
          <p>{ui.contato.txt}</p>
        </div>
        <div className="acoes">
          <a className="btn ouro" href={WA} target="_blank" rel="noopener noreferrer"><Icon n="whatsapp" size={20} />{ui.contato.whatsapp}</a>
          <a className="btn contorno-claro" href={MAIL}><Icon n="mail" size={20} />{ui.contato.email}</a>
        </div>
      </Reveal>
    </section>
  );
}
