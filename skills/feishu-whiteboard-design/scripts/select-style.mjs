#!/usr/bin/env node

import fs from 'node:fs';
import { readDesignSystem, selectStyle, validateIntent } from './design-system.mjs';

const inputIndex = process.argv.indexOf('--input');
const inputPath = inputIndex >= 0 ? process.argv[inputIndex + 1] : undefined;
if (!inputPath) {
  console.error('Usage: select-style.mjs --input design-intent.json');
  process.exit(2);
}

try {
  const { catalog } = readDesignSystem();
  const intent = JSON.parse(fs.readFileSync(inputPath, 'utf8'));
  validateIntent(intent, catalog);
  const selection = selectStyle(intent, catalog);
  console.log(JSON.stringify({ style: selection.id, name: selection.style.name, confidence: selection.confidence, reasons: selection.reasons }, null, 2));
} catch (error) {
  console.error(error.message);
  process.exit(2);
}
