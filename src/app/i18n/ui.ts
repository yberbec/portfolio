import { computed } from '@angular/core';
import { LANG } from './lang';

/** Every interface string on the site. The French version must have exactly the same keys. */
const EN = {
  meta: {
    homeTitle: 'Yahya Berbeche — Software Engineer',
    description: 'Yahya Berbeche is a Software Engineer in Montréal, Canada, with 7 years of experience in Java, Spring Boot, microservices, REST APIs and enterprise e-commerce systems.',
    titles: {
      home: 'Home', work: 'Work', experience: 'Experience', about: 'About', skills: 'Skills', education: 'Education',
      shipping: 'Shipping', music: 'Music', contact: 'Contact'
    } as Record<string, string>,
    notFound: 'Project not found'
  },
  shell: {
    home: 'Yahya Berbeche home',
    mainNav: 'Main navigation',
    search: 'Search',
    searchAria: 'Search the site (press /)',
    theme: 'Theme',
    themes: { day: ['Day', 'Light theme'], night: ['Night', 'Dark theme'], auto: ['Auto', 'Follow your system setting'] },
    language: 'Language',
    footer: 'DESIGNED & BUILT WITH ANGULAR · MONTRÉAL, QC',
    backToTop: 'BACK TO TOP ↑'
  },
  home: {
    status: 'AVAILABLE FOR OPPORTUNITIES',
    hello: "HELLO, WORLD! I'M",
    role: 'Software Engineer',
    intro: 'Software engineer with 7 years of experience building enterprise applications, microservices and integrations. I focus on reliable APIs, maintainable code and production-ready systems.',
    exploreWork: 'Explore my work',
    letsTalk: "Let's talk",
    sceneAria: 'Pixel art desk with a computer',
    sceneCaption: 'BUILD · LEARN · REPEAT',
    roomEyebrow: 'INTERACTIVE / EXPLORE MY SPACE',
    roomTitle: ['Welcome to my ', 'dev room.'],
    roomClick: 'CLICK AN OBJECT TO EXPLORE',
    roomIntro: 'A little virtual workspace. Pick an object and take a look around.',
    shipping: 'SHIPPING',
    shippingAria: 'Shipping: ',
    shipped: (date: string) => `SHIPPED ${date}`,
    bookshelf: 'BOOKSHELF',
    skillsAria: 'Explore skills',
    projectsAria: 'Explore projects',
    music: '♪ MUSIC',
    musicAria: 'Music: ',
    experience: 'EXPERIENCE',
    experienceAria: 'Explore work experience',
    aboutMe: 'ABOUT ME',
    aboutAria: 'Read about Yahya',
    contact: 'CONTACT',
    contactAria: 'Contact Yahya',
    roomTip: '✦ TIP: EXPLORE THE OBJECTS',
    roomPlace: 'MONTRÉAL, CANADA · PIXEL WORKSPACE',
    roomHint: ['Each object opens a different page of my portfolio. Press ', ' to search.'],
    liveEyebrow: 'LIVE / RIGHT NOW',
    liveTitle: ["What's ", 'happening.'],
    updatedLive: 'UPDATED LIVE',
    listening: '♪ LISTENING',
    unplugged: 'Record player unplugged',
    unpluggedText: 'Music appears once ListenBrainz is connected.',
    playingNow: 'playing now',
    earlierPlays: 'Earlier plays',
    quiet: 'Quiet for now',
    noPlays: 'No plays recorded yet.',
    tuningIn: 'Tuning in',
    shippingTile: '⑂ SHIPPING',
    githubResting: 'GitHub is resting',
    publicActivity: 'Public GitHub activity',
    weatherText: (isDay: boolean, city: string, sky: string) =>
      `${isDay ? 'Daytime' : 'Night'} in ${city}, ${sky} skies. The dev room above follows along.`,
    techStack: 'Technology stack',
    siteMap: 'SITE MAP',
    whereNext: ['Where to ', 'next?'],
    pages: [
      { number: '01', path: '/work', title: 'Work', blurb: 'Case studies from Nespresso and Metro, plus a personal project.' },
      { number: '02', path: '/experience', title: 'Experience', blurb: '7 years across Build and Production teams.' },
      { number: '03', path: '/about', title: 'About', blurb: 'Backend by craft, curious by nature.' },
      { number: '04', path: '/skills', title: 'Skills', blurb: 'Java, Spring, databases, tooling and cloud.' },
      { number: '05', path: '/education', title: 'Education', blurb: 'Degrees, equivalences and certifications.' },
      { number: '06', path: '/shipping', title: 'Shipping', blurb: 'Live commits, merges and releases from GitHub.' },
      { number: '07', path: '/music', title: 'Music', blurb: "What's on the record player right now." },
      { number: '08', path: '/contact', title: 'Contact', blurb: "Let's build something that matters." }
    ]
  },
  work: {
    eyebrow: '01 / SELECTED WORK',
    title: ["Things I've ", 'built.'],
    side: 'A FEW PROJECT HIGHLIGHTS',
    caseStudy: 'CASE STUDY',
    exploreCase: 'Explore case study',
    personal: 'PERSONAL PROJECT',
    terminal: ['jobs collected', 'exported to xlsx'],
    jobTool: 'JOB DISCOVERY TOOL',
    stars: 'GitHub stars',
    pushed: (ago: string) => `pushed ${ago}`,
    viewGithub: 'View on GitHub',
    openSource: 'LIVE / OPEN SOURCE',
    onGithub: ['On ', 'GitHub.'],
    allRepos: 'ALL REPOSITORIES ↗',
    noDescription: 'No description yet.'
  },
  caseStudy: {
    allProjects: '← All projects',
    caseStudy: 'CASE STUDY',
    deepDive: 'PROJECT DEEP DIVE',
    context: 'Context',
    contributions: 'My contributions',
    outcome: 'Outcome & impact',
    tech: 'Technologies & tools',
    scopeNote: 'Scope note:',
    backToProjects: 'Back to projects ↗',
    notFoundEyebrow: '404 / CASE STUDY',
    notFound: ['Project ', 'not found.'],
    seeAll: 'See all projects ↗'
  },
  experience: {
    eyebrow: '02 / THE JOURNEY',
    title: ["Where I've ", 'worked.'],
    side: '7 YEARS IN SOFTWARE'
  },
  about: {
    eyebrow: '03 / A LITTLE ABOUT ME',
    title: ['Backend by craft.', 'Curious by nature.'],
    stats: [['7+', 'YEARS EXPERIENCE'], ['Java', 'CORE SPECIALTY'], ['MTL', 'BASED IN CANADA']]
  },
  skills: {
    eyebrow: '04 / MY TOOLBOX',
    title: ['Technologies I ', 'work with.']
  },
  education: {
    eyebrow: '05 / LEARNING & CREDENTIALS',
    title: ['Education & ', 'certifications.'],
    equivalences: 'Degree equivalences',
    verify: '✓ Verify credential ↗',
    verifyAria: (title: string) => `Verify ${title} credential (opens in a new tab)`
  },
  contact: {
    eyebrow: '06 / HAVE A PROJECT IN MIND?',
    title: ["Let's build something", 'that matters.'],
    lead: 'Open to software engineering opportunities and interesting engineering conversations in Montréal and beyond.',
    sent: 'Message sent ✓',
    thanks: "Thanks! I'll get back to you soon.",
    another: 'Send another message',
    name: 'Name',
    email: 'Email',
    message: 'Message',
    sending: 'Sending…',
    send: 'Send message ↗',
    error: (withEmail: boolean) => `Couldn't send it. Please try again${withEmail ? ' or email me directly' : ''}.`,
    copied: 'Email copied ✓',
    copy: 'Copy my email ↗',
    sendEmail: 'Send an email'
  },
  shipping: {
    eyebrow: 'LIVE / SHIPPING',
    title: ['What I ', 'shipped.'],
    side: 'PUBLIC GITHUB ACTIVITY',
    lead: 'Commits, pushes, merged pull requests and releases from my public repositories, pulled live from GitHub.',
    error: "GitHub didn't answer (it limits anonymous requests to 60 an hour).",
    seeProfile: 'See my profile on GitHub ↗',
    contributions: (n: number) => `${n} contributions in the last year`,
    latest: 'Latest activity',
    busiest: 'Busiest days',
    noContrib: 'No public contributions yet this year.',
    counted: (ago: string) => `Counted ${ago}`,
    loading: 'Loading GitHub activity…',
    nothing: 'Nothing public shipped recently.',
    less: 'Less',
    more: 'More',
    dayTitle: (date: string, n: number) => `${date}: ${n === 0 ? 'no' : n} contribution${n === 1 ? '' : 's'}`,
    perDay: (range: string) => `Contributions per day, ${range}`,
    oneSquare: (range: string) => `One square a day, ${range}`,
    range: (from: string, to: string) => `${from} to ${to}`,
    verbs: {
      push: (b: string) => `pushed to ${b}`,
      merge: (pr: string) => `merged ${pr}`,
      release: (name: string) => `released ${name}`,
      tag: (tag: string) => `tagged ${tag}`,
      repo: () => 'created the repository'
    }
  },
  music: {
    eyebrow: 'LIVE / MUSIC',
    title: ["What I'm ", 'playing.'],
    side: 'SPOTIFY · VIA LISTENBRAINZ',
    notPlugged: "The record player isn't plugged in yet",
    notPluggedText: "The music feed isn't connected to this site yet, so there's nothing to show for now.",
    nowPlaying: '▶ NOW PLAYING',
    lastPlayed: 'LAST PLAYED',
    quiet: 'The record player is quiet',
    quietText: 'No plays yet. Songs show up here a few minutes after I listen, via ',
    error: "ListenBrainz didn't answer.",
    openProfile: 'Open my ListenBrainz ↗',
    dropping: 'Dropping the needle…',
    lastPlays: (n: number) => `Last ${n} plays`,
    now: 'now',
    topArtists: 'Top artists · this month',
    notEnough: 'Not enough listening yet this month to rank artists (updated daily).'
  },
  weather: {
    sky: { clear: 'clear', cloudy: 'cloudy', fog: 'foggy', rain: 'rain', snow: 'snow', storm: 'storm' } as Record<string, string>
  },
  time: { justNow: 'just now' },
  search: {
    title: 'Search',
    sub: 'Search the site',
    placeholder: 'Try “education”, “Spring Boot”, “Nespresso”…',
    close: 'Close',
    results: (n: number) => `${n} ${n === 1 ? 'result' : 'results'}.`,
    help: ['Type a keyword.', 'to move,', 'to open,', 'to close.'],
    sections: {
      Page: 'Page', 'Case study': 'Case study', Project: 'Project', Experience: 'Experience', Skills: 'Skills',
      Education: 'Education', Certification: 'Certification'
    } as Record<string, string>
  }
};

