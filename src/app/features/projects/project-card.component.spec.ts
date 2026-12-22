import { TestBed } from '@angular/core/testing';
import type { Project } from '../../core/portfolio.data';
import { ProjectCardComponent } from './project-card.component';

describe('Carte de projet', () => {
  function render(links: Pick<Project, 'repository' | 'demo'> = {}): HTMLElement {
    const fixture = TestBed.createComponent(ProjectCardComponent);
    fixture.componentRef.setInput('project', {
      name: 'Projet de test',
      description: 'Détails',
      artwork: 'test.webp',
      tags: ['Java', 'Angular'],
      ...links,
    });
    fixture.detectChanges();
    return fixture.nativeElement;
  }

  it('présente les technologies sans créer de lien fictif', () => {
    const card = render();
    expect(Array.from(card.querySelectorAll('li'), (tag) => tag.textContent?.trim())).toEqual([
      'Java',
      'Angular',
    ]);
    expect(card.querySelector('a')).toBeNull();
  });

  it('affiche seulement le dépôt si le projet est sans démo', () => {
    const card = render({ repository: 'https://example.org/src' });
    expect(card.querySelectorAll('a')).toHaveLength(1);
    expect(card.querySelector('a')?.href).toBe('https://example.org/src');
  });

  it('affiche la démo même si le dépôt est privé', () => {
    const card = render({ demo: 'https://example.org/demo' });
    expect(card.querySelectorAll('a')).toHaveLength(1);
    expect(card.querySelector('a')?.href).toBe('https://example.org/demo');
  });
});
