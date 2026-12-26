const firstName = 'Thierno';
const restOfName = 'Mawiatou Bah';

export const profile = {
  firstName,
  restOfName,
  name: `${firstName} ${restOfName}`,
  initials: 'TMB',
  role: 'Développeur Full-Stack',
  stack: 'Java / Angular',
  city: 'Lyon',
  country: 'France',
  countryCode: 'FR',
  email: 'thiernomawiatoubah99@gmail.com',
  github: 'https://github.com/Thierno-224',
  linkedin: 'https://www.linkedin.com/in/thierno-mawiatou-bah-690796271/',
  resume: 'documents/cv-thierno-mawiatou-bah.pdf',
} as const;

export const skillGroups = [
  { title: 'Backend', icon: 'layers', skills: ['Java', 'Spring Boot'] },
  { title: 'Frontend', icon: 'panels-top-left', skills: ['Angular'] },
  {
    title: 'DevOps et sécurité',
    icon: 'workflow',
    skills: ['Docker', 'CI/CD', 'Analyse de sécurité'],
  },
] as const;

interface ProjectImage {
  readonly src: string;
  readonly alt: string;
}

export interface Project {
  readonly id: string;
  readonly name: string;
  readonly category: string;
  readonly description: string;
  readonly tags: readonly string[];
  readonly images: readonly ProjectImage[];
  readonly detailImage?: ProjectImage;
  readonly contribution: string;
  readonly question: string;
  readonly solution: string;
  readonly repository?: string;
  readonly resource?: { readonly label: string; readonly url: string };
}

const mondeDeDev = `${profile.github}/Monde-de-dev`;
const coworking = `${profile.github}/coworking`;
const microCrm = `${profile.github}/fullstack-devops-pipeline`;

export const projects: readonly Project[] = [
  {
    id: 'monde-de-dev',
    name: 'Monde de Dev',
    category: 'Application full-stack',
    description:
      'Un réseau social où les développeurs suivent des thèmes, publient des articles et échangent dans les commentaires.',
    tags: ['Java 21', 'Spring Boot', 'Angular 20', 'MySQL'],
    images: [
      {
        src: 'images/projets/monde-de-dev.webp',
        alt: 'Fil d’articles sur Angular et Spring Boot avec tri par date.',
      },
    ],
    detailImage: {
      src: 'images/projets/discussion.webp',
      alt: 'Discussion sous un article sur Spring Boot, avec un champ pour répondre.',
    },
    contribution:
      'Dans le cadre du parcours Java / Angular d’OpenClassrooms, j’ai relié l’interface Angular à une API Spring Boot protégée par Spring Security et JWT. Les tests Cypress couvrent notamment les abonnements, la publication et les commentaires.',
    question: 'Comment personnaliser le fil d’articles ?',
    solution:
      'L’API récupère les thèmes suivis par le lecteur. Spring Data JPA filtre les articles sur ces thèmes, les trie par date et les renvoie par pages. Sans abonnement, le lecteur reçoit un fil vide.',
    repository: mondeDeDev,
    resource: {
      label: 'Voir le filtrage des articles',
      url: `${mondeDeDev}/blob/main/back/src/main/java/com/openclassrooms/mddapi/article/service/ArticleService.java`,
    },
  },
  {
    id: 'coworking',
    name: 'Coworking Booking',
    category: 'Application full-stack',
    description:
      'Choisir une salle, voir les créneaux libres et connaître le prix avant de confirmer sa réservation.',
    tags: ['Java 17', 'Spring Boot', 'Angular 20', 'MySQL'],
    images: [
      {
        src: 'images/projets/coworking.webp',
        alt: 'Écran de réservation de la salle Atlas. Le créneau choisi de 11 h à 12 h 30 coûte 22,50 €.',
      },
    ],
    detailImage: {
      src: 'images/projets/creneaux.svg',
      alt: 'Pour une salle réservée de 9 h à 11 h, le créneau de 10 h à 12 h est refusé. Celui de 11 h à 12 h 30 est accepté.',
    },
    contribution:
      'J’ai relié le formulaire Angular à une API Spring Boot. Le formulaire actualise la durée et le prix à chaque changement d’horaire. À la confirmation, l’API vérifie à nouveau la disponibilité et calcule le montant à la minute.',
    question: 'Que se passe-t-il si deux personnes réservent en même temps ?',
    solution:
      'Pendant la confirmation, une transaction verrouille la salle dans MySQL. La seconde demande attend, puis vérifie les horaires déjà enregistrés. Si les créneaux se chevauchent, l’interface recharge les disponibilités pour proposer un autre horaire.',
    repository: coworking,
    resource: {
      label: 'Code du frontend Angular',
      url: `${profile.github}/coworking-frontend`,
    },
  },
  {
    id: 'microcrm',
    name: 'MicroCRM',
    category: 'DevOps et CI/CD',
    description:
      'Une chaîne de livraison qui teste les deux parties d’un CRM, analyse le code et publie les images Docker.',
    tags: ['Docker', 'GitHub Actions', 'SonarQube Cloud'],
    images: [
      {
        src: 'images/projets/microcrm-1.webp',
        alt: 'Liste des contacts et des organisations de MicroCRM.',
      },
      {
        src: 'images/projets/microcrm-2.webp',
        alt: 'Formulaire de modification d’un contact dans MicroCRM.',
      },
    ],
    contribution:
      'Sur l’application fournie par OpenClassrooms, j’ai automatisé les tests du frontend et du backend avec GitHub Actions, configuré l’analyse de qualité et de sécurité avec SonarQube Cloud et centralisé les journaux avec la suite ELK.',
    question: 'Quand les images Docker sont-elles publiées ?',
    solution:
      'Les tests du frontend et du backend s’exécutent en parallèle. Leurs rapports alimentent l’analyse SonarQube. Sur la branche principale, une fois cette étape réussie, le workflow publie les images AMD64 et ARM64 dans GitHub Container Registry.',
    repository: microCrm,
    resource: {
      label: 'Voir le pipeline GitHub Actions',
      url: `${microCrm}/actions/workflows/ci.yml`,
    },
  },
];

export interface Education {
  readonly title: string;
  readonly institution: string;
  readonly period: string;
  readonly credentialUrl?: string;
}

export const education: readonly Education[] = [];
