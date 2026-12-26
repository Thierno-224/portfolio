import {
  afterNextRender,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { profile } from '../portfolio.data';
import { SocialLinksComponent } from '../../shared/social-links.component';
import { IconComponent } from '../../shared/icon.component';
import { currentSection, navigation } from './navigation';
import { ThemeToggleComponent } from './theme-toggle.component';

@Component({
  selector: 'app-header',
  imports: [IconComponent, ThemeToggleComponent, SocialLinksComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
  host: {
    '(document:keydown.escape)': 'closeMenu(true)',
    '(document:click)': 'closeIfOutside($event)',
    '(document:focusin)': 'closeIfOutside($event)',
  },
})
export class HeaderComponent {
  private readonly element = inject(ElementRef<HTMLElement>).nativeElement;
  private readonly menuButton = viewChild.required<ElementRef<HTMLButtonElement>>('menuButton');
  protected readonly profile = profile;
  protected readonly navigation = navigation;
  protected readonly active = signal('accueil');
  protected readonly open = signal(false);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const sections = navigation
        .map(({ id }) => document.getElementById(id))
        .filter((section) => section !== null);
      const update = () => {
        if (this.open() && this.menuButton().nativeElement.offsetWidth === 0) this.closeMenu();
        this.active.set(currentSection(sections, this.element.offsetHeight));
      };

      const controller = new AbortController();
      for (const event of ['scroll', 'resize', 'hashchange']) {
        window.addEventListener(event, update, { passive: true, signal: controller.signal });
      }
      destroyRef.onDestroy(() => controller.abort());
      update();
    });
  }

  protected closeIfOutside(event: Event): void {
    if (this.open() && !this.element.contains(event.target as Node)) this.closeMenu();
  }

  protected closeMenu(restoreFocus = false): void {
    if (!this.open()) return;
    this.open.set(false);
    if (restoreFocus) this.menuButton().nativeElement.focus();
  }
}
