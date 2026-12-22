import { Component, signal } from '@angular/core';
import { profile } from '../../core/portfolio.data';
import { GithubLinkComponent } from '../../shared/github-link.component';
import { IconComponent } from '../../shared/icon.component';

@Component({
  selector: 'app-contact',
  imports: [IconComponent, GithubLinkComponent],
  template: `
    <section id="contact" tabindex="-1" class="band">
      <div class="page-width section-space">
        <h2 class="section-title">Contact</h2>
        <p class="copy mt-5">
          Vous recrutez un développeur {{ profile.stack }} ? Échangeons sur votre projet.
        </p>
        <div class="mt-7 flex flex-wrap items-center gap-5">
          <div class="flex items-center gap-1">
            <a
              class="text-link break-all text-[clamp(.83rem,4.1vw,1.125rem)]"
              [href]="'mailto:' + profile.email"
              ><svg class="hidden size-5 shrink-0 sm:block" appIcon="mail"></svg
              >{{ profile.email }}</a
            >
            <button
              class="icon-button"
              aria-label="Copier l’adresse e-mail"
              (click)="copyEmail()"
              type="button"
            >
              <svg [appIcon]="status() === 'success' ? 'check' : 'copy'" class="size-[18px]"></svg>
            </button>
          </div>
          <app-github-link [profile]="profile" [withText]="true" />
        </div>
        <p role="status" class="mt-2 text-sm text-muted">
          @if (status() === 'success') {
            Adresse copiée.
          } @else if (status() === 'failure') {
            Copie impossible. Sélectionnez l’adresse pour la copier manuellement.
          }
        </p>
      </div>
    </section>
  `,
})
export class ContactComponent {
  protected readonly profile = profile;
  protected readonly status = signal<'idle' | 'success' | 'failure'>('idle');

  protected async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.profile.email);
      this.status.set('success');
    } catch {
      this.status.set('failure');
    }
  }
}
