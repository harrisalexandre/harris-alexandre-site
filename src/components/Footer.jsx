import React from 'react';
import Icon, { Marca } from './Icon.jsx';
import { nav, redes } from '../data.js';

export default function Footer() {
  const links = nav.filter(([t]) => t !== 'Portfólio');
  return (
    <footer className="ft">
      <div className="wrap ft-in">
        <div className="logo">
          <Marca size={44} />
          <span><b>Alexandre Lopes</b><small>Tecnologia · Design · Comunicação</small></span>
        </div>
        <nav aria-label="Rodapé"><h4>Navegação</h4><ul>{links.map(([t, h]) => <li key={t}><a href={h}>{t}</a></li>)}</ul></nav>
        <div><h4>Conecte-se</h4>
          <ul className="redes">{redes.map(([i, t, h]) => <li key={t}><a href={h} target="_blank" rel="noopener noreferrer" aria-label={t}><Icon n={i} size={22} /></a></li>)}</ul>
          <p className="handle">@harrisalexandre</p>
        </div>
      </div>
      <p className="wrap copy">© {new Date().getFullYear()} Alexandre Lopes. Todos os direitos reservados.</p>
    </footer>
  );
}
