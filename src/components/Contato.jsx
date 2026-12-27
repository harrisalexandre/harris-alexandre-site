import React from 'react';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import { WA, MAIL, t } from '../data.js';

export default function Contato() {
  return (
    <section id="contato" className="sec off">
      <Reveal className="wrap cta">
        <div>
          <h2>{t("Vamos tirar sua ideia do papel?", "Have something in mind?")}</h2>
          <p>{t("Precisa de um sistema, um design de marca ou uma estratégia digital para o seu negócio? Vamos conversar!", "Tell me about your work and what you need. You’ll get a fixed price before anything starts.")}</p>
        </div>
        <div className="acoes">
          <a className="btn ouro" href={WA} target="_blank" rel="noopener noreferrer"><Icon n="whatsapp" size={20} />{t("Falar no WhatsApp", "Message me on WhatsApp")}</a>
          <a className="btn contorno-claro" href={MAIL}><Icon n="mail" size={20} />{t("Enviar um e-mail", "Send an email")}</a>
        </div>
      </Reveal>
    </section>
  );
}
