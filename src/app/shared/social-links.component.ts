import { Component, input } from '@angular/core';
import { profile } from '../core/portfolio.data';
import { IconComponent } from './icon.component';

@Component({
  selector: 'app-social-links',
  imports: [IconComponent],
  host: { class: 'contents' },
  template: `
    @for (link of links; track link.icon) {
      <a
        [href]="link.url"
        [attr.aria-label]="link.label + ' de ' + name"
        target="_blank"
        rel="noopener noreferrer"
        [class]="withText() ? 'button secondary' : 'icon-button'"
      >
        <svg [appIcon]="link.icon" class="size-[21px]"></svg>
        @if (withText()) {
          {{ link.label }}
        }
      </a>
    }
  `,
})
export class SocialLinksComponent {
  readonly withText = input(false);
  protected readonly name = profile.name;
  protected readonly links = [
    { label: 'GitHub', icon: 'github', url: profile.github },
    { label: 'LinkedIn', icon: 'linkedin', url: profile.linkedin },
  ] as const;
}
