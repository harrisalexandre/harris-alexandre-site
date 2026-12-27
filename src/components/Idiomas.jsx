import React, { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import { IDIOMAS, idioma, ui } from '../data.js';

// No computador é um botão que abre a lista; no celular a lista fica aberta dentro do menu.
export default function Idiomas() {
  const [aberto, setAberto] = useState(false);
  const box = useRef(null);
  const botao = useRef(null);
  useEffect(() => {
    if (!aberto) return;
    const fora = (e) => { if (!box.current.contains(e.target)) setAberto(false); };
    const esc = (e) => { if (e.key === 'Escape') { setAberto(false); botao.current.focus(); } };
    document.addEventListener('pointerdown', fora);
    document.addEventListener('focusin', fora);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('pointerdown', fora);
      document.removeEventListener('focusin', fora);
      document.removeEventListener('keydown', esc);
    };
  }, [aberto]);
  const sigla = idioma.lang.slice(0, 2).toUpperCase();
  return (
    <div className={'idiomas' + (aberto ? ' on' : '')} ref={box}>
      <button ref={botao} type="button" aria-label={`${sigla}, ${ui.idioma}: ${idioma.nome}`} aria-expanded={aberto} aria-controls="idiomas" onClick={() => setAberto(!aberto)}>
        <Icon n="globe" size={17} />{sigla}<Icon n="chevron" size={13} />
      </button>
      <ul id="idiomas" aria-label={ui.idioma}>
        {IDIOMAS.map((i) => (
          <li key={i.lang}><a href={i.href} hrefLang={i.lang} lang={i.lang} aria-current={i === idioma ? 'page' : undefined}>{i.nome}</a></li>
        ))}
      </ul>
    </div>
  );
}
