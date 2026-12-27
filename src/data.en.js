// English texts. Anything not listed here (links, social profiles) comes from data.pt.js.

export const nav = [
  ['Home', '#inicio'], ['About', '#sobre'],
  ['Services', '#servicos'], ['Work', '#cases'], ['Contact', '#contato'],
];

export const competencias = [
  ['layers', 'Logos & Brand Identity'],
  ['code', 'Websites & Software'],
  ['megaphone', 'Content & Social Media'],
];

export const infos = [
  ['briefcase', 'Software Engineer'],
  ['robot', 'Programming and robotics teacher'],
  ['layers', 'Design & Branding'], ['megaphone', 'Digital Strategy'],
];

export const servicos = [
  { icon: 'layers', tom: 'marrom', titulo: 'Logos & Brand Identity', txt: 'A logo, colors and lettering drawn from what already makes your work yours, ready for Instagram, packaging and print.' },
  { icon: 'code', tom: 'verde', titulo: 'Websites & Software', txt: 'One-page sites, full websites, web and mobile systems, integrations and automation.' },
  { icon: 'megaphone', tom: 'verde2', titulo: 'Content & Social Media', txt: 'Planning, art and short videos for your social channels, made to match your brand.' },
];

export const casesTxt = {
  rafa: {
    cat: 'Branding | Website | Game',
    txt: 'Rafa sculpts tiny clay pieces by hand. Her cat, Nenê, became the face of the brand: she lives inside the website, reacts when you click her and even has her own game.',
    chain: ['Logo', 'Colors and lettering', 'Mascot', 'Interactive website', 'Browser game'],
    slides: [['The brand on video', 'From the first request to the game, in 48 seconds.', 'brands/case.mp4', 'brands/case.jpg'], ['Interactive website', 'Hand-cut letters and a cat who makes a mess on screen.'], ['Where is Nenê?', 'A browser game built around the mascot.']],
  },
  porperto: {
    cat: 'SaaS | Digital product',
    txt: 'Scheduling, patient records and WhatsApp reminders for clinics and private practices. I planned the product, the brand, the website and the social media art as one system.',
    chain: ['Strategy', 'Brand identity', 'Website', 'Scheduling system', 'Art and content', 'WhatsApp automation'],
    slides: [['Sales website', 'Introduces the product and its plans, and helps professionals get started.'], ['Instagram profile', 'Identity, bio and highlights that explain the product in seconds.'], ['Content strategy', 'A campaign calendar planned day by day, with posts, reels and stories.']],
  },
  karate: {
    cat: 'Web system & App',
    txt: 'Complete management for a karate school: students, staff, billing and automatic payment matching, with reports inside the system. The app is published on the Play Store.',
    chain: ['Brand identity', 'School website', 'Web system', 'Android app', 'Automatic billing', 'Reports'],
    slides: [['School website', 'Presents the dojo and its classes, and invites people to a trial class.'], ['Culture and history', 'Traditional Shotokan teaching told on a strong page that feels like the dojo.'], ['Sensei and numbers', 'Who leads the way, and the numbers that build trust right away.'], ['Classes and times', 'Clear times for children and adults, with a direct link to a trial class.'], ['Management dashboard', 'Students, classes, fees and reports in one place. Sample values.']],
  },
  alliance: {
    cat: 'Branding | Digital presence',
    txt: 'CTO since 2021. More than 600 clients and 800 trademark filings, with a website, communication and systems built around the registration process.',
    chain: ['Strategy', 'Brand identity', 'Landing page', 'Digital presence', 'Social media', 'Internal systems'],
    slides: [['Landing page', 'One clear promise and a short path to the free search.'], ['How it works', 'Trademark registration explained in four steps.'], ['The case for it', 'The risks of not registering, shown plainly.']],
  },
  dojo: {
    cat: 'Mobile game | Digital product',
    txt: 'An idle karate game in voxel and pixel art: build your dojo, train students and fight online all the way to black belt. I made it from concept to art, and from code to promotion.',
    chain: ['Concept', 'Voxel art', 'Game', 'Online fights', 'Music and sound', 'Promotion'],
    slides: [['Game page', 'Presents the game and takes players straight in.'], ['The dojo', 'Build the school, buy upgrades and watch your students train.'], ['On your phone', 'The same progress, designed for one-handed play.'], ['Live fight', 'Ranked combat against other players.'], ['Fight intro', 'Every scene is drawn to feel like a championship.'], ['Character', 'Hair, beard, belt and accessories to make the sensei look like you.']],
  },
};

