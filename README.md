# Local AI Sync

**Privacy-first AI integration layer. Your data stays on your machine.**

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-green.svg)

## The Problem

### Privacy Concerns
- Cloud AI APIs send your prompts and data to third-party servers
- Sensitive business data, personal conversations, code — all exposed
- GDPR, HIPAA, and compliance headaches with cloud AI

### Cloud Lock-in
- Vendor pricing changes without warning
- API rate limits and quotas
- Service outages affect your application
- Dependence on external infrastructure

### Cost Management
- Cloud AI API costs scale with usage
- Unexpected bills from runaway prompts
- No local compute cost control

## The Solution

**Local AI Sync** provides a unified interface for AI inference that:

1. **Runs locally by default** — Uses Ollama to run LLMs entirely on your machine
2. **Optional cloud fallback** — Enable cloud sync only when needed
3. **Zero-config setup** — Works out of the box with sensible defaults
4. **Privacy-first architecture** — Your data never leaves unless you explicitly allow cloud sync

## Differentiator

| Feature | Local AI Sync | Raw Ollama | Cloud-only |
|---------|---------------|------------|------------|
| Cross-platform | ✓ | ✓ | ✓ |
| Minimal config | ✓ | ✗ | ✓ |
| Privacy by default | ✓ | ✓ | ✗ |
| Optional cloud sync | ✓ | ✗ | ✗ |
| Unified API | ✓ | ✗ | ✓ |

## Quick Start

### 1. Install Ollama

```bash
# macOS/Linux
curl -fsSL https://ollama.com/install.sh | sh

# Windows - download from https://ollama.com/download
```

### 2. Pull a model

```bash
ollama pull llama3.2
```

### 3. Install Local AI Sync

```bash
npm install local-ai-sync
```

### 4. Run

```bash
# Basic usage
npx local-ai-sync "Explain quantum computing"

# Or programmatically
node -e "
import { SyncEngine } from 'local-ai-sync';
const engine = new SyncEngine();
const result = await engine.complete('Hello world');
console.log(result.text);
"
```

## Configuration

Create a `.env` file (optional — works with defaults):

```env
LOCAL_LLM_URL=http://localhost:11434
LOCAL_LLM_MODEL=llama3.2
PREFER_LOCAL=true
FALLBACK_TO_CLOUD=false
```

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `LOCAL_LLM_URL` | `http://localhost:11434` | Ollama server URL |
| `LOCAL_LLM_MODEL` | `llama3.2` | Default model |
| `CLOUD_SYNC_ENABLED` | `false` | Enable cloud fallback |
| `CLOUD_PROVIDER` | `openai` | Cloud provider name |
| `CLOUD_API_KEY` | — | Your API key |
| `PREFER_LOCAL` | `true` | Try local first |
| `FALLBACK_TO_CLOUD` | `false` | Use cloud if local fails |

## API Reference

```javascript
import { SyncEngine } from 'local-ai-sync';

// Initialize
const engine = new SyncEngine();
await engine.initialize();

// Text completion
const result = await engine.complete('Write a haiku about coding');
console.log(result.text);

// Chat completion
const chat = await engine.chat([
  { role: 'user', content: 'What is TypeScript?' }
]);
console.log(chat.text);

// Check models
const models = await engine.listModels();
console.log(models.local);  // ['llama3.2', 'mistral', ...]
```

## Architecture

```
┌─────────────────────────────────────────────┐
│           Your Application                  │
├─────────────────────────────────────────────┤
│           Local AI Sync                     │
│  ┌─────────────────────────────────────┐    │
│  │         Sync Engine                 │    │
│  │   (Load balancing, failover)        │    │
│  └─────────────────────────────────────┘    │
│           │              │                   │
│           ▼              ▼                   │
│  ┌─────────────┐  ┌─────────────┐            │
│  │   Local     │  │   Cloud     │            │
│  │  Provider   │  │  Provider   │            │
│  │  (Ollama)   │  │  (Optional) │            │
│  └─────────────┘  └─────────────┘            │
└─────────────────────────────────────────────┘
```

## Why This Exists

After seeing the [HN Local LLM App by Ente](https://news.ycombinator.com/item?id=...) gaining significant traction (227 points, 95 comments), it's clear developers want:

1. **Control** over their data
2. **Simplicity** without complex setup
3. **Flexibility** to use cloud when needed

Local AI Sync is the lightweight abstraction layer that makes this possible.

## License

MIT © 2026

## Contributing

Contributions welcome! Open an issue or PR on GitHub.
