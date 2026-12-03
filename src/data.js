export const SITE = 'https://harris-alexandre-site.onrender.com';
export const WA = 'https://wa.me/55991623923';
export const MAIL = 'mailto:harrisalexandre308@gmail.com';

export const nav = [
  ['Início', '#inicio'], ['Sobre', '#sobre'], ['Portfólio', '#cases'],
  ['Serviços', '#servicos'], ['Cases', '#cases'], ['Contato', '#contato'],
];

export const competencias = [
  ['code', 'Desenvolvimento de Software'],
  ['layers', 'Design & Identidade Visual'],
  ['megaphone', 'Estratégia de Conteúdo e Social Media'],
];

export const infos = [
  ['pin', 'Santiago, RS'], ['briefcase', 'Engenheiro de Software · Tech Lead'],
  ['layers', 'Design & Branding'], ['megaphone', 'Estratégia Digital'],
];

export const servicos = [
  { icon: 'code', tom: 'verde', titulo: 'Desenvolvimento de Software', txt: 'SaaS, sistemas web e mobile, integrações, automações e arquitetura de soluções.' },
  { icon: 'layers', tom: 'marrom', titulo: 'Design & Identidade Visual', txt: 'Criação de marcas, interfaces, landing pages e materiais visuais que comunicam e vendem.' },
  { icon: 'megaphone', tom: 'verde2', titulo: 'Social Media & Conteúdo', txt: 'Estratégia, planejamento e produção de conteúdo para redes sociais, com foco em crescimento e conversão.' },
];

