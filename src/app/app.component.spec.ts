import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { education, profile } from './core/portfolio.data';

describe('Navigation du portfolio', () => {
  let page: HTMLElement;

  beforeEach(() => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    page = fixture.nativeElement;
  });

  it('relie chaque entrée du menu à une seule section accessible au clavier', () => {
    const links = page.querySelectorAll<HTMLAnchorElement>('nav a');
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) {
      expect(page.querySelectorAll(`section${link.hash}[tabindex="-1"]`)).toHaveLength(1);
    }
  });

  it('affiche la formation et son lien uniquement si le parcours est renseigné', () => {
    const visible = education.length > 0;
    expect(!!page.querySelector('nav a[href="#formation"]')).toBe(visible);
    expect(!!page.querySelector('#formation')).toBe(visible);
  });

  it('utilise le même profil GitHub dans le menu et le contact', () => {
    for (const section of ['header', '#contact']) {
      const link = page.querySelector(`${section} a[href^="https:"]`);
      expect(link?.getAttribute('href')).toBe(profile.github);
      expect(link?.getAttribute('rel')).toContain('noopener');
    }
  });
});
