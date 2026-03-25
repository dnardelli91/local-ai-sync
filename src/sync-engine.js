// Local AI Sync Engine
// Coordinates local and cloud providers with privacy-first defaults

import { LocalProvider } from './providers/local.js';
import { CloudProvider } from './providers/cloud.js';
import { loadConfig, validateConfig } from './config.js';

export class SyncEngine {
  constructor() {
    this.config = loadConfig();
    this.local = new LocalProvider(this.config.local);
    this.cloud = this.config.cloud.enabled 
      ? new CloudProvider(this.config.cloud) 
      : null;
  }

  async initialize() {
    const validation = validateConfig(this.config);
    if (!validation.valid) {
      console.warn('Config warnings:', validation.errors);
    }

    const localAvailable = await this.local.isAvailable();
    console.log(`Local provider (Ollama): ${localAvailable ? '✓ Available' : '✗ Not running'}`);
    
    if (this.cloud) {
      console.log(`Cloud provider: ✓ Enabled (${this.config.cloud.provider})`);
    } else {
      console.log(`Cloud provider: ✗ Disabled (privacy mode)`);
    }

    return { localAvailable, cloudEnabled: !!this.cloud };
  }

  async complete(prompt, options = {}) {
    const preferLocal = this.config.sync.preferLocal;
    const fallbackToCloud = this.config.sync.fallbackToCloud;

    // Try local first if preferred
    if (preferLocal) {
      try {
        const localAvailable = await this.local.isAvailable();
        if (localAvailable) {
          console.log('→ Using local provider');
          return await this.local.complete(prompt, options);
        }
      } catch (localError) {
        console.warn('Local failed:', localError.message);
        if (!fallbackToCloud || !this.cloud) {
          throw localError;
        }
      }
    }

    // Fallback to cloud if enabled
    if (fallbackToCloud && this.cloud) {
      console.log('→ Using cloud provider (fallback)');
      return await this.cloud.complete(prompt, options);
    }

    throw new Error('No AI provider available');
  }

  async chat(messages, options = {}) {
    const preferLocal = this.config.sync.preferLocal;
    const fallbackToCloud = this.config.sync.fallbackToCloud;

    if (preferLocal) {
      try {
        const localAvailable = await this.local.isAvailable();
        if (localAvailable) {
          console.log('→ Using local provider');
          return await this.local.chat(messages, options);
        }
      } catch (localError) {
        console.warn('Local failed:', localError.message);
        if (!fallbackToCloud || !this.cloud) {
          throw localError;
        }
      }
    }

    if (fallbackToCloud && this.cloud) {
      console.log('→ Using cloud provider (fallback)');
      return await this.cloud.chat(messages, options);
    }

    throw new Error('No AI provider available');
  }

  // List available models from both providers
  async listModels() {
    const models = {
      local: await this.local.listModels(),
      cloud: this.cloud ? [this.config.cloud.provider] : []
    };
    return models;
  }
}

export { LocalProvider, CloudProvider };
