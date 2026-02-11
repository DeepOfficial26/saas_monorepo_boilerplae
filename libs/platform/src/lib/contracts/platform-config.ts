export type PlatformRegion = 'ap-south-1' | 'eu-central-1' | 'us-east-1';

export type MicrofrontendName =
  | 'dashboard'
  | 'billing'
  | 'reports'
  | 'admin'
  | 'analytics';

export interface RemoteAppConfig {
  url: string;
  sri: string;
  version: string;
  timeoutMs: number;
  enabled: boolean;
}

export interface TenantRuntimeConfig {
  tenantId: string;
  tenantSlug: string;
  region: PlatformRegion;
  env: 'dev' | 'staging' | 'prod';
  themeVersion: string;
  featuresVersion: string;
  mfe: Record<MicrofrontendName, RemoteAppConfig>;
}

export interface TenantThemeConfig {
  tenantId: string;
  version: string;
  mode: 'light' | 'dark' | 'auto';
  branding: {
    name: string;
    logos: {
      light: string;
      dark: string;
      icon: string;
    };
  };
  tokens: Record<string, string>;
  layout: {
    variant: 'sidebar-collapsible' | 'topnav' | 'hybrid';
    density: 'compact' | 'comfortable';
  };
  componentOverrides: Record<string, string>;
  customCss: string;
  cacheTtlSeconds: number;
}

export interface TenantFeatureFlags {
  tenantId: string;
  version: string;
  flags: Record<string, boolean>;
}
