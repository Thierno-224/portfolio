import { TestBed } from '@angular/core/testing';
import { setMetadata } from './seo';
import { profile } from './portfolio.data';

it('met à jour les métadonnées sans dupliquer les éléments pré-rendus', () => {
  TestBed.runInInjectionContext(setMetadata);
  TestBed.runInInjectionContext(setMetadata);
  expect(document.title).toContain('Java / Angular');
  expect(document.head.querySelectorAll('meta[property="og:title"]')).toHaveLength(1);
  expect(document.head.querySelectorAll('script[type="application/ld+json"]')).toHaveLength(1);
  const schema = JSON.parse(document.getElementById('profile-schema')!.textContent!);
  expect(schema.sameAs).toEqual([profile.github, profile.linkedin]);
  expect(schema.address.addressLocality).toBe(profile.city);
  expect(schema.name).toBe(profile.name);
});
