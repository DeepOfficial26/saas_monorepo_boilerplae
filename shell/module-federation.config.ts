import { ModuleFederationConfig } from '@nx/module-federation';

const config: ModuleFederationConfig = {
  name: 'shell',
  remotes: [],
  shared: (libraryName, defaultConfig) => {
    if (libraryName.startsWith('@angular/') || libraryName === 'rxjs') {
      return {
        ...defaultConfig,
        singleton: true,
        strictVersion: true,
        requiredVersion: 'auto'
      };
    }

    if (libraryName === '@platform/core') {
      return {
        ...defaultConfig,
        singleton: true,
        strictVersion: true,
        requiredVersion: 'auto'
      };
    }

    return defaultConfig;
  }
};

/**
* Nx requires a default export of the config to allow correct resolution of the module federation graph.
**/
export default config;
