import React, { useEffect, useState } from 'react';
import Icon, { Marca } from './Icon.jsx';
import { nav, WA, EN, t } from '../data.js';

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
        <a href="#inicio" className="logo" onClick={fechar} aria-label={t("Harris Alexandre, início", "Harris Alexandre, home")}>
          <Marca />
          <span><b>Harris Alexandre</b><small>{t("Tecnologia e Estratégia Digital", "Design, Websites and Software")}</small></span>
        </a>
        <nav id="menu" className={'menu' + (aberto ? ' on' : '')} aria-label={t("Principal", "Main")}>
          {nav.map(([n, h]) => <a key={n} href={h} onClick={fechar}>{n}</a>)}
          <a className="idioma" href={EN ? '/' : '/en/'} hrefLang={EN ? 'pt-BR' : 'en'} lang={EN ? 'pt-BR' : 'en'}>{EN ? 'Português' : 'English'}</a>
          <a className="btn ouro mobile-only" href={WA} target="_blank" rel="noopener noreferrer">{t("Vamos Conversar", "Let's talk")}</a>
        </nav>
        <a className="btn ouro desk-only" href={WA} target="_blank" rel="noopener noreferrer"><Icon n="whatsapp" size={17} />{t("Vamos conversar", "Let's talk")}</a>
        <button className="burger" aria-label={aberto ? t('Fechar menu', 'Close menu') : t('Abrir menu', 'Open menu')} aria-expanded={aberto} aria-controls="menu" onClick={() => setAberto(!aberto)}>
          <Icon n={aberto ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  );
}
