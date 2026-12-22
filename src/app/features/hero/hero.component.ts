import { Component } from '@angular/core';
import { profile } from '../../core/portfolio.data';
import { IconComponent } from '../../shared/icon.component';

@Component({
  selector: 'app-hero',
  imports: [IconComponent],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css',
})
export class HeroComponent {
  protected readonly profile = profile;
}
