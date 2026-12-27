// English texts. Anything not listed here (links, social profiles) comes from data.pt.js.
import { cases as casesPt } from './data.pt.js';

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

const txt = {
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

export const cases = casesPt.map((c) => ({
  ...c, ...txt[c.id],
  slides: c.slides.map((s, i) => ({ ...s, t: txt[c.id].slides[i][0], d: txt[c.id].slides[i][1], ...(s.video && { video: txt[c.id].slides[i][2], img: txt[c.id].slides[i][3] }) })),
}));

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
