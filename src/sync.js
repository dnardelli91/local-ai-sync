#!/usr/bin/env node
// Local AI Sync - Sync utilities
// Handles data synchronization between local and cloud

import { SyncEngine } from './sync-engine.js';
import { writeFileSync, readFileSync, existsSync } from 'fs';
import { join } from 'path';

async function syncData() {
  console.log('Local AI Sync - Data Sync');
  console.log('═'.repeat(40));
  
  const engine = new SyncEngine();
  await engine.initialize();
  
  const models = await engine.listModels();
  console.log('\nAvailable Models:');
  console.log('  Local:', models.local.join(', ') || 'none');
  console.log('  Cloud:', models.cloud.join(', ') || 'none');
}

const command = process.argv[2] || 'status';

switch (command) {
  case 'status':
  case 'sync':
    syncData().catch(console.error);
    break;
  default:
    console.log(`Unknown command: ${command}`);
    console.log('Available: status, sync');
}
