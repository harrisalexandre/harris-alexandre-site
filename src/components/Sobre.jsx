import React from 'react';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import { infos, numeros, trajetoria, formacao, certEmpresas, stack } from '../data.js';

export default function Sobre() {
  return (
    <section id="sobre" className="sec bege">
      <div className="wrap">
        <Reveal className="sobre">
          <div>
            <p className="kicker">Sobre mim</p>
            <h2>Engenharia, design e estratégia digital no mesmo projeto.</h2>
          </div>
          <div className="sobre-dir">
            <p>Sou Harris Alexandre, engenheiro de software com 16 anos de experiência em tecnologia. Comecei no suporte e na infraestrutura de TI, cresci para o desenvolvimento e hoje faço integrações corporativas com MuleSoft e Java.</p>
            <p>A maioria dos negócios perde tempo e dinheiro no mesmo lugar: planilhas que não conversam, cliente que esquece o horário, cobrança feita no braço, redes sociais sem direção. Eu resolvo isso com uma solução inteira, pensada para o seu negócio: estratégia, marca, sistema e comunicação funcionando juntos, sem você contratar quatro fornecedores.</p>
            <ul className="infos">
              {infos.map(([i, t]) => <li key={t}><Icon n={i} size={22} /><span>{t}</span></li>)}
            </ul>
          </div>
        </Reveal>

        <Reveal as="ul" className="numeros" aria-label="Experiência e formação em números">
          {numeros.map(([n, t]) => <li key={t}><b>{n}</b><span>{t}</span></li>)}
        </Reveal>

        <Reveal className="sobre-2">
          <div>
            <h3>Trajetória</h3>
            <ol className="tempo">
              {trajetoria.map((t) => (
                <li key={t.onde}>
                  <time>{t.ano}</time>
                  <div><b>{t.papel}</b><small>{t.onde}</small><p>{t.txt}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h3>Formação e certificações</h3>
            <ul className="forma">
              {formacao.map(([a, b]) => <li key={a}><Icon n="award" size={22} /><div><b>{a}</b><small>{b}</small></div></li>)}
              <li><Icon n="award" size={22} /><div><b>8 pós-graduações</b><small>Tecnologia, gestão e negócios digitais</small></div></li>
              <li><Icon n="award" size={22} /><div><b>48 certificações</b><small>{certEmpresas.join(', ')} e outras</small></div></li>
            </ul>
            <h3 className="h-stack">Ferramentas do dia a dia</h3>
            <ul className="stack">{stack.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
