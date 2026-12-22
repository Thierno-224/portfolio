import { education } from '../portfolio.data';

export const navigation = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'a-propos', label: 'À propos' },
  { id: 'competences', label: 'Compétences' },
  { id: 'projets', label: 'Projets' },
  ...(education.length ? [{ id: 'formation', label: 'Formation' }] : []),
  { id: 'contact', label: 'Contact' },
];

export function currentSection(sections: readonly HTMLElement[], headerHeight: number): string {
  const height = window.innerHeight;
  const atEnd = window.scrollY + height >= document.documentElement.scrollHeight - 2;

  // Plusieurs ancres peuvent aboutir à la même position sur un écran haut.
  if (atEnd) {
    const id = window.location.hash.slice(1);
    const target = sections.find((section) => section.id === id);
    if (target && target.getBoundingClientRect().top >= headerHeight - 2) return target.id;
    return window.scrollY > 0 ? 'contact' : 'accueil';
  }

  const threshold = Math.max(headerHeight + 1, height * 0.3);
  return (
    sections.findLast((section) => section.getBoundingClientRect().top <= threshold)?.id ??
    'accueil'
  );
}
