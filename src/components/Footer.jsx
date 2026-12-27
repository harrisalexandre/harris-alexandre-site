import React from 'react';
import Icon, { Marca } from './Icon.jsx';
import { nav, redes, WA, MAIL, ui } from '../data.js';

export default function Footer() {
  return (
    <footer className="ft">
      <div className="wrap ft-in">
        <div className="ft-brand">
          <div className="logo">
            <Marca size={44} />
            <span><b>Harris Alexandre</b><small>{ui.tagline}</small></span>
          </div>
          <p>{ui.rodape.txt}</p>
        </div>
        <nav aria-label={ui.rodape.alt}><h4>{ui.rodape.nav}</h4><ul>{nav.map(([n, h]) => <li key={n}><a href={h}>{n}</a></li>)}</ul></nav>
        <div><h4>{ui.rodape.contato}</h4>
          <ul className="ft-contato">
            <li><a href={WA} target="_blank" rel="noopener noreferrer"><Icon n="whatsapp" size={18} />WhatsApp</a></li>
            <li><a href={MAIL}><Icon n="mail" size={18} />harrisalexandre308@gmail.com</a></li>
            <li><span><Icon n="pin" size={18} />{ui.rodape.local}</span></li>
          </ul>
        </div>
        <div><h4>{ui.rodape.redes}</h4>
          <ul className="redes">{redes.map(([i, n, h]) => <li key={n}><a href={h} target="_blank" rel="noopener noreferrer" aria-label={n}><Icon n={i} size={22} /></a></li>)}</ul>
          <p className="handle">@_harrisalexandre</p>
        </div>
      </div>
      <p className="wrap copy">© {new Date().getFullYear()} Harris Alexandre. {ui.rodape.direitos}</p>
    </footer>
  );
}
