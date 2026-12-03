import React from 'react';
import Icon from './Icon.jsx';
import { competencias } from '../data.js';

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-fig">
        <img className="hero-bg" src="img/hero-bg.avif" alt="" width="1100" height="1100" fetchpriority="high" />
        <img className="hero-foto" src="img/harris.avif" alt="Harris Alexandre apresentando soluções em software" width="1003" height="1025" fetchpriority="high" />
      </div>
      
      <div className="wrap hero-in">
        <div className="hero-txt">
          <p className="kicker ouro-t">Harris Alexandre Medeiros Lopes</p>
          <h1>Tecnologia, Design e <span className="ouro-t">Estratégia Digital</span></h1>
          <p className="lead">Engenheiro de Software, Designer e Estrategista de Social Media. Crio produtos completos: da ideia ao código, da identidade visual à presença digital.</p>
          <div className="acoes">
            <a className="btn terra" href="#cases"><Icon n="send" size={18} />Conheça meu portfólio</a>
            <a className="btn contorno" href="#cases"><Icon n="play" size={16} />Ver cases de sucesso</a>
          </div>
          <ul className="comp">
            {competencias.map(([i, t]) => <li key={t}><Icon n={i} size={26} /><span>{t}</span></li>)}
          </ul>
        </div>
      </div>
      <svg className="onda" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40C240 80 480 0 720 30s480 50 720 10V80H0z" fill="#F5EEE3" /></svg>
    </section>
  );
}
