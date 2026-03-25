#!/usr/bin/env node
// Local AI Sync - Main Entry Point
// Privacy-first AI integration layer

import { SyncEngine } from './sync-engine.js';
import { loadConfig } from './config.js';

async function main() {
  console.log('═'.repeat(50));
  console.log('  Local AI Sync - Privacy by Default');
  console.log('═'.repeat(50));
  console.log();

  const engine = new SyncEngine();
  const { localAvailable, cloudEnabled } = await engine.initialize();
  
  console.log();
  console.log('Configuration:');
  const config = loadConfig();
  console.log(`  Local URL: ${config.local.baseUrl}`);
  console.log(`  Local Model: ${config.local.model}`);
  console.log(`  Prefer Local: ${config.sync.preferLocal}`);
  console.log(`  Fallback to Cloud: ${config.sync.fallbackToCloud}`);
  console.log();

  // Demo completion if arguments provided
  const args = process.argv.slice(2);
  if (args.length > 0) {
    const prompt = args.join(' ');
    console.log(`Prompt: "${prompt}"`);
    console.log('-'.repeat(50));
    
    try {
      const result = await engine.complete(prompt);
      console.log(`\nResponse (${result.provider}):`);
      console.log(result.text);
      console.log();
      console.log(`Model: ${result.model} | Local: ${result.local}`);
    } catch (error) {
      console.error('Error:', error.message);
    }
  } else {
    console.log('Usage: node src/index.js "your prompt here"');
    console.log();
    console.log('Start Ollama to enable local inference:');
    console.log('  ollama serve');
    console.log('  ollama pull llama3.2');
  }
}

main().catch(console.error);
