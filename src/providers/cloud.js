// Cloud Provider - Optional cloud AI API integration
// Only used when explicitly enabled and configured

export class CloudProvider {
  constructor(config) {
    this.provider = config.provider;
    this.apiKey = config.apiKey;
    this.baseUrl = config.baseUrl;
    this.name = `cloud:${this.provider}`;
  }

  async complete(prompt, options = {}) {
    const model = options.model || 'gpt-3.5-turbo';
    
    const response = await fetch(`${this.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`
      },
      body: JSON.stringify({
        model,
        messages: [{ role: 'user', content: prompt }],
        ...options
      })
    });

    if (!response.ok) {
      throw new Error(`Cloud API error: ${response.statusText}`);
    }

    const data = await response.json();
    return {
      text: data.choices?.[0]?.message?.content || '',
      model,
      provider: this.name,
      local: false
    };
  }

  async chat(messages, options = {}) {
    const model = options.model || 'gpt-3.5-turbo';
    
    const response = await fetch(`${this.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`
      },
      body: JSON.stringify({
        model,
        messages,
        ...options
      })
    });

    if (!response.ok) {
      throw new Error(`Cloud API error: ${response.statusText}`);
    }

    const data = await response.json();
    return {
      text: data.choices?.[0]?.message?.content || '',
      model,
      provider: this.name,
      local: false
    };
  }
}
