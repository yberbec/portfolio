import type { CaseStudy, EducationItem, ExperienceItem, SkillGroup } from './portfolio.data';
import { EDUCATION as EDUCATION_EN, PERSONAL_PROJECTS as PERSONAL_PROJECTS_EN } from './portfolio.data';

/** French version of portfolio.data.ts. Keep ids, numbers and URLs identical to the English file. */

export const ABOUT_PARAGRAPHS = [
  'Je suis ingénieur logiciel à Montréal, au Canada, avec 7 ans d’expérience dans la livraison de logiciels d’entreprise pour le commerce électronique international et le commerce de détail canadien.',
  'J’ai travaillé au sein d’équipes Build et Production : conception d’intégrations et de microservices, amélioration de la qualité du code, surveillance de systèmes en production et collaboration avec des équipes multidisciplinaires et distribuées. Mon expertise principale est Java et Spring, complétée par une expérience frontend en Angular et TypeScript.'
];

export const LANGUAGES_NOTE = 'Français et anglais · Résident permanent du Canada · Autorisé à travailler au Canada';

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'fresh-data',
    number: '01',
    client: 'NESPRESSO · SQLI DIGITAL EXPERIENCE',
    title: 'API d’intégration Fresh-data',
    summary: 'API REST d’ingestion et de transmission de données vers Adobe Experience Platform, conçues selon un schéma défini par le client.',
    context: 'Le volet Fresh-data assurait l’ingestion et la transmission de données vers Adobe Experience Platform. L’intégration devait respecter un schéma strict défini par le client, tout en gardant la synchronisation et la performance observables.',
    contribution: [
      'Conception et développement d’API REST d’ingestion et de transmission de données.',
      'Implémentation du schéma de données défini par le client dans le flux d’intégration.',
      'Optimisation de la latence et synchronisation asynchrone des données.',
      'Mise en place d’une surveillance détaillée des performances avec Grafana.'
    ],
    flowTitle: 'Flux d’intégration',
    flow: ['Données entrantes', 'API REST', 'Mappage au schéma client', 'Synchronisation asynchrone', 'Adobe Experience Platform'],
    technologies: ['Java', 'Spring Boot', 'API REST', 'Microservices', 'Adobe Experience Platform', 'Grafana'],
    outcome: 'Livraison d’une intégration par API avec synchronisation asynchrone, réduction de la latence et surveillance des performances.'
  },
  {
    id: 'pickup-points',
    number: '02',
    client: 'NESPRESSO · SQLI DIGITAL EXPERIENCE',
    title: 'Microservice des points de retrait',
    summary: 'Connexion de l’API REST d’un fournisseur externe au processus d’import des points de retrait de Nespresso.',
    context: 'L’intégration des points de retrait consommait les données d’un fournisseur externe et les transformait au format attendu par les applications internes de Nespresso.',
    contribution: [
      'Développement d’un microservice qui consomme l’API REST du fournisseur externe.',
      'Mappage de la réponse du fournisseur vers le format de données interne de Nespresso.',
      'Intégration des données transformées à l’application existante pickup-point-import.',
      'L’application d’import existante assurait la persistance en base de données.'
    ],
    flowTitle: 'Flux d’import des données',
    flow: ['Fournisseur externe', 'API REST du fournisseur', 'Microservice et mappage', 'Application pickup-point-import', 'Base de données'],
    technologies: ['Java', 'Spring', 'API REST', 'Microservices', 'Mappage de données', 'SQL'],
    outcome: 'Connexion d’un fournisseur de données externe au processus existant d’import et de persistance de Nespresso.'
  },
  {
    id: 'ratings-reviews',
    number: '03',
    client: 'NESPRESSO · SQLI DIGITAL EXPERIENCE',
    title: 'Migration de la plateforme d’avis clients',
    summary: 'Adaptation des microservices backend lors de la migration de Sprinklr vers Bazaarvoice.',
    context: 'La solution de notes et d’avis clients de Nespresso est passée de Sprinklr à Bazaarvoice. Les services backend devaient être adaptés pour rester compatibles avec la nouvelle plateforme.',
    contribution: [
      'Travail sur les microservices responsables des notes et avis clients.',
      'Adaptation des intégrations backend dans le cadre de la migration de Sprinklr vers Bazaarvoice.',
      'Maintien de la compatibilité entre les services existants et la nouvelle plateforme.'
    ],
    flowTitle: 'Transition de plateforme',
    flow: ['Services d’avis existants', 'Adaptation des microservices backend', 'Plateforme Bazaarvoice'],
    technologies: ['Java', 'Spring Boot', 'API REST', 'Microservices', 'Sprinklr', 'Bazaarvoice'],
    outcome: 'Contribution à la migration de la plateforme en adaptant les microservices backend au nouveau fournisseur d’avis clients.'
  },
  {
    id: 'metro-foundation',
    number: '04',
    client: 'METRO INC. · TINK PROFITABILITÉ NUMÉRIQUE',
    title: 'Architecture applicative partagée Foundation',
    summary: 'Contribution à une architecture partagée pour Metro, Super C et Food Basics, en préservant les extensions propres à chaque bannière.',
    context: 'Le projet Metro couvrait un écosystème applicatif multimarque comprenant Metro, Super C, Food Basics, Jean Coutu et le programme de fidélité Moi. Dans cet écosystème, Foundation était une initiative d’architecture partagée visant à centraliser et standardiser le code de Metro, Super C et Food Basics.',
    contribution: [
      'Contribution à l’intégration du projet Foundation dans l’écosystème applicatif.',
      'Travail sur une base de code partagée tout en maintenant les personnalisations et extensions propres à chaque bannière.',
      'Stabilité des applications grâce à l’analyse et la correction de bogues en production et hors production.',
      'Collaboration avec les équipes de développement, QA, DevOps, analyse et soutien dans un environnement Agile.'
    ],
    flowTitle: 'Principe de l’architecture partagée',
    flow: ['Metro', 'Super C', 'Food Basics', 'Code partagé Foundation', 'Personnalisations et extensions par bannière'],
    technologies: ['Java', 'Spring Boot', 'Spring Security', 'Spring Data', 'JEE', 'API REST', 'Jenkins', 'SonarQube', 'Maven', 'JUnit', 'Mockito', 'Grafana', 'Graylog'],
    outcome: 'Contribution à la centralisation et à la standardisation du code de trois bannières d’épicerie, tout en conservant leurs personnalisations.',
    notes: 'Foundation est décrit ici uniquement pour Metro, Super C et Food Basics. Jean Coutu et Moi font partie de l’écosystème applicatif plus large et ne sont pas présentés comme utilisateurs de Foundation.'
  },
  {
    id: 'quality-reliability',
    number: '05',
    client: 'NESPRESSO · ÉQUIPES BUILD ET PRODUCTION',
    title: 'Qualité du code et fiabilité en production',
    summary: 'Refactorisation de code existant, tests unitaires, surveillance et gestion des incidents en production.',
    context: 'En plus du développement de fonctionnalités, le travail chez Nespresso comprenait des responsabilités Build et Production axées sur la fiabilité et la maintenabilité des services.',
    contribution: [
      'Refactorisation de code existant et mise en place de tests unitaires.',
      'Réduction des bogues de 30 % grâce à cette refactorisation et à la couverture de tests.',
      'Rédaction de documents d’architecture de solution pour de nouvelles fonctionnalités et améliorations techniques.',
      'Analyse des journaux de production avec Kibana et surveillance des services avec Grafana.',
      'Gestion des incidents dans ServiceNow et participation aux rotations de garde.',
      'Soutien à l’intégration continue, à la surveillance et à la résolution des problèmes en production.'
    ],
    flowTitle: 'Processus de fiabilité',
    flow: ['Signaux et journaux de production', 'Analyse Kibana / Grafana', 'Enquête sur l’incident', 'Correctifs et tests unitaires', 'Stabilité du service'],
    technologies: ['Java', 'Spring', 'JUnit', 'Mockito', 'TDD', 'Jenkins', 'Kibana', 'Grafana', 'ServiceNow'],
    outcome: 'La refactorisation du code existant et les tests unitaires ont réduit les bogues de 30 %, tandis que la surveillance, la résolution d’incidents et les gardes ont assuré la stabilité des services en production.'
  }
];

