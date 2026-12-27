import React from 'react';
import Icon from './Icon.jsx';
import { competencias, ui, asset } from '../data.js';

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-fig">
        <img className="hero-bg" src={asset("img/hero-bg.avif")} alt="" width="1100" height="1100" fetchpriority="high" />
        <img className="hero-foto" src={asset("img/harris.avif")} alt={ui.hero.alt} width="1003" height="1025" fetchpriority="high" />
      </div>
      
      <div className="wrap hero-in">
        <div className="hero-txt">
          <p className="kicker ouro-t">Harris Alexandre Medeiros Lopes</p>
          <h1>{ui.hero.h1[0] + ' '}<span className="ouro-t">{ui.hero.h1[1]}</span></h1>
          <p className="lead">{ui.hero.lead}</p>
          <div className="acoes">
            <a className="btn terra" href="#cases"><Icon n="send" size={18} />{ui.hero.cta}</a>
            <a className="btn contorno" href={ui.hero.cta2.href}><Icon n={ui.hero.cta2.icon} size={16} />{ui.hero.cta2.txt}</a>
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
