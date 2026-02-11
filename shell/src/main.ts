import { registerRemotes } from '@module-federation/enhanced/runtime';

const fetchManifest = async (): Promise<Record<string, string>> => {
  try {
    const runtimeConfig = await fetch('/runtime/config', { credentials: 'include' }).then((res) =>
      res.json()
    );
    const mfe = runtimeConfig?.mfe ?? {};
    const dynamicRemotes = Object.fromEntries(
      Object.entries(mfe).map(([name, value]) => [name, (value as { url: string }).url])
    ) as Record<string, string>;

    if (Object.keys(dynamicRemotes).length > 0) {
      return dynamicRemotes;
    }
  } catch {
    // Use static manifest in local/dev mode when runtime config API is absent.
  }

  return fetch('/module-federation.manifest.json').then((res) => res.json());
};

fetchManifest()
  .then((remotes) => Object.entries(remotes).map(([name, entry]) => ({ name, entry })))
  .then(remotes => registerRemotes(remotes))
  .then(() => import('./bootstrap').catch(err => console.error(err)));