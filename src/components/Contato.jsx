import React from 'react';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import { WA, MAIL } from '../data.js';

export default function Contato() {
  return (
    <section id="contato" className="sec off">
      <Reveal className="wrap cta">
        <div>
          <h2>Vamos tirar sua ideia do papel?</h2>
          <p>Precisa de um sistema, um design de marca ou uma estratégia digital para o seu negócio? Vamos conversar!</p>
        </div>
        <div className="acoes">
          <a className="btn terra" href={WA} target="_blank" rel="noopener noreferrer"><Icon n="whatsapp" size={20} />Falar no WhatsApp</a>
          <a className="btn contorno-claro" href={MAIL}><Icon n="mail" size={20} />Enviar um e-mail</a>
        </div>
      </Reveal>
    </section>
  );
}
