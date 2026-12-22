import { TestBed } from '@angular/core/testing';
import { profile, projects, skillGroups } from '../core/portfolio.data';
import { PortfolioComponent } from './portfolio.component';

describe('Contenu du portfolio', () => {
  let page: HTMLElement;

  beforeEach(() => {
    const fixture = TestBed.createComponent(PortfolioComponent);
    fixture.detectChanges();
    page = fixture.nativeElement;
  });

  it('présente les projets dans l’ordre choisi', () => {
    const titles = page.querySelectorAll('#projets article h3');
    expect(Array.from(titles, (title) => title.textContent)).toEqual(projects.map((p) => p.name));
  });

  it('regroupe les compétences par domaine', () => {
    const groups = page.querySelectorAll('#competences ul');
    const skills = Array.from(groups, (group) =>
      Array.from(group.querySelectorAll('li'), (skill) => skill.textContent),
    );
    expect(skills).toEqual(skillGroups.map((group) => group.skills));
  });

  it('utilise le même CV pour la consultation et les téléchargements', () => {
    for (const selector of ['#accueil a[download]', '#cv a[download]', '#cv a[target="_blank"]']) {
      expect(page.querySelector(selector)?.getAttribute('href')).toBe(profile.resume);
    }
  });
});
