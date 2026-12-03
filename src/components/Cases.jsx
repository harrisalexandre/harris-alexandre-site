import React from 'react';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import { cases, outros, destaque as d } from '../data.js';

// Quando não há print real, mostra uma moldura neutra de tela. Troque preenchendo "img" em data.js.
// Painel com valores fictícios, só para ilustrar o sistema (não são dados reais).
function PainelKarate() {
  const menu = ['Início', 'Alunos', 'Exames', 'Turmas', 'Agenda', 'Financeiro'];
  const cards = [['Alunos ativos', '86'], ['Recebido no mês', 'R$ 9.870'], ['A receber', 'R$ 2.340'], ['Em atraso', '7']];
  return (
    <div className="kd" aria-hidden="true">
      <aside>{menu.map((m, i) => <span key={m} className={i === 0 ? 'on' : ''}>{m}</span>)}</aside>
      <div className="kd-main">
        <b>Bom dia.</b>
        <div className="kd-cards">{cards.map(([a, v]) => <div key={a}><small>{a}</small><strong>{v}</strong></div>)}</div>
        <div className="kd-fin"><small>Receita de dezembro</small><strong>R$ 9.870</strong><i><u /></i></div>
      </div>
    </div>
  );
}

function Tela({ c }) {
  if (c.mock === 'karate') {
    return (
      <div className="duo" role="img" aria-label="Painel de gestão e site da academia Karatê Santiago">
        <PainelKarate />
        <img src="img/cases/karate-site.jpg" alt="" loading="lazy" />
      </div>
    );
  }
  if (c.img) return <img className="print" src={c.img} alt={`Tela do projeto ${c.titulo}`} loading="lazy" />;
  return (
    <div className="tela" role="img" aria-label={`Espaço reservado para a tela do projeto ${c.titulo}`}>
      <div className="tela-barra"><i /><i /><i /></div>
      <div className="tela-corpo"><span /><span /><span /><span /></div>
    </div>
  );
}

export default function Cases() {
  return (
    <section id="cases" className="sec bege sec-sem-topo">
      <div className="wrap">
        <Reveal className="cab">
          <div><p className="kicker">Cases de sucesso</p><h2>Projetos que geram resultado.</h2></div>
          <p>Conheça alguns dos projetos que unem tecnologia, design e estratégia digital para resolver problemas, organizar rotinas e gerar resultados.</p>
        </Reveal>
        <div className="cases">
          {cases.map((c, i) => (
            <Reveal as="article" key={c.id} delay={i * 80} className={'case ' + c.tom}>
              <header>
                <img src={c.logo} alt="" width="44" height="44" />
                <div><h3>{c.titulo}</h3><p className="cat">{c.cat}</p></div>
                {c.href && <a className="ext" href={c.href} target="_blank" rel="noopener noreferrer" aria-label={`Abrir ${c.titulo}`}><Icon n="ext" size={18} /></a>}
              </header>
              <p>{c.txt}</p>
              <Tela c={c} />
              <ul className="tags">{c.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            </Reveal>
          ))}
        </div>

        <Reveal as="article" className="dojo">
          <div className="dojo-txt">
            <header>
              <span className="dojo-logo" aria-hidden="true">空</span>
              <div><h3>{d.titulo}</h3><p className="cat">{d.cat}</p></div>
            </header>
            <p>{d.txt}</p>
            <ul className="tags">{d.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            <a className="dojo-link" href={d.href} target="_blank" rel="noopener noreferrer">{d.hrefTxt}<Icon n="ext" size={16} /></a>
          </div>
          <div className="dojo-vis">
            <img className="d-desk" src={d.desktop} alt="Tela do jogo Dojo Shotokan no computador, com o dojo em arte voxel e a loja de melhorias" loading="lazy" />
            <img className="d-m1" src={d.m1} alt="Tela do jogo no celular, lista de golpes" loading="lazy" />
            <img className="d-m2" src={d.m2} alt="Tela do jogo no celular, luta ao vivo" loading="lazy" />
          </div>
        </Reveal>

        <Reveal className="outros">
          <p>Outros projetos que também fazem parte da minha jornada:</p>
          <ul>
            {outros.map(([i, t, d, href]) => {
              const inner = (<><Icon n={i} size={30} /><span><b>{t}</b><small>{d}</small></span></>);
              return <li key={t}>{href ? <a href={href} target="_blank" rel="noopener noreferrer">{inner}</a> : <div>{inner}</div>}</li>;
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
