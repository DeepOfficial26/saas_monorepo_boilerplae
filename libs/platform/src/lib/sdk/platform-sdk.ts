export type PluginPermission =
  | 'read:tenant-config'
  | 'read:analytics'
  | 'write:workflow'
  | 'read:billing';

export interface PluginManifest {
  id: string;
  name: string;
  version: string;
  engine: {
    minPlatformVersion: string;
    maxPlatformVersion?: string;
  };
  entry: string;
  integrity: string;
  permissions: PluginPermission[];
  contributes: {
    widgets?: WidgetContribution[];
    routes?: RouteContribution[];
    businessRules?: RuleContribution[];
  };
}

export interface WidgetContribution {
  key: string;
  title: string;
  target: 'dashboard.main' | 'dashboard.sidebar';
  minSize: 'sm' | 'md' | 'lg';
}

export interface RouteContribution {
  path: string;
  title: string;
}

export interface RuleContribution {
  key: string;
  description: string;
}

export interface PlatformSdkContext {
  tenantId: string;
  userId: string;
  roles: string[];
  locale: string;
  featureFlags: Record<string, boolean>;
}
