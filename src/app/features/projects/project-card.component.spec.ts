import { TestBed } from '@angular/core/testing';
import { projects, type Project } from '../../core/portfolio.data';
import { ProjectCardComponent } from './project-card.component';

describe('Carte de projet', () => {
  function render(changes: Partial<Project> = {}): HTMLElement {
    const fixture = TestBed.createComponent(ProjectCardComponent);
    fixture.componentRef.setInput('project', { ...projects[0], ...changes });
    fixture.detectChanges();
    return fixture.nativeElement;
  }

  it('présente les technologies sans créer de lien fictif', () => {
    const card = render({ tags: ['Java', 'Angular'], repository: undefined, resource: undefined });
    expect(Array.from(card.querySelectorAll('li'), (tag) => tag.textContent?.trim())).toEqual([
      'Java',
      'Angular',
    ]);
    expect(card.querySelector('a')).toBeNull();
  });

  it('donne accès au même dépôt depuis la carte et la fiche', () => {
    const repository = 'https://example.org/src';
    const card = render({ repository, resource: undefined });
    expect(card.querySelector('article a')?.getAttribute('href')).toBe(repository);
    expect(card.querySelectorAll('dialog a')).toHaveLength(1);
    expect(card.querySelector('dialog a')?.getAttribute('href')).toBe(repository);
  });

  it('affiche la ressource et le visuel de détail du bon projet', () => {
    const card = render({
      resource: { label: 'Consulter le scénario', url: 'https://example.org/scenario' },
      detailImage: { src: 'article.webp', alt: 'Discussion' },
      repository: undefined,
    });
    const details = card.querySelector('dialog')!;
    expect(details.querySelector('a')?.textContent).toContain('Consulter le scénario');
    expect(details.querySelector('a')?.href).toBe('https://example.org/scenario');
    expect(details.querySelector('img')?.alt).toBe('Discussion');
  });
});
