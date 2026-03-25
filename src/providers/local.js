// Local LLM Provider - Ollama integration
// Runs entirely on-device, no data leaves the machine

export class LocalProvider {
  constructor(config) {
    this.baseUrl = config.baseUrl;
    this.model = config.model;
    this.name = 'ollama';
  }

  async isAvailable() {
    try {
      const response = await fetch(`${this.baseUrl}/api/tags`);
      return response.ok;
    } catch {
      return false;
    }
  }

  async listModels() {
    try {
      const response = await fetch(`${this.baseUrl}/api/tags`);
      if (!response.ok) return [];
      const data = await response.json();
      return (data.models || []).map(m => m.name);
    } catch {
      return [];
    }
  }

  async complete(prompt, options = {}) {
    const body = {
      model: this.model,
      prompt,
      stream: false,
      ...options
    };

    const response = await fetch(`${this.baseUrl}/api/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });

    if (!response.ok) {
      throw new Error(`Ollama error: ${response.statusText}`);
    }

    const data = await response.json();
    return {
      text: data.response,
      model: this.model,
      provider: this.name,
      local: true
    };
  }

  async chat(messages, options = {}) {
    const body = {
      model: this.model,
      messages,
      stream: false,
      ...options
    };

    const response = await fetch(`${this.baseUrl}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });

    if (!response.ok) {
      throw new Error(`Ollama error: ${response.statusText}`);
    }

    const data = await response.json();
    return {
      text: data.message?.content || '',
      model: this.model,
      provider: this.name,
      local: true
    };
  }
}
