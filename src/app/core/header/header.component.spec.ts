import { TestBed } from '@angular/core/testing';
import { HeaderComponent } from './header.component';

describe('Menu mobile', () => {
  function render() {
    const fixture = TestBed.createComponent(HeaderComponent);
    fixture.detectChanges();
    const header: HTMLElement = fixture.nativeElement;
    const button = header.querySelector<HTMLButtonElement>('[aria-controls=navigation]')!;
    return { fixture, header, button };
  }

  it('ouvre et referme le menu avec le même bouton', () => {
    const { fixture, button } = render();
    button.click();
    fixture.detectChanges();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    button.click();
    fixture.detectChanges();
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });

  it('se ferme au clic extérieur sans intercepter les contrôles du menu', () => {
    const { fixture, header, button } = render();
    button.click();
    header.querySelector('nav')?.click();
    fixture.detectChanges();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    document.body.click();
    fixture.detectChanges();
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });

  it('se ferme quand le focus quitte l’en-tête', () => {
    const { fixture, button } = render();
    button.click();
    document.body.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
    fixture.detectChanges();
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });
});