export const PERSONAL_PROJECTS = [
  {
    ...PERSONAL_PROJECTS_EN[0],
    title: 'Application de collecte d’offres d’emploi',
    description: 'Une application backend personnelle qui collecte des offres d’emploi, traite les résultats de recherche et les exporte pour analyse.',
    terminal: ['offres collectées', 'exportées en xlsx'],
    bottom: 'OUTIL DE RECHERCHE D’EMPLOI'
  },
  {
    ...PERSONAL_PROJECTS_EN[1],
    title: 'Analyseur de code',
    description: 'Un outil Java en ligne de commande qui analyse n’importe quel code source, depuis un dossier local ou une URL GitHub, et produit un rapport Markdown sur la qualité du code, l’architecture, les patrons de conception, les tests, la sécurité et la performance, avec une liste d’améliorations classées. Les fichiers secrets ne quittent jamais la machine.',
    terminal: ['dépôt analysé', 'report.md généré'],
    bottom: 'OUTIL DE REVUE DE CODE PAR IA'
  }
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'tink-metro',
    dates: 'OCT. 2025 — JUIN 2026',
    location: 'MONTRÉAL, QC',
    role: 'Développeur logiciel',
    company: 'Tink · projet Metro',
    description: 'Membre de l’équipe Build sur l’écosystème applicatif de Metro inc. : Metro, Super C, Food Basics, Jean Coutu et Moi. Contribution à Foundation, une architecture partagée pour le code commun aux bannières d’épicerie, et correction de bogues en production et hors production avec les équipes de développement, QA, DevOps, analyse et soutien.',
    technologies: ['Java', 'Spring Boot', 'Spring Security', 'JEE', 'API REST', 'Jenkins', 'SonarQube', 'JUnit', 'Mockito', 'Graylog', 'Grafana'],
    caseStudyId: 'metro-foundation',
    caseStudyLabel: 'Voir l’étude de cas Foundation'
  },
  {
    id: 'sqli-nespresso',
    dates: 'FÉVR. 2019 — OCT. 2025',
    location: 'RABAT, MAROC',
    role: 'Développeur logiciel',
    company: 'SQLI · projet Nespresso',
    description: 'Travail au sein des équipes Build et Production sur les microservices e-commerce de Nespresso. Livraison des intégrations points de retrait, avis clients et Adobe Experience Platform, soutien aux services Retail et rédaction de documents d’architecture de solution. Refactorisation de code existant et mise en place de tests unitaires, réduisant les bogues de 30 %. Soutien à la production par la surveillance, la gestion des incidents et les rotations de garde, avec des équipes internationales en Agile/Scrum.',
    technologies: ['Java', 'Spring Boot', 'Microservices', 'REST', 'SOAP', 'Docker', 'Jenkins', 'Kibana', 'Grafana', 'ServiceNow', 'TDD'],
    caseStudyId: 'quality-reliability',
    caseStudyLabel: 'Voir la qualité du code et le travail en production'
  }
];

