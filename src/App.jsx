import React, { useEffect, useRef, useState } from 'react';

const WA = 'https://wa.me/55991623923';

const camadas = [
  { nome: 'Design', txt: 'Identidade, interface e telas que parecem do produto, não de um template.', cor: '#E88C4A' },
  { nome: 'Mídia', txt: 'Reels, posts e stories com voz, roteiro e agenda de publicação.', cor: '#E88C4A' },
  { nome: 'Desenvolvimento', txt: 'Web e app, do banco de dados à tela, com deploy automático.', cor: '#E88C4A' },
  { nome: 'Integração', txt: 'WhatsApp, pagamentos, e-mail e APIs conversando entre si.', cor: '#E88C4A' },
  { nome: 'SaaS', txt: 'Login, cobrança, painel e suporte para vender como assinatura.', cor: '#E88C4A' },
];

const cases = [
  {
    id: 'porperto',
    nome: 'Por Perto Agenda',
    tag: 'SaaS para profissionais de saúde e beleza',
    cor: '#a6d63b',
    papel: ['Design', 'Mídia', 'Desenvolvimento', 'Integração', 'SaaS'],
    txt: 'Agenda de consultório com lembretes e confirmações automáticas no WhatsApp. Cliente real em produção, site de venda, reels com voz própria e prospecção organizada por região.',
    link: ['@porperto.agenda', 'https://www.instagram.com/porperto.agenda/'],
  },
  {
    id: 'dojo',
    nome: 'Dojo Shotokan',
    tag: 'Jogo idle de karatê para celular',
    cor: '#d7392f',
    papel: ['Design', 'Mídia', 'Desenvolvimento'],
    txt: 'Você monta e evolui um dojo, treina alunos e sobe de faixa. Arte voxel e pixel, trilha 8 bits, tutorial guiado, ranking online e lojas Android e iOS.',
    link: ['@dojoshotokanidle', 'https://www.instagram.com/dojoshotokanidle/'],
  },
  {
    id: 'karate',
    nome: 'Karatê Santiago',
    tag: 'Sistema de gestão para associação de karatê',
    cor: '#4aa3ff',
    papel: ['Desenvolvimento', 'Integração', 'SaaS'],
    txt: 'Fichas de alunos, mensalidades com conciliação, cobrança via Stripe, chancela de eventos, login por aluno, comunidade com stories e app na Play Store.',
    link: null,
  },
];

function useAccent() {
  const refs = useRef({});
  useEffect(() => {
    const root = document.documentElement;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && root.style.setProperty('--ac', e.target.dataset.cor)),
      { rootMargin: '-45% 0px -45% 0px' },
    );
    Object.values(refs.current).forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  return refs;
}

function MockPorPerto() {
  const linhas = [['08:30', 'Marina S.', 'confirmado'], ['09:30', 'Paulo R.', 'confirmado'], ['10:30', 'Livre', ''], ['14:00', 'Ana C.', 'aguardando']];
  return (
    <div className="mock mock-pp" aria-hidden="true">
      <div className="pp-tela">
        <b>Quinta, 4</b>
        {linhas.map(([h, n, s]) => (
          <div key={h} className={'pp-lin ' + s}><span>{h}</span><span>{n}</span><i>{s}</i></div>
        ))}
      </div>
      <div className="pp-zap">
        <p>Oi, Ana! Sua consulta é amanhã às 14h. Responda 1 para confirmar.</p>
        <p className="eu">1</p>
        <p className="ok">Confirmado. Até lá!</p>
      </div>
    </div>
  );
}

function MockDojo() {
  return (
    <div className="mock mock-dojo" aria-hidden="true">
      <div className="dj-placa">DOJO NÍVEL 4</div>
      <div className="dj-piso">
        {Array.from({ length: 12 }).map((_, i) => <span key={i} className={i % 5 === 2 ? 'aluno' : ''} />)}
      </div>
      <div className="dj-barra"><span /></div>
      <div className="dj-btn">Treinar</div>
    </div>
  );
}

function MockKarate() {
  const alunos = [['Pedro A.', 'branca', 'pago'], ['Júlia M.', 'amarela', 'pago'], ['Lucas F.', 'laranja', 'pendente'], ['Bia T.', 'verde', 'pago']];
  return (
    <div className="mock mock-kt" aria-hidden="true">
      <div className="kt-topo"><b>Mensalidades</b><span>dezembro</span></div>
      {alunos.map(([n, f, s]) => (
        <div key={n} className="kt-lin"><i className={'faixa ' + f} /><span>{n}</span><em className={s}>{s}</em></div>
      ))}
    </div>
  );
}

