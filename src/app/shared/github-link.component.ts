import { Component, input } from '@angular/core';
import { IconComponent } from './icon.component';

@Component({
  selector: 'app-github-link',
  imports: [IconComponent],
  template: `<a
    [href]="profile().github"
    aria-label="GitHub de {{ profile().name }}"
    target="_blank"
    rel="noopener noreferrer"
    [class]="withText() ? 'button secondary' : 'icon-button'"
  >
    <svg appIcon="github" class="size-[21px]"></svg>
    @if (withText()) {
      GitHub
    }
  </a>`,
})
export class GithubLinkComponent {
  readonly profile = input.required<{ name: string; github: string }>();
  readonly withText = input(false);
}
