import { Route } from '@angular/router';
import { inject } from '@angular/core';
import { MicrofrontendName, RemoteLoaderService } from '@platform/core';
import { UnavailableComponent } from './unavailable.component';
import { HomeComponent } from './home.component';

const loadRemoteRoutes = (remote: MicrofrontendName) => async () => {
  const remoteLoader = inject(RemoteLoaderService);
  try {
    const loaded = (await remoteLoader.loadRoutes(remote)) as {
      remoteRoutes: Route[];
    };
    return loaded.remoteRoutes;
  } catch {
    return [
      {
        path: '',
        component: UnavailableComponent
      }
    ] as Route[];
  }
};

export const appRoutes: Route[] = [
  {
    path: 'analytics',
    loadChildren: loadRemoteRoutes('analytics')
  },
  {
    path: 'admin',
    loadChildren: loadRemoteRoutes('admin')
  },
  {
    path: 'reports',
    loadChildren: loadRemoteRoutes('reports')
  },
  {
    path: 'billing',
    loadChildren: loadRemoteRoutes('billing')
  },
  {
    path: 'dashboard',
    loadChildren: loadRemoteRoutes('dashboard')
  },
  {
    path: 'unavailable/:module',
    component: UnavailableComponent
  },
  {
    path: '',
    component: HomeComponent
  }
];
