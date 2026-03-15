import * as dotenv from 'dotenv';
dotenv.config();

import { checkOllamaHealth } from './ollama/client';
import { startServer } from './server';

async function main() {
  console.log('🌀 ALETHEIA MVP starting...');

  const health = await checkOllamaHealth();
  if (!health.running) {
    console.error('❌ Ollama is not running. Start Ollama first.');
    process.exit(1);
  }
  if (!health.modelLoaded) {
    console.error('❌ phi3:mini not loaded. Run: ollama run phi3:mini');
    process.exit(1);
  }

  console.log('✅ Ollama healthy — phi3:mini loaded');
  startServer();
}

main().catch(console.error);