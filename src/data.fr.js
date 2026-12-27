// Textes en français. Ce qui n'est pas ici (liens, réseaux) vient de data.pt.js.
// « ~ » marque une espace insécable (devant : ; ? !) que n() convertit.
const n = (s) => s.replaceAll('~', '\u00a0');

export const nav = [
  ['Accueil', '#inicio'], ['À propos', '#sobre'],
  ['Services', '#servicos'], ['Réalisations', '#cases'], ['Contact', '#contato'],
];

export const competencias = [
  ['layers', 'Logos et identité de marque'],
  ['code', 'Sites web et logiciels'],
  ['megaphone', 'Contenu et réseaux sociaux'],
];

export const infos = [
  ['briefcase', 'Ingénieur logiciel'],
  ['robot', 'Professeur de programmation et de robotique'],
  ['layers', 'Design et branding'], ['megaphone', 'Stratégie digitale'],
];

export const servicos = [
  { icon: 'layers', tom: 'marrom', titulo: 'Logos et identité de marque', txt: 'Un logo, des couleurs et un lettrage tirés de ce qui rend déjà votre travail unique, prêts pour Instagram, vos emballages et l’impression.' },
  { icon: 'code', tom: 'verde', titulo: 'Sites web et logiciels', txt: 'Sites d’une page, sites complets, applications web et mobiles, intégrations et automatisations.' },
  { icon: 'megaphone', tom: 'verde2', titulo: 'Contenu et réseaux sociaux', txt: 'Planning, visuels et vidéos courtes pour vos réseaux, en accord avec votre marque.' },
];

export const casesTxt = {
  rafa: {
    cat: 'Marque | Site web | Jeu',
    txt: n('Rafa modèle à la main de minuscules pièces en porcelaine froide. Son chat, Nenê, est devenu le visage de la marque~: il vit dans le site, réagit quand on clique dessus et a même son propre jeu.'),
    chain: ['Logo', 'Couleurs et lettrage', 'Mascotte', 'Site interactif', 'Jeu dans le navigateur'],
    slides: [['La marque en vidéo', 'De la première demande au jeu, en 48 secondes.', 'brands/case.mp4', 'brands/case.jpg'], ['Site interactif', 'Des lettres découpées à la main et un chat qui sème la pagaille à l’écran.'], [n('Où est Nenê~?'), 'Un jeu dans le navigateur, construit autour de la mascotte.']],
  },
  porperto: {
    cat: 'SaaS | Produit digital',
    txt: 'Agenda, dossiers patients et rappels WhatsApp pour les cliniques et les cabinets. J’ai pensé le produit, la marque, le site et les visuels pour les réseaux comme un seul système.',
    chain: ['Stratégie', 'Identité de marque', 'Site web', 'Système d’agenda', 'Visuels et contenu', 'Automatisation WhatsApp'],
    slides: [['Site de vente', 'Il présente le produit et ses formules, et aide les praticiens à se lancer.'], ['Profil Instagram', 'Une identité, une bio et des stories à la une qui expliquent le produit en quelques secondes.'], ['Stratégie de contenu', 'Un calendrier de campagne planifié jour par jour, avec posts, reels et stories.']],
  },
  karate: {
    cat: 'Système web et application',
    txt: n('La gestion complète d’une école de karaté~: élèves, équipe, facturation et rapprochement automatique des paiements, avec des rapports intégrés. L’application est publiée sur le Play Store.'),
    chain: ['Identité de marque', 'Site de l’école', 'Système web', 'Application Android', 'Facturation automatique', 'Rapports'],
    slides: [['Site de l’école', 'Il présente le dojo et ses cours, et invite à un cours d’essai.'], ['Culture et histoire', 'L’enseignement traditionnel du Shotokan raconté dans une page forte, à l’image du dojo.'], ['Le sensei et les chiffres', 'Celui qui montre la voie, et les chiffres qui inspirent confiance dès le départ.'], ['Cours et horaires', 'Des horaires clairs pour enfants et adultes, avec un lien direct vers le cours d’essai.'], ['Tableau de bord', 'Élèves, cours, cotisations et rapports au même endroit. Valeurs fictives.']],
  },
  alliance: {
    cat: 'Branding | Présence digitale',
    txt: 'CTO depuis 2021. Plus de 600 clients et 800 dossiers de dépôt de marque, avec un site, une communication et des systèmes pensés pour le processus de dépôt.',
    chain: ['Stratégie', 'Identité de marque', 'Landing page', 'Présence digitale', 'Réseaux sociaux', 'Systèmes internes'],
    slides: [['Landing page', 'Une promesse claire et un chemin court vers la recherche gratuite.'], ['Comment ça marche', 'Le dépôt de marque expliqué en quatre étapes.'], ['Pourquoi déposer', 'Les risques de ne pas déposer sa marque, montrés sans détour.']],
  },
  dojo: {
    cat: 'Jeu mobile | Produit digital',
    txt: n('Un jeu idle de karaté en voxel et pixel art~: bâtissez votre dojo, entraînez vos élèves et combattez en ligne jusqu’à la ceinture noire. J’ai tout fait, du concept aux graphismes et du code à la promotion.'),
    chain: ['Concept', 'Voxel art', 'Jeu', 'Combats en ligne', 'Musique et son', 'Promotion'],
    slides: [['Page du jeu', 'Elle présente le jeu et fait entrer le joueur directement dans la partie.'], ['Le dojo', 'Bâtissez l’école, achetez des améliorations et regardez vos élèves s’entraîner.'], ['Sur téléphone', 'La même progression, pensée pour jouer d’une seule main.'], ['Combat en direct', 'Des combats classés contre d’autres joueurs.'], ['Entrée en combat', 'Chaque scène est dessinée pour donner une ambiance de championnat.'], ['Personnage', 'Cheveux, barbe, ceinture et accessoires pour un sensei à votre image.']],
  },
};

