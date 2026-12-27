import React from 'react';
import Icon from './Icon.jsx';
import { indicadores, t } from '../data.js';

export default function Indicadores() {
  return (
    <section className="ind" aria-label={t("Indicadores profissionais", "Professional highlights")}>
      <ul className="wrap">
        {indicadores.map(([i, n, txt]) => (
          <li key={txt}><Icon n={i} size={34} />{n && <b>{n}</b>}<span>{txt}</span></li>
        ))}
      </ul>
    </section>
  );
}
