import React, { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import { cases, outros, t, asset } from '../data.js';

// Painel com valores fictícios, só para ilustrar o sistema (não são dados reais).
function PainelKarate() {
  const menu = t(['Início', 'Alunos', 'Exames', 'Turmas', 'Agenda', 'Financeiro'], ['Home', 'Students', 'Exams', 'Classes', 'Calendar', 'Finance']);
  const cards = t([['Alunos ativos', '86'], ['Recebido no mês', 'R$ 9.870'], ['A receber', 'R$ 2.340'], ['Em atraso', '7']], [['Active students', '86'], ['Received this month', 'R$ 9,870'], ['To receive', 'R$ 2,340'], ['Overdue', '7']]);
  return (
    <div className="kd-slide" role="img" aria-label={t("Painel de gestão com valores de exemplo", "Management dashboard with sample values")}>
      <div className="kd">
        <aside>{menu.map((m, i) => <span key={m} className={i === 0 ? 'on' : ''}>{m}</span>)}</aside>
        <div className="kd-main">
          <b>{t("Bom dia.", "Good morning.")}</b>
          <div className="kd-cards">{cards.map(([a, v]) => <div key={a}><small>{a}</small><strong>{v}</strong></div>)}</div>
          <div className="kd-fin"><small>{t("Receita de dezembro", "December revenue")}</small><strong>{t("R$ 9.870", "R$ 9,870")}</strong><i><u /></i></div>
        </div>
      </div>
    </div>
  );
}

// Vídeo mudo que só carrega e toca quando está na frente e na tela.
function VideoSlide({ sl, toca }) {
  const v = useRef(null);
  useEffect(() => {
    if (toca && !matchMedia('(prefers-reduced-motion: reduce)').matches) v.current.play().catch(() => {});
    else v.current.pause();
  }, [toca]);
  return <video ref={v} src={asset(sl.video)} poster={asset(sl.img)} muted loop playsInline preload="none" aria-label={sl.t} />;
}

// Carrossel em perspectiva: mostra as peças do ecossistema, uma legenda por vez.
function Ecossistema({ slides, nome }) {
  const [a, setA] = useState(0);
  const [pausa, setPausa] = useState(false);
  const [visivel, setVisivel] = useState(false);
  const box = useRef(null);
  const n = slides.length;

  useEffect(() => {
    if (!('IntersectionObserver' in window)) { setVisivel(true); return; }
    const io = new IntersectionObserver(([e]) => setVisivel(e.isIntersecting), { threshold: 0.3 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (pausa || !visivel || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setTimeout(() => setA((x) => (x + 1) % n), slides[a].video ? 16000 : 3400);
    return () => clearTimeout(id);
  }, [pausa, visivel, n, a, slides]);

  const pos = (i) => { let d = i - a; if (d > n / 2) d -= n; if (d < -n / 2) d += n; return d; };
  const s = slides[a];

  return (
    <div className="eco" ref={box} onMouseEnter={() => setPausa(true)} onMouseLeave={() => setPausa(false)} onFocus={() => setPausa(true)} onBlur={() => setPausa(false)}>
      <div className="eco-stage" role="group" aria-roledescription={t("carrossel", "carousel")} aria-label={t("Peças do projeto ", "Pieces from ") + nome}>
        {slides.map((sl, i) => {
          const d = pos(i), ab = Math.abs(d);
          return (
            <div key={sl.t} className="eco-slide" aria-hidden={d !== 0}
              style={{ transform: `translateX(calc(-50% + ${d * 150}px)) translateZ(${-ab * 90}px) rotateY(${-d * 30}deg) scale(${1 - ab * 0.07})`, opacity: ab > 2 ? 0 : 1 - ab * 0.28, zIndex: 10 - ab, pointerEvents: ab > 2 ? 'none' : 'auto' }}
              onClick={() => setA(i)}>
              {sl.node ? <PainelKarate /> : sl.video ? <VideoSlide sl={sl} toca={d === 0 && visivel} /> : <img data-cover={sl.cover ? '1' : undefined} src={asset(sl.img)} alt={d === 0 ? `${sl.t}: ${sl.d}` : ''} loading="lazy" decoding="async" onLoad={(e) => { const i = e.currentTarget; if (!sl.cover && i.naturalHeight > i.naturalWidth * 0.8) i.setAttribute('data-t', '1'); }} />}
            </div>
          );
        })}
      </div>
      <div className="eco-cap" aria-live="off">
        <div><b>{s.t}</b><span>{s.d}</span></div>
        <div className="eco-nav">
          <button type="button" aria-label={t("Peça anterior", "Previous piece")} onClick={() => setA((a - 1 + n) % n)}><Icon n="arrow" size={16} className="inv-arrow" /></button>
          <ul>{slides.map((sl, i) => <li key={sl.t}><button type="button" className={i === a ? 'on' : ''} aria-label={sl.t} onClick={() => setA(i)} /></li>)}</ul>
          <button type="button" aria-label={t("Próxima peça", "Next piece")} onClick={() => setA((a + 1) % n)}><Icon n="arrow" size={16} /></button>
        </div>
      </div>
    </div>
  );
}

export default function Cases() {
  return (
    <section id="cases" className="sec bege sec-sem-topo">
      <div className="wrap">
        <Reveal className="cab">
          <div><p className="kicker">{t("Cases de sucesso", "Selected work")}</p><h2>{t("Projetos que geram resultado.", "Projects I’ve designed and built.")}</h2></div>
          <p>{t("Cada projeto é um ecossistema pensado sob medida para o negócio: estratégia, marca, artes, sistema e comunicação funcionando juntos.", "Some started with a logo, others with a system. In all of them, the brand and the product were made together. Screens are in Portuguese.")}</p>
        </Reveal>

        <div className="eco-list">
          {cases.map((c, i) => (
            <Reveal as="article" key={c.id} className={'dojo ' + c.tom + (i % 2 ? ' inv' : '')}>
              <div className="dojo-txt">
                <header>
                  {c.logo ? <img className="dojo-img" src={asset(c.logo)} alt="" width="46" height="46" /> : <span className="dojo-logo" aria-hidden="true">{c.kanji}</span>}
                  <div><h3>{c.titulo}</h3><p className="cat">{c.cat}</p></div>
                </header>
                <p>{c.txt}</p>
                <ul className="chain" aria-label={t("O que foi entregue neste projeto", "What was delivered in this project")}>
                  {c.chain.map((e, i) => (
                    <React.Fragment key={e}>{c.id === 'karate' && i === 4 && <li className="br" aria-hidden="true" />}<li>{e}</li></React.Fragment>
                  ))}
                </ul>
                <a className="dojo-link" href={c.href} target="_blank" rel="noopener noreferrer">{c.hrefTxt}<Icon n="ext" size={16} /></a>
              </div>
              <Ecossistema slides={c.slides} nome={c.titulo} />
            </Reveal>
          ))}
        </div>

        <Reveal className="outros">
          <p>{t("Outros projetos que também fazem parte da minha jornada:", "Other projects I’ve worked on:")}</p>
          <ul>
            {outros.map(([i, n, d, href]) => {
              const inner = (<><Icon n={i} size={30} /><span><b>{n}</b><small>{d}</small></span></>);
              return <li key={n}>{href ? <a href={href} target="_blank" rel="noopener noreferrer">{inner}</a> : <div>{inner}</div>}</li>;
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
