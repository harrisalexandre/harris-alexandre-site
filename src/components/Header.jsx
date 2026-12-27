import React, { useEffect, useState } from 'react';
import Icon, { Marca } from './Icon.jsx';
import Idiomas from './Idiomas.jsx';
import { nav, WA, ui } from '../data.js';

export default function Header() {
  const [solido, setSolido] = useState(false);
  const [aberto, setAberto] = useState(false);
  useEffect(() => {
    const f = () => setSolido(window.scrollY > 40);
    f(); addEventListener('scroll', f, { passive: true });
    return () => removeEventListener('scroll', f);
  }, []);
  const fechar = () => setAberto(false);
  return (
    <header className={'hd' + (solido || aberto ? ' solido' : '')}>
      <div className="wrap hd-in">
        <a href="#inicio" className="logo" onClick={fechar} aria-label={ui.inicio}>
          <Marca />
          <span><b>Harris Alexandre</b><small>{ui.tagline}</small></span>
        </a>
        <nav id="menu" className={'menu' + (aberto ? ' on' : '')} aria-label={ui.menu}>
          {nav.map(([n, h]) => <a key={n} href={h} onClick={fechar}>{n}</a>)}
          <Idiomas />
          <a className="btn ouro mobile-only" href={WA} target="_blank" rel="noopener noreferrer">{ui.conversarMenu}</a>
        </nav>
        <a className="btn ouro desk-only" href={WA} target="_blank" rel="noopener noreferrer"><Icon n="whatsapp" size={17} />{ui.conversar}</a>
        <button className="burger" aria-label={aberto ? ui.fecharMenu : ui.abrirMenu} aria-expanded={aberto} aria-controls="menu" onClick={() => setAberto(!aberto)}>
          <Icon n={aberto ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  );
}