// Cada case é um ecossistema: "chain" = frentes entregues; "slides" = telas com legenda.
export const cases = [
  {
    id: 'porperto', tom: 'claro', logo: 'img/porperto.svg', titulo: 'Por Perto Agenda', cat: 'SaaS | Produto Digital',
    txt: 'Agenda, pacientes e lembretes no WhatsApp para clínicas e consultórios. Eu pensei o produto, a marca, o site e as artes das redes como um sistema só, sob medida para quem atende.',
    chain: ['Estratégia', 'Identidade visual', 'Site', 'Sistema de agenda', 'Artes e conteúdo', 'Automação no WhatsApp'],
    href: 'https://www.porpertoagenda.com.br', hrefTxt: 'porpertoagenda.com.br',
    slides: [
      { img: 'img/cases/porperto-site.jpg', t: 'Site de vendas', d: 'A página que apresenta a agenda, os planos e leva o profissional a começar.' },
      { img: 'img/cases/pp-perfil.jpg', t: 'Perfil no Instagram', d: 'Identidade, bio e destaques que explicam o produto em segundos.' },
      { img: 'img/cases/pp-arte1.jpg', t: 'Criação de artes', d: 'Posts no padrão da marca, escritos para a dor de cada profissão.' },
      { img: 'img/cases/pp-arte2.jpg', t: 'Uma ideia por peça', d: 'Identificação, demonstração e conversão: cada post cumpre um papel.' },
      { img: 'img/cases/porperto-agenda.jpg', t: 'Estratégia de conteúdo', d: 'Calendário de campanha planejado dia a dia, com posts, reels e stories.' },
    ],
  },
  {
    id: 'karate', tom: 'escuro', logo: 'img/karate.png', titulo: 'Karatê Santiago', cat: 'Sistema Web & App',
    txt: 'Gestão completa de academia: alunos, colaboradores, cobranças e baixas automáticas, com relatórios direto no sistema. App publicado na Play Store.',
    chain: ['Identidade visual', 'Site da academia', 'Sistema web', 'App Android', 'Cobrança automática', 'Relatórios'],
    href: 'https://www.karatesantiago.com.br/', hrefTxt: 'karatesantiago.com.br',
    slides: [
      { img: 'img/cases/karate-site.jpg', t: 'Site da academia', d: 'Apresenta o dojo, as turmas e leva o aluno para a aula experimental.' },
      { node: 'painel', t: 'Painel de gestão', d: 'Alunos, turmas, mensalidades e relatórios em um só lugar. Valores de exemplo.' },
    ],
  },
  {
    id: 'alliance', tom: 'vinho', logo: 'img/alliance.png', titulo: 'Alliance Marcas', cat: 'Branding | Presença Digital',
    txt: 'CTO desde 2021. Mais de 600 clientes e 800 processos de registro de marca, com site, comunicação e sistemas pensados para o fluxo do registro.',
    chain: ['Estratégia', 'Identidade visual', 'Landing page', 'Presença digital', 'Social media', 'Sistemas internos'],
    href: 'https://www.alliancemarcas.com.br/', hrefTxt: 'alliancemarcas.com.br',
    slides: [
      { img: 'img/cases/alliance.jpg', t: 'Landing page', d: 'Uma promessa clara e um caminho curto até a busca gratuita.' },
      { img: 'img/cases/alliance-2.jpg', t: 'Como funciona', d: 'O registro explicado em quatro passos, sem burocracia na frente do cliente.' },
      { img: 'img/cases/alliance-3.jpg', t: 'Argumento de venda', d: 'Os riscos de não registrar, mostrados de forma direta.' },
    ],
  },
  {
    id: 'dojo', tom: 'madeira', kanji: '空', titulo: 'Dojo Shotokan', cat: 'Jogo Mobile | Produto Digital',
    txt: 'Jogo idle de karatê em arte voxel e pixel: monte e evolua seu dojo, treine alunos e lute online até a faixa preta. Do conceito à arte, do código à divulgação.',
    chain: ['Conceito', 'Arte voxel', 'Jogo', 'Lutas online', 'Trilha e áudio', 'Divulgação'],
    href: 'https://www.instagram.com/dojoshotokanidle/', hrefTxt: '@dojoshotokanidle',
    slides: [
      { img: 'img/cases/dojo-landing.jpg', t: 'Página do jogo', d: 'Apresenta o jogo e leva o jogador direto para começar.' },
      { img: 'img/cases/dojo-desktop.jpg', t: 'O dojo', d: 'Monte a academia, compre melhorias e acompanhe os alunos treinando.' },
      { img: 'img/cases/dojo-mobile1.jpg', t: 'No celular', d: 'A mesma progressão, pensada para jogar com uma mão.' },
      { img: 'img/cases/dojo-mobile2.jpg', t: 'Luta ao vivo', d: 'Combate ranqueado contra outros jogadores.' },
      { img: 'img/cases/dojo-vs.jpg', t: 'Abertura da luta', d: 'Cada detalhe de cena é desenhado para dar clima de campeonato.' },
      { img: 'img/cases/dojo-personagem.jpg', t: 'Personagem', d: 'Cabelo, barba, faixa e acessórios para deixar o sensei com a sua cara.' },
    ],
  },
];

export const outros = [
  ['database', 'Preço Fácil BR', 'SaaS de precificação e gestão de preços'],
  ['heart', 'Por Perto Institucional', 'Solução para pessoas 60+ (saúde e rotina)'],
  ['code', 'Consulta Pro', 'SaaS multi-tenant para clínicas'],
  ['monitor', 'Sala Certa CNA', 'Gestão de salas e conteúdos'],
];

export const indicadores = [
  ['code', '10+', 'Projetos lançados'],
  ['users', null, 'Anos de experiência'],
  ['layers', null, 'Produtos próprios (SaaS e Apps)'],
  ['award', null, 'Cases em diferentes segmentos'],
];

export const redes = [
  ['instagram', 'Instagram', 'https://www.instagram.com/_harrisalexandre/'],
  ['linkedin', 'LinkedIn', 'https://www.linkedin.com/in/harris-alexandre/'],
  ['github', 'GitHub', 'https://github.com/harrisalexandre'],
];

