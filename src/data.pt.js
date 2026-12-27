export const SITE = 'https://www.harrisalexandre.com.br';
export const WA = 'https://wa.me/5555991623923';
export const MAIL = 'mailto:harrisalexandre308@gmail.com';

export const nav = [
  ['Início', '#inicio'], ['Sobre', '#sobre'],
  ['Serviços', '#servicos'], ['Portfólio', '#cases'], ['Contato', '#contato'],
];

export const competencias = [
  ['code', 'Desenvolvimento de Software'],
  ['layers', 'Design & Identidade Visual'],
  ['megaphone', 'Estratégia de Conteúdo e Social Media'],
];

export const infos = [
  ['briefcase', 'Engenheiro de Software'],
  ['robot', 'Professor de programação e robótica'],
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
    id: 'rafa', tom: 'roxo', logo: 'img/rafa.png', titulo: 'Rafa Artstore', cat: 'Marca | Site | Jogo',
    txt: 'A Rafa modela peças de biscuit à mão. A gata dela, a Nenê, virou o rosto da marca: mora dentro do site, reage quando você clica nela e tem até um jogo próprio.',
    chain: ['Símbolo', 'Cores e letras', 'Mascote', 'Site interativo', 'Jogo no navegador'],
    href: 'https://www.rafaartstore.com.br/', hrefTxt: 'rafaartstore.com.br',
    slides: [
      { video: 'metodo/case.mp4', img: 'metodo/case-capa.jpg', t: 'A marca em vídeo', d: 'Do pedido ao jogo, em 48 segundos.' },
      { cover: true, img: 'metodo/rafa.jpg', t: 'Site interativo', d: 'Letras recortadas à mão e uma gata que apronta na tela.' },
      { cover: true, img: 'metodo/jogo.jpg', t: 'Cadê a Nenê?', d: 'Um jogo de navegador feito em torno da mascote.' },
    ],
  },
  {
    id: 'porperto', tom: 'claro', logo: 'img/porperto.svg', titulo: 'Por Perto Agenda', cat: 'SaaS | Produto Digital',
    txt: 'Agenda, pacientes e lembretes no WhatsApp para clínicas e consultórios. Eu pensei o produto, a marca, o site e as artes das redes como um sistema só, sob medida para quem atende.',
    chain: ['Estratégia', 'Identidade visual', 'Site', 'Sistema de agenda', 'Artes e conteúdo', 'Automação no WhatsApp'],
    href: 'https://www.porpertoagenda.com.br', hrefTxt: 'porpertoagenda.com.br',
    slides: [
      { img: 'img/cases/porperto-site.avif', t: 'Site de vendas', d: 'A página que apresenta a agenda, os planos e leva o profissional a começar.' },
      { img: 'img/cases/pp-perfil.avif', t: 'Perfil no Instagram', d: 'Identidade, bio e destaques que explicam o produto em segundos.' },
      { cover: true, img: 'img/cases/porperto-agenda.avif', t: 'Estratégia de conteúdo', d: 'Calendário de campanha planejado dia a dia, com posts, reels e stories.' },
    ],
  },
  {
    id: 'karate', tom: 'escuro', logo: 'img/karate.avif', titulo: 'Karatê Santiago', cat: 'Sistema Web & App',
    txt: 'Gestão completa de academia: alunos, colaboradores, cobranças e baixas automáticas, com relatórios direto no sistema. App publicado na Play Store.',
    chain: ['Identidade visual', 'Site da academia', 'Sistema web', 'App Android', 'Cobrança automática', 'Relatórios'],
    href: 'https://www.karatesantiago.com.br/', hrefTxt: 'karatesantiago.com.br',
    slides: [
      { img: 'img/cases/karate-site.avif', t: 'Site da academia', d: 'Apresenta o dojo, as turmas e leva o aluno para a aula experimental.' },
      { img: 'img/cases/karate-2.avif', t: 'Cultura e história', d: 'O ensino tradicional do Shotokan contado em uma página forte, com a cara do dojo.' },
      { img: 'img/cases/karate-3.avif', t: 'Sensei e números', d: 'Quem conduz o caminho e os números que dão credibilidade logo de cara.' },
      { img: 'img/cases/karate-4.avif', t: 'Turmas e horários', d: 'Crianças e adultos com horário claro e chamada direta para a aula experimental.' },
      { node: 'painel', t: 'Painel de gestão', d: 'Alunos, turmas, mensalidades e relatórios em um só lugar. Valores de exemplo.' },
    ],
  },
  {
    id: 'alliance', tom: 'vinho', logo: 'img/alliance.avif', titulo: 'Alliance Marcas', cat: 'Branding | Presença Digital',
    txt: 'CTO desde 2021. Mais de 600 clientes e 800 processos de registro de marca, com site, comunicação e sistemas pensados para o fluxo do registro.',
    chain: ['Estratégia', 'Identidade visual', 'Landing page', 'Presença digital', 'Social media', 'Sistemas internos'],
    href: 'https://www.alliancemarcas.com.br/', hrefTxt: 'alliancemarcas.com.br',
    slides: [
      { img: 'img/cases/alliance.avif', t: 'Landing page', d: 'Uma promessa clara e um caminho curto até a busca gratuita.' },
      { img: 'img/cases/alliance-2.avif', t: 'Como funciona', d: 'O registro explicado em quatro passos, sem burocracia na frente do cliente.' },
      { img: 'img/cases/alliance-3.avif', t: 'Argumento de venda', d: 'Os riscos de não registrar, mostrados de forma direta.' },
    ],
  },
  {
    id: 'dojo', tom: 'madeira', logo: 'img/dojo.png', titulo: 'Dojo Shotokan', cat: 'Jogo Mobile | Produto Digital',
    txt: 'Jogo idle de karatê em arte voxel e pixel: monte e evolua seu dojo, treine alunos e lute online até a faixa preta. Do conceito à arte, do código à divulgação.',
    chain: ['Conceito', 'Arte voxel', 'Jogo', 'Lutas online', 'Trilha e áudio', 'Divulgação'],
    href: 'https://www.instagram.com/dojoshotokanidle/', hrefTxt: '@dojoshotokanidle',
    slides: [
      { img: 'img/cases/dojo-landing.avif', t: 'Página do jogo', d: 'Apresenta o jogo e leva o jogador direto para começar.' },
      { img: 'img/cases/dojo-desktop.avif', t: 'O dojo', d: 'Monte a academia, compre melhorias e acompanhe os alunos treinando.' },
      { img: 'img/cases/dojo-mobile1.avif', t: 'No celular', d: 'A mesma progressão, pensada para jogar com uma mão.' },
      { img: 'img/cases/dojo-mobile2.avif', t: 'Luta ao vivo', d: 'Combate ranqueado contra outros jogadores.' },
      { img: 'img/cases/dojo-vs.avif', t: 'Abertura da luta', d: 'Cada detalhe de cena é desenhado para dar clima de campeonato.' },
      { img: 'img/cases/dojo-personagem.avif', t: 'Personagem', d: 'Cabelo, barba, faixa e acessórios para deixar o sensei com a sua cara.' },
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


export const numeros = [
  ['16', 'anos de experiência'], ['2', 'graduações'], ['8', 'pós-graduações'], ['48', 'certificações'],
];

export const trajetoria = [
  { ano: '2016 a 2021', onde: 'Grupo Guasso', papel: 'Suporte e infraestrutura de TI', txt: 'Servidores, redes, banco de dados e PDV, mais o projeto GNI Mídias Digitais, com transmissões de eventos em várias plataformas.' },
  { ano: '2021 até hoje', onde: 'Compass UOL', papel: 'De trainee a desenvolvedor pleno', txt: 'Integrações escaláveis e seguras com MuleSoft e Java para Ailos e Ipiranga, do requisito ao deploy.' },
  { ano: '2023 até hoje', onde: 'Alliance Marcas', papel: 'CTO', txt: 'Site, redes sociais, artes e campanhas digitais de uma empresa de registro de marcas.' },
  { ano: '2025 até hoje', onde: 'CNA+ Ctrl Play', papel: 'Professor de programação e robótica', txt: 'Há 2 anos ensino lógica, jogos, Arduino, Micro:bit, web e dados para jovens de 7 a 17 anos.' },
];

export const formacaoOld = [
  ['Análise e Desenvolvimento de Sistemas', 'Tecnólogo · UNOPAR · 2019 a 2024'],
  ['Ciência da Computação', 'Bacharelado · URI · 2021 a 2024'],
];

export const certEmpresas = ['Google Cloud', 'AWS', 'Microsoft', 'Oracle'];

export const stack = [
  ['MuleSoft', { img: 'mulesoft' }], ['Java', { img: 'openjdk' }], ['Spring Boot', { img: 'springboot' }], ['APIs REST', { ic: 'layers' }],
  ['Cloud', { ic: 'cloud' }], ['JavaScript', { img: 'javascript' }], ['React', { img: 'react' }], ['Node.js', { img: 'nodedotjs' }],
  ['Python', { img: 'python' }], ['Robótica', { ic: 'robot' }], ['Design e branding', { ic: 'brush' }],
];

export const formacao = [
  ['cap', 'Análise e Desenvolvimento de Sistemas', 'Tecnólogo · UNOPAR · 2019 a 2024'],
  ['book', 'Ciência da Computação', 'Bacharelado · URI · 2021 a 2024'],
  ['code', '16 anos de experiência', 'Do suporte de TI à engenharia de software'],
  ['layers', '8 pós-graduações', 'Tecnologia, gestão e negócios digitais'],
  ['award', '48 certificações', 'Google Cloud, AWS, Microsoft, Oracle e outras'],
];

export const ui = {
  inicio: 'Harris Alexandre, início',
  tagline: 'Tecnologia e Estratégia Digital',
  menu: 'Principal', abrirMenu: 'Abrir menu', fecharMenu: 'Fechar menu', idioma: 'Idioma',
  conversar: 'Vamos conversar', conversarMenu: 'Vamos Conversar',
  hero: {
    alt: 'Harris Alexandre apresentando soluções em software',
    h1: ['Tecnologia, Design e', 'Estratégia Digital'],
    lead: 'Engenheiro de Software, Designer e Estrategista de Social Media. Crio produtos completos: da ideia ao código, da identidade visual à presença digital.',
    cta: 'Conheça meu portfólio',
    cta2: { txt: 'Ver cases de sucesso', href: '#cases', icon: 'play' },
  },
  sobre: {
    kicker: 'Sobre mim',
    h2: 'Engenharia, design e estratégia digital no mesmo projeto.',
    ps: [
      'Sou Harris Alexandre, engenheiro de software com 16 anos de experiência em tecnologia. Comecei no suporte e na infraestrutura de TI, cresci para o desenvolvimento e hoje faço integrações corporativas.',
      'Muitos negócios ainda perdem tempo com processos manuais, sistemas desconectados e comunicação sem estratégia.',
      'Eu conecto tudo isso em uma solução pensada para o seu negócio: tecnologia, automação, marca e comunicação trabalhando juntas para simplificar sua rotina e impulsionar seus resultados.',
    ],
    formacao: 'Formação e experiência',
    formacaoSub: 'Base sólida em tecnologia, com foco em soluções de negócio.',
  },
  prof: {
    tempo: '2 anos', onde: 'em sala de aula', kicker: 'Também ensino',
    h3: 'Professor de programação e robótica no CNA',
    txt: 'Há 2 anos levo lógica, jogos, Arduino, Micro:bit, web e dados para jovens de 7 a 17 anos. Explicar tecnologia para quem está começando me fez comunicar melhor com clientes e equipes.',
    chips: ['Lógica de programação', 'Criação de jogos', 'Arduino', 'Micro:bit', 'Web', 'Dados'],
  },
  servicos: { kicker: 'O que eu faço', h2: 'Soluções completas para o seu projeto.', txt: 'Da tecnologia à comunicação, entrego tudo o que um produto digital precisa para nascer, crescer e gerar resultado.' },
  cases: {
    kicker: 'Cases de sucesso', h2: 'Projetos que geram resultado.',
    txt: 'Cada projeto é um ecossistema pensado sob medida para o negócio: estratégia, marca, artes, sistema e comunicação funcionando juntos.',
    entregue: 'O que foi entregue neste projeto', outros: 'Outros projetos que também fazem parte da minha jornada:',
    carrossel: 'carrossel', pecas: 'Peças do projeto ', anterior: 'Peça anterior', proxima: 'Próxima peça',
  },
  painel: {
    alt: 'Painel de gestão com valores de exemplo', oi: 'Bom dia.',
    menu: ['Início', 'Alunos', 'Exames', 'Turmas', 'Agenda', 'Financeiro'],
    cards: [['Alunos ativos', '86'], ['Recebido no mês', 'R$ 9.870'], ['A receber', 'R$ 2.340'], ['Em atraso', '7']],
    receita: ['Receita de dezembro', 'R$ 9.870'],
  },
  indicadores: 'Indicadores profissionais',
  contato: {
    h2: 'Vamos tirar sua ideia do papel?',
    txt: 'Precisa de um sistema, um design de marca ou uma estratégia digital para o seu negócio? Vamos conversar!',
    whatsapp: 'Falar no WhatsApp', email: 'Enviar um e-mail',
  },
  rodape: {
    alt: 'Rodapé', txt: 'Engenharia de software, design e estratégia digital trabalhando juntos, do sistema à comunicação.',
    nav: 'Navegação', contato: 'Contato', local: 'Rio Grande do Sul, Brasil', redes: 'Conecte-se', direitos: 'Todos os direitos reservados.',
  },
};
