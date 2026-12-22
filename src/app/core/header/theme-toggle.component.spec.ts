import { TestBed } from '@angular/core/testing';
import { ThemeToggleComponent } from './theme-toggle.component';

describe('Choix du thème', () => {
  const root = document.documentElement;

  function render() {
    const system = Object.assign(new EventTarget(), { matches: false });
    vi.stubGlobal('matchMedia', () => system);
    const fixture = TestBed.createComponent(ThemeToggleComponent);
    fixture.detectChanges();
    TestBed.tick();
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');
    const label = () => {
      fixture.detectChanges();
      return button.getAttribute('aria-label');
    };
    return { button, system, label };
  }

  afterEach(() => {
    root.removeAttribute('data-theme');
    localStorage.removeItem('theme');
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('suit le système jusqu’au premier choix explicite', () => {
    const { button, system, label } = render();
    expect(label()).toBe('Activer le mode sombre');
    system.matches = true;
    system.dispatchEvent(new Event('change'));
    expect(label()).toBe('Activer le mode clair');
    button.click();
    expect(localStorage.getItem('theme')).toBe('light');
    system.dispatchEvent(new Event('change'));
    expect(label()).toBe('Activer le mode sombre');
  });

  it('respecte la préférence restaurée avant l’hydratation', () => {
    root.dataset['theme'] = 'dark';
    expect(render().label()).toBe('Activer le mode clair');
  });

  it('accepte les changements même si le stockage est indisponible', () => {
    const { button, label } = render();
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Stockage interdit');
    });
    button.click();
    expect(label()).toBe('Activer le mode clair');
    expect(root.dataset['theme']).toBe('dark');
  });
});
