import { DOCUMENT, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { profile } from './portfolio.data';

export function setMetadata(): void {
  const document = inject(DOCUMENT);
  const meta = inject(Meta);
  const { name, city, countryCode, github, linkedin, role, stack } = profile;
  const jobTitle = `${role} ${stack}`;
  const title = `${name} | ${jobTitle} à ${city}`;
  const description = `Découvrez les projets de ${name}, développeur full-stack à ${city}. Java, Spring Boot, Angular, Docker et CI/CD. CV et coordonnées.`;

  inject(Title).setTitle(title);
  meta.updateTag({ name: 'description', content: description });
  meta.updateTag({ property: 'og:title', content: title });
  meta.updateTag({ property: 'og:type', content: 'profile' });
  meta.updateTag({ property: 'og:locale', content: 'fr_FR' });
  meta.updateTag({ property: 'og:description', content: description });

  const data = document.getElementById('profile-schema') ?? document.createElement('script');
  data.id = 'profile-schema';
  data.setAttribute('type', 'application/ld+json');
  data.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name,
    jobTitle,
    sameAs: [github, linkedin],
    address: { '@type': 'PostalAddress', addressLocality: city, addressCountry: countryCode },
  }).replaceAll('<', '\\u003c');
  document.head.appendChild(data);
}
