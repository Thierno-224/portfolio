import { Component, input } from '@angular/core';
import type { Project } from '../../core/portfolio.data';
import { IconComponent } from '../../shared/icon.component';

@Component({
  selector: 'app-project-card',
  imports: [IconComponent],
  templateUrl: './project-card.component.html',
  styleUrl: './project-card.component.css',
})
export class ProjectCardComponent {
  readonly project = input.required<Project>();
}
