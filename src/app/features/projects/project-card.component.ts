import { Component, input } from '@angular/core';
import type { Project } from '../../core/portfolio.data';
import { IconComponent } from '../../shared/icon.component';

@Component({
  selector: 'app-project-card',
  imports: [IconComponent],
  template: `
    @let item = project();
    <article class="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface">
      <div class="art">
        <img [src]="item.artwork" width="760" height="429" alt="" />
      </div>
      <div class="flex grow flex-col p-6">
        <h3 class="subheading">{{ item.name }}</h3>
        <p class="mb-6 mt-3 grow leading-relaxed text-muted">{{ item.description }}</p>
        <ul class="flex flex-wrap gap-2">
          @for (tag of item.tags; track tag) {
            <li class="rounded-md bg-soft px-2.5 py-1 font-mono text-xs font-medium text-accent">
              {{ tag }}
            </li>
          }
        </ul>
        @if (item.repository || item.demo) {
          <div class="mt-6 flex flex-wrap gap-5">
            @if (item.repository; as repository) {
              <a class="text-link" [href]="repository"
                >Code source <svg appIcon="arrow-up-right" class="size-[17px]"></svg
              ></a>
            }
            @if (item.demo; as demo) {
              <a class="text-link" [href]="demo"
                >Démo <svg appIcon="arrow-up-right" class="size-[17px]"></svg
              ></a>
            }
          </div>
        }
      </div>
    </article>
  `,
  styles: `
    :host(:nth-child(3n + 2)) {
      --card-tint: var(--mint);
    }
    :host(:nth-child(3n + 3)) {
      --card-tint: var(--peach);
    }
    .art {
      background: linear-gradient(130deg, var(--card-tint, var(--lavender)), transparent 165%);
    }
    img {
      width: 100%;
      filter: drop-shadow(0 10px 12px #24225624);
      transition: transform 0.35s ease;
    }
    @media (hover: hover) {
      article:hover img {
        transform: translateY(-4px) rotate(2deg);
      }
    }
  `,
})
export class ProjectCardComponent {
  readonly project = input.required<Project>();
}
