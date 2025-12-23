import { RemoteConfig } from '@/types';
import remoteConfigData from '@/data/remote_config.json';

export class RemoteConfigService {
  private config: RemoteConfig = remoteConfigData as RemoteConfig;

  getConfig(): RemoteConfig {
    return this.config;
  }

  updateConfig(updates: Partial<RemoteConfig>): void {
    this.config = { ...this.config, ...updates };
  }
}

export const remoteConfigService = new RemoteConfigService();

