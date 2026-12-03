import React from 'react';
import Icon from './Icon.jsx';
import { indicadores } from '../data.js';

export default function Indicadores() {
  return (
    <section className="ind" aria-label="Indicadores profissionais">
      <ul className="wrap">
        {indicadores.map(([i, n, t]) => (
          <li key={t}><Icon n={i} size={34} />{n && <b>{n}</b>}<span>{t}</span></li>
        ))}
      </ul>
    </section>
  );
}
