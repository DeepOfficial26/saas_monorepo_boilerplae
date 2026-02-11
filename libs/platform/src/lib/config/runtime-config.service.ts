import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { TenantFeatureFlags, TenantRuntimeConfig, TenantThemeConfig } from '../contracts/platform-config';

@Injectable({ providedIn: 'root' })
export class RuntimeConfigService {
  private readonly http = inject(HttpClient);
  private readonly configState = signal<TenantRuntimeConfig | null>(null);
  private readonly themeState = signal<TenantThemeConfig | null>(null);
  private readonly featureState = signal<TenantFeatureFlags | null>(null);

  readonly runtimeConfig = this.configState.asReadonly();
  readonly themeConfig = this.themeState.asReadonly();
  readonly featureFlags = this.featureState.asReadonly();

  async initialize(): Promise<void> {
    const [config, theme, features] = await Promise.all([
      this.fetchWithFallback<TenantRuntimeConfig>(
        '/runtime/config',
        '/assets/mock/runtime-config.default.json'
      ),
      this.fetchWithFallback<TenantThemeConfig>(
        '/runtime/theme',
        '/assets/mock/tenant-theme.default.json'
      ),
      this.fetchWithFallback<TenantFeatureFlags>(
        '/runtime/features',
        '/assets/mock/feature-flags.default.json'
      )
    ]);

    this.configState.set(config);
    this.themeState.set(theme);
    this.featureState.set(features);
  }

  getRemoteConfig(name: keyof TenantRuntimeConfig['mfe']) {
    const cfg = this.configState();
    if (!cfg) {
      throw new Error('Runtime config was not initialized');
    }
    return cfg.mfe[name];
  }

  private async fetchWithFallback<T>(primaryUrl: string, fallbackUrl: string): Promise<T> {
    try {
      return await firstValueFrom(this.http.get<T>(primaryUrl, { withCredentials: true }));
    } catch {
      return await firstValueFrom(this.http.get<T>(fallbackUrl));
    }
  }
}