const mocks = { porperto: MockPorPerto, dojo: MockDojo, karate: MockKarate };

export default function App() {
  const refs = useAccent();
  const [ativa, setAtiva] = useState(null);

  return (
    <>
      <header className="topo">
        <a href="#topo" className="marca">Harris Alexandre</a>
        <nav>
          <a href="#solucao">Solução</a>
          <a href="#cases">Cases</a>
          <a href="#contato" className="cta-mini">Contato</a>
        </nav>
      </header>

      <main id="topo">
        <section className="hero">
          <div className="hero-txt">
            <p className="intro"><b>Harris Alexandre</b><i>•</i>Engenheiro de Software</p>
            <h1>Produto completo,<br /><span className="grad">de uma pessoa só.</span></h1>
            <p className="lead">
              Eu desenho, programo, integro e publico. Do primeiro rascunho ao sistema rodando e vendendo, sem passar o projeto de mão em mão.
            </p>
            <div className="acoes">
              <a className="btn" href={WA} target="_blank" rel="noopener noreferrer">Conversar no WhatsApp</a>
              <a className="btn sec" href="#cases">Ver cases</a>
            </div>
          </div>
          <ol className="pilha" aria-label="Disciplinas que entrego juntas">
            {camadas.map((c, i) => (
              <li key={c.nome} style={{ '--c': c.cor, '--i': i }}>{c.nome}</li>
            ))}
          </ol>
        </section>

        <section id="solucao" className="sec">
          <h2>Uma solução, cinco frentes</h2>
          <p className="sub">Cada frente é feita pela mesma pessoa, então o design conversa com o código e a mídia conversa com o produto.</p>
          <ul className="frentes">
            {camadas.map((c) => (
              <li
                key={c.nome}
                className={ativa && !cases.find((k) => k.id === ativa).papel.includes(c.nome) ? 'apaga' : ''}
                style={{ '--c': c.cor }}
              >
                <h3>{c.nome}</h3>
                <p>{c.txt}</p>
              </li>
            ))}
          </ul>
          <p className="dica">Passe o mouse num case abaixo e veja quais frentes ele usou.</p>
        </section>

        <section id="cases" className="sec">
          <h2>Cases no ar</h2>
          {cases.map((c, i) => {
            const Mock = mocks[c.id];
            return (
              <article
                key={c.id}
                className={'case' + (i % 2 ? ' inv' : '')}
                data-cor={c.cor}
                ref={(el) => (refs.current[c.id] = el)}
                onMouseEnter={() => setAtiva(c.id)}
                onMouseLeave={() => setAtiva(null)}
                onFocus={() => setAtiva(c.id)}
                onBlur={() => setAtiva(null)}
                tabIndex={0}
              >
                <div className="case-txt">
                  <p className="case-tag">{c.tag}</p>
                  <h3>{c.nome}</h3>
                  <p>{c.txt}</p>
                  <ul className="papeis">{c.papel.map((p) => <li key={p}>{p}</li>)}</ul>
                  {c.link && <a className="lnk" href={c.link[1]} target="_blank" rel="noopener noreferrer">{c.link[0]} no Instagram</a>}
                </div>
                <Mock />
              </article>
            );
          })}
        </section>

        <section className="sec quem">
          <h2>Quem faz</h2>
          <p>
            Desenvolvedor sênior na Air Company, CTO da Alliance Marcas e professor de programação, robótica e IA no CNA. Já passei por projetos de cloud, integração e segurança para clientes como Google, Amazon, Petrobras, BMW e WEG, e levo esse rigor para produtos pequenos e médios.
          </p>
        </section>

        <section id="contato" className="sec fim">
          <h2>Tem um processo manual que pede um sistema?</h2>
          <p className="sub">Me conte o que hoje depende de planilha, mensagem avulsa ou memória. Respondo com o que dá para automatizar e quanto custa.</p>
          <div className="acoes">
            <a className="btn" href={WA} target="_blank" rel="noopener noreferrer">Chamar no WhatsApp</a>
            <a className="btn sec" href="mailto:harrisalexandre308@gmail.com">Enviar e-mail</a>
          </div>
        </section>
      </main>

      <footer className="rodape">
        <span>© {new Date().getFullYear()} Harris Alexandre</span>
        <span>
          <a href="https://www.instagram.com/_harrisalexandre/" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="https://www.linkedin.com/in/harris-alexandre/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </span>
      </footer>
    </>
  );
}
