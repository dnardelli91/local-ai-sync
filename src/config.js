// Configuration loader - reads from environment variables
// Secrets are never hardcoded

export function loadConfig() {
  return {
    // Local provider (Ollama)
    local: {
      baseUrl: process.env.LOCAL_LLM_URL || 'http://localhost:11434',
      model: process.env.LOCAL_LLM_MODEL || 'llama3.2',
    },
    
    // Optional cloud provider
    cloud: {
      enabled: process.env.CLOUD_SYNC_ENABLED === 'true',
      provider: process.env.CLOUD_PROVIDER || 'openai',
      apiKey: process.env.CLOUD_API_KEY || null, // Never log this
      baseUrl: process.env.CLOUD_BASE_URL || 'https://api.openai.com/v1',
    },
    
    // Sync settings
    sync: {
      preferLocal: process.env.PREFER_LOCAL !== 'false', // Default true (privacy-first)
      fallbackToCloud: process.env.FALLBACK_TO_CLOUD === 'true',
      cacheDir: process.env.CACHE_DIR || '.cache/ai-sync',
    }
  };
}

export function validateConfig(config) {
  const errors = [];
  
  if (config.cloud.enabled && !config.cloud.apiKey) {
    errors.push('Cloud sync enabled but CLOUD_API_KEY not set');
  }
  
  return {
    valid: errors.length === 0,
    errors
  };
}
