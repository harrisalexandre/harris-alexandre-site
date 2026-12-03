import React from 'react';
import Icon, { Marca } from './Icon.jsx';
import { nav, redes, WA, MAIL } from '../data.js';

export default function Footer() {
  const links = nav.filter(([t]) => t !== 'Portfólio');
  return (
    <footer className="ft">
      <div className="wrap ft-in">
        <div className="ft-brand">
          <div className="logo">
            <Marca size={44} />
            <span><b>Harris Alexandre</b><small>Tecnologia e Estratégia Digital</small></span>
          </div>
          <p>Engenharia de software, design e estratégia digital trabalhando juntos, do sistema à comunicação.</p>
        </div>
        <nav aria-label="Rodapé"><h4>Navegação</h4><ul>{links.map(([t, h]) => <li key={t}><a href={h}>{t}</a></li>)}</ul></nav>
        <div><h4>Contato</h4>
          <ul className="ft-contato">
            <li><a href={WA} target="_blank" rel="noopener noreferrer"><Icon n="whatsapp" size={18} />WhatsApp</a></li>
            <li><a href={MAIL}><Icon n="mail" size={18} />harrisalexandre308@gmail.com</a></li>
            <li><span><Icon n="pin" size={18} />Rio Grande do Sul, Brasil</span></li>
          </ul>
        </div>
        <div><h4>Conecte-se</h4>
          <ul className="redes">{redes.map(([i, t, h]) => <li key={t}><a href={h} target="_blank" rel="noopener noreferrer" aria-label={t}><Icon n={i} size={22} /></a></li>)}</ul>
          <p className="handle">@_harrisalexandre</p>
        </div>
      </div>
      <p className="wrap copy">© {new Date().getFullYear()} Harris Alexandre. Todos os direitos reservados.</p>
    </footer>
  );
}