export const outros = [
  ['database', 'Preço Fácil BR', 'SaaS de gestion des prix'],
  ['heart', 'Por Perto Institucional', 'Santé et quotidien des plus de 60 ans'],
  ['code', 'Consulta Pro', 'SaaS multi-tenant pour cliniques'],
  ['monitor', 'Sala Certa CNA', 'Gestion des salles et des contenus'],
];

export const indicadores = [
  ['code', '10+', 'Projets lancés'],
  ['users', '16', 'Ans d’expérience'],
  ['layers', null, 'Mes propres produits (SaaS et applications)'],
  ['award', null, 'Des projets dans différents secteurs'],
];

export const formacao = [
  ['cap', 'Analyse et développement de systèmes', 'Diplôme supérieur de technologie, UNOPAR, 2019 à 2024'],
  ['book', 'Informatique', 'Licence, URI, 2021 à 2024'],
  ['code', '16 ans d’expérience', 'Du support informatique à l’ingénierie logicielle'],
  ['layers', '8 formations postuniversitaires', 'Technologie, gestion et business digital'],
  ['award', '48 certifications', 'Google Cloud, AWS, Microsoft, Oracle et autres'],
];

export const ui = {
  inicio: 'Harris Alexandre, accueil',
  tagline: 'Design, sites web et logiciels',
  menu: 'Principal', abrirMenu: 'Ouvrir le menu', fecharMenu: 'Fermer le menu', idioma: 'Langue',
  conversar: 'Parlons-en', conversarMenu: 'Parlons-en',
  hero: {
    alt: 'Harris Alexandre présente des solutions logicielles',
    h1: ['Marques, sites web et', 'logiciels'],
    lead: 'Je dessine des logos et des identités de marque, puis je crée les sites et les systèmes qui vont avec. Vous parlez à une seule personne, de la première idée au fichier final.',
    cta: 'Voir mon travail',
    cta2: { txt: 'Me contacter', href: '#contato', icon: 'mail' },
  },
  sobre: {
    kicker: 'À propos de moi',
    h2: 'Design et ingénierie dans un même projet.',
    ps: [
      'Je suis Harris Alexandre, ingénieur logiciel au Brésil, avec 16 ans d’expérience dans la tech. J’ai commencé par le support et l’infrastructure informatique, je suis passé au développement et je crée aujourd’hui des intégrations pour de grandes entreprises.',
      'Je crée aussi des marques. Je cherche ce qui vous appartient déjà, dans votre nom, votre travail ou votre histoire, et j’en fais quelque chose dont on se souvient.',
      'Je travaille à distance depuis le Brésil et j’accepte des projets en anglais. Vous voyez chaque étape, vous demandez des modifications et vous validez avant de passer à la suite.',
    ],
    formacao: 'Formation et expérience',
    formacaoSub: 'Une base technique solide derrière le design.',
  },
  prof: {
    tempo: '2 ans', onde: 'en salle de classe', kicker: 'J’enseigne aussi',
    h3: 'Professeur de programmation et de robotique chez CNA',
    txt: 'Depuis 2 ans, j’enseigne la logique, les jeux, Arduino, Micro:bit, le web et les données à des élèves de 7 à 17 ans. Expliquer la technologie à des débutants m’a appris à mieux l’expliquer à mes clients.',
    chips: ['Logique de programmation', 'Création de jeux', 'Arduino', 'Micro:bit', 'Web', 'Données'],
  },
  servicos: { kicker: 'Ce que je fais', h2: 'Tout ce dont votre projet a besoin.', txt: 'Commencez par un logo, une page ou l’ensemble. Chaque partie est conçue pour fonctionner avec les autres.' },
  cases: {
    kicker: 'Projets choisis', h2: 'Des projets que j’ai conçus et développés.',
    txt: 'Certains ont commencé par un logo, d’autres par un système. Dans tous, la marque et le produit ont été créés ensemble. Les écrans sont en portugais.',
    entregue: 'Ce qui a été livré dans ce projet', outros: n('D’autres projets auxquels j’ai travaillé~:'),
    carrossel: 'carrousel', pecas: 'Éléments du projet ', anterior: 'Élément précédent', proxima: 'Élément suivant',
  },
  painel: {
    alt: 'Tableau de bord avec des valeurs fictives', oi: 'Bonjour.',
    menu: ['Accueil', 'Élèves', 'Examens', 'Cours', 'Agenda', 'Finances'],
    cards: [['Élèves actifs', '86'], ['Reçu ce mois-ci', n('9~870~R$')], ['À recevoir', n('2~340~R$')], ['En retard', '7']],
    receita: ['Recettes de décembre', n('9~870~R$')],
  },
  indicadores: 'Repères professionnels',
  contato: {
    h2: n('Vous avez un projet en tête~?'),
    txt: 'Parlez-moi de votre travail et de ce dont vous avez besoin. Vous aurez un prix fixe avant le début du projet.',
    whatsapp: 'M’écrire sur WhatsApp', email: 'Envoyer un e-mail',
  },
  rodape: {
    alt: 'Pied de page', txt: 'Design, logiciels et stratégie digitale réunis, de votre logo à votre site.',
    nav: 'Navigation', contato: 'Contact', local: 'Rio Grande do Sul, Brésil', redes: 'Me suivre', direitos: 'Tous droits réservés.',
  },
};
