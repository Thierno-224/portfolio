import { Component, input } from '@angular/core';
import type { Education } from '../../core/portfolio.data';

@Component({
  selector: 'app-education',
  template: `
    @if (entries().length) {
      <section id="formation" tabindex="-1" class="page-width section-space border-b border-line">
        <h2 class="section-title">Formation et certifications</h2>
        <ol class="mt-10 grid gap-8 border-l border-line pl-6">
          @for (item of entries(); track item.title + item.period) {
            <li>
              <p class="font-mono text-sm text-accent">{{ item.period }}</p>
              <h3 class="subheading my-1">{{ item.title }}</h3>
              <p class="text-muted">{{ item.institution }}</p>
              @if (item.credentialUrl; as url) {
                <a class="text-link mt-2" [href]="url">Voir le justificatif</a>
              }
            </li>
          }
        </ol>
      </section>
    }
  `,
})
export class EducationComponent {
  readonly entries = input.required<readonly Education[]>();
}