export type Ui = typeof EN;

const FR: Ui = {
  meta: {
    homeTitle: 'Yahya Berbeche — Ingénieur logiciel',
    description: 'Yahya Berbeche est ingénieur logiciel à Montréal, Canada, avec 7 ans d’expérience en Java, Spring Boot, microservices, API REST et systèmes e-commerce d’entreprise.',
    titles: {
      home: 'Accueil', work: 'Projets', experience: 'Expérience', about: 'À propos', skills: 'Compétences', education: 'Formation',
      shipping: 'Activité', music: 'Musique', contact: 'Contact'
    },
    notFound: 'Projet introuvable'
  },
  shell: {
    home: 'Accueil Yahya Berbeche',
    mainNav: 'Navigation principale',
    search: 'Rechercher',
    searchAria: 'Rechercher sur le site (touche /)',
    theme: 'Thème',
    themes: { day: ['Jour', 'Thème clair'], night: ['Nuit', 'Thème sombre'], auto: ['Auto', 'Suivre le réglage du système'] },
    language: 'Langue',
    footer: 'CONÇU ET DÉVELOPPÉ AVEC ANGULAR · MONTRÉAL, QC',
    backToTop: 'HAUT DE PAGE ↑'
  },
  home: {
    status: 'DISPONIBLE POUR DE NOUVELLES OPPORTUNITÉS',
    hello: 'BONJOUR, LE MONDE ! JE SUIS',
    role: 'Ingénieur logiciel',
    intro: 'Ingénieur logiciel avec 7 ans d’expérience dans la conception d’applications d’entreprise, de microservices et d’intégrations. Je mise sur des API fiables, un code maintenable et des systèmes prêts pour la production.',
    exploreWork: 'Voir mes projets',
    letsTalk: 'Discutons',
    sceneAria: 'Bureau en pixel art avec un ordinateur',
    sceneCaption: 'CODER · APPRENDRE · RECOMMENCER',
    roomEyebrow: 'INTERACTIF / EXPLOREZ MON ESPACE',
    roomTitle: ['Bienvenue dans mon ', 'bureau de dev.'],
    roomClick: 'CLIQUEZ SUR UN OBJET',
    roomIntro: 'Un petit espace de travail virtuel. Choisissez un objet et faites le tour.',
    shipping: 'ACTIVITÉ',
    shippingAria: 'Activité : ',
    shipped: (date: string) => `LIVRÉ LE ${date}`,
    bookshelf: 'BIBLIOTHÈQUE',
    skillsAria: 'Voir les compétences',
    projectsAria: 'Voir les projets',
    music: '♪ MUSIQUE',
    musicAria: 'Musique : ',
    experience: 'EXPÉRIENCE',
    experienceAria: 'Voir l’expérience professionnelle',
    aboutMe: 'À PROPOS',
    aboutAria: 'En savoir plus sur Yahya',
    contact: 'CONTACT',
    contactAria: 'Contacter Yahya',
    roomTip: '✦ ASTUCE : EXPLOREZ LES OBJETS',
    roomPlace: 'MONTRÉAL, CANADA · ESPACE PIXEL',
    roomHint: ['Chaque objet ouvre une page différente de mon portfolio. Appuyez sur ', ' pour rechercher.'],
    liveEyebrow: 'EN DIRECT / EN CE MOMENT',
    liveTitle: ['Ce qui se ', 'passe.'],
    updatedLive: 'MIS À JOUR EN DIRECT',
    listening: '♪ EN ÉCOUTE',
    unplugged: 'Tourne-disque débranché',
    unpluggedText: 'La musique s’affiche une fois ListenBrainz connecté.',
    playingNow: 'en cours d’écoute',
    earlierPlays: 'Écoutes précédentes',
    quiet: 'Calme plat',
    noPlays: 'Aucune écoute enregistrée pour l’instant.',
    tuningIn: 'Connexion…',
    shippingTile: '⑂ ACTIVITÉ',
    githubResting: 'GitHub se repose',
    publicActivity: 'Activité GitHub publique',
    weatherText: (isDay: boolean, city: string, sky: string) =>
      `${isDay ? 'Jour' : 'Nuit'} à ${city}, ciel ${sky}. Le bureau ci-dessus suit la météo.`,
    techStack: 'Technologies',
    siteMap: 'PLAN DU SITE',
    whereNext: ['Et ', 'ensuite ?'],
    pages: [
      { number: '01', path: '/work', title: 'Projets', blurb: 'Études de cas chez Nespresso et Metro, plus un projet personnel.' },
      { number: '02', path: '/experience', title: 'Expérience', blurb: '7 ans au sein d’équipes Build et Production.' },
      { number: '03', path: '/about', title: 'À propos', blurb: 'Backend par métier, curieux de nature.' },
      { number: '04', path: '/skills', title: 'Compétences', blurb: 'Java, Spring, bases de données, outils et cloud.' },
      { number: '05', path: '/education', title: 'Formation', blurb: 'Diplômes, équivalences et certifications.' },
      { number: '06', path: '/shipping', title: 'Activité', blurb: 'Commits, fusions et versions en direct de GitHub.' },
      { number: '07', path: '/music', title: 'Musique', blurb: 'Ce qui tourne sur le tourne-disque en ce moment.' },
      { number: '08', path: '/contact', title: 'Contact', blurb: 'Construisons quelque chose qui compte.' }
    ]
  },
  work: {
    eyebrow: '01 / PROJETS CHOISIS',
    title: ['Ce que j’ai ', 'construit.'],
    side: 'QUELQUES PROJETS PHARES',
    caseStudy: 'ÉTUDE DE CAS',
    exploreCase: 'Voir l’étude de cas',
    personal: 'PROJET PERSONNEL',
    terminal: ['offres collectées', 'exportées en xlsx'],
    jobTool: 'OUTIL DE RECHERCHE D’EMPLOI',
    stars: 'Étoiles GitHub',
    pushed: (ago: string) => `poussé ${ago}`,
    viewGithub: 'Voir sur GitHub',
    openSource: 'EN DIRECT / OPEN SOURCE',
    onGithub: ['Sur ', 'GitHub.'],
    allRepos: 'TOUS LES DÉPÔTS ↗',
    noDescription: 'Pas encore de description.'
  },
  caseStudy: {
    allProjects: '← Tous les projets',
    caseStudy: 'ÉTUDE DE CAS',
    deepDive: 'LE PROJET EN DÉTAIL',
    context: 'Contexte',
    contributions: 'Mes contributions',
    outcome: 'Résultats et impact',
    tech: 'Technologies et outils',
    scopeNote: 'Précision :',
    backToProjects: 'Retour aux projets ↗',
    notFoundEyebrow: '404 / ÉTUDE DE CAS',
    notFound: ['Projet ', 'introuvable.'],
    seeAll: 'Voir tous les projets ↗'
  },
  experience: {
    eyebrow: '02 / LE PARCOURS',
    title: ['Où j’ai ', 'travaillé.'],
    side: '7 ANS EN DÉVELOPPEMENT LOGICIEL'
  },
  about: {
    eyebrow: '03 / UN PEU SUR MOI',
    title: ['Backend par métier.', 'Curieux de nature.'],
    stats: [['7+', 'ANS D’EXPÉRIENCE'], ['Java', 'SPÉCIALITÉ'], ['MTL', 'BASÉ AU CANADA']]
  },
  skills: {
    eyebrow: '04 / MA BOÎTE À OUTILS',
    title: ['Les technologies que ', 'j’utilise.']
  },
  education: {
    eyebrow: '05 / FORMATION ET CERTIFICATIONS',
    title: ['Formation et ', 'certifications.'],
    equivalences: 'Équivalences de diplômes',
    verify: '✓ Vérifier la certification ↗',
    verifyAria: (title: string) => `Vérifier la certification ${title} (nouvel onglet)`
  },
  contact: {
    eyebrow: '06 / UN PROJET EN TÊTE ?',
    title: ['Construisons quelque chose', 'qui compte.'],
    lead: 'Ouvert aux opportunités en génie logiciel et aux discussions techniques intéressantes, à Montréal et ailleurs.',
    sent: 'Message envoyé ✓',
    thanks: 'Merci ! Je vous réponds très bientôt.',
    another: 'Envoyer un autre message',
    name: 'Nom',
    email: 'Courriel',
    message: 'Message',
    sending: 'Envoi…',
    send: 'Envoyer le message ↗',
    error: (withEmail: boolean) => `L’envoi a échoué. Veuillez réessayer${withEmail ? ' ou m’écrire directement' : ''}.`,
    copied: 'Courriel copié ✓',
    copy: 'Copier mon courriel ↗',
    sendEmail: 'Envoyer un courriel'
  },
  shipping: {
    eyebrow: 'EN DIRECT / ACTIVITÉ',
    title: ['Ce que j’ai ', 'livré.'],
    side: 'ACTIVITÉ GITHUB PUBLIQUE',
    lead: 'Commits, pushs, pull requests fusionnées et versions de mes dépôts publics, en direct de GitHub.',
    error: 'GitHub n’a pas répondu (limite de 60 requêtes anonymes par heure).',
    seeProfile: 'Voir mon profil GitHub ↗',
    contributions: (n: number) => `${n} contribution${n > 1 ? 's' : ''} au cours de la dernière année`,
    latest: 'Activité récente',
    busiest: 'Jours les plus actifs',
    noContrib: 'Aucune contribution publique cette année.',
    counted: (ago: string) => `Compté ${ago}`,
    loading: 'Chargement de l’activité GitHub…',
    nothing: 'Rien de public livré récemment.',
    less: 'Moins',
    more: 'Plus',
    dayTitle: (date: string, n: number) => `${date} : ${n === 0 ? 'aucune' : n} contribution${n > 1 ? 's' : ''}`,
    perDay: (range: string) => `Contributions par jour, ${range}`,
    oneSquare: (range: string) => `Un carré par jour, ${range}`,
    range: (from: string, to: string) => `du ${from} au ${to}`,
    verbs: {
      push: (b: string) => `push sur ${b}`,
      merge: (pr: string) => `fusion de ${pr}`,
      release: (name: string) => `version ${name} publiée`,
      tag: (tag: string) => `étiquette ${tag}`,
      repo: () => 'dépôt créé'
    }
  },
  music: {
    eyebrow: 'EN DIRECT / MUSIQUE',
    title: ['Ce que ', 'j’écoute.'],
    side: 'SPOTIFY · VIA LISTENBRAINZ',
    notPlugged: 'Le tourne-disque n’est pas encore branché',
    notPluggedText: 'Le flux musical n’est pas encore relié au site : rien à afficher pour l’instant.',
    nowPlaying: '▶ EN COURS D’ÉCOUTE',
    lastPlayed: 'DERNIÈRE ÉCOUTE',
    quiet: 'Le tourne-disque est silencieux',
    quietText: 'Aucune écoute pour l’instant. Les morceaux apparaissent ici quelques minutes après l’écoute, via ',
    error: 'ListenBrainz n’a pas répondu.',
    openProfile: 'Ouvrir mon ListenBrainz ↗',
    dropping: 'On pose le diamant…',
    lastPlays: (n: number) => `${n} dernière${n > 1 ? 's' : ''} écoute${n > 1 ? 's' : ''}`,
    now: 'maintenant',
    topArtists: 'Artistes favoris · ce mois-ci',
    notEnough: 'Pas encore assez d’écoutes ce mois-ci pour classer les artistes (mis à jour chaque jour).'
  },
  weather: {
    sky: { clear: 'dégagé', cloudy: 'nuageux', fog: 'brumeux', rain: 'pluvieux', snow: 'neigeux', storm: 'orageux' }
  },
  time: { justNow: 'à l’instant' },
  search: {
    title: 'Rechercher',
    sub: 'Rechercher sur le site',
    placeholder: 'Essayez « formation », « Spring Boot », « Nespresso »…',
    close: 'Fermer',
    results: (n: number) => `${n} résultat${n > 1 ? 's' : ''}.`,
    help: ['Tapez un mot-clé.', 'pour naviguer,', 'pour ouvrir,', 'pour fermer.'],
    sections: {
      Page: 'Page', 'Case study': 'Étude de cas', Project: 'Projet', Experience: 'Expérience', Skills: 'Compétences',
      Education: 'Formation', Certification: 'Certification'
    }
  }
};

/** The interface strings for the current language. */
export const UI = computed<Ui>(() => (LANG() === 'fr' ? FR : EN));
