import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { RuntimeConfigService, ThemeService } from '@platform/core';

@Component({
  imports: [RouterModule],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected title = 'Platform Shell';
  readonly themeService = inject(ThemeService);
  readonly runtimeConfigService = inject(RuntimeConfigService);

}
