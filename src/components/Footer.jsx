import React from 'react';
import Icon, { Marca } from './Icon.jsx';
import { nav, redes, WA, MAIL, t } from '../data.js';

export default function Footer() {
  return (
    <footer className="ft">
      <div className="wrap ft-in">
        <div className="ft-brand">
          <div className="logo">
            <Marca size={44} />
            <span><b>Harris Alexandre</b><small>{t("Tecnologia e Estratégia Digital", "Design, Websites and Software")}</small></span>
          </div>
          <p>{t("Engenharia de software, design e estratégia digital trabalhando juntos, do sistema à comunicação.", "Design, software and digital strategy working together, from your logo to your website.")}</p>
        </div>
        <nav aria-label={t("Rodapé", "Footer")}><h4>{t("Navegação", "Navigation")}</h4><ul>{nav.map(([n, h]) => <li key={n}><a href={h}>{n}</a></li>)}</ul></nav>
        <div><h4>{t("Contato", "Contact")}</h4>
          <ul className="ft-contato">
            <li><a href={WA} target="_blank" rel="noopener noreferrer"><Icon n="whatsapp" size={18} />WhatsApp</a></li>
            <li><a href={MAIL}><Icon n="mail" size={18} />harrisalexandre308@gmail.com</a></li>
            <li><span><Icon n="pin" size={18} />{t("Rio Grande do Sul, Brasil", "Rio Grande do Sul, Brazil")}</span></li>
          </ul>
        </div>
        <div><h4>{t("Conecte-se", "Connect")}</h4>
          <ul className="redes">{redes.map(([i, n, h]) => <li key={n}><a href={h} target="_blank" rel="noopener noreferrer" aria-label={n}><Icon n={i} size={22} /></a></li>)}</ul>
          <p className="handle">@_harrisalexandre</p>
        </div>
      </div>
      <p className="wrap copy">© {new Date().getFullYear()} Harris Alexandre. {t("Todos os direitos reservados.", "All rights reserved.")}</p>
    </footer>
  );
}
