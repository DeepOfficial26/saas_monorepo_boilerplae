import { Injectable, computed, inject } from '@angular/core';
import { RuntimeConfigService } from '../config/runtime-config.service';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly runtimeConfigService = inject(RuntimeConfigService);

  readonly tenantName = computed(
    () => this.runtimeConfigService.themeConfig()?.branding.name ?? 'Platform Tenant'
  );

  readonly logoUrl = computed(() => {
    const theme = this.runtimeConfigService.themeConfig();
    if (!theme) return '';
    return this.isDarkMode() ? theme.branding.logos.dark : theme.branding.logos.light;
  });

  applyTheme(): void {
    const theme = this.runtimeConfigService.themeConfig();
    if (!theme) return;

    const root = document.documentElement;
    Object.entries(theme.tokens).forEach(([key, value]) => {
      root.style.setProperty(`--${key.replace(/\./g, '-')}`, value);
    });

    root.classList.toggle('mode-dark', this.isDarkMode());
    root.classList.toggle('mode-light', !this.isDarkMode());

    this.applyScopedCustomCss(theme.customCss);
  }

  private isDarkMode(): boolean {
    const mode = this.runtimeConfigService.themeConfig()?.mode ?? 'auto';
    if (mode === 'dark') return true;
    if (mode === 'light') return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  private applyScopedCustomCss(css: string): void {
    const elementId = 'tenant-custom-css';
    const existing = document.getElementById(elementId);
    if (existing) existing.remove();
    if (!css?.trim()) return;

    const style = document.createElement('style');
    style.id = elementId;
    style.textContent = css;
    document.head.appendChild(style);
  }
}
