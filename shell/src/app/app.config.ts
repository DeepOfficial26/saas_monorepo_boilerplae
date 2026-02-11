import {
  ApplicationConfig,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
  inject
} from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { appRoutes } from './app.routes';
import { RuntimeConfigService, ThemeService } from '@platform/core';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
    provideAppInitializer(async () => {
      const runtimeConfig = inject(RuntimeConfigService);
      const themeService = inject(ThemeService);
      await runtimeConfig.initialize();
      themeService.applyTheme();
    }),
    provideRouter(appRoutes)
  ]
};
