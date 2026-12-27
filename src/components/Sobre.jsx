import React from 'react';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import { infos, formacao, t } from '../data.js';

export default function Sobre() {
  return (
    <section id="sobre" className="sec bege">
      <div className="wrap">
        <Reveal className="sobre">
          <div>
            <p className="kicker">{t("Sobre mim", "About me")}</p>
            <h2>{t("Engenharia, design e estratégia digital no mesmo projeto.", "Design and engineering in the same project.")}</h2>
          </div>
          <div className="sobre-dir">
            <p>{t("Sou Harris Alexandre, engenheiro de software com 16 anos de experiência em tecnologia. Comecei no suporte e na infraestrutura de TI, cresci para o desenvolvimento e hoje faço integrações corporativas.", "I’m Harris Alexandre, a software engineer in Brazil with 16 years of experience in technology. I started in IT support and infrastructure, moved into development and now build integrations for large companies.")}</p>
            <p>{t("Muitos negócios ainda perdem tempo com processos manuais, sistemas desconectados e comunicação sem estratégia.", "I also design brands. I look for the thing that is already yours, in your name, your work or your story, and turn it into something people remember.")}</p>
            <p>{t("Eu conecto tudo isso em uma solução pensada para o seu negócio: tecnologia, automação, marca e comunicação trabalhando juntas para simplificar sua rotina e impulsionar seus resultados.", "I work remotely from Brazil and take on projects in English. You see each step, ask for changes and approve it before we move on.")}</p>
            <ul className="infos">
              {infos.map(([i, n]) => <li key={n}><Icon n={i} size={22} /><span>{n}</span></li>)}
            </ul>
          </div>
        </Reveal>

        <Reveal className="prof">
          <div className="prof-n"><Icon n="robot" size={40} /><b>{t("2 anos", "2 years")}</b><span>{t("em sala de aula", "in the classroom")}</span></div>
          <div className="prof-t">
            <p className="kicker">{t("Também ensino", "I also teach")}</p>
            <h3>{t("Professor de programação e robótica no CNA", "Programming and robotics teacher at CNA")}</h3>
            <p>{t("Há 2 anos levo lógica, jogos, Arduino, Micro:bit, web e dados para jovens de 7 a 17 anos. Explicar tecnologia para quem está começando me fez comunicar melhor com clientes e equipes.", "For 2 years I’ve taught logic, games, Arduino, Micro:bit, web and data to students aged 7 to 17. Explaining technology to beginners made me better at explaining it to clients.")}</p>
            <ul className="chips">
              {t(["Lógica de programação", "Criação de jogos", "Arduino", "Micro:bit", "Web", "Dados"], ["Programming logic", "Game making", "Arduino", "Micro:bit", "Web", "Data"]).map(c => <li key={c}>{c}</li>)}
            </ul>
          </div>
        </Reveal>

        <Reveal className="sobre-2">
          <div>
            <i className="barra" />
            <h3>{t("Formação e experiência", "Education and experience")}</h3>
            <p className="sub">{t("Base sólida em tecnologia, com foco em soluções de negócio.", "A solid technical background behind the design work.")}</p>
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
