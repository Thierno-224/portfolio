import { TestBed } from '@angular/core/testing';
import { EducationComponent } from './education.component';

describe('Formation', () => {
  it('masque la section vide', () => {
    const fixture = TestBed.createComponent(EducationComponent);
    fixture.componentRef.setInput('entries', []);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('section')).toBeNull();
  });

  it('ne propose de justificatif que si son URL est disponible', () => {
    const fixture = TestBed.createComponent(EducationComponent);
    const item = { title: 'Exemple de test', institution: 'Test', period: 'Période de test' };
    fixture.componentRef.setInput('entries', [
      item,
      { ...item, title: 'Autre exemple', credentialUrl: 'https://example.org/credential' },
    ]);
    fixture.detectChanges();
    const page: HTMLElement = fixture.nativeElement;
    expect(page.querySelectorAll('li')).toHaveLength(2);
    expect(page.querySelectorAll('a')).toHaveLength(1);
    expect(page.querySelector('a')?.href).toBe('https://example.org/credential');
  });
});