export const outros = [
  ['database', 'Preço Fácil BR', 'Pricing management SaaS'],
  ['heart', 'Por Perto Institucional', 'Health and routine support for people over 60'],
  ['code', 'Consulta Pro', 'Multi-tenant SaaS for clinics'],
  ['monitor', 'Sala Certa CNA', 'Classroom and content management'],
];

export const indicadores = [
  ['code', '10+', 'Projects launched'],
  ['users', '16', 'Years of experience'],
  ['layers', null, 'My own products (SaaS and apps)'],
  ['award', null, 'Work across different industries'],
];

export const formacao = [
  ['cap', 'Systems Analysis and Development', 'Technology degree, UNOPAR, 2019 to 2024'],
  ['book', 'Computer Science', 'Bachelor’s degree, URI, 2021 to 2024'],
  ['code', '16 years of experience', 'From IT support to software engineering'],
  ['layers', '8 postgraduate courses', 'Technology, management and digital business'],
  ['award', '48 certifications', 'Google Cloud, AWS, Microsoft, Oracle and others'],
];

export const ui = {
  inicio: 'Harris Alexandre, home',
  tagline: 'Design, Websites and Software',
  menu: 'Main', abrirMenu: 'Open menu', fecharMenu: 'Close menu', idioma: 'Language',
  conversar: "Let's talk", conversarMenu: "Let's talk",
  hero: {
    alt: 'Harris Alexandre presenting software solutions',
    h1: ['Brands, websites and', 'software'],
    lead: 'I design logos and brand identities, then build the websites and systems that go with them. You talk to one person from the first idea to the final file.',
    cta: 'See my work',
    cta2: { txt: 'Get in touch', href: '#contato', icon: 'mail' },
  },
  sobre: {
    kicker: 'About me',
    h2: 'Design and engineering in the same project.',
    ps: [
      'I’m Harris Alexandre, a software engineer in Brazil with 16 years of experience in technology. I started in IT support and infrastructure, moved into development and now build integrations for large companies.',
      'I also design brands. I look for the thing that is already yours, in your name, your work or your story, and turn it into something people remember.',
      'I work remotely from Brazil and take on projects in English. You see each step, ask for changes and approve it before we move on.',
    ],
    formacao: 'Education and experience',
    formacaoSub: 'A solid technical background behind the design work.',
  },
  prof: {
    tempo: '2 years', onde: 'in the classroom', kicker: 'I also teach',
    h3: 'Programming and robotics teacher at CNA',
    txt: 'For 2 years I’ve taught logic, games, Arduino, Micro:bit, web and data to students aged 7 to 17. Explaining technology to beginners made me better at explaining it to clients.',
    chips: ['Programming logic', 'Game making', 'Arduino', 'Micro:bit', 'Web', 'Data'],
  },
  servicos: { kicker: 'What I do', h2: 'Everything your project needs.', txt: 'Start with a logo, a page or the whole thing. Each part is made to work with the others.' },
  cases: {
    kicker: 'Selected work', h2: 'Projects I’ve designed and built.',
    txt: 'Some started with a logo, others with a system. In all of them, the brand and the product were made together. Screens are in Portuguese.',
    entregue: 'What was delivered in this project', outros: 'Other projects I’ve worked on:',
    carrossel: 'carousel', pecas: 'Pieces from ', anterior: 'Previous piece', proxima: 'Next piece',
  },
  painel: {
    alt: 'Management dashboard with sample values', oi: 'Good morning.',
    menu: ['Home', 'Students', 'Exams', 'Classes', 'Calendar', 'Finance'],
    cards: [['Active students', '86'], ['Received this month', 'R$ 9,870'], ['To receive', 'R$ 2,340'], ['Overdue', '7']],
    receita: ['December revenue', 'R$ 9,870'],
  },
  indicadores: 'Professional highlights',
  contato: {
    h2: 'Have something in mind?',
    txt: 'Tell me about your work and what you need. You’ll get a fixed price before anything starts.',
    whatsapp: 'Message me on WhatsApp', email: 'Send an email',
  },
  rodape: {
    alt: 'Footer', txt: 'Design, software and digital strategy working together, from your logo to your website.',
    nav: 'Navigation', contato: 'Contact', local: 'Rio Grande do Sul, Brazil', redes: 'Connect', direitos: 'All rights reserved.',
  },
};
