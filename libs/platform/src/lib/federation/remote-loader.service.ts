import { Injectable, inject } from '@angular/core';
import { loadRemote } from '@module-federation/enhanced/runtime';
import { RuntimeConfigService } from '../config/runtime-config.service';
import { MicrofrontendName } from '../contracts/platform-config';

@Injectable({ providedIn: 'root' })
export class RemoteLoaderService {
  private readonly runtimeConfigService = inject(RuntimeConfigService);
  private readonly failureCounts = new Map<MicrofrontendName, number>();
  private readonly maxFailuresBeforeCircuitOpen = 3;

  async loadRoutes(remote: MicrofrontendName): Promise<unknown> {
    const remoteConfig = this.runtimeConfigService.getRemoteConfig(remote);
    if (!remoteConfig.enabled) {
      throw new Error(`${remote} is disabled for this tenant`);
    }

    if ((this.failureCounts.get(remote) ?? 0) >= this.maxFailuresBeforeCircuitOpen) {
      throw new Error(`${remote} circuit is open`);
    }

    const scope = `${remote}/Routes`;
    try {
      const result = await this.withTimeout(
        loadRemote<unknown>(scope),
        remoteConfig.timeoutMs
      );
      this.failureCounts.set(remote, 0);
      return result;
    } catch (error) {
      this.failureCounts.set(remote, (this.failureCounts.get(remote) ?? 0) + 1);
      throw error;
    }
  }

  private async withTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T> {
    return await Promise.race([
      promise,
      new Promise<T>((_, reject) =>
        setTimeout(() => reject(new Error(`Remote load timed out after ${timeoutMs}ms`)), timeoutMs)
      )
    ]);
  }
}
