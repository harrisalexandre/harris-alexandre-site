import React, { useEffect, useState } from 'react';
import Icon, { Marca } from './Icon.jsx';
import { nav, WA } from '../data.js';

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
        <a href="#inicio" className="logo" onClick={fechar} aria-label="Harris Alexandre, início">
          <Marca />
          <span><b>Harris Alexandre</b><small>Tecnologia e Estratégia Digital</small></span>
        </a>
        <nav id="menu" className={'menu' + (aberto ? ' on' : '')} aria-label="Principal">
          {nav.map(([t, h]) => <a key={t} href={h} onClick={fechar}>{t}</a>)}
          <a className="btn ouro mobile-only" href={WA} target="_blank" rel="noopener noreferrer">Vamos Conversar</a>
        </nav>
        <a className="btn ouro desk-only" href={WA} target="_blank" rel="noopener noreferrer"><Icon n="whatsapp" size={17} />Vamos conversar</a>
        <button className="burger" aria-label={aberto ? 'Fechar menu' : 'Abrir menu'} aria-expanded={aberto} aria-controls="menu" onClick={() => setAberto(!aberto)}>
          <Icon n={aberto ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  );
}