export const SKILLS: SkillGroup[] = [
  { id: 'backend', label: 'BACKEND', items: 'Java · Java EE · Spring IoC · Spring Boot · Spring Security · Spring Data · JSP · Servlets · EJB · JDBC · Hibernate · REST · SOAP · Microservices' },
  { id: 'frontend', label: 'FRONTEND', items: 'TypeScript · JavaScript · Angular · HTML · CSS' },
  { id: 'databases', label: 'BASES DE DONNÉES', items: 'Oracle · Microsoft SQL Server · MySQL · Access · PostgreSQL (projet personnel)' },
  { id: 'tools', label: 'OUTILS ET LIVRAISON', items: 'Git · Bitbucket · Maven · Jenkins · Docker · SonarQube · JUnit · Mockito · Tomcat · Jira · ServiceNow' },
  { id: 'design', label: 'CONCEPTION ET MÉTHODES', items: 'MVC · Patrons de conception · UML · Agile · Scrum' },
  { id: 'monitoring', label: 'SURVEILLANCE ET VISUALISATION', items: 'Kibana · Grafana' },
  { id: 'cloud', label: 'CLOUD', items: 'AWS · EC2 · S3 · IAM · RDS · VPC · CloudWatch · Lambda · API Gateway' }
];

const FR_EDUCATION: Record<string, Partial<EducationItem>> = {
  master: {
    title: 'Master · Qualité du logiciel',
    detail: 'Faculté des sciences, Université de Fès · Maroc',
    recognition: [
      'Évaluation comparative du MIFI (Québec) : équivalent à une maîtrise',
      'Évaluation des diplômes d’études de WES (IRCC) : équivalent à une maîtrise canadienne'
    ]
  },
  bachelor: {
    title: 'Licence · Mathématiques et informatique',
    detail: 'Faculté des sciences, Université de Fès · Maroc',
    recognition: ['Évaluation comparative du MIFI (Québec) : équivalent à un baccalauréat universitaire']
  },
  'oracle-java': { title: 'Oracle Certified Professional', detail: 'Java SE 17 Developer · Oracle' },
  'scrum-psd': { title: 'Professional Scrum Developer I', detail: 'PSD I · Scrum.org' }
};

export const EDUCATION: EducationItem[] = EDUCATION_EN.map(item => ({ ...item, ...FR_EDUCATION[item.id] }));
