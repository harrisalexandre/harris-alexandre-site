import React from 'react';
import Icon from './Icon.jsx';
import { competencias, EN, t, asset } from '../data.js';

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-fig">
        <img className="hero-bg" src={asset("img/hero-bg.avif")} alt="" width="1100" height="1100" fetchpriority="high" />
        <img className="hero-foto" src={asset("img/harris.avif")} alt={t("Harris Alexandre apresentando soluções em software", "Harris Alexandre presenting software solutions")} width="1003" height="1025" fetchpriority="high" />
      </div>
      
      <div className="wrap hero-in">
        <div className="hero-txt">
          <p className="kicker ouro-t">Harris Alexandre Medeiros Lopes</p>
          {EN ? <h1>Brands, websites and <span className="ouro-t">software</span></h1> : <h1>Tecnologia, Design e <span className="ouro-t">Estratégia Digital</span></h1>}
          <p className="lead">{t("Engenheiro de Software, Designer e Estrategista de Social Media. Crio produtos completos: da ideia ao código, da identidade visual à presença digital.", "I design logos and brand identities, then build the websites and systems that go with them. You talk to one person from the first idea to the final file.")}</p>
          <div className="acoes">
            <a className="btn terra" href="#cases"><Icon n="send" size={18} />{t("Conheça meu portfólio", "See my work")}</a>
            <a className="btn contorno" href={t("#cases", "#contato")}><Icon n={t("play", "mail")} size={16} />{t("Ver cases de sucesso", "Get in touch")}</a>
          </div>
          <ul className="comp">
            {competencias.map(([i, c]) => <li key={c}><Icon n={i} size={26} /><span>{c}</span></li>)}
          </ul>
        </div>
      </div>
      <svg className="onda" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40C240 80 480 0 720 30s480 50 720 10V80H0z" fill="#F5EEE3" /></svg>
    </section>
  );
}
