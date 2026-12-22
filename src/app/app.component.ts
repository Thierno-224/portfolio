import { Component } from '@angular/core';
import { HeaderComponent } from './core/header/header.component';
import { profile } from './core/portfolio.data';
import { PortfolioComponent } from './features/portfolio.component';
import { IconComponent } from './shared/icon.component';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, PortfolioComponent, IconComponent],
  templateUrl: './app.component.html',
})
export class AppComponent {
  protected readonly profile = profile;
}
