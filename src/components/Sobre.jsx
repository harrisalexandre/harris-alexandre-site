import React from 'react';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import { infos, formacao, ui } from '../data.js';

export default function Sobre() {
  return (
    <section id="sobre" className="sec bege">
      <div className="wrap">
        <Reveal className="sobre">
          <div>
            <p className="kicker">{ui.sobre.kicker}</p>
            <h2>{ui.sobre.h2}</h2>
          </div>
          <div className="sobre-dir">
            {ui.sobre.ps.map((p) => <p key={p}>{p}</p>)}
            <ul className="infos">
              {infos.map(([i, n]) => <li key={n}><Icon n={i} size={22} /><span>{n}</span></li>)}
            </ul>
          </div>
        </Reveal>

        <Reveal className="prof">
          <div className="prof-n"><Icon n="robot" size={40} /><b>{ui.prof.tempo}</b><span>{ui.prof.onde}</span></div>
          <div className="prof-t">
            <p className="kicker">{ui.prof.kicker}</p>
            <h3>{ui.prof.h3}</h3>
            <p>{ui.prof.txt}</p>
            <ul className="chips">
              {ui.prof.chips.map(c => <li key={c}>{c}</li>)}
            </ul>
          </div>
        </Reveal>

        <Reveal className="sobre-2">
          <div>
            <i className="barra" />
            <h3>{ui.sobre.formacao}</h3>
            <p className="sub">{ui.sobre.formacaoSub}</p>
            <ul className="forma">
              {formacao.map(([i, a, b]) => (
                <li key={a}><span className="ico"><Icon n={i} size={26} /></span><div><b>{a}</b><small>{b}</small></div></li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
