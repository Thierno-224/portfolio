import { afterNextRender, Component, DestroyRef, DOCUMENT, inject, signal } from '@angular/core';
import { IconComponent } from '../../shared/icon.component';

@Component({
  selector: 'app-theme-toggle',
  imports: [IconComponent],
  template: `
    <button
      type="button"
      class="icon-button"
      (click)="toggle()"
      [attr.aria-label]="dark() ? 'Activer le mode clair' : 'Activer le mode sombre'"
    >
      <svg [appIcon]="dark() ? 'sun' : 'moon'" class="size-[21px]"></svg>
    </button>
  `,
})
export class ThemeToggleComponent {
  private readonly root = inject(DOCUMENT).documentElement;
  protected readonly dark = signal(false);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const system = window.matchMedia?.('(prefers-color-scheme: dark)');
      const sync = () => {
        const saved = this.root.dataset['theme'];
        this.dark.set(saved ? saved === 'dark' : !!system?.matches);
      };
      sync();
      system?.addEventListener('change', sync);
      destroyRef.onDestroy(() => system?.removeEventListener('change', sync));
    });
  }

  protected toggle(): void {
    this.dark.update((value) => !value);
    const theme = this.dark() ? 'dark' : 'light';
    this.root.dataset['theme'] = theme;
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // Certains navigateurs refusent le stockage en navigation privée.
    }
  }
}
