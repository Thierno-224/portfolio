import { Component } from '@angular/core';
import { education, profile, projects, skillGroups } from '../core/portfolio.data';
import { IconComponent } from '../shared/icon.component';
import { ContactComponent } from './contact/contact.component';
import { EducationComponent } from './education/education.component';
import { HeroComponent } from './hero/hero.component';
import { ProjectCardComponent } from './projects/project-card.component';

@Component({
  selector: 'app-portfolio',
  imports: [
    HeroComponent,
    ProjectCardComponent,
    EducationComponent,
    ContactComponent,
    IconComponent,
  ],
  templateUrl: './portfolio.component.html',
})
export class PortfolioComponent {
  protected readonly profile = profile;
  protected readonly skillGroups = skillGroups;
  protected readonly projects = projects;
  protected readonly education = education;
}
