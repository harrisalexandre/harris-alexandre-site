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

// Para usar print real, coloque o arquivo em public/img/cases/ e preencha "img".
export const cases = [
  { id: 'porperto', n: '01', tom: 'claro', logo: 'img/porperto.svg', titulo: 'Por Perto Agenda', cat: 'SaaS | Produto Digital', txt: 'SaaS de agendamentos e automação para clínicas e consultórios.', tags: ['Produto Digital', 'Design', 'Comunicação'], href: 'https://www.porpertoagenda.com.br', img: 'img/cases/porperto.jpg' },
  { id: 'karate', n: '02', tom: 'escuro', logo: 'img/karate.png', titulo: 'Karatê Santiago', cat: 'Sistema Web & App', txt: 'Gestão completa de academia, com cobrança automática e app na Play Store.', tags: ['Sistema Web & App', 'Identidade Visual', 'Conteúdo'], href: 'https://www.karatesantiago.com.br/', img: null, mock: 'karate' },
  { id: 'alliance', n: '03', tom: 'vinho', logo: 'img/alliance.png', titulo: 'Alliance Marcas', cat: 'Branding | Presença Digital', txt: 'CTO desde 2021. Mais de 600 clientes e 800 processos de registro de marca.', tags: ['Landing Page', 'Design', 'Social Media'], href: 'https://www.alliancemarcas.com.br/', img: 'img/cases/alliance.jpg' },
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

export const destaque = {
  id: 'dojo', n: '04', titulo: 'Dojo Shotokan', cat: 'Jogo Mobile | Produto Digital',
  txt: 'Jogo idle de karatê em arte voxel e pixel: monte e evolua seu dojo, treine alunos e lute online até a faixa preta.',
  tags: ['Jogo Mobile', 'Arte Voxel', 'Produto Digital', 'Comunicação'],
  href: 'https://www.instagram.com/dojoshotokanidle/', hrefTxt: '@dojoshotokanidle',
  desktop: 'img/cases/dojo-desktop.jpg', m1: 'img/cases/dojo-mobile1.jpg', m2: 'img/cases/dojo-mobile2.jpg',
};
