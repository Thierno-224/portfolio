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

export interface Project {
  readonly name: string;
  readonly description: string;
  readonly tags: readonly string[];
  readonly artwork: string;
  readonly repository?: string;
  readonly demo?: string;
}

export const projects: readonly Project[] = [
  {
    name: 'Coworking Booking',
    description: 'Une application full-stack pour réserver un espace de coworking.',
    tags: ['Full-stack', 'Réservation'],
    artwork: 'images/booking.webp',
  },
  {
    name: 'Monde de Dev',
    description:
      'Un réseau social thématique avec une interface Angular et un backend Java développé avec Spring Boot.',
    tags: ['Java', 'Spring Boot', 'Angular'],
    artwork: 'images/community.webp',
  },
  {
    name: 'MicroCRM',
    description:
      'Industrialisation d’une application full-stack avec Docker, une chaîne CI/CD et des analyses de sécurité.',
    tags: ['Docker', 'CI/CD', 'Sécurité'],
    artwork: 'images/crm.webp',
  },
];

export interface Education {
  readonly title: string;
  readonly institution: string;
  readonly period: string;
  readonly credentialUrl?: string;
}

export const education: readonly Education[] = [];
